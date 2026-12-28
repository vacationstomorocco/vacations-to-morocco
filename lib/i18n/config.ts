import { englishPath, translatePath } from "./paths";

export const LANGS = ["en", "es", "it"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "en";
/** Languages that live under a URL prefix (/es, /it). English has none. */
export const PREFIXED_LANGS: Lang[] = LANGS.filter((l) => l !== DEFAULT_LANG);

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  es: "Español",
  it: "Italiano",
};

export const DATE_LOCALES: Record<Lang, string> = {
  en: "en-US",
  es: "es-ES",
  it: "it-IT",
};

export const OG_LOCALES: Record<Lang, string> = {
  en: "en_US",
  es: "es_ES",
  it: "it_IT",
};

export const SITE_ORIGIN = "https://vacationstomorocco.com";

export type Messages = Record<string, string>;

/**
 * Maps a tour/post path (English slug or translated slug) to its path in the
 * current language, e.g. "/tours/3-days-..." -> "/es/tours/3-dias-...".
 */
export type ContentMap = Record<string, string>;

export function isLang(value: unknown): value is Lang {
  return LANGS.includes(value as Lang);
}

export function langFromPath(pathname: string | null): Lang {
  const first = (pathname || "").split("/")[1];
  return isLang(first) ? first : DEFAULT_LANG;
}

/** "/es/contacto/" -> "/contact", "/es" -> "/": always the English path */
export function stripLang(pathname: string | null): string {
  const lang = langFromPath(pathname);
  let path = pathname || "/";
  if (lang !== DEFAULT_LANG) path = path.slice(lang.length + 1);
  path = path.replace(/\/+$/, "") || "/";
  if (path === "/index") path = "/"; // name of the static home page on Vercel
  return englishPath(path, lang);
}

/** English path -> address in `lang`: "/contact" -> "/es/contacto/" */
export function prefixPath(path: string, lang: Lang): string {
  const english = "/" + path.replace(/^\/+|\/+$/g, "");
  const clean = translatePath(english, lang).slice(1);
  const prefix = lang === DEFAULT_LANG ? "" : `/${lang}`;
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
}

/**
 * Turns an internal English link into the link for `lang`.
 * A tour or post that is not translated yet keeps its English URL.
 */
export function resolveHref(href: string, lang: Lang, content: ContentMap): string {
  if (lang === DEFAULT_LANG || !href.startsWith("/") || href.startsWith("//")) {
    return href;
  }
  const cut = href.search(/[?#]/);
  const path = (cut === -1 ? href : href.slice(0, cut)).replace(/\/+$/, "");
  const suffix = cut === -1 ? "" : href.slice(cut);

  if (content[path]) return content[path] + suffix;
  if (/^\/(tours|trips|blog)\/./.test(path)) return href;
  if (/^\/(picture|images|_next|wp-content)\//.test(path)) return href;
  if (langFromPath(path) !== DEFAULT_LANG) return href;
  return prefixPath(path, lang) + suffix;
}

/**
 * The English text is the key; missing text stays in English.
 * Keep the plain "if": the production build breaks `messages[text] ?? text`
 * here (ReferenceError in the browser, Next 16.1.5).
 */
function lookup(messages: Messages, text: string): string {
  const found = messages[text];
  if (found === undefined) return text;
  return found;
}

/** Translates one text and fills in {0}, {1}... */
export function translate(
  messages: Messages,
  text: string,
  values: unknown[] = []
): string {
  const template = lookup(messages, text);
  if (values.length === 0) return template;
  return template.replace(/\{(\d+)\}/g, (_m, i) => String(values[Number(i)] ?? ""));
}

/** Translates every known string inside an object or array (keys untouched). */
export function translateDeep<T>(messages: Messages, value: T): T {
  if (typeof value === "string") return lookup(messages, value) as T;
  if (Array.isArray(value)) return value.map((v) => translateDeep(messages, v)) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, translateDeep(messages, v)])
    ) as T;
  }
  return value;
}
