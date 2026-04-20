import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { FloatingContactRail } from "./components/layout/FloatingContactRail.jsx";
import { SiteHeader } from "./components/layout/SiteHeader.jsx";
import { SiteFooter } from "./components/layout/SiteFooter.jsx";
import { CustomerSupportChatbot } from "./components/support/CustomerSupportChatbot.jsx";
import { LANGUAGE_STORAGE_KEY, ROUTES } from "./config/site.js";
import { CONTACT_PAGE_CONTENT } from "./content/contactContent.js";
import { CONTENT } from "./content/siteContent.js";
import { ActivitiesPage } from "./pages/ActivitiesPage.jsx";
import { ContactFormPage } from "./pages/ContactFormPage.jsx";
import { CareersPage } from "./pages/CareersPage.jsx";
import { IntroPage } from "./pages/IntroPage.jsx";
import { MenuPage } from "./pages/MenuPage.jsx";
import { ContactPage as StorePage } from "./pages/ContactPage.jsx";
import {
  getInitialLanguage,
  getPathFromLocation,
  getRouteByPath,
  normalizePath,
  restoreRedirectPath,
  stripBasePath,
  withBasePath,
} from "./utils/navigation.js";
import {
  GEOLOCATION_OPTIONS,
  LOCATION_CONSENT_ALLOWED,
  LOCATION_CONSENT_DISMISSED,
  LOCATION_CONSENT_STORAGE_KEY,
} from "./utils/location.js";
import { getPageMeta, updateStructuredData, upsertHeadTag } from "./utils/seo.js";

const heroImage = "/logo.jpg";
const logoImage = "/logo.jpg";
const MOBILE_NAV_BREAKPOINT = 1280;
const STORE_TIME_ZONE = "Asia/Ho_Chi_Minh";
const STORE_OPEN_MINUTES = 5 * 60 + 30;
const STORE_CLOSE_MINUTES = 17 * 60;
const storeTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: STORE_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function getIsMobileViewport() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.innerWidth <= MOBILE_NAV_BREAKPOINT;
}

function getStorePageContent(language) {
  return CONTACT_PAGE_CONTENT[language];
}

function getInitialLocationStatus() {
  if (typeof window === "undefined") {
    return "idle";
  }

  if (!window.isSecureContext || !("geolocation" in navigator)) {
    return "unsupported";
  }

  return "idle";
}

function getStoreMinutes(date = new Date()) {
  const parts = storeTimeFormatter.formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? date.getHours());
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? date.getMinutes()
  );

  return hour * 60 + minute;
}

function getIsStoreOpen(date = new Date()) {
  const currentMinutes = getStoreMinutes(date);
  return currentMinutes >= STORE_OPEN_MINUTES && currentMinutes < STORE_CLOSE_MINUTES;
}

