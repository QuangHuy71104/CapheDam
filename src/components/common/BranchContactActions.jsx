import { createPortal } from "react-dom";
import { useEffect, useId, useState } from "react";
import { getAssetUrl } from "../../config/assets.js";

function ContactActionItem({ children, className, external = false, href, onClick, isDisabled = false }) {
  if (!href) {
    return <div className={`${className} is-static`}>{children}</div>;
  }

  return (
    <a
      className={className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      aria-disabled={isDisabled || undefined}
      data-disabled={isDisabled ? "true" : undefined}
    >
      {children}
    </a>
  );
}

export function BranchContactActions({
  contactLabel,
  contactName,
  phone,
  phoneLabel,
  separatorLabel,
  zalo = phone,
  zaloLabel,
  isStoreOpen = true,
  closedNotice,
}) {
  const [popupState, setPopupState] = useState(() => ({
    isOpen: false,
    storeWasOpen: isStoreOpen,
  }));
  const popupTitleId = useId();
  const popupDescriptionId = useId();
  const phoneValue = String(phone ?? "").trim();
  const zaloValue = String(zalo ?? phone ?? "").trim();
  const zaloText = zaloLabel || zaloValue;
  const phoneDigits = phoneValue.replace(/[^+\d]/g, "");
  const zaloDigits = zaloValue.replace(/\D/g, "");
  const phoneHref = phoneDigits ? `tel:${phoneDigits}` : "";
  const zaloHref = zaloDigits ? `https://zalo.me/${zaloDigits}` : "";
  const closedTitle = closedNotice?.title ?? "Đã hết giờ làm việc";
  const closedDescription =
    closedNotice?.description ?? "Quán tạm ngưng hỗ trợ nhắn Zalo và gọi điện ngoài khung hoạt động.";
  const closedHoursPrefix = closedNotice?.hoursPrefix ?? "Khung giờ hỗ trợ";
  const closedHours = closedNotice?.hoursValue ?? "";
  const closedCloseLabel = closedNotice?.closeLabel ?? "Đóng";

  if (popupState.storeWasOpen !== isStoreOpen) {
    setPopupState({ isOpen: false, storeWasOpen: isStoreOpen });
  }

  const isClosedPopupOpen = popupState.isOpen && !isStoreOpen;

  useEffect(() => {
    if (!isClosedPopupOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPopupState({ isOpen: false, storeWasOpen: isStoreOpen });
      }
    };

    document.body.classList.add("branch-contact-popup-open");
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("branch-contact-popup-open");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isClosedPopupOpen, isStoreOpen]);

  const closeClosedPopup = () => {
    setPopupState({ isOpen: false, storeWasOpen: isStoreOpen });
  };

  const handleContactClick = (event) => {
    if (isStoreOpen) {
      return;
    }

    event.preventDefault();
    setPopupState({ isOpen: true, storeWasOpen: isStoreOpen });
  };

  if (!contactName && !phoneValue && !zaloValue) {
    return null;
  }

  return (
    <div className={`branch-contact-panel${isStoreOpen ? "" : " is-closed"}`}>
      {contactName ? (
        <p className="branch-contact-name">
          {contactLabel ? `${contactLabel}: ` : null}
          <strong>{contactName}</strong>
        </p>
      ) : null}

      <div className="branch-contact-actions">
        {zaloValue ? (
          <ContactActionItem
            className="branch-contact-action branch-contact-action-zalo"
            external
            href={zaloHref || undefined}
            onClick={handleContactClick}
            isDisabled={!isStoreOpen}
          >
            <span className="branch-contact-icon" aria-hidden="true">
              <img
                src={getAssetUrl("/images/optimized/zalo-96.webp")}
                alt=""
                width="96"
                height="96"
                loading="lazy"
                decoding="async"
              />
            </span>
            <span>{zaloText}</span>
          </ContactActionItem>
        ) : null}

        {zaloValue && phoneValue ? <p className="branch-contact-or">{separatorLabel}</p> : null}

        {phoneValue ? (
          <ContactActionItem
            className="branch-contact-action branch-contact-action-call"
            href={phoneHref || undefined}
            onClick={handleContactClick}
            isDisabled={!isStoreOpen}
          >
            <span>{phoneLabel}</span>
            <strong className="branch-contact-phone">{phoneValue}</strong>
          </ContactActionItem>
        ) : null}
      </div>

      {!isStoreOpen && isClosedPopupOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="branch-contact-popup-backdrop"
              role="presentation"
              onClick={closeClosedPopup}
            >
              <div
                className="branch-contact-popup"
                role="dialog"
                aria-modal="true"
                aria-labelledby={popupTitleId}
                aria-describedby={popupDescriptionId}
                onClick={(event) => event.stopPropagation()}
              >
                <h4 className="branch-contact-popup-title" id={popupTitleId}>
                  {closedTitle}
                </h4>
                <p className="branch-contact-popup-text" id={popupDescriptionId}>
                  {closedDescription}
                </p>
                <div className="branch-contact-popup-actions">
                  {closedHours ? (
                    <p className="branch-contact-popup-hours">
                      <span>{closedHoursPrefix}</span>
                      <strong>{closedHours}</strong>
                    </p>
                  ) : null}
                  <button
                    type="button"
                    className="btn btn-primary branch-contact-popup-close"
                    onClick={closeClosedPopup}
                  >
                    {closedCloseLabel}
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
