const CHATBOT_COPY = {
  vi: {
    toggleLabel: "Hỗ trợ khách",
    openLabel: "Mở chatbot hỗ trợ khách hàng",
    closeLabel: "Thu gọn chatbot",
    resetLabel: "Làm mới hội thoại",
    title: "Chat hỗ trợ khách hàng",
    subtitle: "Tự động từ dữ liệu thật của quán",
    badge: "Trợ lý tự động",
    inputPlaceholder: "Hỏi về menu, chi nhánh, giờ mở cửa...",
    sendLabel: "Gửi",
    typingLabel: "Đang soạn trả lời...",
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
        `Tôi là trợ lý hỗ trợ của ${brandName}.`,
        "Tôi có thể trả lời nhanh về menu, chi nhánh, giao nước, tuyển dụng và cách liên hệ quán.",
      ].join("\n"),
    hours: ({ brandName, storeStatus, header }) =>
      [
        `${brandName} mở cửa mỗi ngày ${header.availabilityHours}.`,
        `Trạng thái hiện tại: ${storeStatus.isOpen ? header.statusOpen : header.statusClosed}.`,
        "Nếu bạn cần đi nhanh, tôi có thể chỉ chi nhánh phù hợp hoặc mở menu ngay cho bạn.",
      ].join("\n"),
    menuShowcaseLead: "Đây là vài món khách hỏi nhiều:",
    menuItem: (item) =>
      [
        `${item.name} hiện có giá ${item.price}.`,
        item.desc,
        item.note ? `Gợi ý nhanh: ${item.note}.` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    menuAmbiguousLead: "Tôi thấy bạn đang hỏi nhóm món khá giống nhau:",
    menuFooter:
      "Bạn có thể báo mức đường và đá ngay lúc gọi để quầy làm đúng khẩu vị.",
    branchLead: (count) =>
      `Hiện hệ thống có ${count} chi nhánh. Bạn có thể xem nhanh một vài điểm dưới đây:`,
    branchSpecific: (branch, phoneLabel) =>
      [
        `${branch.name}`,
        branch.address,
        branch.contactPhone ? `${phoneLabel}: ${branch.contactPhone}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    branchMatchedLead: "Tôi thấy bạn đang nhắc tới các chi nhánh sau:",
    delivery: ({ deliveryNotice, branch }) =>
      [
        deliveryNotice.title,
        branch?.contactPhone
          ? `Nếu bạn đang hỏi ${branch.name}, bạn có thể gọi ${branch.contactPhone} để xác nhận khu vực giao và thời gian nhận đơn.`
          : deliveryNotice.description,
        deliveryNotice.contactHint,
      ].join("\n"),
    takeaway: (answer) => answer,
    customize: (answer) => answer,
    contact: ({ hotlineLabel, hotlinePhone, contactTitle }) =>
      [
        `${hotlineLabel}: ${hotlinePhone}.`,
        `Nếu bạn cần để lại phản hồi, hợp tác hoặc muốn quán gọi lại, mục "${contactTitle}" là luồng phù hợp nhất.`,
      ].join("\n"),
    form: (contactDescription) =>
      [
        contactDescription,
        "Bạn chỉ cần để lại họ tên, số điện thoại và lời nhắn đủ rõ để quán xử lý nhanh hơn.",
      ].join("\n"),
    jobs: ({ careers }) =>
      [
        careers.title,
        careers.spotlightText,
      ].join("\n"),
    fallback:
      "Tôi chưa bắt đúng ý câu hỏi đó. Bạn có thể hỏi theo các nhóm như giờ mở cửa, menu, chi nhánh, giao nước, tuyển dụng hoặc liên hệ.",
    actions: {
      viewMenu: "Xem menu",
      viewStore: "Xem cửa hàng",
      viewContact: "Trang liên hệ",
      viewJobs: "Xem tuyển dụng",
      callHotline: "Gọi hotline",
      orderShopee: "Đặt qua Shopee Food",
    },
  },
  en: {
    toggleLabel: "Customer Support",
    openLabel: "Open customer support chatbot",
    closeLabel: "Minimize chatbot",
    resetLabel: "Reset conversation",
    title: "Customer Support Chat",
    subtitle: "Auto-replies from real store data",
    badge: "Automated assistant",
    inputPlaceholder: "Ask about menu, branches, opening hours...",
    sendLabel: "Send",
    typingLabel: "Drafting a reply...",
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
        `I am the support assistant for ${brandName}.`,
        "I can help with menu questions, branches, delivery, hiring, and the best way to contact the team.",
      ].join("\n"),
    hours: ({ brandName, storeStatus, header }) =>
      [
        `${brandName} is open daily from ${header.availabilityHours}.`,
        `Current status: ${storeStatus.isOpen ? header.statusOpen : header.statusClosed}.`,
        "If you want to move fast, I can point you to a branch or open the menu next.",
      ].join("\n"),
    menuShowcaseLead: "Here are a few drinks customers ask for often:",
    menuItem: (item) =>
      [
        `${item.name} is currently ${item.price}.`,
        item.desc,
        item.note ? `Quick note: ${item.note}.` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    menuAmbiguousLead: "I think you are asking about a few similar drinks:",
    menuFooter: "Sweetness and ice can be adjusted when ordering.",
    branchLead: (count) =>
      `There are currently ${count} branches in the system. Here are a few quick options:`,
    branchSpecific: (branch, phoneLabel) =>
      [
        `${branch.name}`,
        branch.address,
        branch.contactPhone ? `${phoneLabel}: ${branch.contactPhone}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    branchMatchedLead: "I think you are referring to these branches:",
    delivery: ({ deliveryNotice, branch }) =>
      [
        deliveryNotice.title,
        branch?.contactPhone
          ? `If you mean ${branch.name}, you can call ${branch.contactPhone} to confirm delivery coverage and order timing.`
          : deliveryNotice.description,
        deliveryNotice.contactHint,
      ].join("\n"),
    takeaway: (answer) => answer,
    customize: (answer) => answer,
    contact: ({ hotlineLabel, hotlinePhone, contactTitle }) =>
      [
        `${hotlineLabel}: ${hotlinePhone}.`,
        `If you want to leave feedback, discuss a partnership, or ask the team to call you back, the "${contactTitle}" page is the right path.`,
      ].join("\n"),
    form: (contactDescription) =>
      [
        contactDescription,
        "Leave your name, phone number, and a clear message so the team can route it faster.",
      ].join("\n"),
    jobs: ({ careers }) =>
      [
        careers.title,
        careers.spotlightText,
      ].join("\n"),
    fallback:
      "I did not catch that clearly. You can ask about opening hours, menu items, branches, delivery, hiring, or contact options.",
    actions: {
      viewMenu: "View menu",
      viewStore: "View stores",
      viewContact: "Contact page",
      viewJobs: "View careers",
      callHotline: "Call hotline",
      orderShopee: "Order on Shopee Food",
    },
  },
};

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
    "gia bao nhieu",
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
    "da",
    "sweetness",
    "ice",
    "it da",
    "it duong",
    "adjust",
    "customize",
  ],
  contact: [
    "lien he",
    "hotline",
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

function tokenizeText(value) {
  return normalizeText(value)
    .split(" ")
    .filter((token) => token && !TOKEN_STOP_WORDS.has(token));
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

function getBranchSearchText(branch) {
  return [branch.name, branch.area, branch.locality, branch.address].filter(Boolean).join(" ");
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
      score: scoreMatch(
        normalizedMessage,
        queryTokens,
        [item.name, item.tag, item.desc].filter(Boolean).join(" ")
      ),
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
      (total, keyword) => total + (normalizedMessage.includes(keyword) ? 1 : 0),
      0
    ),
  }));

  const bestIntent = scoredIntents.sort((left, right) => right.score - left.score)[0];
  return bestIntent?.score ? bestIntent.intent : null;
}

