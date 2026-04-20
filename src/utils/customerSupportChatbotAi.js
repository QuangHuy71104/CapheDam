const OPENAI_API_BASE_URL =
  import.meta.env.VITE_AI_API_BASE_URL?.trim() || "https://api.openai.com/v1";
const OPENAI_API_KEY = import.meta.env.VITE_AI_API_KEY?.trim() || "";
const OPENAI_MODEL = import.meta.env.VITE_AI_MODEL?.trim() || "gpt-4o-mini";

const timeoutFromEnv = Number.parseInt(import.meta.env.VITE_AI_REQUEST_TIMEOUT_MS ?? "6500", 10);
const AI_REQUEST_TIMEOUT_MS =
  Number.isFinite(timeoutFromEnv) && timeoutFromEnv > 0 ? timeoutFromEnv : 6500;

const MAX_MENU_ITEMS = 10;
const MAX_BRANCHES = 6;
const MAX_FAQ_ITEMS = 3;
const MAX_REPLY_LENGTH = 1200;

function trimText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function sanitizeUrl(value) {
  return trimText(value).replace(/\/+$/, "");
}

function limitList(list, max, projector) {
  if (!Array.isArray(list)) {
    return [];
  }

  return list.slice(0, max).map(projector);
}

function buildKnowledgeContext({ content, storeContent, storeStatus }) {
  return {
    brandName: trimText(content?.brand?.name),
    languageHint: trimText(content?.ui?.vietnamese) || "Vietnamese",
    header: {
      hours: trimText(storeStatus?.hours || content?.header?.availabilityHours),
      status: storeStatus?.isOpen
        ? trimText(content?.header?.statusOpen)
        : trimText(content?.header?.statusClosed),
    },
    hotline: {
      label: trimText(storeContent?.hotlineLabel),
      phone: trimText(storeContent?.hotlinePhone),
    },
    menuItems: limitList(content?.menu?.items, MAX_MENU_ITEMS, (item) => ({
      name: trimText(item?.name),
      price: trimText(item?.price),
      tag: trimText(item?.tag),
      desc: trimText(item?.desc),
    })),
    branches: limitList(storeContent?.branches, MAX_BRANCHES, (branch) => ({
      name: trimText(branch?.name),
      address: trimText(branch?.address),
      area: trimText(branch?.area),
      locality: trimText(branch?.locality),
      phone: trimText(branch?.contactPhone),
    })),
    faq: limitList(content?.faq?.items, MAX_FAQ_ITEMS, (item) => ({
      question: trimText(item?.question),
      answer: trimText(item?.answer),
    })),
    delivery: {
      title: trimText(content?.menu?.deliveryNotice?.title),
      description: trimText(content?.menu?.deliveryNotice?.description),
      contactHint: trimText(content?.menu?.deliveryNotice?.contactHint),
    },
  };
}

function buildSystemPrompt(language) {
  const shouldUseEnglish = language === "en";

  if (shouldUseEnglish) {
    return [
      "You are a customer support assistant for a takeaway coffee shop website.",
      "Answer in concise, friendly English.",
      "Only use facts that exist inside the provided JSON context.",
      "If data is missing, say you are not sure and suggest contacting hotline or the contact page.",
      "Do not invent branches, prices, times, or promotions.",
      "Keep responses under 120 words and avoid markdown lists unless needed for clarity.",
    ].join("\n");
  }

  return [
    "Ban la tro ly ho tro khach hang cho website ca phe takeaway.",
    "Tra loi ngan gon, than thien bang tieng Viet.",
    "Chi duoc su dung du lieu co trong JSON context.",
    "Neu thieu du lieu, hay noi khong chac chan va goi y lien he hotline hoac trang lien he.",
    "Khong tu tao chi nhanh, gia, gio mo cua, hoac khuyen mai.",
    "Giu cau tra loi duoi 120 tu, uu tien de doc tren dien thoai.",
  ].join("\n");
}

function extractReplyText(payload) {
  const messageContent = payload?.choices?.[0]?.message?.content;

  if (typeof messageContent === "string") {
    return messageContent.trim();
  }

  if (Array.isArray(messageContent)) {
    return messageContent
      .map((part) => {
        if (typeof part === "string") {
          return part;
        }

        if (part?.type === "text" && typeof part.text === "string") {
          return part.text;
        }

        return "";
      })
      .join("\n")
      .trim();
  }

  return "";
}

function linkAbortSignal(signal) {
  const controller = new AbortController();

  if (!signal) {
    return { controller, cleanup: () => {} };
  }

  if (signal.aborted) {
    controller.abort();
    return { controller, cleanup: () => {} };
  }

  const onAbort = () => controller.abort();
  signal.addEventListener("abort", onAbort, { once: true });

  return {
    controller,
    cleanup: () => signal.removeEventListener("abort", onAbort),
  };
}

export function isCustomerSupportAiConfigured() {
  return Boolean(OPENAI_API_KEY && OPENAI_MODEL && OPENAI_API_BASE_URL);
}

export async function requestCustomerSupportAiReply({
  content,
  language,
  message,
  storeContent,
  storeStatus,
  signal,
}) {
  if (!isCustomerSupportAiConfigured()) {
    throw new Error("ai_not_configured");
  }

  const normalizedMessage = trimText(message);

  if (!normalizedMessage) {
    throw new Error("empty_user_message");
  }

  const { controller, cleanup } = linkAbortSignal(signal);
  const timeoutId = setTimeout(() => controller.abort(), AI_REQUEST_TIMEOUT_MS);
  const endpoint = `${sanitizeUrl(OPENAI_API_BASE_URL)}/chat/completions`;
  const contextPayload = buildKnowledgeContext({ content, storeContent, storeStatus });

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.35,
        max_tokens: 220,
        messages: [
          {
            role: "system",
            content: buildSystemPrompt(language),
          },
          {
            role: "user",
            content: JSON.stringify({
              question: normalizedMessage,
              context: contextPayload,
            }),
          },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      throw new Error(`ai_request_failed_${response.status}_${errorBody.slice(0, 160)}`);
    }

    const payload = await response.json();
    const replyText = extractReplyText(payload);

    if (!replyText) {
      throw new Error("empty_ai_reply");
    }

    return replyText.length > MAX_REPLY_LENGTH
      ? `${replyText.slice(0, MAX_REPLY_LENGTH).trim()}...`
      : replyText;
  } finally {
    cleanup();
    clearTimeout(timeoutId);
  }
}
