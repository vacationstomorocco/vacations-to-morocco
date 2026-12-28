import SiteLayout, { metadata } from "@/components/SiteLayout";
import { setLang } from "@/lib/i18n/server";
import { DEFAULT_LANG, PREFIXED_LANGS, isLang } from "@/lib/i18n/config";
import "../globals.css";

export { metadata };

// Pages pick up new and changed WordPress tours and posts every 5 minutes
export const revalidate = 300;

export function generateStaticParams() {
  return PREFIXED_LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  // Any unknown first URL segment (e.g. /foo) lands here; the page then 404s.
  if (!isLang(lang)) return <SiteLayout lang={DEFAULT_LANG}>{children}</SiteLayout>;
  await setLang(params);
  return <SiteLayout lang={lang}>{children}</SiteLayout>;
}
