const KAPI_OUT_OF_SCOPE_REPLY_VI =
  "Mình chưa được đào tạo để trả lời những câu hỏi như thế này, bạn vui lòng liên hệ lại nhân viên của chi nhánh bạn muốn liên hệ để được giải đáp cụ thể hơn.";
const KAPI_OUT_OF_SCOPE_REPLY_EN =
  "I have not been trained to answer questions like that yet. Please contact the staff of the branch you want to reach for more specific support.";
const KAPI_NOTICE_VI =
  "Kapi hỗ trợ tự động khi quán đóng. Câu trả lời chỉ để tham khảo; cần hỗ trợ chính xác, bạn liên hệ chi nhánh khi quán mở nhé.";
const KAPI_NOTICE_EN =
  "Kapi gives automated support while the store is closed. Replies are for reference; for exact help, contact a branch when the store opens.";

const CHATBOT_COPY = {
  vi: {
    toggleLabel: "Kapi hỗ trợ",
    openLabel: "Mở Kapi hỗ trợ khách hàng",
    closeLabel: "Thu gọn chatbot",
    resetLabel: "Làm mới hội thoại",
    title: "Kapi hỗ trợ khách hàng",
    subtitle: "",
    badge: "",
    note: KAPI_NOTICE_VI,
    inputPlaceholder: "Hỏi về menu, chi nhánh, giờ mở cửa",
    sendLabel: "Gửi",
    typingLabel: "Kapi đang soạn trả lời",
    aiUnavailable:
      "Kapi đang bận xíu hoặc phản hồi hơi chậm. Bạn thử gửi lại sau vài giây nhé.",
    statusOpen: "đang mở",
    statusClosed: "đã đóng",
    phoneLabel: "Số liên hệ",
    questions: {
      hours: "Giờ mở cửa như thế nào?",
      branch: "Chi nhánh nào gần tôi?",
      menu: "Gợi ý vài món nổi bật",
      delivery: "Quán có giao nước không?",
      jobs: "Quán có tuyển dụng không?",
    },
    intro: ({ brandName }) =>
      [
        `Mình là Kapi của ${brandName}.`,
        "Bạn cần menu, chi nhánh, giao nước, tuyển dụng hay cách liên hệ quán thì cứ nhắn Kapi, mình hỗ trợ gọn xinh ngay.",
      ].join("\n"),
    openingPrompt:
      "Bạn đang cần xem menu, tìm chi nhánh, hỏi giao nước hay liên hệ quán? Cứ gửi câu hỏi bên dưới nhé.",
    continueConversation:
      "Mình vẫn ở đây. Bạn cứ gửi nội dung cần hỗ trợ, mình trả lời thẳng vào việc nhé.",
    hours: ({ brandName, storeStatus, header }) =>
      [
        `${brandName} mở cửa mỗi ngày ${header.availabilityHours}.`,
        `Trạng thái hiện tại: ${storeStatus.isOpen ? header.statusOpen : header.statusClosed}.`,
        "Nếu bạn muốn đi nhanh, Kapi mở menu hoặc chỉ đúng chi nhánh hợp gu ngay.",
      ].join("\n"),
    menuShowcaseLead: "Kapi gửi bạn vài món khách hỏi nhiều, toàn gương mặt sáng giá:",
    menuItem: (item) =>
      [
        `${item.name} hiện có giá ${item.price}.`,
        item.desc,
        item.note ? `Gợi ý nhanh: ${item.note}.` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    menuAmbiguousLead: "Kapi thấy bạn đang hỏi nhóm món khá giống nhau, để mình tách gọn ra nhé:",
    menuFooter:
      "Bạn chỉ cần báo mức đường và đá khi gọi là quầy pha đúng gu rất nhanh.",
    branchLead: (count) =>
      `Hiện hệ thống có ${count} chi nhánh. Kapi gửi bạn vài lựa chọn gọn đẹp bên dưới nhé:`,
    branchSpecific: (branch, phoneLabel) =>
      [
        `${branch.name}`,
        branch.address,
        branch.contactPhone ? `${phoneLabel}: ${branch.contactPhone}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    branchMatchedLead: "Kapi thấy bạn đang nhắc tới các chi nhánh này:",
    delivery: ({ deliveryNotice, branch, orderGuide, orderExample }) =>
      [
        deliveryNotice.title,
        branch?.contactPhone
          ? `Nếu bạn hỏi ${branch.name}, gọi ${branch.contactPhone} là chốt nhanh được khu vực giao và thời gian nhận đơn.`
          : deliveryNotice.description,
        deliveryNotice.contactHint,
        ...(Array.isArray(orderGuide) ? orderGuide : []),
        orderExample,
      ].filter(Boolean).join("\n"),
    takeaway: (answer) => answer,
    customize: (answer) => answer,
    payment: (paymentPolicy) => paymentPolicy,
    icedTeaPolicy: ({ purchasePolicy, containerPolicy }) =>
      [purchasePolicy, containerPolicy].filter(Boolean).join("\n"),
    cornMilkPolicy: ({ packaging, cupPolicy }) =>
      [packaging, cupPolicy].filter(Boolean).join("\n"),
    contact: ({ contactTitle }) =>
      [
        `Nếu bạn cần phản hồi, hợp tác hoặc muốn quán gọi lại, mục "${contactTitle}" là đường đi gọn nhất, Kapi chỉ đúng chỗ cho bạn ngay.`,
      ].join("\n"),
    form: (contactDescription) =>
      [
        contactDescription,
        "Bạn để lại họ tên, số điện thoại và lời nhắn rõ một chút, Kapi sẽ giúp chuyển đúng luồng để quán xử lý nhanh.",
      ].join("\n"),
    jobs: ({ careers }) =>
      [
        careers.title,
        careers.spotlightText,
        "Nếu bạn muốn đi thẳng vào người phụ trách, Kapi mở sẵn Zalo hoặc số gọi ngay bên dưới cho bạn.",
      ].join("\n"),
    fallback: KAPI_OUT_OF_SCOPE_REPLY_VI,
    actions: {
      viewMenu: "Xem menu",
      viewStore: "Xem cửa hàng",
      viewContact: "Trang liên hệ",
      viewJobs: "Xem tuyển dụng",
      openZaloPicker: "Chọn chi nhánh Zalo",
      openCallPicker: "Chọn chi nhánh để gọi",
      openRecruitmentZaloPicker: "Zalo tuyển dụng",
      openRecruitmentCallPicker: "Gọi tuyển dụng",
      orderShopee: "Đặt qua Shopee Food",
    },
  },
  en: {
    toggleLabel: "Chat with Kapi",
    openLabel: "Open Kapi customer support chat",
    closeLabel: "Minimize chatbot",
    resetLabel: "Reset conversation",
    title: "Kapi Customer Support",
    subtitle: "",
    badge: "",
    note: KAPI_NOTICE_EN,
    inputPlaceholder: "Ask about menu, branches, opening hours",
    sendLabel: "Send",
    typingLabel: "Kapi is drafting a reply",
    aiUnavailable:
      "Kapi is a little busy or replying slowly. Please try again in a few seconds.",
    statusOpen: "open now",
    statusClosed: "closed now",
    phoneLabel: "Phone",
    questions: {
      hours: "What are your opening hours?",
      branch: "Which branch should I visit?",
      menu: "Show me some popular drinks",
      delivery: "Do you offer delivery?",
      jobs: "Are you hiring?",
    },
    intro: ({ brandName }) =>
      [
        `Hi, I am Kapi for ${brandName}.`,
        "Ask me about the menu, branches, delivery, hiring, or the fastest way to reach the team. I will keep it cute, clear, and helpful.",
      ].join("\n"),
    openingPrompt:
      "Need the menu, a nearby branch, delivery details, or a way to contact the shop? Send your question below.",
    continueConversation:
      "I am still here. Send what you need help with and I will get straight to it.",
    hours: ({ brandName, storeStatus, header }) =>
      [
        `${brandName} is open daily from ${header.availabilityHours}.`,
        `Current status: ${storeStatus.isOpen ? header.statusOpen : header.statusClosed}.`,
        "If you want the fast lane, Kapi can open the menu or point you to the right branch next.",
      ].join("\n"),
    menuShowcaseLead: "Kapi picked a few drinks customers ask for often. Quiet standouts, really:",
    menuItem: (item) =>
      [
        `${item.name} is currently ${item.price}.`,
        item.desc,
        item.note ? `Quick note: ${item.note}.` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    menuAmbiguousLead: "Kapi thinks you mean a few similar drinks, so let me separate them cleanly:",
    menuFooter: "Sweetness and ice can be adjusted when ordering.",
    branchLead: (count) =>
      `There are currently ${count} branches in the system. Kapi can share a few quick options:`,
    branchSpecific: (branch, phoneLabel) =>
      [
        `${branch.name}`,
        branch.address,
        branch.contactPhone ? `${phoneLabel}: ${branch.contactPhone}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    branchMatchedLead: "Kapi thinks you are referring to these branches:",
    delivery: ({ deliveryNotice, branch, orderGuide, orderExample }) =>
      [
        deliveryNotice.title,
        branch?.contactPhone
          ? `If you mean ${branch.name}, calling ${branch.contactPhone} is the quickest way to confirm delivery coverage and timing.`
          : deliveryNotice.description,
        deliveryNotice.contactHint,
        ...(Array.isArray(orderGuide) ? orderGuide : []),
        orderExample,
      ].filter(Boolean).join("\n"),
    takeaway: (answer) => answer,
    customize: (answer) => answer,
    payment: (paymentPolicy) => paymentPolicy,
    icedTeaPolicy: ({ purchasePolicy, containerPolicy }) =>
      [purchasePolicy, containerPolicy].filter(Boolean).join("\n"),
    cornMilkPolicy: ({ packaging, cupPolicy }) =>
      [packaging, cupPolicy].filter(Boolean).join("\n"),
    contact: ({ contactTitle }) =>
      [
        `If you want to leave feedback, discuss a partnership, or ask the team to call you back, the "${contactTitle}" page is the cleanest path and Kapi can guide you there fast.`,
      ].join("\n"),
    form: (contactDescription) =>
      [
        contactDescription,
        "Leave your name, phone number, and a clear message. Kapi will help route it quickly without guesswork.",
      ].join("\n"),
    jobs: ({ careers }) =>
      [
        careers.title,
        careers.spotlightText,
        "If you want the direct route, Kapi can open the recruiter contact options right below.",
      ].join("\n"),
    fallback: KAPI_OUT_OF_SCOPE_REPLY_EN,
    actions: {
      viewMenu: "View menu",
      viewStore: "View stores",
      viewContact: "Contact page",
      viewJobs: "View careers",
      openZaloPicker: "Choose Zalo branch",
      openCallPicker: "Choose branch to call",
      openRecruitmentZaloPicker: "Recruitment Zalo",
      openRecruitmentCallPicker: "Recruitment call",
      orderShopee: "Order on Shopee Food",
    },
  },
};

const ZALO_CONTACT_KEYWORDS = ["zalo", "nhan tin", "message", "chat"];
const CALL_CONTACT_KEYWORDS = [
  "goi",
  "call",
  "phone",
  "sdt",
  "so dien thoai",
];
const ICED_TEA_POLICY_KEYWORDS = ["tra da", "iced tea"];
const CORN_MILK_KEYWORDS = ["sua bap", "corn milk"];
const CORN_MILK_POLICY_DETAIL_KEYWORDS = [
  "chai",
  "bottle",
  "ly",
  "cup",
  "size",
  "dung",
  "container",
  "cai tay",
  "cai ly",
  "xin ly",
  "them ly",
];

const INTENT_KEYWORDS = {
  greeting: [
    "xin chao",
    "chao",
    "hello",
    "hi",
    "alo",
  ],
  hours: [
    "gio mo cua",
    "gio dong cua",
    "mo cua",
    "dong cua",
    "may gio",
    "opening",
    "open now",
    "closed now",
    "hours",
    "working time",
  ],
  branch: [
    "chi nhanh",
    "cua hang",
    "dia chi",
    "branch",
    "store",
    "address",
    "map",
    "maps",
    "gan toi",
    "gan nhat",
    "near me",
    "nearest",
  ],
  menu: [
    "menu",
    "thuc don",
    "gia",
    "gia tien",
    "bao nhieu",
    "gia bao nhieu",
    "bao nhieu tien",
    "drink",
    "drinks",
    "coffee",
    "tea",
    "mon nao",
    "price",
  ],
  delivery: [
    "giao nuoc",
    "giao hang",
    "giao",
    "delivery",
    "ship",
    "shopee",
    "order",
    "dat mon",
    "dat nuoc",
    "dat giao nuoc",
    "goi nuoc",
  ],
  takeaway: [
    "ngoi lai",
    "cho ngoi",
    "takeaway",
    "mang ve",
    "dine in",
    "seating",
  ],
  customize: [
    "duong",
    "sweetness",
    "ice",
    "it da",
    "it duong",
    "adjust",
    "customize",
  ],
  payment: [
    "chuyen khoan",
    "tien mat",
    "thanh toan",
    "quet ma",
    "ma qr",
    "bank transfer",
    "bank transfers",
    "cash",
    "payment",
    "pay",
    "transfer",
    "transfers",
  ],
  contact: [
    "lien he",
    "so dien thoai",
    "sdt",
    "dien thoai",
    "phone",
    "call",
    "zalo",
    "contact",
  ],
  form: [
    "phan hoi",
    "gop y",
    "feedback",
    "hop tac",
    "partnership",
    "complaint",
    "email",
    "message",
  ],
  jobs: [
    "tuyen dung",
    "viec lam",
    "part time",
    "full time",
    "part-time",
    "full-time",
    "recruitment",
    "career",
    "careers",
    "job",
    "apply",
  ],
};

const TOKEN_STOP_WORDS = new Set([
  "a",
  "an",
  "about",
  "and",
  "are",
  "ban",
  "bao",
  "be",
  "can",
  "cho",
  "co",
  "cua",
  "do",
  "for",
  "gia",
  "gi",
  "giúp",
  "giup",
  "how",
  "i",
  "is",
  "la",
  "me",
  "muon",
  "nao",
  "nhieu",
  "o",
  "please",
  "quan",
  "shop",
  "store",
  "the",
  "to",
  "toi",
  "ve",
  "what",
  "which",
  "with",
]);

const REPLY_RESOLUTION_MATCHED = "matched";
const REPLY_RESOLUTION_FALLBACK = "fallback";
const ENGLISH_LANGUAGE_TOKENS = new Set([
  "accept",
  "address",
  "available",
  "bank",
  "branch",
  "can",
  "cash",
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
  "hiring",
  "hours",
  "how",
  "is",
  "job",
  "location",
  "menu",
  "milk",
  "near",
  "open",
  "pay",
  "payment",
  "please",
  "price",
  "see",
  "store",
  "thanks",
  "time",
  "transfer",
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
  "bap",
  "ca",
  "chuyen",
  "co",
  "cua",
  "dia",
  "dong",
  "duoc",
  "giao",
  "gia",
  "gio",
  "khong",
  "may",
  "mat",
  "mo",
  "nhanh",
  "nhieu",
  "nuoc",
  "phe",
  "quan",
  "sua",
  "thanh",
  "tien",
  "tuyen",
]);
const STRONG_ENGLISH_LANGUAGE_TOKENS = new Set([
  "address",
  "cash",
  "delivery",
  "hello",
  "hiring",
  "hours",
  "payment",
  "please",
  "price",
  "thanks",
  "transfer",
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

function normalizeText(value = "") {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectCustomerSupportLanguage(message, fallbackLanguage = "vi") {
  const rawMessage = String(message ?? "").trim();
  const normalizedFallback = fallbackLanguage === "en" ? "en" : "vi";

  if (!rawMessage) {
    return normalizedFallback;
  }

  const tokens = normalizeText(rawMessage).split(" ").filter(Boolean);
  const englishScore = tokens.reduce(
    (score, token) => score + (ENGLISH_LANGUAGE_TOKENS.has(token) ? 1 : 0),
    0
  );
  const vietnameseScore = tokens.reduce(
    (score, token) => score + (VIETNAMESE_LANGUAGE_TOKENS.has(token) ? 1 : 0),
    0
  );
  const hasStrongEnglishToken = tokens.some((token) =>
    STRONG_ENGLISH_LANGUAGE_TOKENS.has(token)
  );
  const otherLanguageScore = tokens.reduce(
    (score, token) => score + (OTHER_LANGUAGE_TOKENS.has(token) ? 1 : 0),
    0
  );

  if (/[^\p{Script=Latin}\p{Number}\p{Punctuation}\p{Separator}\p{Emoji_Presentation}]/u.test(rawMessage)) {
    return "auto";
  }

  if (otherLanguageScore > englishScore && otherLanguageScore > vietnameseScore) {
    return "auto";
  }

  if (/[ăâđêôơưĂÂĐÊÔƠƯ]/u.test(rawMessage)) {
    return "vi";
  }

  if (englishScore > vietnameseScore && (englishScore >= 2 || hasStrongEnglishToken)) {
    return "en";
  }

  if (vietnameseScore > englishScore && vietnameseScore >= 2) {
    return "vi";
  }

  if (/\p{Letter}/u.test(rawMessage)) {
    return "auto";
  }

  return normalizedFallback;
}

function tokenizeText(value) {
  return normalizeText(value)
    .split(" ")
    .filter((token) => token && !TOKEN_STOP_WORDS.has(token));
}

function hasKeywordMatch(normalizedText, keyword) {
  const normalizedKeyword = normalizeText(keyword);

  if (!normalizedText || !normalizedKeyword) {
    return false;
  }

  return ` ${normalizedText} `.includes(` ${normalizedKeyword} `);
}

function toListLines(items, formatter) {
  return items.map((item) => `- ${formatter(item)}`).join("\n");
}

function pickShowcaseItems(menuItems) {
  const picks = [];
  const seenTags = new Set();

  for (const item of menuItems) {
    if (seenTags.has(item.tag) && picks.length >= 3) {
      continue;
    }

    picks.push(item);
    seenTags.add(item.tag);

    if (picks.length === 4) {
      break;
    }
  }

  return picks;
}

function createPromptAction(label, prompt) {
  return {
    type: "prompt",
    label,
    prompt,
  };
}

function createRouteAction(label, routeKey) {
  return {
    type: "route",
    label,
    routeKey,
  };
}

function createExternalAction(label, href, external = true) {
  if (!href) {
    return null;
  }

  return {
    type: "link",
    label,
    href,
    external,
  };
}

function createContactPickerAction(label, pickerMode) {
  if (!label || !pickerMode) {
    return null;
  }

  return {
    type: "contactPicker",
    label,
    pickerMode,
  };
}

function createPhoneAction(label, phone) {
  const digits = String(phone ?? "").replace(/[^\d+]/g, "");

  if (!digits) {
    return null;
  }

  return {
    type: "link",
    label,
    href: `tel:${digits}`,
    external: false,
  };
}

function getIntroActions(copy) {
  return [
    createPromptAction(copy.questions.hours, copy.questions.hours),
    createPromptAction(copy.questions.branch, copy.questions.branch),
    createPromptAction(copy.questions.menu, copy.questions.menu),
    createPromptAction(copy.questions.delivery, copy.questions.delivery),
  ];
}

function getOutOfScopeActions(copy) {
  return [
    createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
    createContactPickerAction(copy.actions.openCallPicker, "call"),
    createRouteAction(copy.actions.viewStore, "store"),
  ].filter(Boolean);
}

function getBranchSearchText(branch) {
  return [branch.name, branch.area, branch.locality, branch.address].filter(Boolean).join(" ");
}

function matchesAnyKeyword(normalizedMessage, keywords) {
  return keywords.some((keyword) => hasKeywordMatch(normalizedMessage, keyword));
}

function getHiringBranchNames(careers) {
  return (Array.isArray(careers?.hiringBranches) ? careers.hiringBranches : [])
    .map((branch) => branch?.name)
    .filter(Boolean);
}

function buildQuickBranchContactReply({
  language,
  matchedBranch,
  orderExample,
  orderGuide,
  wantsCall,
  wantsZalo,
}) {
  const channelText =
    wantsCall && wantsZalo
      ? language === "en"
        ? "message on Zalo or call"
        : "nhắn Zalo hoặc gọi điện"
      : wantsZalo
        ? language === "en"
          ? "message on Zalo"
          : "nhắn Zalo"
        : language === "en"
          ? "call directly"
          : "gọi điện trực tiếp";
  const branchText = matchedBranch?.name
    ? language === "en"
      ? `for ${matchedBranch.name}`
      : `cho ${matchedBranch.name}`
    : language === "en"
      ? "for the right branch"
      : "đúng chi nhánh";

  if (language === "en") {
    return [
      `I can help you ${channelText} ${branchText} faster by opening the quick branch picker in the contact rail.`,
      "Tap the matching option below, choose the branch, and you are one clean step away from the store.",
      ...(Array.isArray(orderGuide) ? orderGuide : []),
      orderExample,
    ].filter(Boolean).join("\n");
  }

  return [
    `Dạ, để ${channelText} ${branchText} nhanh hơn, mình mở ngay danh sách chi nhánh trên thanh liên hệ nhanh cho bạn chọn.`,
    "Bạn chỉ cần bấm đúng mục bên dưới, chọn chi nhánh, là có thể liên hệ ngay. Gọn như một chạm thôi ạ.",
    ...(Array.isArray(orderGuide) ? orderGuide : []),
    orderExample,
  ].filter(Boolean).join("\n");
}

function buildRecruitmentContactReply({
  careers,
  language,
}) {
  const branchNames = getHiringBranchNames(careers);
  const branchSummary = branchNames.join(", ");

  if (language === "en") {
    return [
      "If you want to ask about recruitment by Zalo or phone, I will prioritize the branches that are hiring right now.",
      branchSummary
        ? `Current hiring branches: ${branchSummary}.`
        : careers?.hiringBranchesDescription || "The careers page has the current hiring branch list.",
      "Each branch includes the recruiter name, Zalo contact, and phone number. Pick the one you want below and you are straight to the point.",
    ].join("\n");
  }

  return [
    "Dạ, nếu bạn muốn hỏi tuyển dụng qua Zalo hoặc gọi điện, mình sẽ ưu tiên hiện ngay các chi nhánh đang tuyển để bạn chọn nhanh.",
    branchSummary
      ? `Các chi nhánh đang tuyển: ${branchSummary}.`
      : careers?.hiringBranchesDescription ||
        "Trang tuyển dụng đang có danh sách các chi nhánh nhận hồ sơ.",
    "Mỗi chi nhánh đều có người phụ trách, Zalo và số điện thoại. Bạn chọn đúng nơi cần hỏi là tới thẳng người phù hợp, đỡ vòng vo ạ.",
  ].join("\n");
}

function scoreMatch(queryText, queryTokens, candidateText) {
  const normalizedCandidate = normalizeText(candidateText);
  const candidateTokens = tokenizeText(candidateText);
  let score = 0;

  if (queryText && normalizedCandidate.includes(queryText)) {
    score += 6;
  }

  for (const token of queryTokens) {
    if (candidateTokens.includes(token)) {
      score += 1;
    }
  }

  return score;
}

function findBestMenuMatches(message, menuItems) {
  const normalizedMessage = normalizeText(message);
  const queryTokens = tokenizeText(message);

  return menuItems
    .map((item) => ({
      item,
      score:
        scoreMatch(
          normalizedMessage,
          queryTokens,
          [item.name, item.tag, item.desc].filter(Boolean).join(" ")
        ) +
        (normalizedMessage.includes(normalizeText(item.name)) ? 6 : 0),
    }))
    .filter((entry) => entry.score >= 3)
    .sort((left, right) => right.score - left.score);
}

function findBestBranchMatches(message, branches) {
  const normalizedMessage = normalizeText(message);
  const queryTokens = tokenizeText(message);

  return branches
    .map((branch) => ({
      branch,
      score: scoreMatch(normalizedMessage, queryTokens, getBranchSearchText(branch)),
    }))
    .filter((entry) => entry.score >= 3)
    .sort((left, right) => right.score - left.score);
}

function detectIntent(message) {
  const normalizedMessage = normalizeText(message);
  const scoredIntents = Object.entries(INTENT_KEYWORDS).map(([intent, keywords]) => ({
    intent,
    score: keywords.reduce(
      (total, keyword) => total + (hasKeywordMatch(normalizedMessage, keyword) ? 1 : 0),
      0
    ),
  }));

  const bestIntent = scoredIntents.sort((left, right) => right.score - left.score)[0];
  return bestIntent?.score ? bestIntent.intent : null;
}

function createAssistantMessage(
  text,
  actions = [],
  resolution = REPLY_RESOLUTION_MATCHED
) {
  return {
    role: "assistant",
    text,
    actions: actions.filter(Boolean),
    resolution,
  };
}

export function shouldPreferLocalCustomerSupportReply(reply) {
  return reply?.resolution !== REPLY_RESOLUTION_FALLBACK;
}

export function getCustomerSupportChatbotCopy(language) {
  return CHATBOT_COPY[language] ?? CHATBOT_COPY.vi;
}

export function createInitialCustomerSupportMessage({
  language,
}) {
  const copy = getCustomerSupportChatbotCopy(language);

  return createAssistantMessage(copy.openingPrompt, getIntroActions(copy));
}

export function createCustomerSupportReply({
  content,
  language,
  message,
  storeContent,
  storeStatus,
}) {
  const copy = getCustomerSupportChatbotCopy(language);
  const contact = content.contact;
  const menu = content.menu;
  const careers = content.careers;
  const branches = Array.isArray(storeContent.branches) ? storeContent.branches : [];
  const menuMatches = findBestMenuMatches(message, menu.items);
  const branchMatches = findBestBranchMatches(message, branches);
  const matchedBranch = branchMatches[0]?.branch ?? null;
  const detectedIntent = detectIntent(message);
  const normalizedMessage = normalizeText(message);
  const wantsZalo = matchesAnyKeyword(normalizedMessage, ZALO_CONTACT_KEYWORDS);
  const wantsCall = matchesAnyKeyword(normalizedMessage, CALL_CONTACT_KEYWORDS);
  const wantsQuickBranchContact = (wantsZalo || wantsCall) && (matchedBranch || detectedIntent);
  const asksAboutIcedTea = matchesAnyKeyword(
    normalizedMessage,
    ICED_TEA_POLICY_KEYWORDS
  );
  const asksAboutCornMilk = matchesAnyKeyword(
    normalizedMessage,
    CORN_MILK_KEYWORDS
  );
  const asksAboutCornMilkPolicy =
    asksAboutCornMilk &&
    matchesAnyKeyword(normalizedMessage, CORN_MILK_POLICY_DETAIL_KEYWORDS);
  const hasRecruitmentKeyword = matchesAnyKeyword(
    normalizedMessage,
    INTENT_KEYWORDS.jobs
  );

  if (detectedIntent === "greeting") {
    return createAssistantMessage(
      copy.continueConversation,
      getIntroActions(copy)
    );
  }

  if (detectedIntent === "jobs" || (hasRecruitmentKeyword && (wantsZalo || wantsCall))) {
    const recruitmentActions =
      wantsCall && !wantsZalo
        ? [
            createContactPickerAction(copy.actions.openRecruitmentCallPicker, "recruitment-call"),
            createRouteAction(copy.actions.viewJobs, "careers"),
            createContactPickerAction(copy.actions.openRecruitmentZaloPicker, "recruitment-zalo"),
          ]
        : wantsZalo && !wantsCall
          ? [
              createContactPickerAction(copy.actions.openRecruitmentZaloPicker, "recruitment-zalo"),
              createRouteAction(copy.actions.viewJobs, "careers"),
              createContactPickerAction(copy.actions.openRecruitmentCallPicker, "recruitment-call"),
            ]
          : [
              createContactPickerAction(copy.actions.openRecruitmentZaloPicker, "recruitment-zalo"),
              createContactPickerAction(copy.actions.openRecruitmentCallPicker, "recruitment-call"),
              createRouteAction(copy.actions.viewJobs, "careers"),
            ];

    return createAssistantMessage(
      buildRecruitmentContactReply({
        careers,
        language,
      }),
      recruitmentActions
    );
  }

  if (asksAboutIcedTea) {
    return createAssistantMessage(
      copy.icedTeaPolicy({
        purchasePolicy: content.supportKnowledge?.icedTeaPurchasePolicy,
        containerPolicy: content.supportKnowledge?.icedTeaContainerPolicy,
      }),
      [createRouteAction(copy.actions.viewMenu, "menu")]
    );
  }

  if (asksAboutCornMilkPolicy) {
    return createAssistantMessage(
      copy.cornMilkPolicy({
        packaging: content.supportKnowledge?.cornMilkPackaging,
        cupPolicy: content.supportKnowledge?.cornMilkCupPolicy,
      }),
      [createRouteAction(copy.actions.viewMenu, "menu")]
    );
  }

  if (
    menuMatches.length > 0 &&
    menuMatches[0].score >= 4 &&
    !["delivery", "contact", "branch", "jobs", "form"].includes(detectedIntent)
  ) {
    const topMatches = menuMatches.filter((entry) => entry.score === menuMatches[0].score).slice(0, 3);

    if (topMatches.length === 1 || menuMatches[0].score >= 8) {
      return createAssistantMessage(copy.menuItem(topMatches[0].item), [
        createRouteAction(copy.actions.viewMenu, "menu"),
        createPromptAction(copy.questions.branch, copy.questions.branch),
      ]);
    }

    return createAssistantMessage(
      [copy.menuAmbiguousLead, toListLines(topMatches.map((entry) => entry.item), (item) => `${item.name}: ${item.price}`), copy.menuFooter].join(
        "\n"
      ),
      [
        createRouteAction(copy.actions.viewMenu, "menu"),
        createPromptAction(copy.questions.menu, copy.questions.menu),
      ]
    );
  }

  if (detectedIntent === "hours") {
    return createAssistantMessage(
      copy.hours({
        brandName: content.brand.name,
        storeStatus,
        header: content.header,
      }),
      [
        createRouteAction(copy.actions.viewStore, "store"),
        createRouteAction(copy.actions.viewMenu, "menu"),
      ]
    );
  }

  if (detectedIntent === "delivery") {
    if (wantsQuickBranchContact) {
      const quickContactActions =
        wantsCall && !wantsZalo
          ? [
              createContactPickerAction(copy.actions.openCallPicker, "call"),
              createRouteAction(copy.actions.viewStore, "store"),
              createExternalAction(copy.actions.orderShopee, menu.deliveryNotice.shopeeFoodHref),
            ]
          : wantsZalo && !wantsCall
            ? [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createRouteAction(copy.actions.viewStore, "store"),
                createExternalAction(copy.actions.orderShopee, menu.deliveryNotice.shopeeFoodHref),
              ]
            : [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createContactPickerAction(copy.actions.openCallPicker, "call"),
                createRouteAction(copy.actions.viewStore, "store"),
              ];

      return createAssistantMessage(
        buildQuickBranchContactReply({
          language,
          matchedBranch,
          orderGuide: content.supportKnowledge?.deliveryOrderGuide,
          orderExample: content.supportKnowledge?.deliveryOrderExample,
          wantsCall,
          wantsZalo,
        }),
        quickContactActions
      );
    }

    return createAssistantMessage(
      copy.delivery({
        deliveryNotice: menu.deliveryNotice,
        branch: matchedBranch,
        orderGuide: content.supportKnowledge?.deliveryOrderGuide,
        orderExample: content.supportKnowledge?.deliveryOrderExample,
      }),
      [
        createRouteAction(copy.actions.viewStore, "store"),
        createExternalAction(copy.actions.orderShopee, menu.deliveryNotice.shopeeFoodHref),
        matchedBranch
          ? createPhoneAction(`${copy.phoneLabel}: ${matchedBranch.contactPhone}`, matchedBranch.contactPhone)
          : createRouteAction(copy.actions.viewContact, "contact"),
      ]
    );
  }

  if (detectedIntent === "takeaway") {
    return createAssistantMessage(copy.takeaway(content.faq.items[0]?.answer ?? ""), [
      createRouteAction(copy.actions.viewStore, "store"),
      createRouteAction(copy.actions.viewMenu, "menu"),
    ]);
  }

  if (detectedIntent === "customize") {
    return createAssistantMessage(copy.customize(content.faq.items[1]?.answer ?? ""), [
      createRouteAction(copy.actions.viewMenu, "menu"),
      createPromptAction(copy.questions.delivery, copy.questions.delivery),
    ]);
  }

  if (detectedIntent === "payment") {
    return createAssistantMessage(
      copy.payment(content.supportKnowledge?.paymentPolicy ?? ""),
      [createRouteAction(copy.actions.viewMenu, "menu")]
    );
  }

  if (detectedIntent === "contact") {
    if (wantsQuickBranchContact) {
      const quickContactActions =
        wantsCall && !wantsZalo
          ? [
              createContactPickerAction(copy.actions.openCallPicker, "call"),
              createRouteAction(copy.actions.viewStore, "store"),
              createRouteAction(copy.actions.viewContact, "contact"),
            ]
          : wantsZalo && !wantsCall
            ? [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createRouteAction(copy.actions.viewStore, "store"),
                createRouteAction(copy.actions.viewContact, "contact"),
              ]
            : [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createContactPickerAction(copy.actions.openCallPicker, "call"),
                createRouteAction(copy.actions.viewStore, "store"),
              ];

      return createAssistantMessage(
        buildQuickBranchContactReply({
          language,
          matchedBranch,
          wantsCall,
          wantsZalo,
        }),
        quickContactActions
      );
    }

    return createAssistantMessage(
      copy.contact({ contactTitle: content.navLabels.contact }),
      matchedBranch
        ? [
            createPhoneAction(`${copy.phoneLabel}: ${matchedBranch.contactPhone}`, matchedBranch.contactPhone),
            createRouteAction(copy.actions.viewContact, "contact"),
          ]
        : [createRouteAction(copy.actions.viewContact, "contact")]
    );
  }

  if (detectedIntent === "form") {
    return createAssistantMessage(copy.form(contact.description), [
      createRouteAction(copy.actions.viewContact, "contact"),
    ]);
  }

  if (branchMatches.length > 0 || detectedIntent === "branch") {
    if (wantsQuickBranchContact) {
      const quickContactActions =
        wantsCall && !wantsZalo
          ? [
              createContactPickerAction(copy.actions.openCallPicker, "call"),
              createRouteAction(copy.actions.viewStore, "store"),
            ]
          : wantsZalo && !wantsCall
            ? [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createRouteAction(copy.actions.viewStore, "store"),
              ]
            : [
                createContactPickerAction(copy.actions.openZaloPicker, "zalo"),
                createContactPickerAction(copy.actions.openCallPicker, "call"),
                createRouteAction(copy.actions.viewStore, "store"),
              ];

      return createAssistantMessage(
        buildQuickBranchContactReply({
          language,
          matchedBranch,
          wantsCall,
          wantsZalo,
        }),
        quickContactActions
      );
    }

    if (branchMatches.length === 1 || (branchMatches[0]?.score ?? 0) >= 8) {
      return createAssistantMessage(
        copy.branchSpecific(branchMatches[0].branch, copy.phoneLabel),
        [
          createRouteAction(copy.actions.viewStore, "store"),
          createPhoneAction(
            `${copy.phoneLabel}: ${branchMatches[0].branch.contactPhone}`,
            branchMatches[0].branch.contactPhone
          ),
        ]
      );
    }

    if (branchMatches.length > 1) {
      return createAssistantMessage(
        [copy.branchMatchedLead, toListLines(branchMatches.slice(0, 3).map((entry) => entry.branch), (branch) => `${branch.name}: ${branch.address}`)].join(
          "\n"
        ),
        [createRouteAction(copy.actions.viewStore, "store")]
      );
    }

    return createAssistantMessage(
      [copy.branchLead(branches.length), toListLines(branches.slice(0, 3), (branch) => `${branch.name}: ${branch.address}`)].join(
        "\n"
      ),
      [createRouteAction(copy.actions.viewStore, "store")]
    );
  }

  if (detectedIntent === "menu") {
    const showcaseItems = pickShowcaseItems(menu.items);

    return createAssistantMessage(
      [copy.menuShowcaseLead, toListLines(showcaseItems, (item) => `${item.name}: ${item.price}`), copy.menuFooter].join(
        "\n"
      ),
      [
        createRouteAction(copy.actions.viewMenu, "menu"),
        createPromptAction(copy.questions.delivery, copy.questions.delivery),
      ]
    );
  }

  return createAssistantMessage(
    copy.fallback,
    getOutOfScopeActions(copy),
    REPLY_RESOLUTION_FALLBACK
  );
}
