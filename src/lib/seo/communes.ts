export type Zone = {
  slug: string;
  name: string;
  postal: string;
  /** Slug of the commune this district belongs to. Not set on a commune. */
  partOf?: string;
  /** The zone of Macar's headquarters: its page shows the address block. */
  headquarters?: true;
};

// The 19 communes of the Brussels Region. Bruxelles-Ville first: Macar's headquarters is in
// Laeken (1020), one of its districts.
export const communes: Zone[] = [
  { slug: "bruxelles-ville", name: "Bruxelles-Ville", postal: "1000, 1020, 1120, 1130" },
  { slug: "uccle", name: "Uccle", postal: "1180" },
  { slug: "schaerbeek", name: "Schaerbeek", postal: "1030" },
  { slug: "ixelles", name: "Ixelles", postal: "1050" },
  { slug: "etterbeek", name: "Etterbeek", postal: "1040" },
  { slug: "saint-gilles", name: "Saint-Gilles", postal: "1060" },
  { slug: "forest", name: "Forest", postal: "1190" },
  { slug: "woluwe-saint-lambert", name: "Woluwe-Saint-Lambert", postal: "1200" },
  { slug: "woluwe-saint-pierre", name: "Woluwe-Saint-Pierre", postal: "1150" },
  { slug: "anderlecht", name: "Anderlecht", postal: "1070" },
  { slug: "jette", name: "Jette", postal: "1090" },
  { slug: "evere", name: "Evere", postal: "1140" },
  { slug: "molenbeek-saint-jean", name: "Molenbeek-Saint-Jean", postal: "1080" },
  { slug: "ganshoren", name: "Ganshoren", postal: "1083" },
  { slug: "koekelberg", name: "Koekelberg", postal: "1081" },
  { slug: "berchem-sainte-agathe", name: "Berchem-Sainte-Agathe", postal: "1082" },
  { slug: "auderghem", name: "Auderghem", postal: "1160" },
  { slug: "watermael-boitsfort", name: "Watermael-Boitsfort", postal: "1170" },
  { slug: "saint-josse-ten-noode", name: "Saint-Josse-ten-Noode", postal: "1210" },
];

// Districts with a page of their own. Laeken stopped being a commune in 1921, so it stays out of
// `communes` and of every "19 communes" list.
export const quartiers: Zone[] = [
  { slug: "laeken", name: "Laeken", postal: "1020", partOf: "bruxelles-ville", headquarters: true },
];

// Every zone with a page under /zones.
export const zones: Zone[] = [...communes, ...quartiers];

export function getZone(slug: string): Zone | undefined {
  return zones.find((z) => z.slug === slug);
}

// The zones of the given slugs, in that order. An unknown slug fails the build instead of
// silently dropping a link.
export function pickZones(slugs: readonly string[]): Zone[] {
  return slugs.map((slug) => {
    const zone = getZone(slug);
    if (!zone) throw new Error(`Zone inconnue : ${slug}`);
    return zone;
  });
}
