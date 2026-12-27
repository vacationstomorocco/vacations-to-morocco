import { type LangParams, getI18n, localizeMetadata, setLang } from "@/lib/i18n/server";
import Link from "@/components/LocaleLink";
import type { Metadata } from "next";
import { getToursByStartLocation } from "@/lib/wordpress";
import DestinationsJsonLd from "@/components/seo/DestinationsJsonLd";

const SITE_URL = "https://vacationstomorocco.com";
const PAGE_URL = `${SITE_URL}/destinations/tangier`;
const BRAND_NAME = "Vacations to Morocco";
const HERO_IMAGE = "/picture/Tangier.webp";

const GEO_LAT = 35.7833;
const GEO_LNG = -5.8117;

const seoTitle = "Visit Tangier Morocco | Private Trips & Travel Guide | Vacations to Morocco";
const seoDescription = "Discover Tangier, Morocco's northern gateway where the Atlantic meets the Mediterranean. Explore the Kasbah, Cape Spartel, Caves of Hercules, and book private multi-day trips.";

const metadata: Metadata = {
  title: seoTitle,
  description: seoDescription,
  keywords: ["Tangier trips", "private trips from Tangier", "Tangier to Chefchaouen trip", "Tangier to Fes trip", "Cape Spartel", "Caves of Hercules", "TNG airport Morocco trips", "Tangier ferry port private transfers", "Tangier travel guide", "Morocco trips from Tangier"],
  alternates: { canonical: PAGE_URL },
  openGraph: { title: seoTitle, description: seoDescription, url: PAGE_URL, siteName: BRAND_NAME, images: [{ url: HERO_IMAGE, width: 1200, height: 630, alt: "Tangier Medina overlooking the Strait of Gibraltar" }], locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title: "Visit Tangier Morocco | Private Northern Trips", description: seoDescription, images: [HERO_IMAGE] },
};

const experiences = [
  { number: "01", title: "Wander the Historic Tangier Medina & Grand Socco", description: "Whitewashed alleyways, vibrant souks, hidden artisan workshops, and lively café terraces where the old world meets the new." },
  { number: "02", title: "Cape Spartel & Caves of Hercules", description: "Dramatic coastal clifftops where the Atlantic Ocean meets the Mediterranean Sea, alongside the legendary sea-carved cave of Hercules." },
  { number: "03", title: "The Kasbah & Panoramic Gibraltar Terraces", description: "Wander through ancient fortress walls, explore the Kasbah Museum in the Sultan's Palace, and take in sweeping views across the Strait to Spain." },
];

const practicalInfo = [
  { label: "Region / Location", value: "Tanger-Tetouan-Al Hoceima, North Morocco" },
  { label: "Best Season", value: "Year-round (Best: April–October)" },
  { label: "Nearest Hubs", value: "Ibn Battouta Airport (TNG) / Tangier Port" },
  { label: "Languages", value: "Arabic, Amazigh, French, Spanish, English" },
];

const faqs = [
  { question: "How many days do you need in Tangier?", answer: "Two days is ideal to explore the historic Medina, Kasbah, Grand Socco, and coastal highlights like Cape Spartel. A third day provides ample time for a day trip to Chefchaouen." },
  { question: "Can I do a private trip to Chefchaouen from Tangier?", answer: "Yes. Chefchaouen is about a 2-hour scenic drive through the Rif Mountains from Tangier. We organize private day excursions and multi-day northern circuits." },
  { question: "Is Tangier a good starting point for a Morocco trip?", answer: "Tangier is the perfect northern gateway, especially for travelers arriving by ferry from Spain or flying into Tangier Ibn Battouta Airport (TNG)." },
  { question: "Can Vacations to Morocco arrange pickups from Tangier ferry ports?", answer: "Yes! We provide direct VIP pickups from Tangier Ville Port, Tanger Med Ferry Terminal, and Tangier Airport (TNG) with private air-conditioned vehicles." },
];

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return localizeMetadata(metadata, await setLang(params), "/destinations/tangier");
}

