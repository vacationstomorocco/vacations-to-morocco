import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  type ContentMap,
  type Lang,
  type Messages,
  DEFAULT_LANG,
  LANGS,
  OG_LOCALES,
  SITE_ORIGIN,
  isLang,
  prefixPath,
  resolveHref,
  translate,
  translateDeep,
} from "./config";
import { getContentMap } from "@/lib/wordpress";
import es from "./messages/es.json";
import it from "./messages/it.json";
import esClient from "./messages/es.client.json";
import itClient from "./messages/it.client.json";

/** Texts used by browser components. Sent to the page, so kept separate. */
export const CLIENT_MESSAGES: Record<Lang, Messages> = {
  en: {},
  es: esClient,
  it: itClient,
};

const ALL_MESSAGES: Record<Lang, Messages> = {
  en: {},
  es: { ...esClient, ...es },
  it: { ...itClient, ...it },
};

export type LangParams = { params: Promise<{ lang: string }> };
export type LangSlugParams = { params: Promise<{ lang: string; slug: string }> };

// Holds the language of the page being rendered (one store per request).
const store = cache((): { lang: Lang; content: ContentMap } => ({
  lang: DEFAULT_LANG,
  content: {},
}));

/** Call first in every page and layout. 404s on an unknown language. */
export async function setLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const content = await getContentMap(lang);
  const s = store();
  s.lang = lang;
  s.content = content;
  return lang;
}

export function getI18n() {
  const { lang } = store();
  const messages = ALL_MESSAGES[lang];
  return {
    lang,
    t: (text: string, ...values: unknown[]) => translate(messages, text, values),
    L: <T,>(value: T): T => translateDeep(messages, value),
  };
}

/** Structured data: translates texts and points internal URLs to this language. */
export function localizeJsonLd<T>(data: T): T {
  const { lang, content } = store();
  if (lang === DEFAULT_LANG) return data;
  const fixUrls = (v: unknown): unknown => {
    if (typeof v === "string") {
      if (v === "en" || v === "en-US") return lang;
      if (!v.startsWith(SITE_ORIGIN)) return v;
      const path = v.slice(SITE_ORIGIN.length) || "/";
      // Site-wide ids (#organization, #website) are shared by all languages
      if (/^\/?#/.test(path) || /\.\w{2,5}$/.test(path)) return v;
      return SITE_ORIGIN + resolveHref(path, lang, content);
    }
    if (Array.isArray(v)) return v.map(fixUrls);
    if (v && typeof v === "object") {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fixUrls(x)]));
    }
    return v;
  };
  return fixUrls(translateDeep(ALL_MESSAGES[lang], data)) as T;
}

/** hreflang links for a page that exists at the same path in every language. */
function pageLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = SITE_ORIGIN + prefixPath(path, l);
  languages["x-default"] = languages[DEFAULT_LANG];
  return languages;
}

/** Translates a page's metadata and adds canonical + hreflang links. */
export function localizeMetadata(meta: Metadata, lang: Lang, path: string): Metadata {
  const languages = pageLanguages(path);
  if (lang === DEFAULT_LANG) {
    return { ...meta, alternates: { ...meta.alternates, languages } };
  }
  const out = translateDeep(ALL_MESSAGES[lang], meta);
  delete out.keywords; // English search terms
  const url = SITE_ORIGIN + prefixPath(path, lang);
  return {
    ...out,
    alternates: { canonical: url, languages },
    openGraph: { ...out.openGraph, url, locale: OG_LOCALES[lang] },
  };
}

/** Lets the English routes in app/(en) reuse the pages in app/[lang]. */
export function asEnglish<P extends object>(props: { params: Promise<P> }) {
  return {
    ...props,
    params: props.params.then((p) => ({ ...p, lang: DEFAULT_LANG as string })),
  };
}
