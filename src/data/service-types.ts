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
  heroImage: string;
  heroStats?: { label: string; value: string }[];
  overviewTitle: string;
  overviewParagraphs: string[];
  highlights: { title: string; description: string }[];
  whoIsItForTitle: string;
  whoIsItFor: string[];
  processTitle: string;
  processSteps: ServiceStep[];
  requirementsTitle: string;
  requirements: string[];
  optionsTitle?: string;
  options?: { title: string; description: string; badge?: string }[];
  comparison?: {
    title: string;
    subtitle: string;
    headers: string[];
    rows: ServiceComparisonRow[];
  };
  disclaimer?: string;
  whyRichManTitle: string;
  whyRichManPoints: { title: string; description: string }[];
  faqs: FaqItem[];
  relatedPaths: string[];
}
