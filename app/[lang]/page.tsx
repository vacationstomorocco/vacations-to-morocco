import { type LangParams, getI18n, localizeMetadata, setLang, localizeJsonLd } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import Image from "next/image";
import { preload } from "react-dom";

// 👇 YOUR HERO PICTURE 👇
const HERO_IMAGE = "/picture/morocco travels.jpeg";

const metadata: Metadata = {
  title: "Vacations to Morocco | Private Tours & Desert Trips",
  description:
    "Plan your Morocco vacation with a local team. Private Sahara desert trips, imperial cities and custom tours from Marrakech, Fes, Tangier and more.",
  alternates: { canonical: "https://vacationstomorocco.com/" },
  openGraph: {
    title: "Vacations to Morocco | Private Trips & Sahara Desert Holidays",
    description:
      "Private Morocco vacations planned by a local team. Sahara desert trips, old imperial cities, and custom itineraries from Marrakech, Fes, Tangier, and more.",
    url: "https://vacationstomorocco.com/",
    siteName: "Vacations to Morocco",
    locale: "en_US",
    type: "website",
    images: [{ url: HERO_IMAGE, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vacations to Morocco | Private Trips & Sahara Desert Holidays",
    description:
      "Private Morocco vacations planned by a local team. Sahara desert trips, old imperial cities, and custom itineraries.",
    images: [HERO_IMAGE],
  },
};

const tours = [
  {
    name: "3-Day Desert tour from Marrakech to Fes",
    from: "From Marrakech",
    desc: "Cross High Atlas passes, explore Ait Ben Haddou, ride camels across Erg Chebbi dunes, and conclude in imperial Fes.",
    duration: "3 days",
    image: "/picture/fes-to-merzouga-desert-tours.webp",
    href: "/tours/3-days-desert-tour-from-marrakech-to-fes",
  },
  {
    name: "11-Day Morocco Desert Trip from Tangier",
    from: "From Tangier",
    desc: "Journey from Tangier through the blue alleys of Chefchaouen, historic Fes, Sahara dunes, and grand canyons to Marrakech.",
    duration: "11 days",
    image: "/picture/4-days-desert-tour-marrakech-to-merzouga.webp",
    href: "/tours/11-days-morocco-tour-from-tangier-to-marrakech/",
  },
  {
    name: "6 Days Imperial Cities Tour from Fez to Marrakech",
    from: "From Fez",
    desc: "Explore historic Fes, cedar forests, and Merzouga dunes before journeying through Todra Gorge and over the Atlas to Marrakech.",
    duration: "6 days",
    image: "/picture/8-days-morocco-tour-from-casablanca.webp",
    href: "/tours/6-days-imperial-cities-tour-from-fez-to-marrakech/",
  },
  {
    name: "4-Day Desert Trip from Fes to Marrakech",
    from: "From Fes",
    desc: "A relaxed pace through Ziz Valley palm groves, overnight Sahara glamping under starry skies, Todra Gorge, and High Atlas passes.",
    duration: "4 days",
    image: "/picture/10-day-morocco-itinerary-from-casablanca-to-marrakech.webp",
    href: "/tours/4-days-desert-tour-from-fes-to-marrakech",
  },
  {
    name: "6-Day Desert Trip from Agadir to Marrakech",
    from: "From Agadir",
    desc: "Travel from the Atlantic coast through walled Taroudant to the golden dunes of Merzouga, ancient kasbahs, and vibrant Marrakech.",
    duration: "6 days",
    image: "/picture/morocco-desert-tour.webp",
    href: "/tours/6-days-desert-tour-from-agadir-to-marrakech/",
  },
  {
    name: "10-Day Morocco Trip from Casablanca",
    from: "From Casablanca",
    desc: "The ultimate Moroccan journey: Hassan II Mosque, Chefchaouen, imperial Fes, a Sahara camel trek, and lively Marrakech.",
    duration: "10 days",
    image: "/picture/7-day-morocco-itinerary-from-casablanca.webp",
    href: "/tours/10-days-morocco-tour-from-casablanca",
  },
];

const places = [
  { name: "Marrakech", tag: "Markets & culture", image: "/picture/marrakech.webp", href: "/destinations/marrakech" },
  { name: "Casablanca", tag: "Mosque & Coast", image: "/picture/casablanca.webp", href: "/destinations/casablanca" },
  { name: "Fes", tag: "History & old medinas", image: "/picture/fes.webp", href: "/destinations/fes" },
  { name: "Agadir", tag: "Beach & Atlantic", image: "/picture/morocco desert travel.webp", href: "/destinations/agadir" },
  { name: "Tangier", tag: "Sea & city life", image: "/picture/tangier.webp", href: "/destinations/tangier" },
];

const blogPosts = [
  {
    title: "Riads in Morocco: Best Places to Stay and Tips",
    excerpt:
      "Discover riads in Morocco, explore the best riads in Marrakech and Fes, and get help planning your stay with Vacations to Morocco.",
    date: "Oct 18, 2026",
    category: "Morocco Travel Tips",
    image: "/picture/moroccan riads.webp",
    href: "/blog/riads-in-morocco",
    tags: ["Best Riads in Marrakech", "Best Riads in Morocco", "Moroccan Riads"],
  },
  {
    title: "Morocco in December: Weather, Places to Visit & Tips",
    excerpt:
      "Plan Morocco in December with weather advice, the best places to visit, winter activities, packing tips, and Sahara Desert travel ideas.",
    date: "Oct 18, 2026",
    category: "Morocco Travel Tips",
    image: "/picture/fes.webp",
    href: "/blog/morocco-in-december",
    tags: ["Morocco December Weather", "Morocco in December", "Morocco Winter Travel"],
  },
  {
    title: "Morocco Walking Tour: Best Cities and Walking Holidays",
    excerpt:
      "Explore Morocco walking trips through historic medinas, colorful souks, coastal towns, and beautiful Atlas Mountain landscapes.",
    date: "Oct 9, 2026",
    category: "Morocco Travel Tips",
    image: "/picture/4-Days-marrakech-to-merzouga-desert-tour.webp",
    href: "/blog/morocco-walking-tour",
    tags: ["Morocco Walking Holidays"],
  },
  {
    title: "Camping in Morocco: Best Desert Camps and Mountain Escapes",
    excerpt:
      "Discover camping in Morocco, from Sahara Desert camps to Atlas Mountain escapes and luxury glamping experiences.",
    date: "Oct 9, 2026",
    category: "Morocco Travel Tips",
    image: "/picture/6-days-morocco-tour-from-agadir-to-merzouga.webp",
    href: "/blog/camping-in-morocco",
    tags: ["Desert Camps", "Morocco Camping", "Sahara Glamping"],
  },
];

// 💬 SEO FAQ ARRAY (High Google Search Volume questions)
const faqs = [
  {
    question: "How many days are ideal for a vacation to Morocco?",
    answer:
      "For a complete vacation to Morocco, 7 to 10 days is the recommended duration. This allows you to explore imperial cities like Marrakech and Fes, cross the High Atlas Mountains, and enjoy a private desert tour in the Sahara (Merzouga) without rushing. If you have only 3 to 4 days, a desert trip between Marrakech and Fes is ideal.",
  },
  {
    question: "When is the best time to visit Morocco?",
    answer:
      "Spring (March to May) and Autumn (September to November) offer the best weather for Morocco vacations. Temperatures are pleasant for sightseeing in historic medinas and comfortable for overnight glamping in the Sahara Desert. Winter is mild during the day but cold at night in the desert, while summer is ideal for coastal cities like Essaouira and Tangier.",
  },
  {
    question: "Is it safe to travel to Morocco?",
    answer:
      "Yes, Morocco is widely considered a safe and welcoming destination for international travelers, solo women, and families. With our private tours, you travel with a trusted English-speaking local driver, stay in verified riads, and have 24/7 support throughout your journey.",
  },
  {
    question: "Why should I book a private Morocco tour instead of a group tour?",
    answer:
      "A private tour gives you complete freedom: you choose your travel dates, control the daily pace, stop whenever you wish for photos or breaks, and enjoy private, air-conditioned transport. You also stay in boutique riads tailored to your style rather than large group hotels.",
  },
  {
    question: "Can we start our trip from Marrakech, Casablanca, or Tangier?",
    answer:
      "Yes, all our Morocco itineraries can start or end in any city, including Marrakech, Casablanca, Fes, Tangier, and Agadir. We can pick you up directly from any airport, train station, or hotel and customize the route to match your flight details.",
  },
  {
    question: "What is included in your Morocco vacation packages?",
    answer:
      "Our private tour packages generally include private air-conditioned transport, a dedicated English-speaking driver/guide, handpicked riad accommodations, luxury Sahara desert camp glamping, camel treks, daily breakfasts, and select dinners in the desert. We provide clear, transparent pricing with zero hidden fees.",
  },
  {
    question: "How can I customize my private Morocco itinerary?",
    answer:
      "You can easily customize any route by contacting our local team. Whether you want to add cooking classes, hot air balloon flights in Marrakech, guided medina walking tours, or hiking in the High Atlas, we tailor every detail to your preferences.",
  },
];

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return localizeMetadata(metadata, await setLang(params), "/");
}

export default async function HomePage({ params }: LangParams) {
  // The big first photo: ask for it before the styles are read
  preload(encodeURI(HERO_IMAGE), { as: "image", fetchPriority: "high" });
  await setLang(params);
  const { t, L } = getI18n();
  // Google JSON-LD Structured Data for FAQ
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: L(faqs).map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="refresh-home">
      {/* Schema Injection for Google */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localizeJsonLd(faqSchema)) }}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        /* ===== BASE WRAPPER & RESETS ===== */
        .refresh-wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          box-sizing: border-box;
        }
        .refresh-section {
          padding: 70px 0;
        }
        .refresh-kicker {
          display: inline-block;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8a5a2b;
          margin-bottom: 10px;
        }
        .refresh-inline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 700;
          font-size: 0.95rem;
          color: #8c6339;
          text-decoration: none;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .refresh-inline:hover {
          gap: 10px;
          color: #5f3e1c;
        }

        /* ===== HERO STYLING ===== */
        .refresh-hero {
          position: relative;
          min-height: 66vh;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 110px 14px 50px clamp(14px, 3vw, 44px);
          overflow: hidden;
          background-color: #12100e;
        }
        .refresh-hero-photo {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
          z-index: 1;
        }
        .refresh-hero-inner {
          position: relative;
          z-index: 2;
          max-width: 620px;
          color: #fff;
          text-align: left;
          margin-left: 0;
        }
        .refresh-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #e28a34;
          margin-bottom: 18px;
        }
        .refresh-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background-color: #e28a34;
          display: inline-block;
        }
        .refresh-hero h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(3rem, 6.2vw, 5.2rem);
          font-weight: 700;
          line-height: 1.05;
          margin: 0 0 22px 0;
          color: #ffffff;
          letter-spacing: -0.02em;
        }
        .refresh-hero p {
          font-size: clamp(1.02rem, 1.3vw, 1.15rem);
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.9);
          margin: 0 0 32px 0;
          max-width: 520px;
        }
        .refresh-actions {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .refresh-btn-gold {
          background-color: #d89b53;
          color: #1c140e;
          font-weight: 700;
          font-size: 0.95rem;
          padding: 14px 26px;
          border-radius: 4px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .refresh-btn-gold:hover {
          background-color: #e5a75f;
          transform: translateY(-2px);
        }
        .refresh-text-link {
          color: #ffffff;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.4);
          padding-bottom: 4px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: border-color 0.2s ease, gap 0.2s ease;
        }
        .refresh-text-link:hover {
          border-bottom-color: #ffffff;
          gap: 10px;
        }

        /* ===== INTRO SECTION ===== */
        .refresh-intro {
          padding-top: 80px;
          padding-bottom: 70px;
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 40px;
          align-items: start;
        }
        .refresh-intro h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(2rem, 3.8vw, 2.9rem);
          margin: 0;
          line-height: 1.2;
          color: #1a1a1a;
          font-weight: 400;
        }
        .refresh-intro h2 em {
          color: #855f2e;
          font-style: italic;
        }
        .refresh-intro-copy p {
          color: #5a554e;
          font-size: 1.02rem;
          line-height: 1.75;
          margin: 0 0 18px 0;
        }

        /* ===== TOUR CARDS ===== */
        .refresh-tours {
          background: #faf8f5;
        }
        .refresh-tour-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 28px;
          margin-top: 32px;
        }
        .refresh-tour {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          text-decoration: none;
          color: inherit;
          border: 1px solid #ede7df;
          box-shadow: 0 4px 16px rgba(0,0,0,0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .refresh-tour:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.09);
        }
        .refresh-tour-photo {
          position: relative;
          width: 100%;
          height: 230px;
          background-size: cover;
          background-position: center;
          display: flex;
          justify-content: space-between;
          padding: 16px;
          box-sizing: border-box;
        }
        .refresh-tour-index {
          background: rgba(18, 16, 14, 0.65);
          color: #ffffff;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          backdrop-filter: blur(4px);
          align-self: flex-start;
        }
        .refresh-duration {
          background: #d89b53;
          color: #1c140e;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.78rem;
          font-weight: 700;
          align-self: flex-start;
        }
        .refresh-tour-details {
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .refresh-tour-details > span {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #855f2e;
          margin-bottom: 8px;
        }
        .refresh-tour-details h3 {
          font-family: Georgia, serif;
          font-size: 1.25rem;
          color: #1a1a1a;
          margin: 0 0 10px 0;
          line-height: 1.3;
        }
        .refresh-tour-details p {
          color: #5c564e;
          font-size: 0.93rem;
          line-height: 1.6;
          margin: 0 0 18px 0;
          flex-grow: 1;
        }
        .refresh-tour-details div {
          font-size: 0.9rem;
          font-weight: 700;
          color: #855f2e;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* ===== DESTINATIONS SCROLL ===== */
        .refresh-place-scroll {
          width: 100%;
          overflow-x: auto;
          overflow-y: hidden;
          padding-bottom: 16px;
          margin-top: 28px;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: thin;
          scrollbar-color: #c4a484 #f0ebe3;
        }
        .refresh-place-scroll::-webkit-scrollbar { height: 6px; }
        .refresh-place-scroll::-webkit-scrollbar-thumb { background: #c4a484; border-radius: 99px; }
        .refresh-place-scroll::-webkit-scrollbar-track { background: #f0ebe3; border-radius: 99px; }
        .refresh-place-track {
          display: flex;
          gap: 16px;
          width: max-content;
          padding-right: 16px;
        }
        .refresh-place-card {
          position: relative;
          flex: 0 0 280px;
          width: 280px;
          height: 420px;
          border-radius: 18px;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          text-decoration: none;
          color: #fff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px 20px;
          scroll-snap-align: start;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .refresh-place-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.18);
        }
        .refresh-place-card span {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          opacity: 0.9;
        }
        .refresh-place-card div {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
        }
        .refresh-place-card h3 {
          margin: 0;
          font-family: Georgia, serif;
          font-size: 1.85rem;
          font-weight: 700;
          line-height: 1.15;
          color: #fff;
        }
        .refresh-place-card b {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.7);
          display: grid;
          place-items: center;
          font-size: 1rem;
          font-weight: 500;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(4px);
        }

        /* ===== FEATURE SECTION ===== */
        .refresh-feature {
          background: #181512;
          color: #fff;
          padding: 85px 24px;
          text-align: center;
        }
        .refresh-feature-content {
          max-width: 680px;
          margin: 0 auto;
        }
        .refresh-feature h2 {
          font-family: Georgia, serif;
          font-size: clamp(2rem, 4vw, 3rem);
          margin: 0 0 16px;
        }
        .refresh-feature h2 em {
          color: #d89b53;
          font-style: italic;
        }
        .refresh-feature p {
          color: rgba(255, 255, 255, 0.85);
          font-size: 1.05rem;
          line-height: 1.7;
          margin: 0 0 28px;
        }

        /* ===== VALUES SECTION ===== */
        .refresh-values {
          padding: 80px 24px;
        }
        .refresh-values h2 {
          font-family: Georgia, serif;
          font-size: clamp(2rem, 4vw, 3rem);
          margin: 0 0 40px;
          color: #1a1a1a;
          font-weight: 400;
        }
        .refresh-values h2 em {
          color: #855f2e;
          font-style: italic;
        }
        .refresh-value-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .refresh-value-grid article {
          background: #faf8f5;
          padding: 28px 24px;
          border-radius: 14px;
          border: 1px solid #ede7df;
        }
        .refresh-value-grid span {
          font-size: 0.9rem;
          font-weight: 700;
          color: #855f2e;
          margin-bottom: 12px;
          display: inline-block;
        }
        .refresh-value-grid h3 {
          font-family: Georgia, serif;
          font-size: 1.25rem;
          color: #1a1a1a;
          margin: 0 0 10px;
        }
        .refresh-value-grid p {
          margin: 0;
          color: #5c564e;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* ===== TOP BLOG SECTION ===== */
        .top-blog-section {
          background: #f7f3ec;
          padding: 80px 0 90px;
        }
        .top-blog-header {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 48px;
        }
        .top-blog-header h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 700;
          color: #8c6339;
          margin: 0 0 14px;
          letter-spacing: -0.01em;
        }
        .top-blog-header p {
          margin: 0;
          color: #6b6560;
          font-size: 1.05rem;
          line-height: 1.65;
        }
        .top-blog-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px 32px;
        }
        .top-blog-card {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 22px;
          align-items: stretch;
          text-decoration: none;
          color: inherit;
          background: transparent;
          border-radius: 16px;
          transition: transform 0.2s ease;
        }
        .top-blog-card:hover {
          transform: translateY(-3px);
        }
        .top-blog-image {
          position: relative;
          width: 100%;
          min-height: 200px;
          height: 100%;
          border-radius: 14px;
          overflow: hidden;
          background: #e8e0d4;
        }
        .top-blog-image img {
          object-fit: cover;
        }
        .top-blog-body {
          display: flex;
          flex-direction: column;
          padding: 4px 0;
          min-width: 0;
        }
        .top-blog-meta {
          font-size: 0.82rem;
          color: #8a847c;
          margin-bottom: 10px;
          font-weight: 500;
        }
        .top-blog-meta span {
          color: #a88b6a;
        }
        .top-blog-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(1.15rem, 1.8vw, 1.35rem);
          font-weight: 700;
          color: #1a1a1a;
          line-height: 1.35;
          margin: 0 0 10px;
        }
        .top-blog-excerpt {
          margin: 0 0 14px;
          color: #5c564e;
          font-size: 0.95rem;
          line-height: 1.6;
          flex: 1;
        }
        .top-blog-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 14px;
        }
        .top-blog-tag {
          display: inline-block;
          padding: 5px 12px;
          border: 1px solid #ddd5c8;
          border-radius: 6px;
          font-size: 0.75rem;
          color: #6b6560;
          background: #fff;
          white-space: nowrap;
        }
        .top-blog-link {
          font-size: 0.92rem;
          font-weight: 600;
          color: #1a1a1a;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: auto;
        }
        .top-blog-card:hover .top-blog-link {
          color: #8c6339;
        }
        .top-blog-footer {
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }
        .top-blog-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-weight: 700;
          font-size: 1rem;
          color: #8c6339;
          text-decoration: none;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .top-blog-all:hover {
          gap: 12px;
          color: #6e4c2a;
        }

        /* ===== FAQ SECTION (GOOGLE SEO OPTIMIZED) ===== */
        .refresh-faq {
          background: #ffffff;
          padding: 85px 0;
          border-top: 1px solid #ede7df;
        }
        .refresh-faq-header {
          margin-bottom: 36px;
          max-width: 780px;
        }
        .refresh-faq-header h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(2.2rem, 4.2vw, 3.2rem);
          margin: 6px 0 14px 0;
          color: #1a1a1a;
          font-weight: 400;
        }
        .refresh-faq-header h2 em {
          color: #855f2e;
          font-style: italic;
        }
        .refresh-faq-header p {
          color: #5a554e;
          font-size: 1.05rem;
          line-height: 1.7;
          margin: 0;
        }
        .refresh-faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .refresh-faq-item {
          background: #faf8f5;
          border: 1px solid #ede7df;
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .refresh-faq-item[open] {
          background: #ffffff;
          border-color: #d89b53;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);
        }
        .refresh-faq-item summary {
          padding: 22px 24px;
          font-size: 1.08rem;
          font-weight: 700;
          color: #1a1a1a;
          cursor: pointer;
          list-style: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .refresh-faq-item summary::-webkit-details-marker {
          display: none;
        }
        .refresh-faq-icon {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #ede7df;
          color: #1a1a1a;
          display: grid;
          place-items: center;
          font-size: 1.2rem;
          font-weight: 400;
          line-height: 1;
          transition: transform 0.25s ease, background-color 0.2s ease, color 0.2s ease;
        }
        .refresh-faq-item[open] .refresh-faq-icon {
          transform: rotate(45deg);
          background: #d89b53;
          color: #1c140e;
        }
        .refresh-faq-body {
          padding: 0 24px 22px 24px;
          color: #5c564e;
          font-size: 1rem;
          line-height: 1.75;
        }

        /* ===== FINAL BOTTOM CTA ===== */
        .refresh-cta {
          padding: 85px 24px;
          background: #faf8f5;
          text-align: center;
        }
        .refresh-cta h2 {
          font-family: Georgia, serif;
          font-size: clamp(2rem, 4.5vw, 3.2rem);
          margin: 0 0 14px;
          font-weight: 400;
        }
        .refresh-cta h2 em {
          color: #855f2e;
          font-style: italic;
        }
        .refresh-cta p {
          max-width: 580px;
          margin: 0 auto 30px;
          color: #5c564e;
          font-size: 1.05rem;
          line-height: 1.65;
        }

        /* ===== RESPONSIVE RULES ===== */
        @media (max-width: 992px) {
          .refresh-intro {
            grid-template-columns: 1fr;
            gap: 24px;
            padding-top: 60px;
            padding-bottom: 50px;
          }
          .refresh-value-grid {
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          .top-blog-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .top-blog-card {
            grid-template-columns: 160px 1fr;
            gap: 18px;
          }
        }

        @media (max-width: 680px) {
          .refresh-hero {
            padding: 100px 20px 60px;
            min-height: auto;
          }
          .refresh-hero h1 {
            font-size: clamp(2.3rem, 10vw, 3.4rem);
          }
          .refresh-actions {
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
          }
          .refresh-btn-gold {
            justify-content: center;
            width: 100%;
            box-sizing: border-box;
          }
          .refresh-text-link {
            justify-content: center;
            padding: 10px 0;
          }
          .refresh-tour-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .refresh-tour-photo {
            height: 200px;
          }
          .refresh-value-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .top-blog-section { 
            padding: 56px 0 64px; 
          }
          .top-blog-card {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .top-blog-image {
            min-height: 200px;
            height: 200px;
          }
          .refresh-place-card {
            flex: 0 0 240px;
            width: 240px;
            height: 360px;
          }
          .refresh-place-card h3 { 
            font-size: 1.6rem; 
          }
          .refresh-faq {
            padding: 60px 0;
          }
          .refresh-faq-item summary {
            padding: 18px 18px;
            font-size: 1rem;
          }
          .refresh-faq-body {
            padding: 0 18px 18px 18px;
          }
        }
      `,
        }}
      />

      {/* ================= HERO ================= */}
      <section className="refresh-hero" aria-labelledby="home-heading">
        <div
          className="refresh-hero-photo"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
          role="img"
          aria-label={t("Sahara Desert landscape in Morocco at sunset")}
        />
        <div className="refresh-hero-inner">
          <div className="refresh-eyebrow">
            <span className="refresh-dot" />{" "}{t("PRIVATE TRIPS · MADE IN MOROCCO")}</div>
          <h1 id="home-heading">{t("Vacations to Morocco.")}</h1>
          <p>{t("Private trips across the Sahara Desert, old imperial cities, and Atlas Mountains. Planned by a local team, at your pace, with clear prices and no surprises.")}</p>
          <div className="refresh-actions">
            <Link className="refresh-btn-gold" href="/morocco-tours">{t("Explore our trips")}{" "}<span>↗</span>
            </Link>
            <Link className="refresh-text-link" href="/contact">{t("Plan my private trip")}{" "}<span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="refresh-intro refresh-wrap">
        <div>
          <span className="refresh-kicker">{t("WELCOME TO MOROCCO")}</span>
          <h2>{t("Vacations to Morocco")}<br />
            <em>{t("feels like yours.")}</em>
          </h2>
        </div>
        <div className="refresh-intro-copy">
          <p>{t("Morocco is full of surprises. One day you can walk through the lively medinas of Marrakech or Fes. The next, you can watch the sun set over the grand dunes of the Sahara.")}</p>
          <p>{t("At Vacations to Morocco, we help you explore these iconic destinations on a private trip made for your interests, schedule, and travel style. Our local team keeps everything smooth, clear, and personal.")}</p>
          <Link href="/about-us" className="refresh-inline">{t("Get to know us")}{" "}<span>↗</span>
          </Link>
        </div>
      </section>

      {/* ================= BEST MOROCCO TRIPS ================= */}
      <section className="refresh-tours refresh-section">
        <div className="refresh-wrap">
          <div style={{ width: "100%", marginBottom: 36 }}>
            <span className="refresh-kicker">{t("HANDCRAFTED PRIVATE ROUTES")}</span>
            <h2 style={{ margin: "6px 0 10px", fontSize: "clamp(2.4rem, 4.5vw, 3.5rem)", fontWeight: 400 }}>{t("Best Morocco")}{" "}<em style={{ fontStyle: "italic", color: "#855f2e" }}>{t("Trips.")}</em>
            </h2>
            <p style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(1.15rem, 2vw, 1.4rem)", fontStyle: "italic", color: "#855f2e", margin: "0 0 16px", lineHeight: 1.45 }}>{t("From short desert breaks to longer adventures, find a trip that feels right for you.")}</p>
            <p style={{ fontSize: "1.02rem", lineHeight: 1.75, color: "#5a554e", margin: "0 0 20px", maxWidth: "100%" }}>{t("Whether you have three days for a quick Sahara desert getaway or two full weeks to explore old imperial cities, quiet mountain roads, and coastal Atlantic towns, our best Morocco trips are designed to show you the real character of the country. Travel in complete comfort with a dedicated private driver and modern vehicle, stay in handpicked boutique riads and desert camps, and enjoy flexible daily pacing that never feels rushed.")}</p>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Link className="refresh-inline" href="/morocco-tours">{t("All Morocco trips")}{" "}<span>↗</span>
              </Link>
            </div>
          </div>

          <div className="refresh-tour-grid">
            {L(tours).map((tour, i) => (
              <Link key={tour.name} href={tour.href} className="refresh-tour">
                <div
                  className="refresh-tour-photo"
                  style={{ backgroundImage: `url('${tour.image}')` }}
                  role="img"
                  aria-label={tour.name}
                >
                  <span className="refresh-tour-index">0{i + 1}</span>
                  <span className="refresh-duration">{tour.duration}</span>
                </div>
                <div className="refresh-tour-details">
                  <span>{tour.from}</span>
                  <h3>{tour.name}</h3>
                  <p>{tour.desc}</p>
                  <div>{t("See this trip")}{" "}<b>↗</b>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR MOROCCO DESTINATIONS ================= */}
      <section className="refresh-places refresh-section refresh-wrap">
        <div style={{ width: "100%", marginBottom: 28 }}>
          <span className="refresh-kicker">{t("START WHERE YOU LAND")}</span>
          <h2 style={{ margin: "6px 0 10px", fontSize: "clamp(2.4rem, 4.5vw, 3.5rem)", fontWeight: 400 }}>{t("Our Popular")}{" "}<em style={{ fontStyle: "italic", color: "#855f2e" }}>{t("Morocco Destinations.")}</em>
          </h2>
          <p style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(1.15rem, 2vw, 1.4rem)", fontStyle: "italic", color: "#855f2e", margin: "0 0 16px", lineHeight: 1.45 }}>{t("Every corner has a different story. Where will yours begin?")}</p>
          <p style={{ fontSize: "1.02rem", lineHeight: 1.75, color: "#5a554e", margin: 0, maxWidth: "100%" }}>{t("Explore our main city gateways—from the historic medinas and souks of Marrakech and Fes to coastal Casablanca, Tangier, and Agadir. Choose your starting point and let our local team put together a seamless private trip tailored to your rhythm.")}</p>
        </div>

        <div className="refresh-place-scroll">
          <div className="refresh-place-track">
            {L(places).map((place) => (
              <Link
                href={place.href}
                key={place.name}
                className="refresh-place-card"
                style={{
                  backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(15, 27, 24, .75)), url('${place.image}')`,
                }}
              >
                <span>{place.tag}</span>
                <div>
                  <h3>{place.name}</h3>
                  <b>↗</b>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURE ================= */}
      <section className="refresh-feature">
        <div className="refresh-feature-content">
          <span className="refresh-kicker" style={{ color: "#e28a34" }}>{t("AN EXPERIENCE TO REMEMBER")}</span>
          <h2>{t("Under the")}{" "}<em>{t("Sahara stars.")}</em>
          </h2>
          <p>{t("Walk on warm sand, watch the sky change color, and enjoy the quiet of the desert. A Sahara journey is more than a stop on your route—it is a memory you will take home.")}</p>
          <Link href="/morocco-tours" className="refresh-btn-gold">{t("Discover desert trips")}{" "}<span>↗</span>
          </Link>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="refresh-section refresh-wrap refresh-values">
        <div className="refresh-section-header">
          <div>
            <span className="refresh-kicker">{t("WHY TRAVEL WITH US")}</span>
            <h2>{t("Good trips start with")}{" "}<em>{t("good people.")}</em>
            </h2>
          </div>
        </div>
        <div className="refresh-value-grid">
          <article>
            <span>01 /</span>
            <h3>{t("We Live Here")}</h3>
            <p>{t("Our local team helps you discover more than the usual tourist stops with insider knowledge.")}</p>
          </article>
          <article>
            <span>02 /</span>
            <h3>{t("Your trip, your way")}</h3>
            <p>{t("Choose where to go, how long to stay, and what matters most to your private group.")}</p>
          </article>
          <article>
            <span>03 /</span>
            <h3>{t("Clear and honest prices")}</h3>
            <p>{t("Enjoy comfortable private transport and a clear plan, with help nearby whenever you need it.")}</p>
          </article>
          <article>
            <span>04 /</span>
            <h3>{t("Real local experiences")}</h3>
            <p>{t("Meet authentic Morocco through its food, historic medinas, mountain passes, and hospitable people.")}</p>
          </article>
        </div>
      </section>

      {/* ================= TOP BLOG ================= */}
      <section className="top-blog-section">
        <div className="refresh-wrap">
          <div className="top-blog-header">
            <h2>{t("Morocco Travel Guides")}</h2>
            <p>{t("Practical advice, cultural stories, and destination guides to help you plan an unforgettable Morocco vacation.")}</p>
          </div>

          <div className="top-blog-grid">
            {L(blogPosts).map((post) => (
              <Link key={post.href} href={post.href} className="top-blog-card">
                <div className="top-blog-image">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 680px) 100vw, 200px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="top-blog-body">
                  <div className="top-blog-meta">
                    {post.date} <span>·</span> {post.category}
                  </div>
                  <h3 className="top-blog-title">{post.title}</h3>
                  <p className="top-blog-excerpt">{post.excerpt}</p>
                  <div className="top-blog-tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="top-blog-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="top-blog-link">{t("Read article")}{" "}<span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="top-blog-footer">
            <Link href="/blog" className="top-blog-all">{t("View all articles")}{" "}<span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION (SEO & GOOGLE RANKING) ================= */}
      <section className="refresh-faq" aria-labelledby="faq-heading">
        <div className="refresh-wrap">
          <div className="refresh-faq-header">
            <span className="refresh-kicker">{t("QUESTIONS & ANSWERS")}</span>
            <h2 id="faq-heading">{t("Frequently Asked")}{" "}<em>{t("Questions.")}</em>
            </h2>
            <p>{t("Everything you need to know about planning private vacations to Morocco, Sahara desert camps, local safety, and booking customized itineraries.")}</p>
          </div>

          <div className="refresh-faq-list">
            {L(faqs).map((faq, index) => (
              <details
                key={faq.question}
                className="refresh-faq-item"
                open={index === 0} // Opens the first question by default
              >
                <summary>
                  <span>{faq.question}</span>
                  <span className="refresh-faq-icon">+</span>
                </summary>
                <div className="refresh-faq-body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA (Dreaming of Morocco?) ================= */}
      <section className="refresh-cta">
        <div className="refresh-wrap">
          <span className="refresh-kicker">{t("YOUR NEXT STORY STARTS HERE")}</span>
          <h2>{t("Dreaming of")}{" "}<em>{t("Morocco?")}</em>
          </h2>
          <p>{t("Tell us when you want to travel and what you want to see. Our local team will put together a private trip that fits you perfectly.")}</p>
          <Link href="/contact" className="refresh-btn-gold">{t("Plan my private trip")}{" "}<span>↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}