"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useI18n } from "@/lib/i18n/client";
import {
  type Lang,
  LANGS,
  LANG_NAMES,
  prefixPath,
  stripLang,
} from "@/lib/i18n/config";

/** Where a page lives in another language, before its hreflang links are read. */
function fallbackPath(path: string, lang: Lang): string {
  // Tours and posts have a different slug per language, so point to their list.
  if (path.startsWith("/tours/")) return prefixPath("/morocco-tours", lang);
  if (path.startsWith("/trips/")) return prefixPath("/trips", lang);
  if (path.startsWith("/blog/")) return prefixPath("/blog", lang);
  return prefixPath(path, lang);
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, t } = useI18n();
  const path = stripLang(usePathname());

  // Prefer the exact translation announced by the page itself, if there is one.
  const onClick = (e: MouseEvent<HTMLAnchorElement>, target: Lang) => {
    const alternate = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${target}"]`
    );
    if (alternate) e.currentTarget.href = new URL(alternate.href).pathname;
  };

  return (
    <div className={`flex items-center gap-3 ${className}`} role="group" aria-label={t("Language")}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={fallbackPath(path, l)}
          hrefLang={l}
          lang={l}
          title={LANG_NAMES[l]}
          aria-label={LANG_NAMES[l]}
          aria-current={l === lang ? "true" : undefined}
          onClick={(e) => onClick(e, l)}
          className={`uppercase transition-opacity hover:opacity-100 ${
            l === lang ? "font-bold underline underline-offset-4" : "opacity-70"
          }`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
