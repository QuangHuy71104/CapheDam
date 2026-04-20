import { useEffect, useMemo, useRef, useState } from "react";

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

function renderPickerKindIcon(kind) {
  if (kind === "zalo") {
    return <img className="floating-contact-asset" src="/images/ui/zalo.png" alt="" />;
  }

  return renderPhoneIcon();
}

function isSvgLabel(value) {
  return value?.trim?.().startsWith("<svg");
}

function renderFacebookIcon(social) {
  if (social?.iconSrc) {
    return <img className="floating-contact-asset" src={social.iconSrc} alt="" />;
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
  contact,
  footerSocials = [],
  hidden = false,
  language = "vi",
  storeStatus,
}) {
  const [pickerKind, setPickerKind] = useState(null);
  const railRef = useRef(null);
  const pickerId = "floating-contact-picker";
  const facebookSocial =
    footerSocials.find((social) => /facebook/i.test(social.label ?? "")) ?? footerSocials[0];
  const labels = useMemo(
    () =>
      language === "vi"
        ? {
            rail: "Liên hệ nhanh",
            zalo: "Nhắn Zalo",
            call: "Gọi quán",
            facebook: facebookSocial?.label ?? "Facebook",
            top: "Lên đầu trang",
            pickerZaloTitle: "Chọn chi nhánh để nhắn Zalo",
            pickerCallTitle: "Chọn chi nhánh để gọi điện",
            pickerClose: "Đóng danh sách",
            pickerEmpty: "Hiện chưa có thông tin liên hệ phù hợp.",
            closedTitle: "Đã hết giờ làm việc",
            closedDescription:
              "Quán tạm ngưng hỗ trợ nhắn Zalo và gọi điện ngoài khung hoạt động.",
            closedHoursPrefix: "Khung giờ hỗ trợ",
            hotline: contact?.hotlineLabel ?? "Đường dây nóng (anh Đạm)",
            branchFallback: "Chi nhánh",
            phonePrefix: "Số",
          }
        : {
            rail: "Quick actions",
            zalo: "Zalo",
            call: "Call store",
            facebook: facebookSocial?.label ?? "Facebook",
            top: "Back to top",
            pickerZaloTitle: "Choose a branch for Zalo",
            pickerCallTitle: "Choose a branch to call",
            pickerClose: "Close list",
            pickerEmpty: "No matching contact information yet.",
            closedTitle: "Outside working hours",
            closedDescription:
              "Zalo messaging and phone calls are unavailable outside store hours.",
            closedHoursPrefix: "Support hours",
            hotline: contact?.hotlineLabel ?? "Hotline (Mr. Dam)",
            branchFallback: "Branch",
            phonePrefix: "Phone",
          },
    [contact?.hotlineLabel, facebookSocial?.label, language]
  );

  const branchChoices = useMemo(() => {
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
          callHref: branchContact.phoneDigits ? `tel:${branchContact.phoneDigits}` : "",
          zaloHref: branchContact.zaloDigits ? `https://zalo.me/${branchContact.zaloDigits}` : "",
        };
      })
      .filter(Boolean);

    const hotlineContact = parseContactValue(contact?.hotlinePhone ?? fallbackContact.phoneValue);

    if (hotlineContact.phoneDigits || hotlineContact.zaloDigits) {
      options.push({
        key: "hotline",
        name: labels.hotline,
        meta: "",
        phoneText: hotlineContact.phoneValue ? `${labels.phonePrefix}: ${hotlineContact.phoneValue}` : "",
        callHref: hotlineContact.phoneDigits ? `tel:${hotlineContact.phoneDigits}` : "",
        zaloHref: hotlineContact.zaloDigits ? `https://zalo.me/${hotlineContact.zaloDigits}` : "",
      });
    }

    return options;
  }, [
    contact?.branchContactDefaultPhone,
    contact?.branches,
    contact?.hotlinePhone,
    labels.branchFallback,
    labels.hotline,
    labels.phonePrefix,
  ]);

  const canPickZalo = branchChoices.some((choice) => Boolean(choice.zaloHref));
  const canPickCall = branchChoices.some((choice) => Boolean(choice.callHref));

  const pickerOptions =
    pickerKind === "zalo"
      ? branchChoices.filter((choice) => Boolean(choice.zaloHref))
      : branchChoices.filter((choice) => Boolean(choice.callHref));
  const isStoreClosed = storeStatus?.isOpen === false;
  const supportHours = storeStatus?.hours ?? "5:30 - 17:00";

  const pickerTitle = pickerKind === "zalo" ? labels.pickerZaloTitle : labels.pickerCallTitle;
  const pickerDialogLabel = isStoreClosed ? labels.closedTitle : pickerTitle;
  const pickerKindLabel = pickerKind === "zalo" ? labels.zalo : labels.call;

  useEffect(() => {
    if (!pickerKind) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (railRef.current?.contains(event.target)) {
        return;
      }

      setPickerKind(null);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPickerKind(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [pickerKind]);

  useEffect(() => {
    if (hidden) {
      setPickerKind(null);
    }
  }, [hidden]);

  const togglePicker = (nextKind) => {
    setPickerKind((currentKind) => (currentKind === nextKind ? null : nextKind));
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
          icon: <img className="floating-contact-asset" src="/images/ui/zalo.png" alt="" />,
          label: labels.zalo,
          controls: pickerId,
          expanded: pickerKind === "zalo",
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
          expanded: pickerKind === "call",
          onClick: () => togglePicker("call"),
        }
      : null,
    {
      kind: "button",
      className: "is-top",
      icon: renderArrowUpIcon(),
      label: labels.top,
      onClick: () => {
        setPickerKind(null);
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
      className={`floating-contact-rail${hidden ? " is-hidden" : ""}`}
      aria-label={labels.rail}
    >
      {pickerKind ? (
        <section
          className={`floating-contact-picker is-${pickerKind}`}
          id={pickerId}
          role="dialog"
          aria-modal="false"
          aria-label={pickerDialogLabel}
        >
          <header className="floating-contact-picker-head">
            <div className="floating-contact-picker-head-main">
              <span className={`floating-contact-picker-kind is-${pickerKind}`} aria-hidden="true">
                <span className="floating-contact-picker-kind-icon">{renderPickerKindIcon(pickerKind)}</span>
                <span>{pickerKindLabel}</span>
              </span>
              {!isStoreClosed ? <h3 className="floating-contact-picker-title">{pickerTitle}</h3> : null}
            </div>
            <button
              type="button"
              className="floating-contact-picker-close"
              onClick={() => setPickerKind(null)}
              aria-label={labels.pickerClose}
            >
              x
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
                const targetHref = pickerKind === "zalo" ? option.zaloHref : option.callHref;
                const isExternal = pickerKind === "zalo";

                return (
                  <li key={option.key}>
                    <a
                      className="floating-contact-picker-item"
                      href={targetHref}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer noopener" : undefined}
                      onClick={() => setPickerKind(null)}
                    >
                      <span className="floating-contact-picker-item-kind" aria-hidden="true">
                        {renderPickerKindIcon(pickerKind)}
                      </span>
                      <span className="floating-contact-picker-item-copy">
                        <strong>{option.name}</strong>
                        {option.meta ? <span>{option.meta}</span> : null}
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
        {actions.map((action) => (
          <FloatingAction action={action} key={`${action.kind}-${action.className}`} />
        ))}
      </div>
    </aside>
  );
}
