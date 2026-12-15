import type { MetadataRoute } from "next";

// 🟢 Revalidate sitemap every hour so new WP tours/blogs appear automatically
export const revalidate = 3600;

const FALLBACK_SITE_URL = "https://vacationstomorocco.com";
const WP_API_URL = (
  process.env.NEXT_PUBLIC_WP_API_URL ??
  "https://cms.vacationstomorocco.com/wp-json/wp/v2"
).replace(/\/$/, "");

// 1. Static Hubs and Landing Pages
// ⚠️ Make sure every one of these returns 200 (not a redirect) and is not a duplicate of another.
const STATIC_PATHS = [
  "",
  "/tours",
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

type WpItem = { slug: string; lastModified?: Date };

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
          `${WP_API_URL}/${endpoint}?per_page=100&page=${page}&_fields=slug,modified_gmt`,
          { next: { revalidate: 3600 } }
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
          items.push({
            slug,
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
const fetchTours = () => fetchItems(["tours", "tour"]);
const fetchDayTrips = () => fetchItems(["day-trips", "day-trip"]);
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

// --- Main Next.js Sitemap Handler ---

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const [toursResult, dayTripsResult, blogResult] = await Promise.allSettled([
    fetchTours(),
    fetchDayTrips(),
    fetchBlogPosts(),
  ]);

  const tours = getItemsFromResult(toursResult, "tours");
  const dayTrips = getItemsFromResult(dayTripsResult, "day trips");
  const blogPosts = getItemsFromResult(blogResult, "blog posts");

  // NOTE: Google ignores <priority> and <changefreq>, and only trusts <lastmod>
  // if it is accurate. So static pages get no lastModified (instead of "now"),
  // and WordPress pages get their real modified date.

  const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: path === "" ? `${siteUrl}/` : `${siteUrl}${path}/`,
  }));

  const destinationPages: MetadataRoute.Sitemap = DESTINATION_PATHS.map((path) => ({
    url: `${siteUrl}${path}/`,
  }));

  const tourDeparturePages: MetadataRoute.Sitemap = TOUR_DEPARTURE_PATHS.map((path) => ({
    url: `${siteUrl}${path}/`,
  }));

  const tourPages: MetadataRoute.Sitemap = tours.map((t) => ({
    url: `${siteUrl}/tours/${t.slug}/`,
    lastModified: t.lastModified,
  }));

  const dayTripPages: MetadataRoute.Sitemap = dayTrips.map((t) => ({
    url: `${siteUrl}/trips/${t.slug}/`,
    lastModified: t.lastModified,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((t) => ({
    url: `${siteUrl}/blog/${t.slug}/`,
    lastModified: t.lastModified,
  }));

  return removeDuplicateUrls([
    ...staticPages,
    ...destinationPages,
    ...tourDeparturePages,
    ...tourPages,
    ...dayTripPages,
    ...blogPages,
  ]);
}