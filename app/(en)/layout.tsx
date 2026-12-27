import SiteLayout, { metadata } from "@/components/SiteLayout";
import "../globals.css";

export { metadata };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
