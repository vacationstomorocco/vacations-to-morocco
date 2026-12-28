import SiteLayout, { metadata } from "@/components/SiteLayout";
import "../globals.css";

export { metadata };

// Pages pick up new and changed WordPress tours and posts every 5 minutes
export const revalidate = 300;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
