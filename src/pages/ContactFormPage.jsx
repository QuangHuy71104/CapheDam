import { useId, useMemo, useRef, useState } from "react";
import { CustomSelect } from "../components/common/CustomSelect.jsx";
import "../styles/pages/contact.css";
import {
  isContactWebhookConfigured,
  submitContactFormToWebhook,
} from "../utils/contactWebhook.js";

const MIN_FORM_COMPLETION_MS = 3500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VIETNAMESE_PHONE_PATTERN = /^0(?:2\d{8,9}|[35789]\d{8})$/;
const REPEATED_PHONE_PATTERN = /^(\d)\1+$/;

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  topic: "",
  otherTopic: "",
  branch: "",
  message: "",
  company: "",
};

function getPhoneError(contact, phoneValue) {
  const normalizedValue = String(phoneValue ?? "").trim();

  if (!normalizedValue) {
    return contact.validationPhone;
  }

  if (/[^0-9]/.test(normalizedValue)) {
    return contact.validationPhoneDigits;
  }

  if (!normalizedValue.startsWith("0")) {
    return contact.validationPhoneStart;
  }

  if (normalizedValue.length < 10 || normalizedValue.length > 11) {
    return contact.validationPhoneLength;
  }

  if (
    !VIETNAMESE_PHONE_PATTERN.test(normalizedValue) ||
    REPEATED_PHONE_PATTERN.test(normalizedValue)
  ) {
    return contact.validationPhoneFormat;
  }

  return "";
}

function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value ?? "").trim());
}

function getFieldErrors(contact, values) {
  return {
    name: !values.name.trim() ? contact.validationName : "",
    phone: getPhoneError(contact, values.phone),
    email: values.email.trim() && !isValidEmail(values.email) ? contact.validationEmail : "",
    topic: !values.topic.trim() ? contact.validationTopic : "",
    otherTopic:
      values.topic === "other" && !values.otherTopic.trim() ? contact.validationOtherTopic : "",
    branch: "",
    message: !values.message.trim() ? contact.validationMessage : "",
  };
}

