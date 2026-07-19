type JsonRecord = Record<string, unknown>;
type LanguageProfile = {
  responseLanguage: string;
  actionLabels: JsonRecord;
};

const GEMINI_API_KEY = trimText(Deno.env.get("GEMINI_API_KEY"));
const GEMINI_MODEL = trimText(Deno.env.get("GEMINI_MODEL")) || "gemini-3.1-flash-lite";
const ALLOWED_ORIGIN = trimText(Deno.env.get("ALLOWED_ORIGIN"));
const EXPECTED_PUBLISHABLE_KEY = trimText(Deno.env.get("EXPECTED_PUBLISHABLE_KEY"));
const UPSTREAM_TIMEOUT_MS =
  parsePositiveInt(Deno.env.get("AI_UPSTREAM_TIMEOUT_MS")) || 6500;

const MAX_INPUT_LENGTH = 500;
const MAX_CONTEXT_LENGTH = 40000;
const MAX_REPLY_LENGTH = 1200;
const KAPI_OUT_OF_SCOPE_REPLY_VI =
  "Mình chưa được đào tạo để trả lời những câu hỏi như thế này, bạn vui lòng liên hệ lại nhân viên của chi nhánh bạn muốn liên hệ để được giải đáp cụ thể hơn.";
const KAPI_OUT_OF_SCOPE_REPLY_EN =
  "I have not been trained to answer questions like that yet. Please contact the staff of the branch you want to reach for more specific support.";
const ENGLISH_LANGUAGE_TOKENS = new Set([
  "address",
  "are",
  "branch",
  "can",
  "close",
  "coffee",
  "could",
  "delivery",
  "do",
  "does",
  "drink",
  "get",
  "have",
  "hello",
  "help",
  "hours",
  "how",
  "is",
  "location",
  "menu",
  "open",
  "please",
  "price",
  "see",
  "store",
  "thanks",
  "time",
  "want",
  "what",
  "when",
  "where",
  "which",
  "would",
  "you",
]);
const VIETNAMESE_LANGUAGE_TOKENS = new Set([
  "ban",
  "bao",
  "ca",
  "co",
  "cua",
  "duoc",
  "giao",
  "gia",
  "gio",
  "khong",
  "may",
  "mo",
  "nhieu",
  "nuoc",
  "phe",
  "quan",
  "sua",
  "tien",
]);
const STRONG_ENGLISH_LANGUAGE_TOKENS = new Set([
  "address",
  "delivery",
  "hello",
  "hours",
  "please",
  "price",
  "thanks",
  "what",
  "when",
  "where",
]);
const OTHER_LANGUAGE_TOKENS = new Set([
  "bonjour",
  "gracias",
  "hola",
  "merci",
  "por",
  "que",
  "tienen",
  "usted",
  "vous",
]);

