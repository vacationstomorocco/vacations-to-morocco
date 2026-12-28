import { getI18n, localizeJsonLd } from "@/lib/i18n/server";
// src/components/seo/CityToursJsonLd.tsx
import React from "react";

export interface TourItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  category?: string;
  duration?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PlaceEntity {
  name: string;
  sameAs: string;
}

export interface CityToursJsonLdProps {
  cityName: string; // e.g. "Marrakech", "Casablanca", "Fes", "Tangier", "Agadir", "Errachidia", "Ouarzazate", "Essaouira", "Rabat"
  pagePath: string; // e.g. "/Morocco-tours-from-marrakech"
  seoTitle: string;
  seoDescription: string;
  tours: TourItem[];
  faqs?: FAQItem[];
  aboutPlaces?: PlaceEntity[];
  mentionPlaces?: PlaceEntity[];
}

// Built-in Knowledge Graph entities for Moroccan Gateway Cities
const MOROCCAN_CITIES_WIKI: Record<string, string> = {
  marrakech: "https://en.wikipedia.org/wiki/Marrakesh",
  casablanca: "https://en.wikipedia.org/wiki/Casablanca",
  fes: "https://en.wikipedia.org/wiki/Fez,_Morocco",
  tangier: "https://en.wikipedia.org/wiki/Tangier",
  agadir: "https://en.wikipedia.org/wiki/Agadir",
  errachidia: "https://en.wikipedia.org/wiki/Errachidia",
  ouarzazate: "https://en.wikipedia.org/wiki/Ouarzazate",
  essaouira: "https://en.wikipedia.org/wiki/Essaouira",
  rabat: "https://en.wikipedia.org/wiki/Rabat",
  chefchaouen: "https://en.wikipedia.org/wiki/Chefchaouen",
  merzouga: "https://en.wikipedia.org/wiki/Merzouga",
};

export default function CityToursJsonLd({
  cityName,
  pagePath,
  seoTitle,
  seoDescription,
  tours,
  faqs = [],
  aboutPlaces = [],
  mentionPlaces = [],
}: CityToursJsonLdProps) {
  const { t } = getI18n();
  const SITE_URL = "https://vacationstomorocco.com";
  const BRAND_NAME = "Vacations to Morocco";
  const cleanPath = pagePath.startsWith("/") ? pagePath : `/${pagePath}`;
  const pageUrl = `${SITE_URL}${cleanPath}`;

  // Get canonical Wikipedia URL for the city
  const cityKey = cityName.toLowerCase().trim();
  const cityWikiUrl =
    MOROCCAN_CITIES_WIKI[cityKey] ||
    `https://en.wikipedia.org/wiki/${encodeURIComponent(cityName)}`;

  const defaultAbout: PlaceEntity[] = [
    {
      name: cityName,
      sameAs: cityWikiUrl,
    },
    {
      name: t("Morocco"),
      sameAs: "https://en.wikipedia.org/wiki/Morocco",
    },
    ...aboutPlaces,
  ];

  const graph: Record<string, unknown>[] = [
    // 2. Collection Page / WebPage
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}/#webpage`,
      url: pageUrl,
      name: seoTitle,
      description: seoDescription,
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      breadcrumb: { "@id": `${pageUrl}/#breadcrumb` },
      // AI & Voice Search capability embedded in WebPage
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".hero-description", ".city-tour-intro", ".faq-section"],
      },
      about: defaultAbout.map((place) => ({
        "@type": "Place",
        name: place.name,
        sameAs: place.sameAs,
      })),
      ...(mentionPlaces.length > 0
        ? {
            mentions: mentionPlaces.map((place) => ({
              "@type": "Place",
              name: place.name,
              sameAs: place.sameAs,
            })),
          }
        : {}),
      mainEntity: {
        "@type": "ItemList",
        name: t("Private Morocco Trips starting from {0}", cityName),
        numberOfItems: tours.length,
        itemListElement: tours.map((tour, index) => {
          const tourUrl = `${SITE_URL}/tours/${tour.slug.toLowerCase()}`;

          return {
            "@type": "ListItem",
            position: index + 1,
            url: tourUrl,
            name: tour.title,
          };
        }),
      },
    },

    // 3. Breadcrumbs
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t("Home"),
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: t("Morocco Trips Packages"),
          item: `${SITE_URL}/morocco-tours`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: t("Trips from {0}", cityName),
          item: pageUrl,
        },
      ],
    },
  ];

  // 4. FAQ Schema
  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localizeJsonLd(jsonLd)).replace(/</g, "\\u003c"),
      }}
    />
  );
}