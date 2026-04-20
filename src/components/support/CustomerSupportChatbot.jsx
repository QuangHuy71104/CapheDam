import { useEffect, useMemo, useRef, useState } from "react";
import "./customer-support-chatbot.css";
import {
  createCustomerSupportReply,
  createInitialCustomerSupportMessage,
  getCustomerSupportChatbotCopy,
} from "../../utils/customerSupportChatbot.js";
import {
  isCustomerSupportAiConfigured,
  requestCustomerSupportAiReply,
} from "../../utils/customerSupportChatbotAi.js";

const MAX_MESSAGES = 12;
const AI_REPLY_DELAY_MS = 140;
const LOCAL_REPLY_DELAY_MS = 60;

function renderSparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2.5 14.56 9l6.44 2.56L14.56 14 12 20.5 9.44 14 3 11.56 9.44 9Z" />
    </svg>
  );
}

function renderSendIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.5 11.75 20 4.5l-4.75 15-4.17-5.08-7.58-2.67Z" />
      <path d="m10.95 14.42 2.44-4.1" />
    </svg>
  );
}

function renderResetIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M19 4.5v5h-5" />
      <path d="M18.1 9a7 7 0 1 0 1.1 4.7" />
    </svg>
  );
}

function renderCloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function clampMessages(messages) {
  return messages.slice(-MAX_MESSAGES);
}

function createUserMessage(text) {
  return {
    role: "user",
    text,
    actions: [],
  };
}

function createAssistantMessage(text) {
  return {
    role: "assistant",
    text,
    actions: [],
  };
}

