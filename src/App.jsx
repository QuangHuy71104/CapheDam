import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { FloatingContactRail } from "./components/layout/FloatingContactRail.jsx";
import { SiteFooter } from "./components/layout/SiteFooter.jsx";
import { SiteHeader } from "./components/layout/SiteHeader.jsx";
import { CustomerSupportChatbotLoader } from "./components/support/CustomerSupportChatbotLoader.jsx";
import { getAssetUrl } from "./config/assets.js";
import { LANGUAGE_STORAGE_KEY, ROUTES } from "./config/site.js";
import { CONTACT_PAGE_CONTENT } from "./content/contactContent.js";
import { CONTENT } from "./content/siteContent.js";
import { IntroPage } from "./pages/IntroPage.jsx";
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
import { SpeedInsights } from "@vercel/speed-insights/react";

const heroImage = getAssetUrl("/images/optimized/logo-768.webp");
const heroImageSrcSet = [
  `${getAssetUrl("/images/optimized/logo-480.webp")} 480w`,
  `${getAssetUrl("/images/optimized/logo-608.webp")} 608w`,
  `${getAssetUrl("/images/optimized/logo-640.webp")} 640w`,
  `${getAssetUrl("/images/optimized/logo-672.webp")} 672w`,
  `${getAssetUrl("/images/optimized/logo-768.webp")} 768w`,
].join(", ");
const logoImage = getAssetUrl("/images/optimized/logo-480.webp");
const footerLogoImage = getAssetUrl("/images/optimized/logo-480.webp");
const socialPreviewImage = getAssetUrl("/images/optimized/logo-768.webp");
const MOBILE_NAV_BREAKPOINT = 1280;
const MOBILE_NAV_MEDIA_QUERY = `(max-width: ${MOBILE_NAV_BREAKPOINT}px)`;
const STORE_TIME_ZONE = "Asia/Ho_Chi_Minh";
const STORE_OPEN_MINUTES = 6 * 60;
const STORE_CLOSE_MINUTES = 17 * 60;
const storeTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: STORE_TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const PAGE_LOADERS = {
  menu: () => import("./pages/MenuPage.jsx"),
  activities: () => import("./pages/ActivitiesPage.jsx"),
  careers: () => import("./pages/CareersPage.jsx"),
  store: () => import("./pages/ContactPage.jsx"),
  contact: () => import("./pages/ContactFormPage.jsx"),
};

function lazyNamed(loader, exportName) {
  return lazy(() => loader().then((module) => ({ default: module[exportName] })));
}

const MenuPage = lazyNamed(PAGE_LOADERS.menu, "MenuPage");
const ActivitiesPage = lazyNamed(PAGE_LOADERS.activities, "ActivitiesPage");
const CareersPage = lazyNamed(PAGE_LOADERS.careers, "CareersPage");
const StorePage = lazyNamed(PAGE_LOADERS.store, "ContactPage");
const ContactFormPage = lazyNamed(PAGE_LOADERS.contact, "ContactFormPage");

function getIsMobileViewport() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(MOBILE_NAV_MEDIA_QUERY).matches;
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

function PageLoadingIndicator({ label }) {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="route-loading-spinner" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </div>
  );
}