export function ContactFormPage({ contact, language, storeBranches = [] }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const formStartedAtRef = useRef(Date.now());
  const topicLabelId = useId();
  const branchLabelId = useId();
  const fieldErrors = useMemo(() => getFieldErrors(contact, values), [contact, values]);
  const branchOptions = useMemo(
    () => [
      {
        value: "",
        label: contact.branchPlaceholder,
        triggerLabel: contact.branchPlaceholder,
        hideInMenu: true,
      },
      ...storeBranches.map((branch) => ({
        value: branch.name,
        label: branch.name,
        description: branch.address ?? branch.locality ?? branch.area ?? "",
      })),
    ],
    [contact.branchPlaceholder, storeBranches]
  );

  const handleValueChange = (name, value) => {
    setValues((current) => ({
      ...current,
      [name]: value,
      ...(name === "topic" && value !== "other" ? { otherTopic: "" } : {}),
    }));

    setTouchedFields((current) => {
      const nextTouchedFields = {
        ...current,
        [name]: true,
      };

      if (name === "topic" && value !== "other") {
        delete nextTouchedFields.otherTopic;
      }

      return nextTouchedFields;
    });

    if (formError || successMessage) {
      setFormError("");
      setSuccessMessage("");
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    handleValueChange(name, value);
  };

  const handleBlur = (event) => {
    const { name } = event.target;

    setTouchedFields((current) => ({
      ...current,
      [name]: true,
    }));
  };

  const getVisibleFieldError = (name) => {
    if (!fieldErrors[name]) {
      return "";
    }

    if (hasSubmitted || touchedFields[name]) {
      return fieldErrors[name];
    }

    return "";
  };

  const getFieldDescribedBy = (fieldName) => {
    const visibleFieldError = getVisibleFieldError(fieldName);

    return visibleFieldError ? `contact-${fieldName}-error` : undefined;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setHasSubmitted(true);

    if (Object.values(fieldErrors).some(Boolean)) {
      setFormError("");
      setSuccessMessage("");
      return;
    }

    if (
      values.company.trim() ||
      Date.now() - formStartedAtRef.current < MIN_FORM_COMPLETION_MS
    ) {
      setFormError(contact.validationSpam);
      setSuccessMessage("");
      return;
    }

    if (!isContactWebhookConfigured()) {
      setFormError(contact.submitConfigError);
      setSuccessMessage("");
      return;
    }

    const selectedTopic = contact.topicOptions.find((option) => option.value === values.topic);

    setFormError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await submitContactFormToWebhook({
        values,
        topicLabel: selectedTopic?.label ?? "",
        language,
      });

      setValues(INITIAL_FORM);
      setTouchedFields({});
      setHasSubmitted(false);
      formStartedAtRef.current = Date.now();
      setSuccessMessage(contact.successMessage);
    } catch {
      setFormError(contact.submitErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section container fade-in" aria-labelledby="contact-form-title">
      <div className="section-stage section-stage-large contact-form-stage">
        <div className="contact-form-shell">
          <div className="contact-form-copy reveal-flow">
            <div className="section-heading-top" aria-hidden="true">
              <p className="section-kicker">{contact.sectionKicker}</p>
              <span className="section-divider" />
            </div>
            <h2 id="contact-form-title">{contact.title}</h2>
            <p>{contact.description}</p>

            <div className="contact-form-text-facts">
              {contact.quickFacts.map((item) => (
                <p className="contact-form-text-fact" key={`${item.label}-${item.value}`}>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </p>
              ))}
            </div>

            <div className="contact-form-text-guides">
              {contact.supportItems.map((item) => (
                <p className="contact-form-text-guide" key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </p>
              ))}
            </div>
          </div>

          <form
            className="contact-form-card reveal-panel"
            style={{ "--card-index": 1 }}
            aria-busy={isSubmitting}
            onSubmit={handleSubmit}
          >
            <div className="contact-form-honeypot" aria-hidden="true">
              <label htmlFor="contact-company-field">Company</label>
              <input
                id="contact-company-field"
                type="text"
                name="company"
                value={values.company}
                onChange={handleChange}
                autoComplete="off"
                tabIndex={-1}
              />
            </div>

            <div className="contact-form-card-head">
              <p className="section-kicker">{contact.formKicker}</p>
              <h3>{contact.formTitle}</h3>
              <p>{contact.formDescription}</p>
            </div>

            <div className="contact-form-grid">
              <label
                className={`contact-form-field${getVisibleFieldError("name") ? " has-error" : ""}`}
              >
                <span className="contact-form-field-label">{contact.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={contact.namePlaceholder}
                  autoComplete="name"
                  aria-invalid={getVisibleFieldError("name") ? "true" : undefined}
                  aria-describedby={getFieldDescribedBy("name")}
                />
                {getVisibleFieldError("name") ? (
                  <p
                    className="contact-form-field-error"
                    id="contact-name-error"
                    aria-live="polite"
                  >
                    {getVisibleFieldError("name")}
                  </p>
                ) : null}
              </label>

              <label
                className={`contact-form-field${getVisibleFieldError("phone") ? " has-error" : ""}`}
              >
                <span className="contact-form-field-label">{contact.phoneLabel}</span>
                <input
                  type="tel"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={contact.phonePlaceholder}
                  autoComplete="tel-national"
                  inputMode="tel"
                  aria-invalid={getVisibleFieldError("phone") ? "true" : undefined}
                  aria-describedby={getFieldDescribedBy("phone")}
                />
                {getVisibleFieldError("phone") ? (
                  <p
                    className="contact-form-field-error"
                    id="contact-phone-error"
                    aria-live="polite"
                  >
                    {getVisibleFieldError("phone")}
                  </p>
                ) : null}
              </label>

              <label
                className={`contact-form-field${getVisibleFieldError("email") ? " has-error" : ""}`}
              >
                <span className="contact-form-field-label">{contact.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={contact.emailPlaceholder}
                  autoComplete="email"
                  aria-invalid={getVisibleFieldError("email") ? "true" : undefined}
                  aria-describedby={getFieldDescribedBy("email")}
                />
                {getVisibleFieldError("email") ? (
                  <p
                    className="contact-form-field-error"
                    id="contact-email-error"
                    aria-live="polite"
                  >
                    {getVisibleFieldError("email")}
                  </p>
                ) : null}
              </label>

              <div
                className={`contact-form-field${getVisibleFieldError("topic") ? " has-error" : ""}`}
              >
                <span className="contact-form-field-label" id={topicLabelId}>
                  {contact.topicLabel}
                </span>
                <CustomSelect
                  id="contact-topic-select"
                  name="topic"
                  value={values.topic}
                  placeholder={contact.topicPlaceholder}
                  ariaLabelledBy={topicLabelId}
                  ariaDescribedBy={getFieldDescribedBy("topic")}
                  onChange={(nextValue) => handleValueChange("topic", nextValue)}
                  options={[
                    {
                      value: "",
                      label: contact.topicPlaceholder,
                      triggerLabel: contact.topicPlaceholder,
                      hideInMenu: true,
                    },
                    ...contact.topicOptions,
                  ]}
                />
                {getVisibleFieldError("topic") ? (
                  <p
                    className="contact-form-field-error"
                    id="contact-topic-error"
                    aria-live="polite"
                  >
                    {getVisibleFieldError("topic")}
                  </p>
                ) : null}
              </div>

              {values.topic === "other" ? (
                <label
                  className={`contact-form-field contact-form-field-wide${
                    getVisibleFieldError("otherTopic") ? " has-error" : ""
                  }`}
                >
                  <span className="contact-form-field-label">{contact.otherTopicLabel}</span>
                  <input
                    type="text"
                    name="otherTopic"
                    value={values.otherTopic}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={contact.otherTopicPlaceholder}
                    autoComplete="off"
                    aria-invalid={getVisibleFieldError("otherTopic") ? "true" : undefined}
                    aria-describedby={getFieldDescribedBy("otherTopic")}
                  />
                  {getVisibleFieldError("otherTopic") ? (
                    <p
                      className="contact-form-field-error"
                      id="contact-otherTopic-error"
                      aria-live="polite"
                    >
                      {getVisibleFieldError("otherTopic")}
                    </p>
                  ) : null}
                </label>
              ) : null}

              <div className="contact-form-field contact-form-field-wide">
                <span className="contact-form-field-label" id={branchLabelId}>
                  {contact.branchLabel}
                </span>
                <CustomSelect
                  id="contact-branch-select"
                  name="branch"
                  value={values.branch}
                  placeholder={contact.branchPlaceholder}
                  ariaLabelledBy={branchLabelId}
                  onChange={(nextValue) => handleValueChange("branch", nextValue)}
                  allowResetSelection
                  options={branchOptions}
                />
              </div>

              <label
                className={`contact-form-field contact-form-field-wide${
                  getVisibleFieldError("message") ? " has-error" : ""
                }`}
              >
                <span className="contact-form-field-label">{contact.messageLabel}</span>
                <textarea
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={contact.messagePlaceholder}
                  rows="6"
                  aria-invalid={getVisibleFieldError("message") ? "true" : undefined}
                  aria-describedby={getFieldDescribedBy("message")}
                />
                {getVisibleFieldError("message") ? (
                  <p
                    className="contact-form-field-error"
                    id="contact-message-error"
                    aria-live="polite"
                  >
                    {getVisibleFieldError("message")}
                  </p>
                ) : null}
              </label>
            </div>

            {formError ? (
              <p className="contact-form-status is-error" role="alert">
                {formError}
              </p>
            ) : null}

            {successMessage ? (
              <p className="contact-form-status is-success" role="status">
                {successMessage}
              </p>
            ) : null}

            <div className="contact-form-actions contact-form-actions-submit-only">
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? contact.submittingLabel : contact.submitLabel}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
