import { useState } from "react";
import {
  isContactWebhookConfigured,
  submitContactFormToWebhook,
} from "../utils/contactWebhook.js";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  topic: "",
  branch: "",
  message: "",
};

function getFieldError(contact, values) {
  if (!values.name.trim()) {
    return contact.validationName;
  }

  if (!values.phone.trim()) {
    return contact.validationPhone;
  }

  if (!values.message.trim()) {
    return contact.validationMessage;
  }

  return "";
}

export function ContactFormPage({ contact, language }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    if (error || successMessage) {
      setError("");
      setSuccessMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextError = getFieldError(contact, values);

    if (nextError) {
      setError(nextError);
      setSuccessMessage("");
      return;
    }

    if (!isContactWebhookConfigured()) {
      setError(contact.submitConfigError);
      setSuccessMessage("");
      return;
    }

    const selectedTopic = contact.topicOptions.find((option) => option.value === values.topic);

    setError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      await submitContactFormToWebhook({
        values,
        topicLabel: selectedTopic?.label ?? "",
        language,
      });

      setValues(INITIAL_FORM);
      setSuccessMessage(contact.successMessage);
    } catch {
      setError(contact.submitErrorMessage);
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
            <div className="contact-form-card-head">
              <p className="section-kicker">{contact.formKicker}</p>
              <h3>{contact.formTitle}</h3>
              <p>{contact.formDescription}</p>
            </div>

            <div className="contact-form-grid">
              <label className="contact-form-field">
                <span>{contact.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder={contact.namePlaceholder}
                  autoComplete="name"
                />
              </label>

              <label className="contact-form-field">
                <span>{contact.phoneLabel}</span>
                <input
                  type="tel"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  placeholder={contact.phonePlaceholder}
                  autoComplete="tel"
                  inputMode="tel"
                />
              </label>

              <label className="contact-form-field">
                <span>{contact.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder={contact.emailPlaceholder}
                  autoComplete="email"
                />
              </label>

              <label className="contact-form-field">
                <span>{contact.topicLabel}</span>
                <select name="topic" value={values.topic} onChange={handleChange}>
                  <option value="">{contact.topicPlaceholder}</option>
                  {contact.topicOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="contact-form-field contact-form-field-wide">
                <span>{contact.branchLabel}</span>
                <input
                  type="text"
                  name="branch"
                  value={values.branch}
                  onChange={handleChange}
                  placeholder={contact.branchPlaceholder}
                  autoComplete="organization"
                />
              </label>

              <label className="contact-form-field contact-form-field-wide">
                <span>{contact.messageLabel}</span>
                <textarea
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  placeholder={contact.messagePlaceholder}
                  rows="6"
                />
              </label>
            </div>

            {error ? (
              <p className="contact-form-status is-error" role="alert">
                {error}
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

            <div className="contact-form-note">
              <strong>{contact.noticeTitle}</strong>
              <p>{contact.noticeText}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