function renderPage(pageKey, content, handlers) {
  switch (pageKey) {
    case "intro":
      return <IntroPage content={content} heroImage={heroImage} {...handlers} />;
    case "menu":
      return <MenuPage content={content} storeStatus={handlers.storeStatus} />;
    case "activities":
      return <ActivitiesPage content={content} />;
    case "careers":
      return (
        <CareersPage
          content={content}
          onGoToContact={handlers.onGoToContact}
          onGoToProcess={handlers.onGoToProcess}
          storeStatus={handlers.storeStatus}
        />
      );
    case "store":
      return (
        <StorePage
          contact={handlers.storeContent}
          language={handlers.language}
          locationStatus={handlers.locationStatus}
          onRequestLocation={handlers.onRequestLocation}
          storeStatus={handlers.storeStatus}
          userLocation={handlers.userLocation}
        />
      );
    case "contact":
      return (
        <ContactFormPage
          contact={content.contact}
          language={handlers.language}
          storeBranches={handlers.storeContent.branches}
        />
      );
    default:
      return <IntroPage content={content} heroImage={heroImage} {...handlers} />;
  }
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [isMobileViewport, setIsMobileViewport] = useState(getIsMobileViewport);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isHeaderElevated, setIsHeaderElevated] = useState(false);
  const [currentPath, setCurrentPath] = useState(getPathFromLocation);
  const [isStoreOpen, setIsStoreOpen] = useState(() => getIsStoreOpen());
  const [isLocationPromptVisible, setIsLocationPromptVisible] = useState(false);
  const [locationStatus, setLocationStatus] = useState(getInitialLocationStatus);
  const [userLocation, setUserLocation] = useState(null);
  const mainRef = useRef(null);

  const content = CONTENT[language];
  const storeContent = getStorePageContent(language);
  const currentYear = new Date().getFullYear();
  const currentRoute = getRouteByPath(currentPath);
  const currentPageLabel = content.navLabels[currentRoute.key];
  const storeStatus = {
    isOpen: isStoreOpen,
    label: isStoreOpen ? content.header.statusOpen : content.header.statusClosed,
    hours: content.header.availabilityHours,
  };
  const headerStatus = {
    ...content.header,
    ...storeStatus,
  };

  const requestUserLocation = useCallback(({ persistConsent = true } = {}) => {
    if (typeof window === "undefined") {
      return;
    }

    if (!window.isSecureContext || !("geolocation" in navigator)) {
      setIsLocationPromptVisible(false);
      setLocationStatus("unsupported");
      return;
    }

    setLocationStatus("loading");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (persistConsent) {
          window.localStorage.setItem(LOCATION_CONSENT_STORAGE_KEY, LOCATION_CONSENT_ALLOWED);
        }

        setIsLocationPromptVisible(false);
        startTransition(() => {
          setUserLocation({
            latitude: coords.latitude,
            longitude: coords.longitude,
          });
          setLocationStatus("ready");
        });
      },
      (error) => {
        const nextStatus = error.code === error.PERMISSION_DENIED ? "denied" : "error";

        if (persistConsent && nextStatus === "denied") {
          window.localStorage.setItem(LOCATION_CONSENT_STORAGE_KEY, LOCATION_CONSENT_DISMISSED);
        }

        setIsLocationPromptVisible(false);
        startTransition(() => {
          setUserLocation(null);
          setLocationStatus(nextStatus);
        });
      },
      GEOLOCATION_OPTIONS
    );
  }, []);

  useEffect(() => {
    let isActive = true;

    if (typeof window === "undefined") {
      return undefined;
    }

    if (!window.isSecureContext || !("geolocation" in navigator)) {
      return undefined;
    }

    const storedConsent = window.localStorage.getItem(LOCATION_CONSENT_STORAGE_KEY);

    const showPromptIfNeeded = () => {
      if (storedConsent === LOCATION_CONSENT_ALLOWED) {
        requestUserLocation({ persistConsent: false });
        return;
      }

      if (storedConsent !== LOCATION_CONSENT_DISMISSED) {
        setIsLocationPromptVisible(true);
      }
    };

    if (!navigator.permissions?.query) {
      showPromptIfNeeded();
      return undefined;
    }

    navigator.permissions
      .query({ name: "geolocation" })
      .then((permissionStatus) => {
        if (!isActive) {
          return;
        }

        if (permissionStatus.state === "granted") {
          requestUserLocation({ persistConsent: storedConsent !== LOCATION_CONSENT_ALLOWED });
          return;
        }

        if (permissionStatus.state === "denied") {
          setLocationStatus("denied");
          return;
        }

        showPromptIfNeeded();
      })
      .catch(() => {
        if (!isActive) {
          return;
        }

        showPromptIfNeeded();
      });

    return () => {
      isActive = false;
    };
  }, [requestUserLocation]);

  useEffect(() => {
    const handlePopState = () => {
      setIsNavOpen(false);

      startTransition(() => {
        setCurrentPath(getPathFromLocation());
      });
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    restoreRedirectPath();

    const normalized = getPathFromLocation();
    const absolutePath = withBasePath(normalized);

    if (window.location.pathname !== absolutePath) {
      window.history.replaceState({}, "", absolutePath);
    }

    if (normalized !== currentPath) {
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
  }, [currentPath]);

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderElevated(window.scrollY > 14);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncStoreStatus = () => {
      setIsStoreOpen(getIsStoreOpen());
    };

    syncStoreStatus();
    const intervalId = window.setInterval(syncStoreStatus, 30000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const syncViewport = () => {
      const isMobile = window.innerWidth <= MOBILE_NAV_BREAKPOINT;

      setIsMobileViewport(isMobile);

      if (!isMobile) {
        setIsNavOpen(false);
      }
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);

    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsNavOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    const shouldLockScroll = isNavOpen && isMobileViewport;

    document.body.classList.toggle("nav-open", shouldLockScroll);

    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [isMobileViewport, isNavOpen]);

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const pageMeta = getPageMeta(content, currentRoute.key, storeContent);
    const currentUrl = `${window.location.origin}${withBasePath(currentPath)}`;
    const previewImageUrl = `${window.location.origin}${withBasePath(heroImage)}`;

    document.title = pageMeta.title;

    upsertHeadTag("meta", 'meta[name="description"]', {
      name: "description",
      content: pageMeta.description,
    });
    upsertHeadTag("meta", 'meta[name="keywords"]', {
      name: "keywords",
      content: content.meta.keywords,
    });
    upsertHeadTag("meta", 'meta[name="theme-color"]', {
      name: "theme-color",
      content: content.meta.themeColor,
    });
    upsertHeadTag("meta", 'meta[name="application-name"]', {
      name: "application-name",
      content: content.brand.name,
    });
    upsertHeadTag("meta", 'meta[name="apple-mobile-web-app-title"]', {
      name: "apple-mobile-web-app-title",
      content: content.brand.name,
    });
    upsertHeadTag("meta", 'meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
    upsertHeadTag("meta", 'meta[property="og:site_name"]', {
      property: "og:site_name",
      content: content.meta.siteName,
    });
    upsertHeadTag("meta", 'meta[property="og:title"]', {
      property: "og:title",
      content: pageMeta.title,
    });
    upsertHeadTag("meta", 'meta[property="og:description"]', {
      property: "og:description",
      content: pageMeta.description,
    });
    upsertHeadTag("meta", 'meta[property="og:url"]', {
      property: "og:url",
      content: currentUrl,
    });
    upsertHeadTag("meta", 'meta[property="og:image"]', {
      property: "og:image",
      content: previewImageUrl,
    });
    upsertHeadTag("meta", 'meta[property="og:locale"]', {
      property: "og:locale",
      content: language === "vi" ? "vi_VN" : "en_US",
    });
    upsertHeadTag("meta", 'meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    upsertHeadTag("meta", 'meta[name="twitter:title"]', {
      name: "twitter:title",
      content: pageMeta.title,
    });
    upsertHeadTag("meta", 'meta[name="twitter:description"]', {
      name: "twitter:description",
      content: pageMeta.description,
    });
    upsertHeadTag("meta", 'meta[name="twitter:image"]', {
      name: "twitter:image",
      content: previewImageUrl,
    });
    upsertHeadTag("link", 'link[rel="canonical"]', {
      rel: "canonical",
      href: currentUrl,
    });

    updateStructuredData(content, language, currentUrl, pageMeta.description);
  }, [content, currentPath, currentRoute.key, language, storeContent]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [currentPath, language]);

  useEffect(() => {
    const sectionId = window.location.hash.replace(/^#/, "");

    if (!sectionId) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 80);

    return () => window.clearTimeout(timeoutId);
  }, [currentPath, language]);

  useEffect(() => {
    const mainElements = Array.from(mainRef.current?.querySelectorAll(".fade-in") ?? []);
    const footerElement = document.querySelector(".footer.fade-in");
    const elements = footerElement ? [...mainElements, footerElement] : mainElements;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("show"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [currentPath, language]);

  const closeMenu = () => {
    setIsNavOpen(false);
  };

  const navigateTo = (routeKey, { sectionId } = {}) => {
    const route = ROUTES.find((item) => item.key === routeKey) ?? ROUTES[0];
    const normalized = normalizePath(stripBasePath(route.path));
    const nextUrl = `${withBasePath(normalized)}${sectionId ? `#${sectionId}` : ""}`;

    closeMenu();

    if (normalized === currentPath) {
      if (sectionId) {
        const section = document.getElementById(sectionId);

        window.history.replaceState({}, "", nextUrl);

        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }

      if (!sectionId && window.location.hash) {
        window.history.replaceState({}, "", withBasePath(normalized));
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.history.pushState({}, "", nextUrl);
    startTransition(() => {
      setCurrentPath(normalized);
    });
    window.scrollTo({ top: 0, behavior: sectionId ? "auto" : "smooth" });
  };

  const handleRouteClick = (event, routeKey, sectionId) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateTo(routeKey, { sectionId });
  };

  const handleLanguageChange = (nextLanguage) => {
    if (nextLanguage === language) {
      return;
    }

    startTransition(() => {
      setLanguage(nextLanguage);
    });
    closeMenu();
  };

  const handleLocationPromptRequest = () => {
    requestUserLocation();
  };

  const handleLocationPromptDismiss = () => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LOCATION_CONSENT_STORAGE_KEY, LOCATION_CONSENT_DISMISSED);
    }

    setIsLocationPromptVisible(false);
  };

  return (
    <div className={`site-shell route-${currentRoute.key}`}>
      <p className="sr-only" aria-live="polite">
        {`${content.brand.name}: ${currentPageLabel}`}
      </p>

      <a className="skip-link" href="#main-content">
        {content.ui.skipNavigation}
      </a>

      <SiteHeader
        content={content}
        currentPath={currentPath}
        isNavOpen={isNavOpen}
        isMobileViewport={isMobileViewport}
        isHeaderElevated={isHeaderElevated}
        language={language}
        onRouteClick={handleRouteClick}
        onLanguageChange={handleLanguageChange}
        onToggleNav={() => setIsNavOpen((open) => (isMobileViewport ? !open : false))}
        logoImage={logoImage}
        headerStatus={headerStatus}
      />

      <button
        type="button"
        className={`nav-backdrop ${isMobileViewport && isNavOpen ? "open" : ""}`}
        aria-label={content.ui.closeMenu}
        aria-hidden={!isMobileViewport || !isNavOpen}
        tabIndex={isMobileViewport && isNavOpen ? 0 : -1}
        onClick={closeMenu}
      />

      {isLocationPromptVisible ? (
        <aside
          className="location-permission-banner"
          data-status={locationStatus}
          aria-labelledby="location-permission-title"
        >
          <p className="section-kicker">{storeContent.locationPromptKicker}</p>
          <div className="location-permission-copy">
            <h2 id="location-permission-title">{storeContent.locationPromptTitle}</h2>
            <p>{storeContent.locationPromptDescription}</p>
            {locationStatus === "loading" ? (
              <p className="location-permission-status">{storeContent.locationPromptLoading}</p>
            ) : null}
          </div>

          <div className="location-permission-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleLocationPromptRequest}
              disabled={locationStatus === "loading"}
            >
              {locationStatus === "loading"
                ? storeContent.locationPromptLoading
                : storeContent.locationPromptAction}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleLocationPromptDismiss}
              disabled={locationStatus === "loading"}
            >
              {storeContent.locationPromptDismiss}
            </button>
          </div>
        </aside>
      ) : null}

      <main
        id="main-content"
        ref={mainRef}
        key={`${currentPath}-${language}`}
        className="main-content"
        aria-label={currentPageLabel}
        data-route={currentRoute.key}
        tabIndex={-1}
      >
        {renderPage(currentRoute.key, content, {
          language,
          locationStatus,
          onRequestLocation: handleLocationPromptRequest,
          onGoToMenu: () => navigateTo("menu"),
          onGoToStore: () => navigateTo("store"),
          onGoToContact: () => navigateTo("contact"),
          onGoToProcess: () => navigateTo("intro", { sectionId: "intro-process" }),
          storeStatus,
          storeContent,
          userLocation,
        })}
      </main>

      <CustomerSupportChatbot
        key={`customer-support-${language}`}
        content={content}
        hidden={isMobileViewport && isNavOpen}
        language={language}
        onNavigate={navigateTo}
        storeContent={storeContent}
        storeStatus={storeStatus}
      />

      <FloatingContactRail
        contact={storeContent}
        footerSocials={content.footer.socials}
        hidden={isMobileViewport && isNavOpen}
        language={language}
        storeStatus={storeStatus}
      />

      <SiteFooter
        content={content}
        currentYear={currentYear}
        logoImage={logoImage}
        storeStatus={storeStatus}
        onRouteClick={handleRouteClick}
      />
    </div>
  );
}
