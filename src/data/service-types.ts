import type { FaqItem } from "@/data/faqs";

export type ServiceLayoutVariant =
  | "formation"
  | "license"
  | "accounting"
  | "tax"
  | "solution";

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceComparisonRow {
  criterion: string;
  colA: string;
  colB: string;
  colC?: string;
}

export interface ServiceLicenseTypeItem {
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
}

export interface ServiceCostPackage {
  name: string;
  price: string;
  features: string[];
  ctaLabel?: string;
  featured?: boolean;
}

export interface ServiceCostSection {
  eyebrow?: string;
  title: string;
  intro?: string;
  notes?: { title: string; description: string }[];
  packages: ServiceCostPackage[];
  footerNote?: string;
}

export interface ServiceSecondaryOptionsSection {
  eyebrow?: string;
  title: string;
  intro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: { title: string; description: string; badge?: string }[];
}

export interface ServiceEditorialBlock {
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subBlocks?: { title: string; body: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  secondaryTables?: {
    title: string;
    headers: string[];
    rows: string[][];
  }[];
  footerNote?: string;
  cta?: {
    heading: string;
    buttonLabel: string;
    href: string;
  };
}

export interface ServiceData {
  slug: string;
  path: string;
  legacyUrl: string;
  categoryLabel: string;
  categoryHref: string;
  variant: ServiceLayoutVariant;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCtaLabel?: string;
  heroImage: string;
  heroStats?: { label: string; value: string }[];
  overviewTitle: string;
  overviewParagraphs: string[];
  overviewSubsections?: { title: string; body: string }[];
  costRangeLabel?: string;
  highlightsTitle?: string;
  highlightsIntro?: string;
  highlights: { title: string; description: string }[];
  highlightsFooterParagraphs?: string[];
  whoIsItForTitle: string;
  whoIsItForIntro?: string;
  whoIsItFor: string[];
  whoIsItForFooter?: string;
  processTitle: string;
  processIntro?: string;
  processSteps: ServiceStep[];
  requirementsTitle: string;
  requirements: string[];
  requirementsFooterNote?: string;
  optionsTitle?: string;
  optionsSubtitle?: string;
  options?: { title: string; description: string; badge?: string }[];
  licenseTypesSection?: {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    items: ServiceLicenseTypeItem[];
  };
  secondaryOptionsSection?: ServiceSecondaryOptionsSection;
  editorialSections?: ServiceEditorialBlock[];
  costSection?: ServiceCostSection;
  comparison?: {
    title: string;
    subtitle: string;
    headers: string[];
    rows: ServiceComparisonRow[];
  };
  disclaimer?: string;
  whyRichManTitle: string;
  whyRichManIntro?: string;
  whyRichManParagraphs?: string[];
  whyRichManPoints: { title: string; description: string }[];
  whyRichManFooterBullets?: string[];
  whyRichManCta?: {
    heading: string;
    buttonLabel: string;
    href: string;
  };
  consultationCopy?: {
    heading: string;
    subtitle: string;
  };
  faqs: FaqItem[];
  relatedPaths: string[];
}
