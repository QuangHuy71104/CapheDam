const CONTACT_WEBHOOK_URL = import.meta.env.VITE_CONTACT_WEBHOOK_URL?.trim() ?? "";

function getTrimmedValue(value) {
  return typeof value === "string" ? value.trim() : "";
}

function buildContactPayload({ values, topicLabel, language }) {
  return {
    submittedAt: new Date().toISOString(),
    language: getTrimmedValue(language) || "vi",
    name: getTrimmedValue(values.name),
    phone: getTrimmedValue(values.phone),
    email: getTrimmedValue(values.email),
    topic: getTrimmedValue(values.topic),
    topicLabel: getTrimmedValue(topicLabel),
    branch: getTrimmedValue(values.branch),
    message: getTrimmedValue(values.message),
    source: "caphedam-contact-form",
    pageUrl: typeof window !== "undefined" ? window.location.href : "",
    userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "",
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