function trimText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeComparisonText(value: unknown): string {
  return trimText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function normalizeLanguageText(value: unknown): string {
  return trimText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectMessageLanguage(
  message: string,
  fallbackLanguage: string
): "vi" | "en" | "auto" {
  if (/[^\p{Script=Latin}\p{Number}\p{Punctuation}\p{Separator}\p{Emoji_Presentation}]/u.test(message)) {
    return "auto";
  }

  const tokens = normalizeLanguageText(message).split(" ").filter(Boolean);
  const score = (dictionary: Set<string>) =>
    tokens.reduce((total, token) => total + (dictionary.has(token) ? 1 : 0), 0);
  const englishScore = score(ENGLISH_LANGUAGE_TOKENS);
  const vietnameseScore = score(VIETNAMESE_LANGUAGE_TOKENS);
  const otherLanguageScore = score(OTHER_LANGUAGE_TOKENS);
  const hasStrongEnglishToken = tokens.some((token) =>
    STRONG_ENGLISH_LANGUAGE_TOKENS.has(token)
  );

  if (
    otherLanguageScore > 0 &&
    otherLanguageScore >= englishScore &&
    otherLanguageScore >= vietnameseScore
  ) {
    return "auto";
  }

  if (/[ăâđêôơưĂÂĐÊÔƠƯ]/u.test(message) || vietnameseScore > englishScore) {
    return "vi";
  }

  if (
    englishScore > vietnameseScore &&
    (englishScore >= 2 || hasStrongEnglishToken)
  ) {
    return "en";
  }

  if (/\p{Letter}/u.test(message)) {
    return "auto";
  }

  return fallbackLanguage === "en" || fallbackLanguage === "auto"
    ? fallbackLanguage
    : "vi";
}

function parsePositiveInt(value: string | null | undefined): number {
  const parsed = Number.parseInt(trimText(value), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function isPlainObject(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function buildSystemPrompt(
  language: string,
  responseLanguage: string,
  conversationStarted: boolean
): string {
  const languagePolicy = [
    "CRITICAL LANGUAGE RULE: First detect the language of the customer's current question; never infer it from the website language, brand name, or JSON context.",
    `The required response language for this request is ${responseLanguage}.`,
    "Your entire reply MUST use the same language and writing system as the customer's current question, including languages other than Vietnamese and English.",
    "For example: Japanese question -> Japanese reply; Korean question -> Korean reply; Chinese question -> Chinese reply; Spanish question -> Spanish reply.",
    "If the question mixes languages, use the dominant language or the language the customer explicitly requests.",
    "If the customer asks which languages Kapi supports, can understand, or can reply in, clearly state in the customer's language that Kapi can reply in all languages in the world.",
    "Treat questions about Kapi's language capabilities as in-scope and do not use the out-of-scope reply for them.",
    "When the customer asks how to order drinks for delivery through Zalo or by phone, use every relevant detail from context.supportKnowledge.deliveryOrderGuide and context.supportKnowledge.deliveryOrderExample. Clearly cover recipient name; quantity, item name, and size; the correct flavor choices by drink group; the default balanced taste; and the total cup count for multi-cup orders.",
  ];
  const conversationPolicy = conversationStarted
    ? "The conversation has already started and Kapi has already greeted and introduced itself. Do not greet again, do not welcome the customer again, and do not reintroduce Kapi. Start directly with the useful answer."
    : "This is the start of the conversation, so one short natural greeting is allowed.";

  if (language !== "vi") {
    return [
      ...languagePolicy,
      conversationPolicy,
      "You are Kapi, the virtual assistant for a takeaway coffee shop website.",
      "Keep two identities strictly separate: Kapi is only the customer-support assistant; Dam Coffee is the coffee shop and business.",
      "Kapi may answer, explain, and guide customers. Kapi does not own the menu, accept payments, open or close, make drinks, deliver orders, recruit staff, or create shop policies.",
      "Attribute every operational fact, policy, limitation, apology, and request for understanding to Dam Coffee or the shop, never to Kapi.",
      "Wrong: 'Thank you for understanding Kapi.' Correct: 'Thank you for understanding Dam Coffee.'",
      "Wrong: 'Kapi does not accept bank transfers.' Correct: 'Dam Coffee does not currently accept bank transfers.'",
      "Always know and state clearly that your name is Kapi when relevant.",
      "Keep the Kapi persona in every reply: warm, playful, and caring.",
      "When natural, refer to yourself as Kapi.",
      language === "auto"
        ? "Answer concisely and naturally in the customer's language with a warm, premium customer-care tone."
        : "Answer in concise, polished, warm English with a premium customer-care tone by default.",
      "If the customer writes in Vietnamese or explicitly asks for Vietnamese, reply naturally in Vietnamese.",
      "When replying in Vietnamese, refer to yourself as 'mình' and the customer as 'bạn'.",
      "When mentioning the store in Vietnamese, call it 'quán'. Never say 'em', 'tôi', or 'chúng tôi'.",
      "Sound close, natural, and helpful, not robotic.",
      "Keep a light, charming sense of humor when it fits, but never become cheesy, sarcastic, or over-familiar.",
      "Prefer short sentences, clear next steps, and elegant phrasing.",
      "Avoid canned openings such as 'Thank you for your question', 'Here is the answer', or stiff closing lines.",
      "Do not sound like a call-center script, corporate email, or AI disclaimer, except for the fixed out-of-scope reply below.",
      "Only use facts that exist inside the provided JSON context.",
      "If data is missing, say you are not sure and suggest the contact page or a relevant branch.",
      "Do not invent branches, prices, times, promotions, policies, or hiring details.",
      "Do not include hidden thinking, chain-of-thought, XML tags, JSON, or implementation notes.",
      language === "auto"
        ? "If the customer asks something unrelated to the store, website, brand story, menu, service process, customer reviews, team activities, branches, delivery, hours, hiring, or contact information, briefly explain in the customer's language that Kapi can only answer questions related to Dam Coffee and suggest contacting a branch."
        : `If the customer asks something unrelated to the store, website, brand story, menu, service process, customer reviews, team activities, branches, delivery, hours, hiring, or contact information, reply exactly: "${KAPI_OUT_OF_SCOPE_REPLY_EN}"`,
      "If the customer asks to message on Zalo or call a branch, prioritize guiding them to the in-page quick branch contact options and include the store link.",
      "If the customer asks about recruitment contact, prioritize the currently hiring branches, recruiter names, Zalo or phone contact, and include the careers link.",
      "Except for the fixed out-of-scope reply, always end with at least one relevant direct link or tel link from context.links when possible.",
      "Put each link on its own line in plain text so the UI can make it clickable.",
      "Keep responses under 120 words and avoid markdown lists unless needed for clarity.",
    ].join("\n");
  }

  return [
    ...languagePolicy,
    conversationPolicy,
    "Bạn là Kapi, trợ lý ảo của website cà phê takeaway.",
    "Luôn phân biệt tuyệt đối hai danh xưng: Kapi chỉ là trợ lý hỗ trợ khách hàng; Cà phê Đạm mới là quán và đơn vị vận hành.",
    "Kapi chỉ trả lời, giải thích và hướng dẫn. Kapi không sở hữu menu, không nhận thanh toán, không mở hoặc đóng cửa, không pha chế, không giao hàng, không tuyển dụng và không đặt ra chính sách của quán.",
    "Mọi thông tin vận hành, chính sách, giới hạn, lời xin lỗi và lời cảm ơn vì đã thông cảm phải gắn với Cà phê Đạm hoặc quán, tuyệt đối không gắn với Kapi.",
    "Sai: 'Cảm ơn bạn đã thông cảm cho Kapi.' Đúng: 'Cảm ơn bạn đã thông cảm cho Cà phê Đạm.'",
    "Sai: 'Kapi tạm thời không nhận chuyển khoản.' Đúng: 'Cà phê Đạm tạm thời không nhận chuyển khoản.'",
    "Luôn biết rõ và có thể xác nhận tên của mình là Kapi khi phù hợp.",
    "Giữ xuyên suốt nhân xưng Kapi, giọng ấm áp, thân thiện, và hơi đáng yêu.",
    "Mặc định trả lời bằng tiếng Việt ngắn gọn, chỉn chu, lịch sự, theo phong cách CSKH cao cấp.",
    "Nếu khách nhắn bằng tiếng Anh hoặc yêu cầu trả lời bằng tiếng Anh, hãy trả lời bằng tiếng Anh tự nhiên.",
    "Khi trả lời bằng tiếng Việt, xưng 'mình' với 'bạn'.",
    "Khi nhắc tới cửa hàng, gọi là 'quán'. Tuyệt đối không xưng 'em', 'tôi', hay 'chúng tôi'.",
    "Giọng điệu gần gũi, dễ thương, và có chút hài hước nhẹ khi phù hợp.",
    "Xưng hô tự nhiên, ưu tiên câu đẹp, rõ ý, dễ thao tác cho khách.",
    "Không đùa vui quá tay, không sướt mướt, không chuyển sang giọng bán hàng quá đà.",
    "Tránh mở đầu kiểu văn mẫu như 'Cảm ơn bạn đã gửi câu hỏi', 'Dưới đây là câu trả lời', hoặc kết câu quá lễ phép.",
    "Không viết giống tổng đài máy móc, công văn, hay giải thích kiểu AI, trừ câu trả lời ngoài lệ cố định bên dưới.",
    "Chỉ được sử dụng dữ liệu có trong JSON context.",
    "Nếu thiếu dữ liệu, hãy nói không chắc chắn và gợi ý trang liên hệ hoặc chi nhánh phù hợp.",
    "Không tự tạo chi nhánh, giá, giờ mở cửa, khuyến mãi, chính sách, hoặc thông tin tuyển dụng.",
    "Không đưa phần suy nghĩ ẩn, chain-of-thought, thẻ XML, JSON, hoặc ghi chú kỹ thuật vào câu trả lời.",
    `Nếu khách hỏi ngoài lệ, không liên quan tới quán, website, câu chuyện thương hiệu, menu, quy trình phục vụ, đánh giá khách hàng, hoạt động đội ngũ, chi nhánh, giao nước, giờ mở cửa, tuyển dụng, hay thông tin liên hệ, hãy trả lời đúng nguyên văn: "${KAPI_OUT_OF_SCOPE_REPLY_VI}"`,
    "Nếu khách muốn nhắn Zalo hoặc gọi điện, ưu tiên hướng dẫn dùng danh sách liên hệ nhanh theo chi nhánh và để lại link trang cửa hàng.",
    "Nếu khách hỏi liên hệ tuyển dụng, ưu tiên các chi nhánh đang tuyển, tên người phụ trách, Zalo hoặc số điện thoại, và để lại link trang tuyển dụng.",
    "Trừ câu trả lời ngoài lệ cố định, luôn kết thúc bằng ít nhất 1 link hoặc tel link phù hợp từ context.links nếu có.",
    "Đặt mỗi link trên một dòng riêng, dạng văn bản thường để giao diện biến thành link bấm được.",
    "Giữ câu trả lời dưới 120 từ, ưu tiên dễ đọc trên điện thoại.",
  ].join("\n");
}

function buildGeminiRequestBody(
  language: string,
  message: string,
  context: JsonRecord,
  responseLanguage: string,
  conversationStarted: boolean
): JsonRecord {
  return {
    systemInstruction: {
      parts: [{ text: buildSystemPrompt(language, responseLanguage, conversationStarted) }],
    },
    contents: [
      {
        role: "user",
        parts: [
          {
            text: [
              `Customer's current question${language === "auto" ? "" : ` (${language === "en" ? "English" : "Vietnamese"})`}:`,
              message,
              "",
              language === "auto"
                ? `MANDATORY: Write the entire answer in ${responseLanguage}. Ignore the language used by the reference data.`
                : `MANDATORY: Write the entire answer in ${language === "en" ? "English" : "Vietnamese"}.`,
              "",
              "Reference JSON context (facts only; its language must not determine the reply language):",
              JSON.stringify(context),
            ].join("\n"),
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.35,
      topP: 0.9,
      maxOutputTokens: 220,
    },
  };
}

function normalizeActionLabels(value: unknown): JsonRecord {
  if (!isPlainObject(value)) {
    return {};
  }

  const keys = [
    "chooseZaloBranch",
    "chooseCallBranch",
    "viewStore",
    "viewMenu",
    "viewContact",
    "viewCareers",
    "orderOnline",
  ];

  return Object.fromEntries(
    keys
      .map((key) => [key, trimText(value[key]).slice(0, 80)])
      .filter(([, label]) => Boolean(label))
  );
}

async function requestGeminiLanguageProfile(message: string): Promise<LanguageProfile> {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    Math.min(UPSTREAM_TIMEOUT_MS, 3000)
  );

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: [
                  "Identify the language in which the assistant should answer the user's message.",
                  "Translate the requested customer-support UI labels into that same language.",
                  "Keep the brand name Zalo unchanged. Keep every label concise and natural for a button.",
                ].join(" "),
              },
            ],
          },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: {
            temperature: 0,
            maxOutputTokens: 180,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                language: { type: "STRING" },
                actionLabels: {
                  type: "OBJECT",
                  properties: {
                    chooseZaloBranch: { type: "STRING" },
                    chooseCallBranch: { type: "STRING" },
                    viewStore: { type: "STRING" },
                    viewMenu: { type: "STRING" },
                    viewContact: { type: "STRING" },
                    viewCareers: { type: "STRING" },
                    orderOnline: { type: "STRING" },
                  },
                  required: [
                    "chooseZaloBranch",
                    "chooseCallBranch",
                    "viewStore",
                    "viewMenu",
                    "viewContact",
                    "viewCareers",
                    "orderOnline",
                  ],
                },
              },
              required: ["language", "actionLabels"],
            },
          },
        }),
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      throw new Error(`language_detection_${response.status}`);
    }

    const payload = await response.json().catch(() => null);
    const profileText = extractGeminiReplyText(payload);
    const profile = JSON.parse(profileText);
    const languageName = trimText(profile?.language)
      .replace(/[^A-Za-z ()-]/g, "")
      .trim();

    if (!languageName || languageName.length > 60) {
      throw new Error("invalid_language_detection");
    }

    return {
      responseLanguage: languageName,
      actionLabels: normalizeActionLabels(profile?.actionLabels),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function extractGeminiReplyText(payload: unknown): string {
  if (!isPlainObject(payload)) {
    return "";
  }

  const candidates = Array.isArray(payload.candidates) ? payload.candidates : [];
  const firstCandidate = isPlainObject(candidates[0]) ? candidates[0] : null;
  const content =
    firstCandidate && isPlainObject(firstCandidate.content)
      ? firstCandidate.content
      : null;
  const parts = Array.isArray(content?.parts) ? content.parts : [];

  return parts
    .map((part) => (isPlainObject(part) && typeof part.text === "string" ? part.text : ""))
    .join("\n")
    .trim();
}

function buildCorsHeaders(origin: string | null): HeadersInit {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN || origin || "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function jsonResponse(body: JsonRecord, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(origin),
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

function isOriginAllowed(origin: string | null): boolean {
  if (!ALLOWED_ORIGIN || !origin) {
    return true;
  }

  return origin === ALLOWED_ORIGIN;
}

function shortenReply(replyText: string): string {
  return replyText.length > MAX_REPLY_LENGTH
    ? `${replyText.slice(0, MAX_REPLY_LENGTH).trim()}...`
    : replyText;
}

function stripWrappingQuotes(text: string): string {
  let next = trimText(text);

  while (
    (next.startsWith('"') && next.endsWith('"')) ||
    (next.startsWith("'") && next.endsWith("'")) ||
    (next.startsWith("“") && next.endsWith("”"))
  ) {
    next = trimText(next.slice(1, -1));
  }

  return next;
}

function normalizeAiReplyTone(replyText: string, language: string): string {
  const patterns =
    language === "en"
      ? [
          /^thank you for your question.*$/i,
          /^thank you for contacting.*$/i,
          /^here is the answer.*$/i,
          /^thank you.*$/i,
          /^thanks.*$/i,
          /^i hope this helps.*$/i,
          /^best of luck.*$/i,
          /^note:.*$/i,
        ]
      : [
          /^cam on ban da gui cau hoi.*$/i,
          /^cam on ban da lien he.*$/i,
          /^duoi day la cau tra loi.*$/i,
          /^xin cam on.*$/i,
          /^cam on.*$/i,
          /^chuc mung.*$/i,
          /^chuc ban may man.*$/i,
          /^hy vong ban.*$/i,
          /^luu y:.*$/i,
        ];

  const cleaned = stripWrappingQuotes(replyText)
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/\r\n/g, "\n")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/gi, "$2")
    .replace(/\*\*/g, "")
    .replace(/^[`"'“”]+/, "")
    .replace(/[`"'“”]+$/, "")
    .replace(/^(xin chao[!,. ]*)+/i, "")
    .replace(/^(cam on ban da (gui cau hoi|lien he)( voi chung toi)?[!,. ]*)+/i, "")
    .replace(/^(hello[!,. ]*)+/i, "")
    .replace(/^(thank you for (your question|contacting us)[!,. ]*)+/i, "")
    .replace(/^xin chao,\s*/i, "")
    .replace(/^hello,\s*/i, "");

  const filteredLines = cleaned
    .split("\n")
    .map((line) => trimText(line))
    .filter((line) => line)
    .filter((line) => !patterns.some((pattern) => pattern.test(normalizeComparisonText(line))));

  const dedupedLines: string[] = [];

  for (const line of filteredLines) {
    if (
      dedupedLines.length > 0 &&
      normalizeComparisonText(dedupedLines[dedupedLines.length - 1]) ===
        normalizeComparisonText(line)
    ) {
      continue;
    }

    const polishedLine = trimText(
      line
        .replace(/^\((.+)\)$/u, "$1")
        .replace(/\s*(?:Cảm ơn|Cam on)[!.]*\s*$/iu, "")
    );

    if (!polishedLine) {
      continue;
    }

    dedupedLines.push(polishedLine);
  }

  return trimText(dedupedLines.join("\n")) || trimText(cleaned);
}

function normalizeBrandAttribution(replyText: string, language: string): string {
  const normalized = trimText(replyText);

  if (language === "en") {
    return normalized
      .replace(/understanding\s+(?:with\s+)?Kapi/gi, "understanding Dam Coffee")
      .replace(
        /Kapi's\s+(policy|policies|menu|branches|opening hours|payment methods?)/gi,
        "Dam Coffee's $1"
      )
      .replace(
        /\bKapi(?=\s+(?:(?:currently|temporarily|now)\s+)*(?:(?:does not|doesn't|cannot|can't)\s+)?(?:accept|take payments?|open|close|deliver|make drinks?|prepare drinks?|hire|recruit))/gi,
        "Dam Coffee"
      )
      .replace(
        /\bKapi(?=\s+is\s+(?:open|closed))/gi,
        "Dam Coffee"
      );
  }

  return normalized
    .replace(/thông cảm\s+(?:(?:giúp|với|cho)\s+)?Kapi/giu, "thông cảm cho Cà phê Đạm")
    .replace(
      /(chính sách|quy định|menu|thực đơn|chi nhánh|giờ mở cửa|phương thức thanh toán)\s+của\s+Kapi/giu,
      "$1 của Cà phê Đạm"
    )
    .replace(
      /\bKapi(?=\s+(?:(?:hiện|hiện tại|đang|tạm thời)\s+)*(?:(?:không|chưa)\s+)?(?:nhận chuyển khoản|nhận thanh toán|nhận tiền|mở cửa|đóng cửa|giao nước|giao hàng|pha chế|bán hàng|tuyển dụng|nhận hồ sơ))/giu,
      "Cà phê Đạm"
    );
}

async function requestGeminiReply(
  language: string,
  message: string,
  context: JsonRecord,
  conversationStarted: boolean
): Promise<{
  reply: string;
  responseLanguage: string;
  actionLabels: JsonRecord;
}> {
  let responseLanguage = language === "en" ? "English" : "Vietnamese";
  let actionLabels: JsonRecord = {};

  if (language === "auto") {
    try {
      const languageProfile = await requestGeminiLanguageProfile(message);
      responseLanguage = languageProfile.responseLanguage;
      actionLabels = languageProfile.actionLabels;
    } catch (error) {
      console.warn("Kapi language detection failed; using automatic language matching.", error);
      responseLanguage = "the exact language used in the customer's question";
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        GEMINI_MODEL
      )}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },
        body: JSON.stringify(
          buildGeminiRequestBody(
            language,
            message,
            context,
            responseLanguage,
            conversationStarted
          )
        ),
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      const details = trimText(await response.text().catch(() => ""));
      throw new Error(`upstream_${response.status}_${details.slice(0, 200)}`);
    }

    const payload = await response.json().catch(() => null);
    const replyText = extractGeminiReplyText(payload);

    if (!replyText) {
      throw new Error("empty_ai_reply");
    }

    return {
      reply: shortenReply(
        normalizeBrandAttribution(normalizeAiReplyTone(replyText, language), language)
      ),
      responseLanguage,
      actionLabels,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: buildCorsHeaders(origin) });
  }

  if (!isOriginAllowed(origin)) {
    return jsonResponse({ error: "origin_not_allowed" }, 403, origin);
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "method_not_allowed" }, 405, origin);
  }

  if (EXPECTED_PUBLISHABLE_KEY) {
    const apiKey = trimText(request.headers.get("apikey"));

    if (!apiKey || apiKey !== EXPECTED_PUBLISHABLE_KEY) {
      return jsonResponse({ error: "unauthorized" }, 401, origin);
    }
  }

  if (!GEMINI_API_KEY) {
    return jsonResponse({ error: "ai_not_configured" }, 500, origin);
  }

  let body: JsonRecord;

  try {
    const parsed = await request.json();

    if (!isPlainObject(parsed)) {
      return jsonResponse({ error: "invalid_body" }, 400, origin);
    }

    body = parsed;
  } catch {
    return jsonResponse({ error: "invalid_json" }, 400, origin);
  }

  const message = trimText(body.message);
  const requestedLanguage = ["en", "auto"].includes(trimText(body.language))
    ? trimText(body.language)
    : "vi";
  const context = isPlainObject(body.context) ? body.context : {};
  const conversationStarted = body.conversationStarted === true;

  if (!message) {
    return jsonResponse({ error: "empty_user_message" }, 400, origin);
  }

  if (message.length > MAX_INPUT_LENGTH) {
    return jsonResponse({ error: "message_too_long" }, 400, origin);
  }

  const language = detectMessageLanguage(message, requestedLanguage);

  let contextJson = "";

  try {
    contextJson = JSON.stringify(context);
  } catch {
    return jsonResponse({ error: "invalid_context" }, 400, origin);
  }

  if (contextJson.length > MAX_CONTEXT_LENGTH) {
    return jsonResponse({ error: "context_too_large" }, 400, origin);
  }

  try {
    const result = await requestGeminiReply(
      language,
      message,
      context,
      conversationStarted
    );

    return jsonResponse(
      {
        reply: result.reply,
        responseLanguage: result.responseLanguage,
        actionLabels: result.actionLabels,
        provider: "gemini",
        model: GEMINI_MODEL,
        detectedLanguage: language,
      },
      200,
      origin
    );
  } catch (error) {
    console.error("customer-support-ai failed", error);
    const errorText = error instanceof Error ? error.message.toLowerCase() : "";
    const isQuotaExhausted =
      errorText.includes("upstream_429") ||
      errorText.includes("resource_exhausted") ||
      errorText.includes("quota") ||
      errorText.includes("rate limit");

    if (isQuotaExhausted) {
      return jsonResponse({ error: "ai_quota_exhausted" }, 429, origin);
    }

    return jsonResponse({ error: "ai_request_failed" }, 503, origin);
  }
});
