import { useEffect, useRef, useState } from "react";
import { getAssetUrl } from "../../config/assets.js";

function renderPhoneIcon() {
  return (
    <svg className="floating-contact-vector" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="M5 5.8c0 7.3 5.9 13.2 13.2 13.2h1.3a.9.9 0 0 0 .9-.9v-2.8a.9.9 0 0 0-.77-.89l-2.98-.43a.9.9 0 0 0-.87.38l-.83 1.11a14.02 14.02 0 0 1-6.39-6.39l1.11-.83a.9.9 0 0 0 .38-.87l-.43-2.98A.9.9 0 0 0 8.7 4.5H5.9a.9.9 0 0 0-.9.9Z" />
    </svg>
  );
}

function renderArrowUpIcon() {
  return (
    <svg className="floating-contact-vector" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="M12 18V7" />
      <path d="m7.5 11.5 4.5-4.5 4.5 4.5" />
    </svg>
  );
}

function renderMoreIcon() {
  return (
    <svg
      className="floating-contact-vector"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden="true"
    >
      <circle cx="5" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="19" cy="12" r="1.4" />
    </svg>
  );
}

function renderCloseIcon() {
  return (
    <svg className="floating-contact-close-vector" viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="m7 7 10 10" />
      <path d="m17 7-10 10" />
    </svg>
  );
}

function getPickerChannel(mode) {
  return String(mode ?? "").includes("zalo") ? "zalo" : "call";
}

function isRecruitmentPickerMode(mode) {
  return String(mode ?? "").startsWith("recruitment-");
}

function renderPickerKindIcon(mode) {
  if (getPickerChannel(mode) === "zalo") {
    return (
      <img
        className="floating-contact-asset"
        src={getAssetUrl("/images/optimized/zalo-96.webp")}
        alt=""
        width="96"
        height="96"
        decoding="async"
      />
    );
  }

  return renderPhoneIcon();
}

function isSvgLabel(value) {
  return value?.trim?.().startsWith("<svg");
}

function renderFacebookIcon(social) {
  if (social?.iconSrc) {
    return (
      <img
        className="floating-contact-asset"
        src={social.iconSrc}
        alt=""
        width="32"
        height="32"
        decoding="async"
      />
    );
  }

  if (isSvgLabel(social?.shortLabel)) {
    return (
      <span
        className="floating-contact-social-icon"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: social.shortLabel }}
      />
    );
  }

  return <span className="floating-contact-fallback">{social?.shortLabel ?? "f"}</span>;
}

function parseContactValue(value) {
  const phoneValue = String(value ?? "").trim();

  return {
    phoneValue,
    phoneDigits: phoneValue.replace(/[^+\d]/g, ""),
    zaloDigits: phoneValue.replace(/\D/g, ""),
  };
}

function buildBranchChoices(contact, labels) {
  const fallbackContact = parseContactValue(contact?.branchContactDefaultPhone);
  const branches = Array.isArray(contact?.branches) ? contact.branches : [];
  const options = branches
    .map((branch, index) => {
      const preferredValue =
        branch?.contactPhone ?? branch?.contactZalo ?? fallbackContact.phoneValue;
      const branchContact = parseContactValue(preferredValue);

      if (!branchContact.phoneDigits && !branchContact.zaloDigits) {
        return null;
      }

      const branchMeta = [branch?.area, branch?.locality].filter(Boolean).join(" | ");
      const displayName = branch?.name || `${labels.branchFallback} ${index + 1}`;
      const displayPhone = branchContact.phoneValue || fallbackContact.phoneValue;

      return {
        key: `branch-${displayName}-${index}`,
        name: displayName,
        meta: branchMeta,
        phoneText: displayPhone ? `${labels.phonePrefix}: ${displayPhone}` : "",
        contactText: "",
        callHref: branchContact.phoneDigits ? `tel:${branchContact.phoneDigits}` : "",
        zaloHref: branchContact.zaloDigits ? `https://zalo.me/${branchContact.zaloDigits}` : "",
      };
    })
    .filter(Boolean);

  return options;
}

