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

/**
 * "menu": dropdown for the header bar. "list": the languages side by side,
 * for the mobile menu.
 */
export default function LanguageSwitcher({
  variant,
  className = "",
}: {
  variant: "menu" | "list";
  className?: string;
}) {
  const { lang, t } = useI18n();
  const path = stripLang(usePathname());

  // Prefer the exact translation announced by the page itself, if there is one.
  const onClick = (e: MouseEvent<HTMLAnchorElement>, target: Lang) => {
    const alternate = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${target}"]`
    );
    if (alternate) e.currentTarget.href = new URL(alternate.href).pathname;
  };

  const links = (linkClass: string, currentClass: string) =>
    LANGS.map((l) => (
      <a
        key={l}
        href={fallbackPath(path, l)}
        hrefLang={l}
        lang={l}
        aria-current={l === lang ? "true" : undefined}
        onClick={(e) => onClick(e, l)}
        className={`${linkClass} ${l === lang ? currentClass : ""}`}
      >
        {LANG_NAMES[l]}
      </a>
    ));

  if (variant === "list") {
    return (
      <div className={`flex gap-2 ${className}`} role="group" aria-label={t("Language")}>
        {links(
          "flex-1 rounded-full border border-solid border-[#e5dcd0] px-2 py-2 text-center text-sm font-bold text-[#4a3b32]",
          "border-[#d96c27] bg-[#d96c27] !text-white"
        )}
      </div>
    );
  }

  return (
    <div className={`group relative py-6 ${className}`} role="group" aria-label={t("Language")}>
      <button
        type="button"
        aria-haspopup="true"
        aria-label={`${lang.toUpperCase()} – ${t("Language")}: ${LANG_NAMES[lang]}`}
        className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-sm font-semibold text-inherit"
      >
        <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9s1.3-6.5 3.8-9Z" />
        </svg>
        <span className="uppercase">{lang}</span>
        <span aria-hidden="true" className="mt-0.5 text-[10px]">▼</span>
      </button>
      <div className="invisible absolute right-0 top-full z-50 w-40 translate-y-2 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="rounded-lg border border-[#e5dcd0] bg-white py-2 shadow-2xl">
          {links(
            "block px-5 py-2.5 text-sm font-semibold text-[#4a3b32] transition-colors hover:bg-[#fbf7f2] hover:text-[#d96c27]",
            "!text-[#d96c27]"
          )}
        </div>
      </div>
    </div>
  );
}
