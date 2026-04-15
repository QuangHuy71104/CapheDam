import {
  DEFAULT_PATH,
  LANGUAGE_STORAGE_KEY,
  ROUTES,
  SUPPORTED_LANGUAGES,
} from "../config/site.js";

const REDIRECT_STORAGE_KEY = "caphedam-redirect-path";
const BASE_PATH = getBasePath(import.meta.env.BASE_URL ?? "/");
const VALID_PATHS = new Set(ROUTES.map((route) => route.path));

export function getBasePath(baseUrl) {
  if (!baseUrl || baseUrl === "/") {
    return "";
  }

  const normalized = baseUrl.startsWith("/") ? baseUrl : `/${baseUrl}`;

  return normalized.endsWith("/") ? normalized.slice(0, -1) : normalized;
}

export function trimTrailingSlash(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
}

export function withBasePath(pathname) {
  const normalized = trimTrailingSlash(pathname || "/");

  if (!BASE_PATH) {
    return normalized;
  }

  return normalized === "/" ? BASE_PATH || "/" : `${BASE_PATH}${normalized}`;
}

export function stripBasePath(pathname) {
  const normalized = trimTrailingSlash(pathname || "/");

  if (!BASE_PATH) {
    return normalized;
  }

  if (normalized === BASE_PATH) {
    return "/";
  }

  return normalized.startsWith(`${BASE_PATH}/`)
    ? normalized.slice(BASE_PATH.length) || "/"
    : normalized;
}

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") {
    return DEFAULT_PATH;
  }

  const cleanPath = trimTrailingSlash(pathname);

  return VALID_PATHS.has(cleanPath) ? cleanPath : DEFAULT_PATH;
}

export function getPathFromLocation() {
  if (typeof window === "undefined") {
    return DEFAULT_PATH;
  }

  return normalizePath(stripBasePath(window.location.pathname));
}

export function getInitialLanguage() {
  if (typeof window === "undefined") {
    return "vi";
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (storedLanguage && SUPPORTED_LANGUAGES.includes(storedLanguage)) {
    return storedLanguage;
  }

  return "vi";
}

export function restoreRedirectPath() {
  if (typeof window === "undefined") {
    return;
  }

  const redirectedPath = window.sessionStorage.getItem(REDIRECT_STORAGE_KEY);

  if (!redirectedPath) {
    return;
  }

  window.sessionStorage.removeItem(REDIRECT_STORAGE_KEY);

  const normalized = normalizePath(stripBasePath(redirectedPath));
  const absolutePath = withBasePath(normalized);

  if (window.location.pathname !== absolutePath) {
    window.history.replaceState({}, "", absolutePath);
  }
}

export function getRouteByPath(pathname) {
  return ROUTES.find((route) => route.path === pathname) ?? ROUTES[0];
}

export function getRouteHref(routeKey) {
  const route = ROUTES.find((item) => item.key === routeKey) ?? ROUTES[0];
  return withBasePath(route.path);
}
