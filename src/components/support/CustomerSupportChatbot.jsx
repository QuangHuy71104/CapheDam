import { useEffect, useMemo, useRef, useState } from "react";
import "./customer-support-chatbot.css";
import {
  createCustomerSupportReply,
  createInitialCustomerSupportMessage,
  detectCustomerSupportLanguage,
  getCustomerSupportChatbotCopy,
} from "../../utils/customerSupportChatbot.js";
import { getRouteHref } from "../../utils/navigation.js";
import { getAssetUrl } from "../../config/assets.js";
import {
  getCustomerSupportAiAvailability,
  isCustomerSupportAiConfigured,
  isCustomerSupportAiBusyError,
  markCustomerSupportAiBusy,
  resetCustomerSupportAiSession,
  requestCustomerSupportAiReply,
} from "../../utils/customerSupportChatbotAi.js";

const MAX_MESSAGES = 12;
const LOCAL_REPLY_DELAY_MS = 60;
const ASSISTANT_AVATAR_SRC = getAssetUrl("/images/optimized/kapi-avatar-96.webp");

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

function createAssistantMessage(text, actions = []) {
  return {
    role: "assistant",
    text,
    actions,
  };
}

function addFirstReplyGreeting(reply, language, isFirstReply) {
  if (!isFirstReply || reply?.role !== "assistant" || !reply.text) {
    return reply;
  }

  const greeting = language === "en"
    ? "Hi, Kapi here!"
    : "Chào bạn, mình là Kapi đây!";

  return {
    ...reply,
    text: `${greeting}\n${reply.text}`,
  };
}

function createLinkAction(label, href, options = {}) {
  if (!label || !href) {
    return null;
  }

  return {
    type: "link",
    label,
    href,
    external: options.external ?? true,
    routeKey: options.routeKey ?? null,
  };
}

function dedupeActions(actions) {
  const seen = new Set();

  return actions.filter((action) => {
    if (!action?.label) {
      return false;
    }

    const identity = [
      action.type,
      action.label,
      action.href ?? "",
      action.routeKey ?? "",
      action.prompt ?? "",
      action.pickerMode ?? "",
    ].join("|");

    if (seen.has(identity)) {
      return false;
    }

    seen.add(identity);
    return true;
  });
}

function createDefaultAiActions(copy) {
  return dedupeActions([
    createLinkAction(copy.actions.viewMenu, getRouteHref("menu"), {
      external: false,
      routeKey: "menu",
    }),
    createLinkAction(copy.actions.viewStore, getRouteHref("store"), {
      external: false,
      routeKey: "store",
    }),
    createLinkAction(copy.actions.viewContact, getRouteHref("contact"), {
      external: false,
      routeKey: "contact",
    }),
  ]).slice(0, 3);
}

function buildAiReplyActions({
  content,
  copy,
  language,
  message,
  storeContent,
  storeStatus,
}) {
  let localReply;

  try {
    localReply = createCustomerSupportReply({
      content,
      language,
      message,
      storeContent,
      storeStatus,
    });
  } catch {
    return createDefaultAiActions(copy);
  }

  const linkActions = dedupeActions(
    (Array.isArray(localReply?.actions) ? localReply.actions : [])
      .map((action) => {
        if (action?.type === "route" && action.routeKey) {
          return createLinkAction(action.label, getRouteHref(action.routeKey), {
            external: false,
            routeKey: action.routeKey,
          });
        }

        if (action?.type === "link" && action.href) {
          return createLinkAction(action.label, action.href, {
            external: action.external !== false,
          });
        }

        if (action?.type === "contactPicker" && action.pickerMode) {
          return {
            type: "contactPicker",
            label: action.label,
            pickerMode: action.pickerMode,
          };
        }

        return null;
      })
      .filter(Boolean)
  );

  if (linkActions.length > 0) {
    return linkActions.slice(0, 3);
  }

  return createDefaultAiActions(copy);
}

function localizeAiActions(actions, labels) {
  if (!labels || typeof labels !== "object") {
    return actions;
  }

  const getLabelKey = (action) => {
    if (action?.type === "contactPicker") {
      return action.pickerMode?.includes("zalo")
        ? "chooseZaloBranch"
        : action.pickerMode?.includes("call")
          ? "chooseCallBranch"
          : null;
    }

    if (action?.routeKey === "store") return "viewStore";
    if (action?.routeKey === "menu") return "viewMenu";
    if (action?.routeKey === "contact") return "viewContact";
    if (action?.routeKey === "careers") return "viewCareers";

    if (action?.type === "link" && /shopee/i.test(action.href ?? "")) {
      return "orderOnline";
    }

    return null;
  };

  return actions.map((action) => {
    const labelKey = getLabelKey(action);
    const localizedLabel = labelKey ? String(labels[labelKey] ?? "").trim() : "";

    return localizedLabel ? { ...action, label: localizedLabel } : action;
  });
}

