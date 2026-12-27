/**
 * Page addresses in each language. The key is the English path, which is also
 * the folder name in app/. A path that is not listed is the same everywhere.
 * Tour and blog slugs are not here: they come from WordPress.
 *
 * After changing an address that is already online, add a redirect for the old
 * one in next.config.ts.
 */
export const PATHS: Record<"es" | "it", Record<string, string>> = {
  es: {
    "/about-us": "/sobre-nosotros",
    "/contact": "/contacto",
    "/trips": "/excursiones",
    "/morocco-tours": "/tours-marruecos",
    "/morocco-tours-from-marrakech": "/tours-marruecos-desde-marrakech",
    "/morocco-tours-from-fes": "/tours-marruecos-desde-fez",
    "/morocco-tours-from-casablanca": "/tours-marruecos-desde-casablanca",
    "/morocco-tours-from-agadir": "/tours-marruecos-desde-agadir",
    "/morocco-tours-from-tangier": "/tours-marruecos-desde-tanger",
    "/destinations/marrakech": "/destinos/marrakech",
    "/destinations/casablanca": "/destinos/casablanca",
    "/destinations/fes": "/destinos/fez",
    "/destinations/agadir": "/destinos/agadir",
    "/destinations/tangier": "/destinos/tanger",
  },
  it: {
    "/about-us": "/chi-siamo",
    "/contact": "/contatti",
    "/tours": "/tour",
    "/trips": "/escursioni",
    "/morocco-tours": "/tour-marocco",
    "/morocco-tours-from-marrakech": "/tour-marocco-da-marrakech",
    "/morocco-tours-from-fes": "/tour-marocco-da-fes",
    "/morocco-tours-from-casablanca": "/tour-marocco-da-casablanca",
    "/morocco-tours-from-agadir": "/tour-marocco-da-agadir",
    "/morocco-tours-from-tangier": "/tour-marocco-da-tangeri",
    "/destinations/marrakech": "/destinazioni/marrakech",
    "/destinations/casablanca": "/destinazioni/casablanca",
    "/destinations/fes": "/destinazioni/fes",
    "/destinations/agadir": "/destinazioni/agadir",
    "/destinations/tangier": "/destinazioni/tangeri",
  },
};

/** Sections whose pages end in a WordPress slug. */
export const SLUG_SECTIONS = ["/tours", "/trips"];

function swap(path: string, pairs: [from: string, to: string][]): string {
  for (const [from, to] of pairs) {
    if (path === from) return to;
    if (SLUG_SECTIONS.includes(from) || SLUG_SECTIONS.includes(to)) {
      if (path.startsWith(`${from}/`)) return to + path.slice(from.length);
    }
  }
  return path;
}

/** English path -> path in `lang`, without the language prefix. */
export function translatePath(path: string, lang: string): string {
  if (lang !== "es" && lang !== "it") return path;
  return swap(path, Object.entries(PATHS[lang]));
}

/** Path in `lang`, without the language prefix -> English path. */
export function englishPath(path: string, lang: string): string {
  if (lang !== "es" && lang !== "it") return path;
  return swap(path, Object.entries(PATHS[lang]).map(([en, own]) => [own, en]));
}
