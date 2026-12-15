// components/OrganizationSchema.tsx
// Server component: put <OrganizationSchema /> once inside <body> in app/layout.tsx

const SITE_URL = "https://vacationstomorocco.com";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: "Vacations to Morocco",
  url: SITE_URL,
  logo: `${SITE_URL}/picture/vacations-to-morocco-logo.png`, // replace with your real logo path
  image: `${SITE_URL}/picture/vacations-to-morocco.webp`,
  description:
    "Private Morocco trips, Sahara desert tours and custom itineraries planned by a local team.",
  telephone: "+212668422869",
  email: "vacationstomorocco@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Marrakech",
    postalCode: "40000",
    addressCountry: "MA",
  },
  areaServed: "Morocco",
  sameAs: [
    "https://www.instagram.com/vacationstomorocco",
    "https://www.tripadvisor.com/Attraction_Review-g293732-d27431078-Reviews-Vacations_To_Morocco-Casablanca_Casablanca_Settat.html",
  ],
};

export default function OrganizationSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}