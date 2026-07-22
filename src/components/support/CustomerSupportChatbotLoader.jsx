import { lazy, Suspense, useState } from "react";
import "./customer-support-chatbot-launcher.css";
import { getCustomerSupportAiAvailability } from "../../utils/customerSupportChatbotAi.js";
import { getAssetUrl } from "../../config/assets.js";

const KAPI_AVATAR_SRC = getAssetUrl("/images/optimized/kapi-avatar-96.webp");
const LazyCustomerSupportChatbot = lazy(() =>
  import("./CustomerSupportChatbot.jsx").then((module) => ({
    default: module.CustomerSupportChatbot,
  }))
);

const LAUNCHER_COPY = {
  vi: {
    label: "Kapi hỗ trợ",
    openLabel: "Mở Kapi hỗ trợ khách hàng",
    loadingLabel: "Đang mở Kapi hỗ trợ",
    presenceLabel: "Kapi đang online",
    busyLabel: "Kapi đang bận",
  },
  en: {
    label: "Chat with Kapi",
    openLabel: "Open Kapi customer support chat",
    loadingLabel: "Opening Kapi customer support",
    presenceLabel: "Kapi is online",
    busyLabel: "Kapi is busy",
  },
};

function ChatbotLauncher({ hidden, language, loading = false, onOpen }) {
  const copy = LAUNCHER_COPY[language] ?? LAUNCHER_COPY.vi;
  const availability = getCustomerSupportAiAvailability();

  return (
    <aside
      className={`support-chatbot${hidden ? " is-hidden" : ""}`}
      aria-label={copy.label}
      data-availability={availability}
    >
      <button
        type="button"
        className="support-chatbot-toggle"
        onClick={onOpen}
        aria-busy={loading || undefined}
        aria-label={loading ? copy.loadingLabel : copy.openLabel}
        disabled={loading}
      >
        <span className="sr-only" role="status">
          {availability === "busy" ? copy.busyLabel : copy.presenceLabel}
        </span>
        <span
          className="support-chatbot-avatar support-chatbot-avatar-toggle"
          aria-hidden="true"
        >
          <img
            src={KAPI_AVATAR_SRC}
            alt=""
            width="96"
            height="96"
            decoding="async"
          />
        </span>
        <span className="support-chatbot-toggle-copy">
          <strong>{copy.label}</strong>
        </span>
      </button>
    </aside>
  );
}

export function CustomerSupportChatbotLoader(props) {
  const [isActivated, setIsActivated] = useState(false);

  if (!isActivated) {
    return (
      <ChatbotLauncher
        hidden={props.hidden}
        language={props.language}
        onOpen={() => setIsActivated(true)}
      />
    );
  }

  return (
    <Suspense
      fallback={
        <ChatbotLauncher hidden={props.hidden} language={props.language} loading />
      }
    >
      <LazyCustomerSupportChatbot {...props} initiallyOpen />
    </Suspense>
  );
}