export default async function TangierDestinationPage({ params }: LangParams) {
  const lang = await setLang(params);
  const { t, L } = getI18n();
  const tours = await getToursByStartLocation("tangier", lang);
  const relatedTours = tours.map((tour) => ({ name: tour.title, url: `/tours/${tour.slug}`, description: tour.quickAnswer || tour.seoDescription, price: tour.tourPrice || 390, currency: tour.tourCurrency || "EUR" }));

  return (
    <>
      <DestinationsJsonLd name="Tangier" slug="tangier" description={L(seoDescription)} image={HERO_IMAGE} latitude={GEO_LAT} longitude={GEO_LNG} region={t("Tanger-Tetouan-Al Hoceima")} tourHighlights={[t("Tangier Medina & Souks"), t("Grand Socco"), t("Cape Spartel Lighthouse"), t("Caves of Hercules"), t("The Kasbah Museum & Royal Palace")]} faqs={L(faqs)} relatedTours={relatedTours} />

      <style dangerouslySetInnerHTML={{ __html: `
        .tour-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .tour-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
        .tour-card:hover .tour-img { transform: scale(1.05); }
        .tour-card:hover .tour-arrow { transform: translateX(4px); }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .exp-card { transition: all 0.3s ease; }
        .exp-card:hover { background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transform: translateY(-2px); }
        .hero-btn { transition: background-color 0.3s ease; }
        .hero-btn:hover { background-color: #b86a4e !important; }
        .cta-btn { transition: background-color 0.3s ease; }
        .cta-btn:hover { background-color: #7d5930 !important; }
        .contact-link { transition: color 0.2s ease; }
        .contact-link:hover { color: #956b3b !important; }
      `}} />

      <main style={{ backgroundColor: "#f8f7f3", minHeight: "100vh", paddingBottom: "80px" }}>
        
        {/* HERO */}
        <section style={{ position: "relative", minHeight: "75vh", display: "flex", alignItems: "center", paddingTop: "80px" }}>
          <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
            <img src={HERO_IMAGE} alt={t("Tangier")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.25) 100%)" }} />

          <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
            <span style={{ display: "inline-block", color: "#e07a5f", textTransform: "uppercase", letterSpacing: "2px", fontSize: "0.85rem", fontWeight: 700, marginBottom: "16px" }}>{t("Destination Guide")}</span>
            <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(3rem, 6vw, 5rem)", color: "#fff", lineHeight: 1.1, margin: "0 0 24px 0", maxWidth: "800px" }}>{t("Tangier")}{" "}<br />
              <em style={{ fontStyle: "italic", color: "#e07a5f", fontWeight: 400 }}>{t("Gateway Between Continents")}</em>
            </h1>
            <p style={{ color: "#f8f7f3", fontSize: "1.1rem", lineHeight: 1.6, maxWidth: "600px", margin: "0 0 40px 0" }}>{t("Whitewashed Medina alleys, dramatic Atlantic viewpoints, and layered multicultural history where Africa meets Europe across the Strait of Gibraltar.")}</p>
            
            <div style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
              <Link href="#tours" className="hero-btn" style={{ backgroundColor: "#cd7b5d", color: "#fff", padding: "16px 36px", borderRadius: "8px", fontSize: "1.05rem", fontWeight: 600, textDecoration: "none" }}>{t("Explore Tangier Trips")}</Link>
              <Link href="/contact" style={{ color: "#fff", fontSize: "1.05rem", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "6px", textDecorationThickness: "2px" }}>{t("Plan a Private Trip")}</Link>
            </div>
          </div>
        </section>

        {/* INFO STRIP */}
        <section style={{ backgroundColor: "#fbf9f4", padding: "48px 24px", borderBottom: "1px solid #eaeaea" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px" }}>
            {L(practicalInfo).map((info, i) => (
              <div key={i}>
                <p style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "1.5px", color: "#777", margin: "0 0 8px 0", fontWeight: 600 }}>{info.label}</p>
                <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#111", margin: 0 }}>{info.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INTRO */}
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" }}>
          <div style={{ maxWidth: "800px" }}>
            <span style={{ display: "inline-block", color: "#e07a5f", textTransform: "uppercase", letterSpacing: "2px", fontSize: "0.8rem", fontWeight: 700, marginBottom: "12px" }}>{t("Welcome to Tangier")}</span>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "#222", marginBottom: "24px", lineHeight: 1.2 }}>{t("A coastal Moroccan city shaped by many worlds")}</h2>
            <p style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "#555", margin: 0 }}>{t("Tangier feels distinctly Moroccan, Mediterranean, and Atlantic—and entirely its own (learn more about")}{" "}<a href="https://en.wikipedia.org/wiki/Tangier" target="_blank" rel="noopener noreferrer" style={{ color: "#e07a5f", textDecoration: "underline" }}>{t("Tangier on Wikipedia")}</a>{t("). Serving as the historic gateway between Africa and Europe across the Strait of Gibraltar, its ancient Medina weaves narrow whitewashed streets between artisan souks, quiet Andalusian courtyards, and scenic panoramic terraces overlooking the Mediterranean and Atlantic coastlines.")}</p>
          </div>
        </section>

        {/* EXPERIENCES */}
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px 24px" }}>
          <div style={{ marginBottom: "40px", maxWidth: "720px" }}>
            <span style={{ display: "inline-block", color: "#e07a5f", textTransform: "uppercase", letterSpacing: "2px", fontSize: "0.8rem", fontWeight: 700, marginBottom: "12px" }}>{t("Signature Experiences")}</span>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "#222", margin: "0 0 12px 0" }}>{t("Top things to do in Tangier")}</h2>
            <p style={{ color: "#666", fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>{t("From wandering through the historic Kasbah and bustling Grand Socco to standing at Cape Spartel where the Atlantic meets the Mediterranean, visiting the legendary Caves of Hercules, and enjoying mint tea with views across to Spain.")}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {L(experiences).map((exp) => (
              <div key={exp.number} className="exp-card" style={{ padding: "40px 32px", backgroundColor: "#f0efe9", borderRadius: "12px", border: "1px solid #e5e4de" }}>
                <span style={{ display: "block", fontSize: "2.5rem", fontWeight: 300, color: "#e07a5f", fontFamily: "Georgia, serif", marginBottom: "20px" }}>{exp.number}</span>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#222", marginBottom: "12px", fontFamily: "Georgia, serif" }}>{exp.title}</h3>
                <p style={{ color: "#555", lineHeight: 1.6, margin: 0 }}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TOURS GRID */}
        <section id="tours" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "24px", marginBottom: "40px" }}>
            <div style={{ maxWidth: "640px" }}>
              <span style={{ display: "inline-block", color: "#e07a5f", textTransform: "uppercase", letterSpacing: "2px", fontSize: "0.8rem", fontWeight: 700, marginBottom: "12px" }}>{t("Popular Multi-Day Trips")}</span>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "#222", margin: "0 0 16px 0" }}>{t("Trips from Tangier")}</h2>
              <p style={{ color: "#666", fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>{t("Depart directly from Tangier Ville Port, Tanger Med Ferry Terminal, or Tangier Ibn Battouta Airport (TNG). Private circuits head south to Chefchaouen, Fes, Marrakech, and the Sahara dunes.")}</p>
            </div>
            <Link href="/morocco-tours-from-tangier" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#e07a5f", fontWeight: 600, textDecoration: "none", fontSize: "0.95rem" }}>{t("View all departures")}{" "}<span style={{ fontSize: "1.2rem" }}>→</span>
            </Link>
          </div>

          {tours.length === 0 ? (
            <p style={{ color: "#666", fontSize: "1.05rem" }}>{t("No Tangier trips published yet. Contact us to plan a custom itinerary!")}</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "32px" }}>
              {tours.map((tour, index) => {
                const tourImage = tour.images?.[0] || "/picture/all-morocco-tours.webp";
                const shortDescription = tour.quickAnswer || tour.seoDescription || "";
                return (
                  <Link key={tour.slug} href={`/tours/${tour.slug}`} className="tour-card" style={{ textDecoration: "none", backgroundColor: "#fff", borderRadius: "16px", overflow: "hidden", display: "flex", flexDirection: "column", border: "1px solid #eaeaea" }}>
                    <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", backgroundColor: "#eee" }}>
                      <img src={tourImage} alt={tour.title} className="tour-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} loading="lazy" />
                      <div style={{ position: "absolute", top: "16px", left: "16px", backgroundColor: "#fff", color: "#222", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", fontWeight: 700, fontSize: "0.9rem", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      {tour.duration && (
                        <div style={{ position: "absolute", top: "16px", right: "16px", backgroundColor: "#fff", color: "#222", padding: "6px 12px", borderRadius: "20px", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.5px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
                          {tour.duration}
                        </div>
                      )}
                    </div>
                    <div style={{ padding: "32px 24px 24px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <span style={{ color: "#e07a5f", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px", display: "block" }}>{t("From Tangier")}</span>
                      <h3 style={{ margin: "0 0 16px 0", fontSize: "1.4rem", fontFamily: "Georgia, serif", color: "#222", lineHeight: 1.3 }}>{tour.title}</h3>
                      <p className="line-clamp-3" style={{ color: "#666", fontSize: "0.95rem", lineHeight: 1.6, margin: "0 0 24px 0", flexGrow: 1 }}>
                        {shortDescription.length > 130 ? `${shortDescription.slice(0, 127)}...` : shortDescription}
                      </p>
                      <div style={{ marginTop: "auto", paddingTop: "20px", borderTop: "1px solid #eee", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#222", fontWeight: 600, fontSize: "0.9rem" }}>
                        <span>{t("See this trip")}</span><span className="tour-arrow" style={{ transition: "transform 0.3s ease", display: "inline-block" }}>→</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* FAQS */}
        <section style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px 80px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{ display: "inline-block", color: "#e07a5f", textTransform: "uppercase", letterSpacing: "2px", fontSize: "0.8rem", fontWeight: 700, marginBottom: "12px" }}>{t("Before you visit")}</span>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "#222", margin: 0 }}>{t("Essential Tangier travel questions")}</h2>
          </div>
          <div>
            {L(faqs).map((faq, i) => (
              <div key={i} style={{ padding: "24px 0", borderBottom: "1px solid #eaeaea" }}>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#222", margin: "0 0 12px 0", fontFamily: "Georgia, serif", lineHeight: 1.35 }}>{faq.question}</h3>
                <p style={{ color: "#666", margin: 0, lineHeight: 1.75, fontSize: "0.95rem" }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT CTA */}
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "64px", display: "flex", flexWrap: "wrap", gap: "64px", border: "1px solid #eaeaea", boxShadow: "0 10px 40px rgba(0,0,0,0.03)" }}>
            <div style={{ flex: "1 1 400px" }}>
              <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "#222", margin: "0 0 24px 0", lineHeight: 1.2 }}>{t("Build your private Tangier experience")}</h2>
              <p style={{ color: "#666", fontSize: "1.1rem", lineHeight: 1.6, margin: "0 0 40px 0" }}>{t("From arriving by ferry or flight to exploring Chefchaouen, the Rif Mountains, and old imperial cities — tell us your dates and our local team will put together your custom private trip.")}</p>
              <Link href="/contact" className="cta-btn" style={{ display: "inline-flex", alignItems: "center", gap: "12px", backgroundColor: "#956b3b", color: "#fff", padding: "16px 32px", borderRadius: "99px", fontSize: "1rem", fontWeight: 600, textDecoration: "none" }}>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: "20px", height: "20px" }}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>{t("Get in Touch")}</Link>
            </div>

            <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "32px" }}>
              <a href="mailto:vacationstomorocco@gmail.com" className="contact-link" style={{ display: "flex", alignItems: "center", gap: "20px", color: "#222", textDecoration: "none", fontWeight: 500, fontSize: "1.05rem" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "#fbf9f6", display: "flex", alignItems: "center", justifyContent: "center", color: "#956b3b", flexShrink: 0 }}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>
                </div>vacationstomorocco@gmail.com</a>
              <a href="tel:+212668422869" className="contact-link" style={{ display: "flex", alignItems: "center", gap: "20px", color: "#222", textDecoration: "none", fontWeight: 500, fontSize: "1.05rem" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "#fbf9f6", display: "flex", alignItems: "center", justifyContent: "center", color: "#956b3b", flexShrink: 0 }}>
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" style={{ width: "24px", height: "24px" }}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.25-3.95-6.847-6.847l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>
                </div>
                +212 668 422 869
              </a>
              <a href="https://instagram.com/vacationstomorocco" target="_blank" rel="noopener noreferrer" className="contact-link" style={{ display: "flex", alignItems: "center", gap: "20px", color: "#222", textDecoration: "none", fontWeight: 500, fontSize: "1.05rem" }}>
                <div style={{ width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "#fbf9f6", display: "flex", alignItems: "center", justifyContent: "center", color: "#956b3b", flexShrink: 0 }}>
                  <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: "22px", height: "22px" }}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </div>@vacationstomorocco</a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}