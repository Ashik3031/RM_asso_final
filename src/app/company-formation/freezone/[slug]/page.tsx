import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FREE_ZONES, getFreeZoneBySlug } from "@/data/freezones";
import { buildMetadata } from "@/lib/seo";
import { FreeZoneDetailView } from "@/components/formation/FreeZoneDetailView";

interface FreeZoneSubpageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FREE_ZONES.map((zone) => ({ slug: zone.slug }));
}

export async function generateMetadata({
  params,
}: FreeZoneSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const zone = getFreeZoneBySlug(slug);
  if (!zone) {
    return buildMetadata({
      title: "UAE Free Zone Company Formation | RichMan Associate",
      description:
        "Compare and establish your company across 12 leading UAE Free Zones with RichMan Associate.",
      path: "/company-formation/freezone",
    });
  }

  return buildMetadata({
    title: zone.seoTitle,
    description: zone.seoDescription,
    path: zone.path,
    keywords: zone.keywords,
  });
}

export default async function FreeZoneSubpage({
  params,
}: FreeZoneSubpageProps) {
  const { slug } = await params;
  const zone = getFreeZoneBySlug(slug);
  if (!zone) notFound();
  return <FreeZoneDetailView zone={zone} />;
}
