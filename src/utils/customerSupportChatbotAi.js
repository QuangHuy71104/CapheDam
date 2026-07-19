import { getRouteHref } from "./navigation.js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() || "";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || "";
const SUPABASE_FUNCTION_NAME =
  import.meta.env.VITE_SUPABASE_FUNCTION_NAME?.trim() || "customer-support-ai";
const AI_DISABLED =
  String(import.meta.env.VITE_AI_DISABLED ?? "").trim().toLowerCase() === "true";

const timeoutFromEnv = Number.parseInt(
  import.meta.env.VITE_SUPABASE_FUNCTION_TIMEOUT_MS ??
    import.meta.env.VITE_AI_REQUEST_TIMEOUT_MS ??
    "12000",
  10
);
const AI_REQUEST_TIMEOUT_MS =
  Number.isFinite(timeoutFromEnv) && timeoutFromEnv > 0 ? timeoutFromEnv : 12000;

const MAX_INPUT_LENGTH = 500;
const MAX_MENU_ITEMS = 60;
const MAX_BRANCHES = 20;
const MAX_FAQ_ITEMS = 20;
const MAX_PAGE_ITEMS = 30;
const MAX_CONTEXT_LENGTH = 40000;
const MAX_REPLY_LENGTH = 1200;
const AI_RETRYABLE_STATUS_CODES = new Set([408, 409, 425, 429, 500, 502, 503, 504]);
const AI_AVAILABILITY_STORAGE_KEY = "caphedam:kapi-availability";

function trimText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function getCustomerSupportAiAvailability() {
  if (typeof window === "undefined") {
    return "online";
  }

  try {
    const cached = JSON.parse(window.localStorage.getItem(AI_AVAILABILITY_STORAGE_KEY) || "null");
    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Ho_Chi_Minh",
    }).format(new Date());

    return cached?.status === "busy" && cached?.date === today ? "busy" : "online";
  } catch {
    return "online";
  }
}

export function markCustomerSupportAiBusy() {
  if (typeof window === "undefined") {
    return;
  }

  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());

  window.localStorage.setItem(
    AI_AVAILABILITY_STORAGE_KEY,
    JSON.stringify({ status: "busy", date })
  );
}

export function isCustomerSupportAiBusyError(error) {
  return error?.code === "ai_quota_exhausted" ||
    String(error?.message ?? "").includes("ai_quota_exhausted");
}

function normalizeComparisonText(value) {
  return trimText(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function createAbortError() {
  return new DOMException("Aborted", "AbortError");
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timeoutId);
      reject(createAbortError());
    }

    if (signal) {
      if (signal.aborted) {
        onAbort();
        return;
      }

      signal.addEventListener("abort", onAbort, { once: true });
    }
  });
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

