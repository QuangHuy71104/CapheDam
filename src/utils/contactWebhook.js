const CONTACT_WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL?.trim() ?? "";
const HO_CHI_MINH_TIME_ZONE = "Asia/Ho_Chi_Minh";
const LANGUAGE_LABELS = {
  vi: "Tiếng Việt",
  en: "Tiếng Anh",
};
const TOPIC_LABELS = {
  store: "Hỏi về cửa hàng",
  feedback: "Góp ý trải nghiệm",
  partner: "Hợp tác / làm việc",
  recruitment: "Tuyển dụng",
  other: "Khác",
};

function getTrimmedValue(value) {
  return typeof value === "string" ? value.trim() : "";
}

function formatVietnameseDateTime(date = new Date()) {
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: HO_CHI_MINH_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function getVietnameseLanguageLabel(language) {
  const normalizedLanguage = getTrimmedValue(language).toLowerCase();
  return LANGUAGE_LABELS[normalizedLanguage] ?? LANGUAGE_LABELS.vi;
}

function getVietnameseTopicLabel(topicValue, topicLabel) {
  const normalizedTopic = getTrimmedValue(topicValue).toLowerCase();
  return TOPIC_LABELS[normalizedTopic] ?? getTrimmedValue(topicLabel);
}

function buildContactPayload({ values, topicLabel, language }) {
  return {
    "Thời gian khách gửi": formatVietnameseDateTime(),
    "Ngôn ngữ": getVietnameseLanguageLabel(language),
    "Họ và tên": getTrimmedValue(values.name),
    "Số điện thoại": getTrimmedValue(values.phone),
    Email: getTrimmedValue(values.email),
    "Nhóm nội dung": getVietnameseTopicLabel(values.topic, topicLabel),
    "Nội dung khác": getTrimmedValue(values.otherTopic),
    "Chi nhánh liên quan": getTrimmedValue(values.branch),
    "Lời nhắn": getTrimmedValue(values.message),
    "Nguồn gửi": "Biểu mẫu liên hệ website",
    "Trang gửi": typeof window !== "undefined" ? window.location.href : "",
    "Thiết bị / Trình duyệt": typeof navigator !== "undefined" ? navigator.userAgent : "",
  };
}

export function isContactWebhookConfigured() {
  return Boolean(CONTACT_WEBHOOK_URL);
}

export async function submitContactFormToWebhook({ values, topicLabel, language }) {
  if (!CONTACT_WEBHOOK_URL) {
    throw new Error("missing_contact_webhook");
  }

  const payload = buildContactPayload({ values, topicLabel, language });
  const body = new URLSearchParams(payload);

  await fetch(CONTACT_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    body,
  });

  return payload;
}