function renderRichText(text) {
  const normalizedText = typeof text === "string" ? text : "";
  const lines = normalizedText.split("\n");
  const linkPattern = /(https?:\/\/[^\s]+|tel:[^\s]+)/g;

  return lines.map((line, lineIndex) => {
    const parts = line.split(linkPattern);

    return (
      <span key={`line-${lineIndex}`}>
        {parts.map((part, partIndex) => {
          if (!part) {
            return null;
          }

          if (/^(https?:\/\/|tel:)/i.test(part)) {
            const isPhoneLink = part.startsWith("tel:");

            return (
              <a
                key={`part-${lineIndex}-${partIndex}`}
                className="support-chatbot-inline-link"
                href={part}
                target={isPhoneLink ? undefined : "_blank"}
                rel={isPhoneLink ? undefined : "noreferrer noopener"}
              >
                {part}
              </a>
            );
          }

          return <span key={`part-${lineIndex}-${partIndex}`}>{part}</span>;
        })}
        {lineIndex < lines.length - 1 ? <br /> : null}
      </span>
    );
  });
}

function ensureReplyHasInlineLink(text, actions) {
  const normalizedText = typeof text === "string" ? text.trim() : "";

  if (/https?:\/\/|tel:/i.test(normalizedText)) {
    return normalizedText;
  }

  const actionLinks = dedupeActions(
    (Array.isArray(actions) ? actions : []).filter(
      (action) => action?.type === "link" && action?.href
    )
  )
    .map((action) => action.href)
    .slice(0, 2);

  if (actionLinks.length === 0) {
    return normalizedText;
  }

  return [normalizedText, ...actionLinks].filter(Boolean).join("\n");
}