export function CustomerSupportChatbot({
  content,
  hidden = false,
  language = "vi",
  onNavigate,
  storeContent,
  storeStatus,
}) {
  const copy = useMemo(() => getCustomerSupportChatbotCopy(language), [language]);
  const isAiConfigured = useMemo(() => isCustomerSupportAiConfigured(), []);
  const timeoutRef = useRef(null);
  const aiAbortRef = useRef(null);
  const isMountedRef = useRef(true);
  const requestIdRef = useRef(0);
  const inputRef = useRef(null);
  const messagesRef = useRef(null);
  const messageIdRef = useRef(1);

  const createMessageWithId = (message) => {
    messageIdRef.current += 1;

    return {
      id: `support-chat-message-${messageIdRef.current}`,
      ...message,
    };
  };

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: "support-chat-message-1",
      ...createInitialCustomerSupportMessage({
        brandName: content.brand.name,
        language,
      }),
    },
  ]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen]);

  useEffect(() => {
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [isTyping, messages]);

  useEffect(
    () => () => {
      isMountedRef.current = false;

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      aiAbortRef.current?.abort();
    },
    []
  );

  const resetConversation = () => {
    requestIdRef.current += 1;
    messageIdRef.current = 0;
    messageIdRef.current = 1;
    setMessages([
      {
        id: "support-chat-message-1",
        ...createInitialCustomerSupportMessage({
          brandName: content.brand.name,
          language,
        }),
      },
    ]);
    setInputValue("");
    setIsTyping(false);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (aiAbortRef.current) {
      aiAbortRef.current.abort();
      aiAbortRef.current = null;
    }
  };

  const sendMessage = (nextMessage) => {
    const trimmedMessage = nextMessage.trim();

    if (!trimmedMessage || isTyping) {
      return;
    }

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setMessages((currentMessages) =>
      clampMessages([...currentMessages, createMessageWithId(createUserMessage(trimmedMessage))])
    );
    setInputValue("");
    setIsTyping(true);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    if (aiAbortRef.current) {
      aiAbortRef.current.abort();
      aiAbortRef.current = null;
    }

    const replyDelayMs = isAiConfigured ? AI_REPLY_DELAY_MS : LOCAL_REPLY_DELAY_MS;

    timeoutRef.current = window.setTimeout(async () => {
      let reply = null;

      if (isAiConfigured) {
        const controller = new AbortController();
        aiAbortRef.current = controller;

        try {
          const aiReply = await requestCustomerSupportAiReply({
            content,
            language,
            message: trimmedMessage,
            storeContent,
            storeStatus,
            signal: controller.signal,
          });

          if (aiReply) {
            reply = createAssistantMessage(aiReply);
          }
        } catch (error) {
          if (error?.name !== "AbortError") {
            console.warn(
              "Customer support AI request failed; using local chatbot logic.",
              error
            );
          }
        } finally {
          if (aiAbortRef.current === controller) {
            aiAbortRef.current = null;
          }
        }
      }

      if (!reply) {
        reply = createCustomerSupportReply({
          content,
          language,
          message: trimmedMessage,
          storeContent,
          storeStatus,
        });
      }

      if (!isMountedRef.current || requestId !== requestIdRef.current) {
        timeoutRef.current = null;
        return;
      }

      setMessages((currentMessages) =>
        clampMessages([...currentMessages, createMessageWithId(reply)])
      );
      setIsTyping(false);
      timeoutRef.current = null;
    }, replyDelayMs);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  const handleActionClick = (action) => {
    if (!action) {
      return;
    }

    if (action.type === "prompt") {
      sendMessage(action.prompt);
      return;
    }

    if (action.type === "route") {
      setIsOpen(false);
      onNavigate?.(action.routeKey);
    }
  };

  const renderAction = (action) => {
    if (action.type === "link") {
      return (
        <a
          key={`${action.type}-${action.label}`}
          className="support-chatbot-chip is-link"
          href={action.href}
          target={action.external ? "_blank" : undefined}
          rel={action.external ? "noreferrer noopener" : undefined}
          onClick={() => setIsOpen(false)}
        >
          {action.label}
        </a>
      );
    }

    return (
      <button
        type="button"
        key={`${action.type}-${action.label}`}
        className={`support-chatbot-chip${action.type === "route" ? " is-route" : ""}`}
        onClick={() => handleActionClick(action)}
      >
        {action.label}
      </button>
    );
  };

  return (
    <aside
      className={`support-chatbot${isOpen ? " is-open" : ""}${hidden ? " is-hidden" : ""}`}
      aria-label={copy.title}
    >
      {isOpen ? (
        <section
          className="support-chatbot-panel"
          id="support-chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-label={copy.title}
        >
          <header className="support-chatbot-head">
            <div className="support-chatbot-head-copy">
              <span className="support-chatbot-kicker">{copy.badge}</span>
              <h2>{copy.title}</h2>
              <p>{copy.subtitle}</p>
            </div>

            <div className="support-chatbot-head-actions">
              <button
                type="button"
                className="support-chatbot-icon-button"
                onClick={resetConversation}
                aria-label={copy.resetLabel}
                title={copy.resetLabel}
              >
                {renderResetIcon()}
              </button>

              <button
                type="button"
                className="support-chatbot-icon-button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeLabel}
                title={copy.closeLabel}
              >
                {renderCloseIcon()}
              </button>
            </div>
          </header>

          <div className="support-chatbot-panel-meta">
            <span
              className={`support-chatbot-store-state ${
                storeStatus.isOpen ? "is-open" : "is-closed"
              }`}
            >
              {storeStatus.isOpen ? copy.statusOpen : copy.statusClosed}
            </span>
            <span className="support-chatbot-store-hours">{storeStatus.hours}</span>
          </div>

          <div className="support-chatbot-messages" ref={messagesRef} role="log" aria-live="polite">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`support-chatbot-message is-${message.role}`}
              >
                <div className="support-chatbot-bubble">
                  <p>{message.text}</p>
                </div>

                {message.role === "assistant" && message.actions?.length ? (
                  <div className="support-chatbot-actions">
                    {message.actions.map(renderAction)}
                  </div>
                ) : null}
              </article>
            ))}

            {isTyping ? (
              <article className="support-chatbot-message is-assistant is-typing" aria-live="polite">
                <div className="support-chatbot-bubble">
                  <span>{copy.typingLabel}</span>
                  <span className="support-chatbot-typing-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </article>
            ) : null}
          </div>

          <form className="support-chatbot-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="support-chatbot-input">
              {copy.inputPlaceholder}
            </label>

            <input
              id="support-chatbot-input"
              ref={inputRef}
              className="support-chatbot-input"
              type="text"
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder={copy.inputPlaceholder}
              autoComplete="off"
              disabled={isTyping}
            />

            <button
              type="submit"
              className="support-chatbot-send"
              aria-label={copy.sendLabel}
              disabled={isTyping || !inputValue.trim()}
            >
              {renderSendIcon()}
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        className="support-chatbot-toggle"
        onClick={() => setIsOpen((open) => !open)}
        aria-controls="support-chatbot-panel"
        aria-expanded={isOpen}
        aria-label={isOpen ? copy.closeLabel : copy.openLabel}
      >
        <span className="support-chatbot-toggle-icon">{renderSparkIcon()}</span>
        <span className="support-chatbot-toggle-copy">
          <strong>{copy.toggleLabel}</strong>
          <span>{copy.badge}</span>
        </span>
      </button>
    </aside>
  );
}
