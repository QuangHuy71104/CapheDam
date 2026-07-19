import { ROUTES } from "../../config/site.js";
import { getRouteHref } from "../../utils/navigation.js";
import { BrandWordmark } from "../common/BrandWordmark.jsx";

export function SiteHeader({
  content,
  currentPath,
  headerStatus,
  isNavOpen,
  isMobileViewport,
  isHeaderElevated,
  language,
  onRouteClick,
  onRouteIntent,
  onLanguageChange,
  onToggleNav,
  logoImage,
}) {
  return (
    <header className={`header ${isHeaderElevated ? "header-elevated" : ""}`}>
      <div className="container nav">
        <a
          className="brand"
          href={getRouteHref("intro")}
          onClick={(event) => onRouteClick(event, "intro")}
          onPointerEnter={() => onRouteIntent("intro")}
          onFocus={() => onRouteIntent("intro")}
        >
          <span className="brand-mark">
            <img
              src={logoImage}
              alt={content.brand.logoAlt}
              width="96"
              height="96"
              decoding="async"
            />
          </span>
          <span className="brand-copy">
            <BrandWordmark brand={content.brand} className="brand-wordmark-header" />
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-links ${isNavOpen ? "open" : ""}`}
          aria-label={content.ui.mainNavigation}
          aria-hidden={isMobileViewport ? !isNavOpen : undefined}
          style={{ "--nav-item-count": ROUTES.length }}
        >
          {ROUTES.map((route, index) => (
            <a
              key={route.path}
              href={getRouteHref(route.key)}
              className={currentPath === route.path ? "active" : undefined}
              aria-current={currentPath === route.path ? "page" : undefined}
              tabIndex={isMobileViewport && !isNavOpen ? -1 : undefined}
              style={{ "--nav-item-index": index + 1 }}
              onClick={(event) => onRouteClick(event, route.key)}
              onPointerEnter={() => onRouteIntent(route.key)}
              onFocus={() => onRouteIntent(route.key)}
            >
              {content.navLabels[route.key]}
            </a>
          ))}
        </nav>

        <div className="nav-controls">
          {headerStatus ? (
            <p
              className="nav-status"
              data-open={headerStatus.isOpen ? "true" : "false"}
              role="status"
              aria-live="polite"
            >
              <span className="nav-status-copy">
                <span className="nav-status-label">{headerStatus.availabilityLabel}</span>
                <strong className="nav-status-hours">{headerStatus.availabilityHours}</strong>
              </span>
            </p>
          ) : null}

          <div className="lang-switch" role="group" aria-label={content.ui.languageSwitch}>
            <button
              type="button"
              className={`lang-btn ${language === "vi" ? "active" : ""}`}
              onClick={() => onLanguageChange("vi")}
              aria-pressed={language === "vi"}
              title={content.ui.vietnamese}
            >
              VI
            </button>
            <button
              type="button"
              className={`lang-btn ${language === "en" ? "active" : ""}`}
              onClick={() => onLanguageChange("en")}
              aria-pressed={language === "en"}
              title={content.ui.english}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className={`menu-toggle ${isNavOpen ? "is-open" : ""}`}
            aria-label={isNavOpen ? content.ui.closeMenu : content.ui.openMenu}
            aria-expanded={isNavOpen}
            aria-controls="primary-navigation"
            aria-haspopup="menu"
            onClick={onToggleNav}
          >
            <span className="menu-toggle-bar" />
            <span className="menu-toggle-bar" />
            <span className="menu-toggle-bar" />
          </button>
        </div>
      </div>
    </header>
  );
}
