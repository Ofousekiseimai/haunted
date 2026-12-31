export type Locale = "el" | "en";

export const DEFAULT_LOCALE: Locale = "el";
/** Set by proxy.ts on every page request. */
export const LOCALE_HEADER = "x-haunted-locale";

export function getNextLocale(current: Locale): Locale {
  return current === "en" ? "el" : "en";
}

/** Address of a page without its language: /en/laografia → /laografia. */
export function stripLocale(path: string) {
  return path.replace(/^\/en(?=\/|$)/, "") || "/";
}

/** Address of a page in a language: /laografia → /en/laografia. */
export function localizePath(path: string, locale: Locale) {
  if (locale !== "en" || !path.startsWith("/") || /^\/en(\/|$)/.test(path)) {
    return path;
  }
  return path === "/" ? "/en" : `/en${path}`;
}
