import { getRouteHref } from "../../utils/navigation.js";
import { BrandWordmark } from "../common/BrandWordmark.jsx";

export function SiteFooter({
  content,
  currentYear,
  logoImage,
  onRouteClick,
  onRouteIntent,
  storeStatus,
}) {
  const footerActions = [
    { route: "store", label: content.navLabels.store },
    { route: "contact", label: content.navLabels.contact },
  ];
  const footerHoursLights = [
    { left: "12%", top: "0%" },
    { left: "30%", top: "0%" },
    { left: "50%", top: "0%" },
    { left: "70%", top: "0%" },
    { left: "88%", top: "0%" },
    { left: "100%", top: "24%" },
    { left: "100%", top: "50%" },
    { left: "100%", top: "76%" },
    { left: "88%", top: "100%" },
    { left: "70%", top: "100%" },
    { left: "50%", top: "100%" },
    { left: "30%", top: "100%" },
    { left: "12%", top: "100%" },
    { left: "0%", top: "76%" },
    { left: "0%", top: "50%" },
    { left: "0%", top: "24%" },
  ];
  const ribbonItems = [
    ...(content.footer.ribbonItems ?? []),
    content.brand.name,
    content.brand.subtitle,
  ].filter(Boolean);
  const uniqueRibbonItems = [...new Set(ribbonItems)];
  const isSvgShortLabel = (social) => social.shortLabel?.trim().startsWith("<svg");
  const hasSocialIcon = (social) => Boolean(social.iconSrc) || isSvgShortLabel(social);
  const isStoreOpen = storeStatus?.isOpen ?? true;

  const renderSocialLabel = (social) => {
    if (social.iconSrc) {
      return (
        <span className="footer-social-icon" aria-hidden="true">
          <img
            src={social.iconSrc}
            alt=""
            width="32"
            height="32"
            loading="lazy"
            decoding="async"
          />
        </span>
      );
    }

    const shortLabel = social.shortLabel?.trim() ?? "";
    if (!isSvgShortLabel(social)) {
      return shortLabel;
    }

    return <span className="footer-social-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: shortLabel }} />;
  };

  return (
    <footer className="footer fade-in">
      <div className="footer-shell">
        <div className="footer-ribbon" aria-hidden="true">
          <div className="footer-ribbon-marquee">
            {Array.from({ length: 2 }).map((_, groupIndex) => (
              <ul className="footer-ribbon-track" aria-hidden={groupIndex === 1} key={`ribbon-group-${groupIndex}`}>
                {uniqueRibbonItems.map((item, itemIndex) => (
                  <li key={`ribbon-${groupIndex}-${itemIndex}-${item}`}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="container footer-hero">
          <div className="footer-hero-copy">
            <div className="footer-brand-top">
              <span className="footer-brand-mark">
                <img
                  src={logoImage}
                  alt={content.brand.logoAlt}
                  width="96"
                  height="96"
                  loading="lazy"
                  decoding="async"
                />
              </span>

              <div className="footer-brand-copy">
                <p className="section-kicker">{content.brand.subtitle}</p>
                <div className="footer-brand-line">
                  <BrandWordmark brand={content.brand} className="brand-wordmark-footer" />
                </div>
              </div>
            </div>

            <p className="footer-description">{content.footer.text}</p>
          </div>

          <div className="footer-hero-side">
            <div className="footer-hours-frame" data-open={isStoreOpen ? "true" : "false"}>
              <div className="footer-hours-lights" aria-hidden="true">
                {footerHoursLights.map((light, index) => (
                  <span
                    className="footer-hours-light"
                    key={`footer-hours-light-${index}`}
                    style={{ ...light, "--light-index": index }}
                  />
                ))}
              </div>

              <div className="footer-hours">
                <span>{content.footer.hoursLabel}</span>
                <strong>{content.footer.hoursValue}</strong>
              </div>
            </div>

            <div className="footer-actions">
              {footerActions.map((action, index) => (
                <a
                  key={action.route}
                  className={`footer-action ${
                    index === 0 ? "footer-action-primary" : "footer-action-secondary"
                  }`}
                  href={getRouteHref(action.route)}
                  onClick={(event) => onRouteClick(event, action.route)}
                  onPointerEnter={() => onRouteIntent(action.route)}
                  onFocus={() => onRouteIntent(action.route)}
                >
                  {action.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container footer-grid">
          {content.footer.sections.map((section) => (
            <nav className="footer-column" aria-label={section.title} key={section.title}>
              <p className="footer-column-title">{section.title}</p>

              <div className="footer-links">
                {section.links.map((link) => (
                  <a
                    key={`${section.title}-${link.label}`}
                    href={getRouteHref(link.route)}
                    onClick={(event) => onRouteClick(event, link.route, link.sectionId)}
                    onPointerEnter={() => onRouteIntent(link.route)}
                    onFocus={() => onRouteIntent(link.route)}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
          ))}

          <div className="footer-column footer-column-social">
            <p className="footer-column-title">{content.footer.socialTitle}</p>

            <div className="footer-socials" aria-label={content.footer.socialTitle}>
              {content.footer.socials.map((social) =>
                social.href ? (
                  <a
                    className={`footer-social ${hasSocialIcon(social) ? "is-icon" : ""}`}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={social.label}
                    aria-label={social.label}
                    key={social.label}
                  >
                    {renderSocialLabel(social)}
                  </a>
                ) : (
                  <span
                    className={`footer-social ${hasSocialIcon(social) ? "is-icon" : ""}`}
                    title={social.label}
                    key={social.label}
                  >
                    {renderSocialLabel(social)}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-note-correct">
            {"\u00A9"} {currentYear} {content.brand.name}. {content.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
