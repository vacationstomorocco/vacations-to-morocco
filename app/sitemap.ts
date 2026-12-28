import type { MetadataRoute } from "next";
import { isDayTrip } from "@/lib/wordpress";
import { type Lang, DEFAULT_LANG, LANGS, isLang, prefixPath } from "@/lib/i18n/config";

// 🟢 Refresh the sitemap every 5 minutes so new WP tours/blogs appear automatically
export const revalidate = 300;

const FALLBACK_SITE_URL = "https://vacationstomorocco.com";
const WP_API_URL = (
  process.env.NEXT_PUBLIC_WP_API_URL ??
  "https://cms.vacationstomorocco.com/wp-json/wp/v2"
).replace(/\/$/, "");

// 1. Static Hubs and Landing Pages
// ⚠️ Make sure every one of these returns 200 (not a redirect) and is not a duplicate of another.
const STATIC_PATHS = [
  "",
  "/trips",
  "/blog",
  "/about-us",
  "/contact",
  "/morocco-tours",
] as const;

// 2. City & Destination Pages
const DESTINATION_PATHS = [
  "/destinations/marrakech",
  "/destinations/casablanca",
  "/destinations/fes",
  "/destinations/agadir",
  "/destinations/tangier",
] as const;

// 3. Tour Departure Pages
const TOUR_DEPARTURE_PATHS = [
  "/morocco-tours-from-marrakech",
  "/morocco-tours-from-fes",
  "/morocco-tours-from-casablanca",
  "/morocco-tours-from-agadir",
  "/morocco-tours-from-tangier",
] as const;

type WpItem = {
  slug: string;
  lastModified?: Date;
  language: Lang;
  dayTrip: boolean;
  /** Slug of the English original (the item's own slug when it is English) */
  original: string;
};

// --- Fetch slugs + real "last modified" dates from WordPress ---
// Tries each endpoint in order (e.g. "tours" then "tour") and pages through
// results, so you are not limited to the first 100 items.
async function fetchItems(endpoints: string[]): Promise<WpItem[]> {
  for (const endpoint of endpoints) {
    const items: WpItem[] = [];
    let endpointWorked = false;

    for (let page = 1; page <= 10; page++) {
      try {
        const res = await fetch(
          `${WP_API_URL}/${endpoint}?per_page=100&page=${page}&_fields=slug,title,modified_gmt,acf.language,acf.english_slug,acf.duration`,
          { next: { revalidate: 300 } }
        );
        if (!res.ok) break;

        const data = await res.json();
        if (!Array.isArray(data)) break;

        endpointWorked = true;
        for (const t of data) {
          const slug = t?.slug || t?.post_name || "";
          if (!slug) continue;
          const lastModified = t?.modified_gmt
            ? new Date(`${t.modified_gmt}Z`)
            : undefined;
          const code = [t?.acf?.language].flat()[0];
          items.push({
            slug,
            dayTrip: isDayTrip({
              slug,
              title: t?.title?.rendered || "",
              duration: String(t?.acf?.duration || ""),
            }),
            language: isLang(code) ? code : DEFAULT_LANG,
            original: String(t?.acf?.english_slug || "").trim() || slug,
            lastModified:
              lastModified && !isNaN(lastModified.getTime()) ? lastModified : undefined,
          });
        }

        if (data.length < 100) break;
      } catch {
        break;
      }
    }

    if (endpointWorked) return items;
  }
  return [];
}

// 🟢 Tours: ONLY tour endpoints (the old code fell back to /posts, which put
//    blog posts under /tours/ and created broken URLs in the sitemap)
const fetchTours = () => fetchItems(["tours"]);
const fetchDayTrips = () => fetchItems(["trips"]);
const fetchBlogPosts = () => fetchItems(["posts"]);

function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL
  ).replace(/\/+$/, "");
}

function normalizeItems(items: WpItem[]): WpItem[] {
  const map = new Map<string, WpItem>();
  for (const item of items) {
    const slug = item.slug.trim().replace(/^\/+|\/+$/g, "");
    if (slug) map.set(slug, { ...item, slug });
  }
  return Array.from(map.values());
}

function getItemsFromResult(
  result: PromiseSettledResult<WpItem[]>,
  label: string
): WpItem[] {
  if (result.status === "fulfilled") {
    return normalizeItems(result.value);
  }
  console.error(`[Sitemap] Unable to retrieve ${label}:`, result.reason);
  return [];
}

function removeDuplicateUrls(
  entries: MetadataRoute.Sitemap
): MetadataRoute.Sitemap {
  return Array.from(
    new Map(entries.map((entry) => [entry.url, entry])).values()
  );
}

/** One entry per language, each listing the others (hreflang). */
function translatedPages(siteUrl: string, paths: readonly string[]): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      LANGS.map((l) => [l, siteUrl + prefixPath(path, l)])
    );
    languages["x-default"] = languages[DEFAULT_LANG];
    return LANGS.map((l) => ({ url: languages[l], alternates: { languages } }));
  });
}

/** Tours and posts are only listed in the languages they exist in. */
function contentPages(siteUrl: string, base: string, items: WpItem[]): MetadataRoute.Sitemap {
  const urlOf = (i: WpItem) => siteUrl + prefixPath(`${base}/${i.slug}`, i.language);
  return items.map((item) => {
    const versions = items.filter((i) => i.original === item.original);
    const languages = Object.fromEntries(versions.map((i) => [i.language, urlOf(i)]));
    if (languages[DEFAULT_LANG]) languages["x-default"] = languages[DEFAULT_LANG];
    return {
      url: urlOf(item),
      lastModified: item.lastModified,
      ...(versions.length > 1 && { alternates: { languages } }),
    };
  });
}

// --- Main Next.js Sitemap Handler ---

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const [toursResult, dayTripsResult, blogResult] = await Promise.allSettled([
    fetchTours(),
    fetchDayTrips(),
    fetchBlogPosts(),
  ]);

  const allTours = [
    ...getItemsFromResult(toursResult, "tours"),
    ...getItemsFromResult(dayTripsResult, "day trips"),
  ];
  // A day trip can be saved under Tours or under Trips in WordPress
  const tours = allTours.filter((i) => !i.dayTrip);
  const dayTrips = allTours.filter((i) => i.dayTrip);
  const blogPosts = getItemsFromResult(blogResult, "blog posts");

  // WordPress is down: keep the last good sitemap instead of dropping its URLs
  if (
    tours.length === 0 ||
    dayTrips.length === 0 ||
    blogPosts.length === 0
  ) {
    throw new Error("[Sitemap] WordPress returned no tours or posts");
  }

  // NOTE: Google ignores <priority> and <changefreq>, and only trusts <lastmod>
  // if it is accurate. So static pages get no lastModified (instead of "now"),
  // and WordPress pages get their real modified date.

  return removeDuplicateUrls([
    ...translatedPages(siteUrl, STATIC_PATHS),
    ...translatedPages(siteUrl, DESTINATION_PATHS),
    ...translatedPages(siteUrl, TOUR_DEPARTURE_PATHS),
    ...contentPages(siteUrl, "/tours", tours),
    ...contentPages(siteUrl, "/trips", dayTrips),
    ...contentPages(siteUrl, "/blog", blogPosts),
  ]);
}
