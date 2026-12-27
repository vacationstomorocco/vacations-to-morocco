import Page, {
  generateMetadata as pageMetadata,
  generateStaticParams as pageStaticParams,
} from "@/app/[lang]/blog/[slug]/page";
import { asEnglish } from "@/lib/i18n/server";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return pageStaticParams({ params: { lang: "en" } });
}

export function generateMetadata(props: Props) {
  return pageMetadata(asEnglish(props));
}

export default function EnglishPage(props: Props) {
  return Page(asEnglish(props));
}
