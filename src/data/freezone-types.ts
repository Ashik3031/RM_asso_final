import type { FaqItem } from "@/data/faqs";

export interface FreeZoneTable {
  headers: string[];
  rows: string[][];
}

export interface FreeZonePackageCard {
  name: string;
  price?: string;
  description?: string;
  features?: string[];
  featured?: boolean;
}

export interface FreeZoneExtraSection {
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subBlocks?: { title: string; body: string }[];
  table?: FreeZoneTable;
  footer?: string;
}

export interface FreeZonePageData {
  slug: string;
  path: string;
  shortName: string;
  name: string;
  emirate: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroImage: string;
  heroStats?: { label: string; value: string }[];
  heroHighlights?: string[];
  overview: {
    eyebrow?: string;
    title: string;
    paragraphs: string[];
    subsections?: {
      title: string;
      paragraphs: string[];
      bullets?: string[];
    }[];
  };
  atAGlance?: {
    title: string;
    intro?: string;
    items: { label: string; value: string }[];
    note?: string;
  };
  benefits?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    items: { title: string; description?: string }[];
    footerParagraphs?: string[];
  };
  suitableFor?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    items: string[];
    footer?: string;
  };
  activities?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    items?: string[];
    table?: FreeZoneTable;
    footer?: string;
  };
  licenseTypes?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    items?: { title: string; description: string }[];
    table?: FreeZoneTable;
    footer?: string;
  };
  structures?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    items?: { title: string; description?: string }[];
    table?: FreeZoneTable;
    footer?: string;
  };
  specializedZones?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    table: FreeZoneTable;
  };
  packagesAndCosts?: {
    eyebrow?: string;
    title: string;
    intro?: string;
    paragraphs?: string[];
    packages?: FreeZonePackageCard[];
    table?: FreeZoneTable;
    notes?: string[];
  };
  extraSections?: FreeZoneExtraSection[];
  documents?: {
    title: string;
    intro?: string;
    groups?: { heading: string; items: string[] }[];
    items?: string[];
    footer?: string;
  };
  steps?: {
    title: string;
    intro?: string;
    items: { step: string; title: string; description?: string }[];
    footer?: string;
  };
  whyRichMan?: {
    title: string;
    paragraphs?: string[];
    points?: { title: string; description?: string }[];
    servicesList?: string[];
    ctaHeading?: string;
    ctaText?: string;
  };
  conclusion?: {
    title: string;
    paragraphs: string[];
  };
  faqs: FaqItem[];
}
