import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OrganizationSchema from "@/components/OrganizationSchema"; // 🟢 NEW
import "./globals.css";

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

  // 🟢 GOOGLE SEARCH CONSOLE VERIFICATION (UPDATED)
  verification: {
    google: "PtNlaZwNbux-4Eybp9ZZmXH9Dp6gDFTsLA2ibI6F8aA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* 🟢 Performance Fix: Preconnect to Unsplash for faster Hero Image loading */}
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />

        {/* 🟢 Structured Data telling Google your Site Name */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNameSchema) }}
        />
      </head>
      <body>
        {/* 🟢 NEW: TravelAgency / Organization structured data */}
        <OrganizationSchema />

        <Header />
        <main>{children}</main>
        <Footer />
        <a className="mobile-book-bar" href="/contact">
          Plan my Morocco trip
        </a>
      </body>
    </html>
  );
}