function buildRecruitmentChoices(careers, labels) {
  const hiringBranches = Array.isArray(careers?.hiringBranches) ? careers.hiringBranches : [];

  return hiringBranches
    .map((branch, index) => {
      const recruiterPhone = parseContactValue(branch?.contact?.phone);

      if (!recruiterPhone.phoneDigits && !recruiterPhone.zaloDigits) {
        return null;
      }

      return {
        key: `recruitment-${branch?.name ?? "branch"}-${index}`,
        name: branch?.name || `${labels.branchFallback} ${index + 1}`,
        meta: branch?.area ?? "",
        contactText: branch?.contact?.name
          ? `${labels.recruiterPrefix}: ${branch.contact.name}`
          : "",
        phoneText: recruiterPhone.phoneValue
          ? `${labels.phonePrefix}: ${recruiterPhone.phoneValue}`
          : "",
        callHref: recruiterPhone.phoneDigits ? `tel:${recruiterPhone.phoneDigits}` : "",
        zaloHref: recruiterPhone.zaloDigits ? `https://zalo.me/${recruiterPhone.zaloDigits}` : "",
      };
    })
    .filter(Boolean);
}

function FloatingAction({ action }) {
  const content = (
    <>
      <span className="floating-contact-label" aria-hidden="true">
        {action.label}
      </span>
      <span className="floating-contact-action-inner">{action.icon}</span>
    </>
  );

  if (action.kind === "button") {
    return (
      <button
        type="button"
        className={`floating-contact-action ${action.className}`}
        onClick={action.onClick}
        aria-controls={action.controls}
        aria-expanded={
          typeof action.expanded === "boolean" ? action.expanded : undefined
        }
        aria-label={action.label}
        title={action.label}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      className={`floating-contact-action ${action.className}`}
      href={action.href}
      target={action.external ? "_blank" : undefined}
      rel={action.external ? "noreferrer noopener" : undefined}
      onClick={action.onClick}
      aria-label={action.label}
      title={action.label}
    >
      {content}
    </a>
  );
}

export function FloatingContactRail({
  careers,
  contact,
  footerSocials = [],
  hidden = false,
  initialPickerMode = null,
  language = "vi",
  storeStatus,
}) {
  const [pickerMode, setPickerMode] = useState(() => initialPickerMode);
  const [isMobileActionsOpen, setIsMobileActionsOpen] = useState(false);
  const railRef = useRef(null);
  const pickerId = "floating-contact-picker";
  const facebookSocial =
    footerSocials.find((social) => /facebook/i.test(social.label ?? "")) ?? footerSocials[0];
  const labels =
    language === "vi"
      ? {
          rail: "Liên hệ nhanh",
          zalo: "Nhắn Zalo",
          call: "Gọi quán",
          facebook: facebookSocial?.label ?? "Facebook",
          top: "Lên đầu trang",
          openActions: "Mở thao tác nhanh",
          closeActions: "Đóng thao tác nhanh",
          pickerZaloTitle: "Chọn chi nhánh để nhắn Zalo",
          pickerCallTitle: "Chọn chi nhánh để gọi điện",
          pickerRecruitmentZaloTitle: "Chọn chi nhánh đang tuyển để nhắn Zalo",
          pickerRecruitmentCallTitle: "Chọn chi nhánh đang tuyển để gọi điện",
          pickerClose: "Đóng danh sách",
          pickerEmpty: "Hiện chưa có thông tin liên hệ phù hợp.",
          closedTitle: "Đã hết giờ làm việc",
          closedDescription:
            "Quán tạm ngưng hỗ trợ nhắn Zalo và gọi điện ngoài khung hoạt động.",
          closedHoursPrefix: "Khung giờ hỗ trợ",
          branchFallback: "Chi nhánh",
          recruiterPrefix: "Người phụ trách",
          phonePrefix: "Số",
        }
      : {
          rail: "Quick actions",
          zalo: "Zalo",
          call: "Call store",
          facebook: facebookSocial?.label ?? "Facebook",
          top: "Back to top",
          openActions: "Open quick actions",
          closeActions: "Close quick actions",
          pickerZaloTitle: "Choose a branch for Zalo",
          pickerCallTitle: "Choose a branch to call",
          pickerRecruitmentZaloTitle: "Choose a hiring branch for Zalo",
          pickerRecruitmentCallTitle: "Choose a hiring branch to call",
          pickerClose: "Close list",
          pickerEmpty: "No matching contact information yet.",
          closedTitle: "Outside working hours",
          closedDescription:
            "Zalo messaging and phone calls are unavailable outside store hours.",
          closedHoursPrefix: "Support hours",
          branchFallback: "Branch",
          recruiterPrefix: "Recruiter",
          phonePrefix: "Phone",
        };

  const branchChoices = buildBranchChoices(contact, labels);
  const recruitmentChoices = buildRecruitmentChoices(careers, labels);
  const canPickZalo = branchChoices.some((choice) => Boolean(choice.zaloHref));
  const canPickCall = branchChoices.some((choice) => Boolean(choice.callHref));
  const pickerChannel = getPickerChannel(pickerMode);
  const isRecruitmentMode = isRecruitmentPickerMode(pickerMode);
  const pickerOptions = (
    isRecruitmentMode ? recruitmentChoices : branchChoices
  ).filter((choice) =>
    pickerChannel === "zalo" ? Boolean(choice.zaloHref) : Boolean(choice.callHref)
  );
  const respectsStoreHours = !isRecruitmentMode;
  const isStoreClosed = respectsStoreHours && storeStatus?.isOpen === false;
  const supportHours = storeStatus?.hours ?? "6:00 - 17:00";
  const pickerTitle = isRecruitmentMode
    ? pickerChannel === "zalo"
      ? labels.pickerRecruitmentZaloTitle
      : labels.pickerRecruitmentCallTitle
    : pickerChannel === "zalo"
      ? labels.pickerZaloTitle
      : labels.pickerCallTitle;
  const pickerDialogLabel = isStoreClosed ? labels.closedTitle : pickerTitle;
  const pickerKindLabel = pickerChannel === "zalo" ? labels.zalo : labels.call;

  useEffect(() => {
    if (!pickerMode || hidden) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (railRef.current?.contains(event.target)) {
        return;
      }

      setPickerMode(null);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPickerMode(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [hidden, pickerMode]);

  useEffect(() => {
    if (!isMobileActionsOpen || hidden) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!railRef.current?.contains(event.target)) {
        setIsMobileActionsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileActionsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [hidden, isMobileActionsOpen]);

  const togglePicker = (nextMode) => {
    setIsMobileActionsOpen(false);
    setPickerMode((currentMode) => (currentMode === nextMode ? null : nextMode));
  };

  const actions = [
    facebookSocial?.href
      ? {
          kind: "link",
          className: "is-facebook",
          external: true,
          href: facebookSocial.href,
          icon: renderFacebookIcon(facebookSocial),
          label: labels.facebook,
        }
      : null,
    canPickZalo
      ? {
          kind: "button",
          className: "is-zalo",
          icon: (
            <img
              className="floating-contact-asset"
              src={getAssetUrl("/images/optimized/zalo-96.webp")}
              alt=""
              width="96"
              height="96"
              decoding="async"
            />
          ),
          label: labels.zalo,
          controls: pickerId,
          expanded: pickerMode === "zalo",
          onClick: () => togglePicker("zalo"),
        }
      : null,
    canPickCall
      ? {
          kind: "button",
          className: "is-call",
          icon: renderPhoneIcon(),
          label: labels.call,
          controls: pickerId,
          expanded: pickerMode === "call",
          onClick: () => togglePicker("call"),
        }
      : null,
    {
      kind: "button",
      className: "is-top",
      icon: renderArrowUpIcon(),
      label: labels.top,
      onClick: () => {
        setIsMobileActionsOpen(false);
        setPickerMode(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
  ].filter(Boolean);

  if (actions.length === 0) {
    return null;
  }

  return (
    <aside
      ref={railRef}
      className={`floating-contact-rail${hidden ? " is-hidden" : ""}${
        isMobileActionsOpen ? " is-mobile-expanded" : ""
      }`}
      aria-label={labels.rail}
    >
      {pickerMode && !hidden ? (
        <section
          className={`floating-contact-picker is-${pickerChannel}`}
          id={pickerId}
          role="dialog"
          aria-modal="false"
          aria-label={pickerDialogLabel}
        >
          <header className="floating-contact-picker-head">
            <div className="floating-contact-picker-head-main">
              <span className={`floating-contact-picker-kind is-${pickerChannel}`} aria-hidden="true">
                <span className="floating-contact-picker-kind-icon">
                  {renderPickerKindIcon(pickerMode)}
                </span>
                <span>{pickerKindLabel}</span>
              </span>
              {!isStoreClosed ? <h3 className="floating-contact-picker-title">{pickerTitle}</h3> : null}
            </div>
            <button
              type="button"
              className="floating-contact-picker-close"
              onClick={() => setPickerMode(null)}
              aria-label={labels.pickerClose}
            >
              {renderCloseIcon()}
            </button>
          </header>

          {isStoreClosed ? (
            <div className="floating-contact-picker-closed" role="status" aria-live="polite">
              <p className="floating-contact-picker-closed-title">{labels.closedTitle}</p>
              <p className="floating-contact-picker-closed-text">{labels.closedDescription}</p>
              <p className="floating-contact-picker-closed-hours">
                <span>{labels.closedHoursPrefix}</span>
                <strong>{supportHours}</strong>
              </p>
            </div>
          ) : pickerOptions.length > 0 ? (
            <ul className="floating-contact-picker-list">
              {pickerOptions.map((option) => {
                const targetHref = pickerChannel === "zalo" ? option.zaloHref : option.callHref;
                const isExternal = pickerChannel === "zalo";

                return (
                  <li key={option.key}>
                    <a
                      className="floating-contact-picker-item"
                      href={targetHref}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      onClick={() => setPickerMode(null)}
                    >
                      <span className="floating-contact-picker-item-kind" aria-hidden="true">
                        {renderPickerKindIcon(pickerMode)}
                      </span>
                      <span className="floating-contact-picker-item-copy">
                        <strong>{option.name}</strong>
                        {option.meta ? <span>{option.meta}</span> : null}
                        {option.contactText ? <span>{option.contactText}</span> : null}
                        {option.phoneText ? <em>{option.phoneText}</em> : null}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="floating-contact-picker-empty">{labels.pickerEmpty}</p>
          )}
        </section>
      ) : null}

      <div className="floating-contact-shell">
        <div
          id="floating-contact-actions"
          className="floating-contact-actions"
        >
          {actions.map((action) => {
            const actionWithCollapse = {
              ...action,
              onClick: (event) => {
                action.onClick?.(event);
                setIsMobileActionsOpen(false);
              },
            };

            return (
              <FloatingAction
                action={actionWithCollapse}
                key={`${action.kind}-${action.className}`}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="floating-contact-mobile-toggle"
          aria-expanded={isMobileActionsOpen}
          aria-controls="floating-contact-actions"
          aria-label={isMobileActionsOpen ? labels.closeActions : labels.openActions}
          title={isMobileActionsOpen ? labels.closeActions : labels.openActions}
          onClick={() => setIsMobileActionsOpen((current) => !current)}
        >
          {renderMoreIcon()}
        </button>
      </div>
    </aside>
  );
}
