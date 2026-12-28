import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrganizationSchema from "@/components/OrganizationSchema";
import { LangProvider } from "@/lib/i18n/client";
import LocaleLink from "@/components/LocaleLink";
import { CLIENT_MESSAGES, getI18n } from "@/lib/i18n/server";
import type { Lang } from "@/lib/i18n/config";
import { getContentMap } from "@/lib/wordpress";

export const metadata: Metadata = {
  metadataBase: new URL("https://vacationstomorocco.com"),
  title: {
    default: "Vacations to Morocco | Private Morocco Trips & Desert Journeys",
    template: "%s | Vacations to Morocco",
  },
  description:
    "Private Sahara desert trips, old imperial cities, Atlas Mountains, and custom Morocco travel itineraries from Marrakech, Casablanca, Fes, Tangier, and Agadir.",

  // 🟢 Global OpenGraph Site Name for Google & Social Media
  openGraph: {
    siteName: "Vacations to Morocco",
    type: "website",
    locale: "en_US",
  },

  // Small logo in browser tabs and Google results
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },

  // 🟢 GOOGLE SEARCH CONSOLE VERIFICATION (UPDATED)
  verification: {
    google: "PtNlaZwNbux-4Eybp9ZZmXH9Dp6gDFTsLA2ibI6F8aA",
  },
};

// 🟢 WebSite Schema for Google Site Name
const siteNameSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Vacations to Morocco",
  "alternateName": ["Morocco Vacations"],
  "url": "https://vacationstomorocco.com/",
  // 🟢 NEW: links this WebSite to the TravelAgency schema
  "publisher": { "@id": "https://vacationstomorocco.com/#organization" },
};

/** The full page shell, shared by the English and the translated routes. */
export default async function SiteLayout({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const content = await getContentMap(lang);
  const { t } = getI18n();
  return (
    <html lang={lang}>
      <head>
        {/* 🟢 Structured Data telling Google your Site Name */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNameSchema) }}
        />
      </head>
      <body>
        <LangProvider lang={lang} messages={CLIENT_MESSAGES[lang]} content={content}>
          {/* 🟢 NEW: TravelAgency / Organization structured data */}
          <OrganizationSchema />
  
          <Header />
          <main>{children}</main>
          <Footer />
          <LocaleLink className="mobile-book-bar" href="/contact">
            {t("Plan my Morocco trip")}
          </LocaleLink>
        </LangProvider>
      </body>
    </html>
  );
}