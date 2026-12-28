import { type LangSlugParams, getI18n, setLang } from "@/lib/i18n/server";
import { OG_LOCALES, isLang, prefixPath } from "@/lib/i18n/config";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import TourTemplate from "@/components/tours/TourTemplate";
import SingleTourJsonLd from "@/components/seo/SingleTourJsonLd";
import { getAlternates, getTourBySlug, getAllTourSlugs, isDayTrip } from "@/lib/wordpress";

// 🟢 Allow dynamic rendering fallback if a slug isn't pre-built
export const dynamicParams = true;
export const revalidate = 60; // Refresh data every 60 seconds

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://vacationstomorocco.com"
).replace(/\/$/, "");

// Helper to make image URL fully qualified/absolute
function getAbsoluteImageUrl(imagePath?: string): string {
  if (!imagePath) return `${SITE_URL}/picture/all-morocco-tours.webp`;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

// 1. Generate Static Params for Next.js Pre-rendering
export async function generateStaticParams({
  params: { lang },
}: {
  params: { lang: string };
}): Promise<{ slug: string }[]> {
  if (!isLang(lang)) return [];
  try {
    const slugs = await getAllTourSlugs(lang);
    if (Array.isArray(slugs) && slugs.length > 0) {
      return slugs.map((slug) => ({
        slug: String(slug).trim().replace(/\/$/, ""),
      }));
    }
  } catch (error) {
    console.error("Failed to generate static params:", error);
  }
  return [];
}

// 2. Dynamic SEO Metadata
export async function generateMetadata({ params }: LangSlugParams): Promise<Metadata> {
  const lang = await setLang(params);
  const { t } = getI18n();
  try {
    const resolvedParams = await params;
    const rawSlug = resolvedParams?.slug;
    if (!rawSlug || rawSlug === "morocco-tours") return {};

    let cleanSlug = String(rawSlug).trim().replace(/\/$/, "");
    try {
      cleanSlug = decodeURIComponent(cleanSlug);
    } catch {}

    const tour = await getTourBySlug(cleanSlug, lang);
    if (!tour) return {};

    const canonicalUrl = SITE_URL + prefixPath(`/tours/${cleanSlug}`, lang);

    const rawImage1 =
      (Array.isArray(tour.images) && tour.images.length > 0 && tour.images[0]) ||
      tour.socialImage ||
      "/picture/all-morocco-tours.webp";

    const twitterOgImage = getAbsoluteImageUrl(rawImage1);

    const seoTitle = tour.seoTitle || tour.title || "Morocco Private Trip";
    const seoDescription =
      tour.seoDescription ||
      (Array.isArray(tour.overviewParagraphs) && tour.overviewParagraphs[0]
        ? tour.overviewParagraphs[0].slice(0, 155)
        : "") ||
      t("{0} — Private trip with Vacations to Morocco.", tour.title);

    return {
      metadataBase: new URL(SITE_URL),
      title: { absolute: seoTitle },
      description: seoDescription,
      alternates: {
        canonical: canonicalUrl,
        languages: await getAlternates("/tours", tour),
      },
      openGraph: {
        title: seoTitle,
        description: seoDescription,
        url: canonicalUrl,
        siteName: "Vacations to Morocco",
        images: [
          {
            url: twitterOgImage,
            width: 1200,
            height: 630,
            alt: tour.title,
          },
        ],
        locale: OG_LOCALES[lang],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: seoTitle,
        description: seoDescription,
        images: [twitterOgImage],
      },
    };
  } catch (error) {
    return {};
  }
}

// 3. Dynamic Tour Page Render
export default async function DynamicTourPage({ params }: LangSlugParams) {
  const lang = await setLang(params);
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug;

  if (!rawSlug || rawSlug === "morocco-tours") notFound();

  let cleanSlug = String(rawSlug).trim().replace(/\/$/, "");
  try {
    cleanSlug = decodeURIComponent(cleanSlug);
  } catch {}

  let tour: any = null;

  try {
    tour = await getTourBySlug(cleanSlug, lang);
  } catch (err) {
    notFound();
  }

  if (!tour || !tour.title) notFound();

  // Day trips have one address only: /trips/...
  if (isDayTrip(tour)) permanentRedirect(prefixPath(`/trips/${tour.slug}`, lang));

  return (
    <>
      <SingleTourJsonLd tour={tour} siteUrl={SITE_URL} />
      <TourTemplate tour={tour} siteUrl={SITE_URL} />
    </>
  );
}