export function CustomerSupportChatbot({
  content,
  contentByLanguage,
  hidden = false,
  initiallyOpen = false,
  language = "vi",
  onNavigate,
  onOpenContactRail,
  storeContent,
  storeContentByLanguage,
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

  const [isOpen, setIsOpen] = useState(() => initiallyOpen);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isAssistantAvatarBroken, setIsAssistantAvatarBroken] = useState(false);
  const [aiAvailability, setAiAvailability] = useState(getCustomerSupportAiAvailability);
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
    () => {
      isMountedRef.current = true;

      return () => {
        isMountedRef.current = false;

        if (timeoutRef.current) {
          window.clearTimeout(timeoutRef.current);
        }

        aiAbortRef.current?.abort();
        resetCustomerSupportAiSession();
      };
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

    resetCustomerSupportAiSession();
  };

  const appendReply = (requestId, reply, replyLanguage) => {
    if (!isMountedRef.current || requestId !== requestIdRef.current) {
      return null;
    }

    const messageWithId = createMessageWithId(
      addFirstReplyGreeting(reply, replyLanguage, requestId === 1)
    );

    setMessages((currentMessages) =>
      clampMessages([...currentMessages, messageWithId])
    );
    setIsTyping(false);
    return messageWithId.id;
  };

  const queueLocalReply = (requestId, reply, replyLanguage) => {
    timeoutRef.current = window.setTimeout(() => {
      appendReply(requestId, reply, replyLanguage);
      timeoutRef.current = null;
    }, LOCAL_REPLY_DELAY_MS);
  };

  const createLocalFallbackReply = ({
    message,
    replyContent,
    replyCopy,
    replyLanguage,
    replyStoreContent,
  }) => {
    try {
      return createCustomerSupportReply({
        content: replyContent,
        language: replyLanguage,
        message,
        storeContent: replyStoreContent,
        storeStatus,
      });
    } catch (error) {
      console.error("Customer support local reply failed; using generic fallback.", error);
      return createAssistantMessage(replyCopy.fallback);
    }
  };

  const sendMessage = (nextMessage) => {
    const trimmedMessage = nextMessage.trim();

    if (!trimmedMessage || isTyping) {
      return;
    }

    const replyLanguage = detectCustomerSupportLanguage(trimmedMessage, language);
    const replyContent = contentByLanguage?.[replyLanguage] ?? content;
    const replyStoreContent = storeContentByLanguage?.[replyLanguage] ?? storeContent;
    const replyCopy = getCustomerSupportChatbotCopy(
      replyLanguage === "auto" ? language : replyLanguage
    );
    const localFallbackRequest = {
      message: trimmedMessage,
      replyContent,
      replyCopy,
      replyLanguage,
      replyStoreContent,
    };

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    setMessages((currentMessages) =>
      clampMessages([...currentMessages, createMessageWithId(createUserMessage(trimmedMessage))])
    );
    setInputValue("");
    setIsTyping(true);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    if (aiAbortRef.current) {
      aiAbortRef.current.abort();
      aiAbortRef.current = null;
    }

    if (!isAiConfigured) {
      queueLocalReply(
        requestId,
        createLocalFallbackReply(localFallbackRequest),
        replyLanguage
      );
      return;
    }

    const controller = new AbortController();
    aiAbortRef.current = controller;

    void (async () => {
      try {
        const aiActions = buildAiReplyActions({
          content: replyContent,
          copy: replyCopy,
          language: replyLanguage,
          message: trimmedMessage,
          storeContent: replyStoreContent,
          storeStatus,
        });
        const aiReply = await requestCustomerSupportAiReply({
          content: replyContent,
          language: replyLanguage,
          message: trimmedMessage,
          storeContent: replyStoreContent,
          storeStatus,
          conversationStarted: requestId > 1,
          signal: controller.signal,
        });

        if (aiReply?.text) {
          const localizedActions = localizeAiActions(
            aiActions,
            aiReply.actionLabels
          );
          appendReply(
            requestId,
            {
              ...createAssistantMessage(
                ensureReplyHasInlineLink(aiReply.text, localizedActions)
              ),
              actions: localizedActions,
            },
            replyLanguage
          );
        }
      } catch (error) {
        if (error?.name === "AbortError") {
          return;
        }

        console.warn("Customer support AI request failed.", error);
        if (isCustomerSupportAiBusyError(error)) {
          markCustomerSupportAiBusy();
          setAiAvailability("busy");
        }
        appendReply(
          requestId,
          createLocalFallbackReply(localFallbackRequest),
          replyLanguage
        );
      } finally {
        if (aiAbortRef.current === controller) {
          aiAbortRef.current = null;
        }
      }
    })();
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
      return;
    }

    if (action.type === "contactPicker" && action.pickerMode) {
      setIsOpen(false);
      onOpenContactRail?.(action.pickerMode);
    }
  };

  const handleLinkActionClick = (event, action) => {
    if (!action) {
      return;
    }

    if (
      action.routeKey &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      setIsOpen(false);
      onNavigate?.(action.routeKey);
      return;
    }

    setIsOpen(false);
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
          onClick={(event) => handleLinkActionClick(event, action)}
        >
          {action.label}
        </a>
      );
    }

    return (
      <button
        type="button"
        key={`${action.type}-${action.label}`}
        className={`support-chatbot-chip${
          action.type === "route" || action.type === "contactPicker" ? " is-route" : ""
        }`}
        onClick={() => handleActionClick(action)}
      >
        {action.label}
      </button>
    );
  };

  const renderAssistantAvatar = (className) => (
    <span className={`support-chatbot-avatar ${className}`.trim()} aria-hidden="true">
      {isAssistantAvatarBroken ? (
        <span className="support-chatbot-avatar-fallback">{renderSparkIcon()}</span>
      ) : (
        <img
          src={ASSISTANT_AVATAR_SRC}
          alt=""
          width="96"
          height="96"
          loading="lazy"
          decoding="async"
          onError={() => setIsAssistantAvatarBroken(true)}
        />
      )}
    </span>
  );

  return (
    <aside
      className={`support-chatbot${isOpen ? " is-open" : ""}${hidden ? " is-hidden" : ""}`}
      aria-label={copy.title}
      data-availability={aiAvailability}
    >
      {isOpen ? (
        <section
          className={`support-chatbot-panel${
            !storeStatus.isOpen && copy.note ? " has-note" : ""
          }`}
          id="support-chatbot-panel"
          role="dialog"
          aria-modal="false"
          aria-label={copy.title}
        >
          <header className="support-chatbot-head">
            <div className="support-chatbot-head-copy">
              <div className="support-chatbot-head-profile">
                {renderAssistantAvatar("support-chatbot-avatar-head")}
                <div className="support-chatbot-head-profile-copy">
                  {copy.badge ? (
                    <span className="support-chatbot-kicker">{copy.badge}</span>
                  ) : null}
                  <h2>{copy.title}</h2>
                  <span className="support-chatbot-presence" role="status">
                    <span className="support-chatbot-presence-dot" aria-hidden="true" />
                    {aiAvailability === "busy"
                      ? language === "vi" ? "Đang bận" : "Busy now"
                      : language === "vi" ? "Đang online" : "Online now"}
                  </span>
                </div>
              </div>
              {copy.subtitle ? <p>{copy.subtitle}</p> : null}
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

          {!storeStatus.isOpen && copy.note ? (
            <aside className="support-chatbot-note" role="note">
              <span className="support-chatbot-note-icon" aria-hidden="true">i</span>
              <span className="support-chatbot-note-copy">
                <strong>{language === "vi" ? "Lưu ý tự động" : "Automated notice"}</strong>
                <span>{copy.note}</span>
              </span>
            </aside>
          ) : null}

          <div className="support-chatbot-messages" ref={messagesRef} role="log" aria-live="polite">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`support-chatbot-message is-${message.role}`}
              >
                <div className="support-chatbot-bubble">
                  <p>{renderRichText(message.text)}</p>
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
        <span className="sr-only" role="status">
          {aiAvailability === "busy"
            ? language === "vi" ? "Kapi đang bận" : "Kapi is busy"
            : language === "vi" ? "Kapi đang online" : "Kapi is online"}
        </span>
        {renderAssistantAvatar("support-chatbot-avatar-toggle")}
        <span className="support-chatbot-toggle-copy">
          <strong>{copy.toggleLabel}</strong>
          {copy.badge ? <span>{copy.badge}</span> : null}
        </span>
      </button>
    </aside>
  );
}
