import Page, {
  generateMetadata as pageMetadata,
} from "@/app/[lang]/morocco-tours-from-casablanca/page";
import { asEnglish } from "@/lib/i18n/server";

export { viewport } from "@/app/[lang]/morocco-tours-from-casablanca/page";

type Props = { params: Promise<object> };

export function generateMetadata(props: Props) {
  return pageMetadata(asEnglish(props));
}

export default function EnglishPage(props: Props) {
  return Page(asEnglish(props));
}
