import type { FreeZonePageData } from "./freezone-types";
import { FREE_ZONES_PART_1 } from "./freezones-part1";
import { FREE_ZONES_PART_2 } from "./freezones-part2";

export * from "./freezone-types";

// Ordered alphabetically 1–12 as requested by the user:
// ADGM, ANCFZ, DIFC, DMCC, Dubai Internet City, Dubai Media City,
// IFZA, JAFZA, Meydan, RAK Innovation City, RAKEZ, SHAMS.
const BY_SLUG = new Map<string, FreeZonePageData>(
  [...FREE_ZONES_PART_1, ...FREE_ZONES_PART_2].map((z) => [z.slug, z])
);

const ORDERED_SLUGS = [
  "adgm",
  "ancfz",
  "difc",
  "dmcc",
  "dubai-internet-city",
  "dubai-media-city",
  "ifza",
  "jafza",
  "meydan",
  "rak-innovation-city",
  "rakez",
  "shams",
] as const;

export const FREE_ZONES: FreeZonePageData[] = ORDERED_SLUGS.map((slug) => {
  const found = BY_SLUG.get(slug);
  if (!found) throw new Error(`Missing Free Zone data for slug: ${slug}`);
  return found;
});

export function getFreeZoneBySlug(slug: string): FreeZonePageData | undefined {
  return BY_SLUG.get(slug);
}
