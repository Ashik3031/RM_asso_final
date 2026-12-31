import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FOUNDERS, getFounderBySlug } from "@/data/founders";
import { COMPANY } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { FounderProfileView } from "@/components/about/FounderProfileView";

interface FounderPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FOUNDERS.map((founder) => ({ slug: founder.slug }));
}

export async function generateMetadata({
  params,
}: FounderPageProps): Promise<Metadata> {
  const { slug } = await params;
  const founder = getFounderBySlug(slug);
  if (!founder) {
    return buildMetadata({
      title: "Leadership Profile | RichMan Associate",
      description: "Meet the founding leadership of RichMan Associate in Dubai, UAE.",
      path: "/about",
    });
  }

  return buildMetadata({
    title: `${founder.name} — ${founder.role} | RichMan Associate Dubai`,
    description: founder.shortBio,
    path: founder.path,
    keywords: [
      founder.name,
      "RichMan Associate founder",
      "Dubai business setup advisor",
      "UAE corporate tax consultant",
    ],
  });
}

export default async function FounderProfilePage({ params }: FounderPageProps) {
  const { slug } = await params;
  const founder = getFounderBySlug(slug);
  if (!founder) {
    notFound();
  }

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    description: founder.shortBio,
    url: `${COMPANY.domain}${founder.path}`,
    worksFor: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY.domain,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    ...(founder.linkedinHref ? { sameAs: [founder.linkedinHref] } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: founder.name, path: founder.path },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <FounderProfileView founder={founder} />
    </>
  );
}