function createAssistantMessage(text, actions = []) {
  return {
    role: "assistant",
    text,
    actions: actions.filter(Boolean),
  };
}

export function getCustomerSupportChatbotCopy(language) {
  return CHATBOT_COPY[language] ?? CHATBOT_COPY.vi;
}

export function createInitialCustomerSupportMessage({
  brandName,
  language,
}) {
  const copy = getCustomerSupportChatbotCopy(language);

  return createAssistantMessage(copy.intro({ brandName }), getIntroActions(copy));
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

  if (detectedIntent === "greeting") {
    return createAssistantMessage(
      copy.intro({ brandName: content.brand.name }),
      getIntroActions(copy)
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
    return createAssistantMessage(
      copy.delivery({
        deliveryNotice: menu.deliveryNotice,
        branch: matchedBranch,
      }),
      [
        createRouteAction(copy.actions.viewStore, "store"),
        createExternalAction(copy.actions.orderShopee, menu.deliveryNotice.shopeeFoodHref),
        matchedBranch
          ? createPhoneAction(`${copy.phoneLabel}: ${matchedBranch.contactPhone}`, matchedBranch.contactPhone)
          : createPhoneAction(copy.actions.callHotline, storeContent.hotlinePhone),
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

  if (detectedIntent === "contact") {
    return createAssistantMessage(
      copy.contact({
        hotlineLabel: storeContent.hotlineLabel,
        hotlinePhone: matchedBranch?.contactPhone ?? storeContent.hotlinePhone,
        contactTitle: content.navLabels.contact,
      }),
      [
        createPhoneAction(copy.actions.callHotline, matchedBranch?.contactPhone ?? storeContent.hotlinePhone),
        createRouteAction(copy.actions.viewContact, "contact"),
      ]
    );
  }

  if (detectedIntent === "form") {
    return createAssistantMessage(copy.form(contact.description), [
      createRouteAction(copy.actions.viewContact, "contact"),
      createPhoneAction(copy.actions.callHotline, storeContent.hotlinePhone),
    ]);
  }

  if (detectedIntent === "jobs") {
    return createAssistantMessage(copy.jobs({ careers }), [
      createRouteAction(copy.actions.viewJobs, "careers"),
      createRouteAction(copy.actions.viewContact, "contact"),
    ]);
  }

  if (branchMatches.length > 0 || detectedIntent === "branch") {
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

  return createAssistantMessage(copy.fallback, getIntroActions(copy));
}