function hasContextValue(value) {
  if (typeof value === "string") {
    return value.length > 0;
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (value && typeof value === "object") {
    return Object.keys(value).length > 0;
  }

  return value === true || typeof value === "number";
}

function compactRecord(record) {
  return Object.fromEntries(
    Object.entries(record).filter(([, value]) => hasContextValue(value))
  );
}

function compactList(list, max, projector) {
  return limitList(list, max, projector)
    .map((item) => (item && typeof item === "object" && !Array.isArray(item) ? compactRecord(item) : item))
    .filter((item) => hasContextValue(item));
}

function textList(list, max = MAX_PAGE_ITEMS) {
  return limitList(list, max, trimText).filter(Boolean);
}

function labelValueList(list, max = MAX_PAGE_ITEMS) {
  return compactList(list, max, (item) => ({
    label: trimText(item?.label),
    value: trimText(item?.value),
  }));
}

function titleTextList(list, max = MAX_PAGE_ITEMS) {
  return compactList(list, max, (item) => ({
    label: trimText(item?.label),
    eyebrow: trimText(item?.eyebrow),
    title: trimText(item?.title),
    text: trimText(item?.text),
    description: trimText(item?.description),
    metric: trimText(item?.metric),
    value: trimText(item?.value),
    role: trimText(item?.role),
    author: trimText(item?.author),
    type: trimText(item?.type),
    cadence: trimText(item?.cadence),
    bullets: textList(item?.bullets),
    items: textList(item?.items),
  }));
}

function linkList(list, max = MAX_PAGE_ITEMS) {
  return compactList(list, max, (item) => ({
    label: trimText(item?.label),
    href: toAbsoluteUrl(item?.href),
    route: trimText(item?.route),
    sectionId: trimText(item?.sectionId),
  }));
}

function contentSection(section, itemKey = "items") {
  return compactRecord({
    title: trimText(section?.title),
    description: trimText(section?.description),
    items: titleTextList(section?.[itemKey]),
    noteTitle: trimText(section?.noteTitle),
    noteItems: textList(section?.noteItems),
  });
}

function getWindowOrigin() {
  if (typeof window === "undefined") {
    return "";
  }

  return trimText(window.location?.origin);
}

function toAbsoluteUrl(pathOrUrl) {
  const normalized = trimText(pathOrUrl);

  if (!normalized) {
    return "";
  }

  if (/^https?:\/\//i.test(normalized) || /^tel:/i.test(normalized)) {
    return normalized;
  }

  const origin = getWindowOrigin();

  if (!origin) {
    return normalized;
  }

  try {
    return new URL(normalized, origin).toString();
  } catch {
    return normalized;
  }
}

function buildKnowledgeContext({ content, storeContent, storeStatus }) {
  return {
    brandName: trimText(content?.brand?.name),
    brandSubtitle: trimText(content?.brand?.subtitle),
    multilingualSupport: true,
    identity: {
      assistant:
        "Kapi is only the virtual customer-support assistant. Kapi can answer questions and guide customers, but does not own or operate the shop.",
      business: `${trimText(content?.brand?.name)} is the coffee shop and owns all menu, payment, opening-hours, delivery, recruitment, and operating policies.`,
      attributionRule:
        "Attribute shop policies and operations to the coffee shop, never to Kapi. Customers should understand or sympathize with the coffee shop, not Kapi.",
    },
    header: {
      hours: trimText(storeStatus?.hours || content?.header?.availabilityHours),
      status: storeStatus?.isOpen
        ? trimText(content?.header?.statusOpen)
        : trimText(content?.header?.statusClosed),
    },
    supportKnowledge: compactRecord({
      paymentPolicy: trimText(content?.supportKnowledge?.paymentPolicy),
      cornMilkPackaging: trimText(content?.supportKnowledge?.cornMilkPackaging),
      icedTeaPurchasePolicy: trimText(
        content?.supportKnowledge?.icedTeaPurchasePolicy,
      ),
      icedTeaContainerPolicy: trimText(
        content?.supportKnowledge?.icedTeaContainerPolicy,
      ),
      cornMilkCupPolicy: trimText(content?.supportKnowledge?.cornMilkCupPolicy),
      deliveryOrderGuide: textList(content?.supportKnowledge?.deliveryOrderGuide),
      deliveryOrderExample: trimText(content?.supportKnowledge?.deliveryOrderExample),
    }),
    navigation: compactRecord({
      intro: trimText(content?.navLabels?.intro),
      process: trimText(content?.navLabels?.process),
      menu: trimText(content?.navLabels?.menu),
      reviews: trimText(content?.navLabels?.reviews),
      activities: trimText(content?.navLabels?.activities),
      careers: trimText(content?.navLabels?.careers),
      store: trimText(content?.navLabels?.store),
      contact: trimText(content?.navLabels?.contact),
    }),
    menu: compactRecord({
      title: trimText(content?.menu?.title),
      description: trimText(content?.menu?.description),
      legendaryGreeting: [
        content?.menu?.legendaryGreeting?.lead,
        content?.menu?.legendaryGreeting?.highlight,
        content?.menu?.legendaryGreeting?.signature,
      ]
        .map(trimText)
        .filter(Boolean)
        .join(" "),
      categories: textList(content?.menu?.tagOrder),
      optionTitle: trimText(content?.menu?.optionTitle),
      options: textList(content?.menu?.options),
    }),
    menuItems: limitList(content?.menu?.items, MAX_MENU_ITEMS, (item) => ({
      name: trimText(item?.name),
      price: trimText(item?.price),
      tag: trimText(item?.tag),
      desc: trimText(item?.desc),
      note: trimText(item?.note),
      hasImage: Boolean(item?.image),
    })).filter((item) => item.name),
    branches: limitList(storeContent?.branches, MAX_BRANCHES, (branch) => ({
      name: trimText(branch?.name),
      address: trimText(branch?.address),
      area: trimText(branch?.area),
      locality: trimText(branch?.locality),
      mapQuery: trimText(branch?.mapQuery),
      phone: trimText(branch?.contactPhone),
      zalo: trimText(branch?.contactZalo ?? branch?.contactPhone),
    })).filter((branch) => branch.name),
    careers: {
      title: trimText(content?.careers?.title),
      description: trimText(content?.careers?.description),
      spotlightText: trimText(content?.careers?.spotlightText),
      salary: trimText(content?.careers?.spotlightValue),
      positions: titleTextList(content?.careers?.positions),
      hiringBranchesTitle: trimText(content?.careers?.hiringBranchesTitle),
      hiringBranchesDescription: trimText(content?.careers?.hiringBranchesDescription),
      hiringBranches: limitList(content?.careers?.hiringBranches, MAX_BRANCHES, (branch) => ({
        name: trimText(branch?.name),
        area: trimText(branch?.area),
        recruiter: trimText(branch?.contact?.name),
        instruction: trimText(branch?.contact?.instruction),
        phone: trimText(branch?.contact?.phone),
        zalo: trimText(branch?.contact?.phone),
      })),
      noteTitle: trimText(content?.careers?.noteTitle),
      noteItems: textList(content?.careers?.noteItems),
    },
    faq: limitList(content?.faq?.items, MAX_FAQ_ITEMS, (item) => ({
      question: trimText(item?.question),
      answer: trimText(item?.answer),
    })).filter((item) => item.question),
    delivery: {
      kicker: trimText(content?.menu?.deliveryNotice?.kicker),
      title: trimText(content?.menu?.deliveryNotice?.title),
      description: trimText(content?.menu?.deliveryNotice?.description),
      contactHint: trimText(content?.menu?.deliveryNotice?.contactHint),
      contactAction: trimText(content?.menu?.deliveryNotice?.contactAction),
      shopeeFoodAction: trimText(content?.menu?.deliveryNotice?.shopeeFoodAction),
      shopeeFoodHref: toAbsoluteUrl(content?.menu?.deliveryNotice?.shopeeFoodHref),
    },
    sitePages: {
      intro: compactRecord({
        title: trimText(content?.intro?.title),
        description: trimText(content?.intro?.description),
        openHours: trimText(content?.intro?.openHours),
        serviceModel: trimText(content?.intro?.serviceModelTitle),
        trustList: textList(content?.intro?.trustList),
        stats: labelValueList(content?.stats),
        about: compactRecord({
          title: trimText(content?.about?.title),
          description: trimText(content?.about?.description),
          pillars: titleTextList(content?.about?.pillars),
          panelTitle: trimText(content?.about?.panelTitle),
          panelText: trimText(content?.about?.panelText),
          experiencePoints: titleTextList(content?.about?.experiencePoints),
        }),
        service: contentSection(content?.service),
        process: contentSection(content?.process),
        reviews: compactRecord({
          title: trimText(content?.reviews?.title),
          description: trimText(content?.reviews?.description),
          items: titleTextList(content?.reviews?.items),
          noteTitle: trimText(content?.reviews?.noteTitle),
          noteItems: textList(content?.reviews?.noteItems),
        }),
      }),
      activities: compactRecord({
        title: trimText(content?.activities?.title),
        description: trimText(content?.activities?.description),
        overviewTitle: trimText(content?.activities?.overviewTitle),
        overviewText: trimText(content?.activities?.overviewText),
        highlights: labelValueList(content?.activities?.highlights),
        cadenceLabel: trimText(content?.activities?.cadenceLabel),
        categories: titleTextList(content?.activities?.categories),
        noteTitle: trimText(content?.activities?.noteTitle),
        noteItems: textList(content?.activities?.noteItems),
      }),
      store: compactRecord({
        title: trimText(storeContent?.title),
        description: trimText(storeContent?.description),
        details: labelValueList(storeContent?.details),
        branchTitle: trimText(storeContent?.branchTitle),
        branchDescription: trimText(storeContent?.branchDescription),
        branchStatus: trimText(storeContent?.branchStatus),
        closedContactTitle: trimText(storeContent?.closedContactTitle),
        closedContactDescription: trimText(storeContent?.closedContactDescription),
        locationAssistTitle: trimText(storeContent?.locationAssistTitle),
        locationAssistDescription: trimText(storeContent?.locationAssistDescription),
        locationAssistReadyNote: trimText(storeContent?.locationAssistReadyNote),
        supportTitle: trimText(storeContent?.supportTitle),
        supportDescription: trimText(storeContent?.supportDescription),
        supportItems: titleTextList(storeContent?.supportItems),
      }),
      contact: compactRecord({
        title: trimText(content?.contact?.title),
        description: trimText(content?.contact?.description),
        formTitle: trimText(content?.contact?.formTitle),
        formDescription: trimText(content?.contact?.formDescription),
        quickFacts: labelValueList(content?.contact?.quickFacts),
        supportItems: titleTextList(content?.contact?.supportItems),
        topicOptions: labelValueList(content?.contact?.topicOptions),
        branchField: trimText(content?.contact?.branchLabel),
        messageField: trimText(content?.contact?.messageLabel),
        successMessage: trimText(content?.contact?.successMessage),
      }),
      footer: compactRecord({
        text: trimText(content?.footer?.text),
        hours: `${trimText(content?.footer?.hoursLabel)} ${trimText(
          content?.footer?.hoursValue
        )}`.trim(),
        ribbonItems: textList(content?.footer?.ribbonItems),
        sections: compactList(content?.footer?.sections, MAX_PAGE_ITEMS, (section) => ({
          title: trimText(section?.title),
          links: linkList(section?.links),
        })),
        socials: linkList(content?.footer?.socials),
      }),
    },
    quickContact: {
      branchZaloLabel: trimText(storeContent?.branchContactZaloLabel),
      branchCallLabel: trimText(storeContent?.branchContactPhoneLabel),
      recruitmentZaloLabel: trimText(content?.careers?.hiringContactViaZalo),
      recruitmentCallLabel: trimText(content?.careers?.hiringContactViaCall),
    },
    links: {
      intro: toAbsoluteUrl(getRouteHref("intro")),
      menu: toAbsoluteUrl(getRouteHref("menu")),
      store: toAbsoluteUrl(getRouteHref("store")),
      contact: toAbsoluteUrl(getRouteHref("contact")),
      careers: toAbsoluteUrl(getRouteHref("careers")),
      deliveryOrder: toAbsoluteUrl(content?.menu?.deliveryNotice?.shopeeFoodHref),
    },
  };
}

function buildFunctionEndpoint() {
  if (!SUPABASE_URL || !SUPABASE_FUNCTION_NAME || !SUPABASE_ANON_KEY || AI_DISABLED) {
    return "";
  }

  return `${sanitizeUrl(SUPABASE_URL)}/functions/v1/${encodeURIComponent(
    SUPABASE_FUNCTION_NAME
  )}`;
}

function shouldRetryResponse(status, errorBody) {
  if (AI_RETRYABLE_STATUS_CODES.has(status)) {
    return true;
  }

  const bodyText = trimText(errorBody).toLowerCase();
  return bodyText.includes("high demand") || bodyText.includes("unavailable");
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

function shortenReplyText(replyText) {
  return replyText.length > MAX_REPLY_LENGTH
    ? `${replyText.slice(0, MAX_REPLY_LENGTH).trim()}...`
    : replyText;
}

function stripRepeatedGreeting(replyText) {
  return trimText(replyText)
    .replace(
      /^(?:(?:xin\s+chào|chào)(?:\s+bạn)?|hi|hello|hey)(?:\s+there)?[!,.\s:–—-]+/iu,
      ""
    )
    .replace(
      /^(?:Kapi\s+here|I(?:'m|\s+am)\s+Kapi|(?:mình\s+là\s+)?Kapi(?:\s+đây)?|Kapi\s+đây)[!,.\s:–—-]+/iu,
      ""
    );
}

function stripWrappingQuotes(text) {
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

function normalizeAiReplyTone(replyText, language) {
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

  const dedupedLines = [];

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

export function resetCustomerSupportAiSession() {}

export function isCustomerSupportAiConfigured() {
  return Boolean(buildFunctionEndpoint());
}

export async function requestCustomerSupportAiReply({
  content,
  conversationStarted = true,
  language,
  message,
  storeContent,
  storeStatus,
  signal,
}) {
  const endpoint = buildFunctionEndpoint();

  if (!endpoint) {
    throw new Error("ai_not_configured");
  }

  const normalizedMessage = trimText(message);

  if (!normalizedMessage) {
    throw new Error("empty_user_message");
  }

  if (normalizedMessage.length > MAX_INPUT_LENGTH) {
    throw new Error("message_too_long");
  }

  const normalizedLanguage =
    language === "en" || language === "auto" ? language : "vi";
  const contextPayload = buildKnowledgeContext({ content, storeContent, storeStatus });
  let contextJson = "";

  try {
    contextJson = JSON.stringify(contextPayload);
  } catch {
    throw new Error("invalid_context");
  }

  if (contextJson.length > MAX_CONTEXT_LENGTH) {
    throw new Error("context_too_large");
  }

  const { controller, cleanup } = linkAbortSignal(signal);
  let didTimeout = false;
  const timeoutId = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, AI_REQUEST_TIMEOUT_MS);

  try {
    let response = null;
    let errorBody = "";

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        response = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
          },
          body: JSON.stringify({
            language: normalizedLanguage,
            message: normalizedMessage,
            conversationStarted,
            context: contextPayload,
          }),
          signal: controller.signal,
        });
      } catch (error) {
        if (didTimeout) {
          throw new Error("ai_request_timeout");
        }

        if (error?.name === "AbortError") {
          throw error;
        }

        if (attempt === 1) {
          throw error;
        }

        await delay(450, controller.signal);
        continue;
      }

      if (response.ok) {
        break;
      }

      errorBody = trimText(await response.text().catch(() => ""));

      if (attempt === 1 || !shouldRetryResponse(response.status, errorBody)) {
        break;
      }

      await delay(450, controller.signal);
    }

    if (!response) {
      throw new Error("ai_request_failed_no_response");
    }

    if (!response.ok) {
      let errorPayload = null;

      if (errorBody) {
        try {
          errorPayload = JSON.parse(errorBody);
        } catch {
          errorPayload = null;
        }
      }

      const errorText =
        trimText(errorPayload?.error) ||
        trimText(errorPayload?.details) ||
        trimText(errorBody);
      const errorCode =
        response.status === 429 || errorText === "ai_quota_exhausted"
          ? "ai_quota_exhausted"
          : "ai_request_failed";
      const requestError = new Error(
        `${errorCode}_${response.status}_${trimText(errorText).slice(0, 160)}`
      );
      requestError.code = errorCode;
      throw requestError;
    }

    const payload = await response.json().catch(() => null);
    const replyText = trimText(payload?.reply);

    if (!replyText) {
      throw new Error("empty_ai_reply");
    }

    return {
      text: shortenReplyText(
        stripRepeatedGreeting(normalizeAiReplyTone(replyText, normalizedLanguage))
      ),
      responseLanguage: trimText(payload?.responseLanguage),
      actionLabels:
        payload?.actionLabels && typeof payload.actionLabels === "object"
          ? payload.actionLabels
          : {},
    };
  } finally {
    cleanup();
    clearTimeout(timeoutId);
  }
}