function renderPage(pageKey, content, handlers) {
  switch (pageKey) {
    case "intro":
      return (
        <IntroPage
          content={content}
          heroImage={heroImage}
          heroImageSrcSet={heroImageSrcSet}
          {...handlers}
        />
      );
    case "menu":
      return (
        <MenuPage
          content={content}
          onGoToStore={handlers.onGoToStore}
          storeStatus={handlers.storeStatus}
        />
      );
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
      return (
        <IntroPage
          content={content}
          heroImage={heroImage}
          heroImageSrcSet={heroImageSrcSet}
          {...handlers}
        />
      );
  }
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [isMobileViewport, setIsMobileViewport] = useState(getIsMobileViewport);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isHeaderElevated, setIsHeaderElevated] = useState(false);
  const [currentPath, setCurrentPath] = useState(getPathFromLocation);
  const [isStoreOpen, setIsStoreOpen] = useState(() => getIsStoreOpen());
  const [locationStatus, setLocationStatus] = useState(getInitialLocationStatus);
  const [userLocation, setUserLocation] = useState(null);
  const [contactRailRequest, setContactRailRequest] = useState(null);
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
      setLocationStatus("unsupported");
      return;
    }

    setLocationStatus("loading");

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (persistConsent) {
          window.localStorage.setItem(LOCATION_CONSENT_STORAGE_KEY, LOCATION_CONSENT_ALLOWED);
        }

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

        startTransition(() => {
          setUserLocation(null);
          setLocationStatus(nextStatus);
        });
      },
      GEOLOCATION_OPTIONS
    );
  }, []);

  const handleOpenContactRail = useCallback((mode) => {
    if (!mode) {
      return;
    }

    startTransition(() => {
      setContactRailRequest({
        mode,
        token: Date.now(),
      });
    });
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

    if (storedConsent === LOCATION_CONSENT_ALLOWED) {
      const frameId = window.requestAnimationFrame(() => {
        requestUserLocation({ persistConsent: false });
      });

      return () => {
        isActive = false;
        window.cancelAnimationFrame(frameId);
      };
    }

    if (!navigator.permissions?.query) {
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
        }
      })
      .catch(() => undefined);

    return () => {
      isActive = false;
    };
  }, [requestUserLocation]);

  useEffect(() => {
    const handlePopState = (event) => {
      setIsNavOpen(false);

      startTransition(() => {
        setCurrentPath(getPathFromLocation());
      });
      if (!event.state?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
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
    let frameId = null;

    const updateHeaderElevation = () => {
      frameId = null;
      const nextIsElevated = window.scrollY > 14;

      setIsHeaderElevated((current) =>
        current === nextIsElevated ? current : nextIsElevated
      );
    };

    const handleScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateHeaderElevation);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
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
    const mediaQuery = window.matchMedia(MOBILE_NAV_MEDIA_QUERY);
    const handleViewportChange = (event) => {
      setIsMobileViewport(event.matches);

      if (!event.matches) {
        setIsNavOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => mediaQuery.removeEventListener("change", handleViewportChange);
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
    const previewImageUrl = `${window.location.origin}${withBasePath(socialPreviewImage)}`;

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
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".fade-in").forEach((element) => {
        element.classList.add("show");
      });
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

    const observeFadeInElements = (root) => {
      if (!(root instanceof Element)) {
        return;
      }

      if (root.matches(".fade-in")) {
        observer.observe(root);
      }

      root.querySelectorAll(".fade-in").forEach((element) => observer.observe(element));
    };

    observeFadeInElements(document.body);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach(observeFadeInElements);
      });
    });

    mutationObserver.observe(mainRef.current, { childList: true, subtree: true });

    // Never leave content hidden if a browser delays or skips an intersection
    // callback while a lazy route is mounting.
    const revealFallbackId = window.setTimeout(() => {
      mainRef.current?.querySelectorAll(".fade-in:not(.show)").forEach((element) => {
        element.classList.add("show");
        observer.unobserve(element);
      });
    }, 700);

    return () => {
      window.clearTimeout(revealFallbackId);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [currentPath, language]);

  const closeMenu = () => {
    setIsNavOpen(false);
  };

  const scrollPageToTop = () => {
    const resetScroll = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    resetScroll();
    window.requestAnimationFrame(() => {
      resetScroll();
      window.requestAnimationFrame(resetScroll);
    });
  };

  const handleRouteIntent = useCallback((routeKey) => {
    PAGE_LOADERS[routeKey]?.();
  }, []);

  const navigateTo = (routeKey, { sectionId } = {}) => {
    handleRouteIntent(routeKey);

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

      scrollPageToTop();
      return;
    }

    window.history.pushState({}, "", nextUrl);
    startTransition(() => {
      setCurrentPath(normalized);
    });
    if (!sectionId) {
      scrollPageToTop();
    }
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

  const handleLocationRequest = () => {
    requestUserLocation();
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
        onRouteIntent={handleRouteIntent}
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

      <main
        id="main-content"
        ref={mainRef}
        key={`${currentPath}-${language}`}
        className="main-content"
        aria-label={currentPageLabel}
        data-route={currentRoute.key}
        tabIndex={-1}
      >
        <Suspense fallback={<PageLoadingIndicator label={currentPageLabel} />}>
          {renderPage(currentRoute.key, content, {
            language,
            locationStatus,
            onRequestLocation: handleLocationRequest,
            onGoToMenu: () => navigateTo("menu"),
            onGoToStore: () => navigateTo("store"),
            onGoToContact: () => navigateTo("contact"),
            onGoToProcess: () => navigateTo("intro", { sectionId: "intro-process" }),
            showFloatingDecor: true,
            storeStatus,
            storeContent,
            userLocation,
          })}
        </Suspense>
      </main>

      <CustomerSupportChatbotLoader
        key={`customer-support-${language}`}
        content={content}
        contentByLanguage={CONTENT}
        hidden={isMobileViewport && isNavOpen}
        language={language}
        onNavigate={navigateTo}
        onOpenContactRail={handleOpenContactRail}
        storeContent={storeContent}
        storeContentByLanguage={CONTACT_PAGE_CONTENT}
        storeStatus={storeStatus}
      />

      <FloatingContactRail
        key={contactRailRequest?.token ?? "contact-rail"}
        contact={storeContent}
        careers={content.careers}
        footerSocials={content.footer.socials}
        hidden={isMobileViewport && isNavOpen}
        initialPickerMode={contactRailRequest?.mode ?? null}
        language={language}
        storeStatus={storeStatus}
      />

      <SiteFooter
        content={content}
        currentYear={currentYear}
        logoImage={footerLogoImage}
        storeStatus={storeStatus}
        onRouteClick={handleRouteClick}
        onRouteIntent={handleRouteIntent}
      />

      <SpeedInsights />
    </div>
  );
}
