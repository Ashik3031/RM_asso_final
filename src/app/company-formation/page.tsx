import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "Company Formation in Dubai & UAE | Mainland, Freezone & Offshore",
  description:
    "Compare Mainland, Freezone, and Offshore company formation in Dubai and across 65+ UAE jurisdictions with RichMan Associate.",
  path: "/company-formation",
});

export default function CompanyFormationHubPage() {
  const jurisdictions = getServicesByPaths([
    "/company-formation/mainland",
    "/company-formation/freezone",
    "/company-formation/offshore",
  ]);
  const licenses = getServicesByPaths([
    "/business-licenses/professional",
    "/business-licenses/commercial",
    "/business-licenses/industrial",
    "/business-licenses/ecommerce",
    "/business-licenses/general-trading",
    "/business-licenses/consultancy",
    "/business-licenses/crypto-trading",
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Company Formation", path: "/company-formation" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Company Formation" }]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            UAE BUSINESS SETUP ADVISORY
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Company Formation Across 65+ UAE Jurisdictions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Select the optimal corporate vehicle for your market access, ownership structure, visa requirements, and UAE banking readiness.
          </p>
        </div>
      </section>

      {/* Jurisdictions Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="rma-container">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Primary Incorporation Jurisdictions
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {jurisdictions.map((j) => (
              <article
                key={j.path}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-soft-grey bg-surface/50"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-navy">
                    <Image
                      src={j.heroImage}
                      alt={j.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[0.7rem] font-bold uppercase tracking-wider text-cobalt">
                      {j.eyebrow}
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                      {j.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {j.subtitle}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {j.highlights.slice(0, 3).map((h) => (
                        <li key={h.title} className="flex items-start gap-2 text-xs text-ink">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt" aria-hidden="true" />
                          <span>{h.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="border-t border-soft-grey bg-white p-5">
                  <Link
                    href={j.path}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:text-navy"
                  >
                    <span>Explore {j.slug} Setup</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Business Licenses */}
      <section className="border-t border-soft-grey bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                UAE Business Licenses &amp; Specialized Activities
              </h2>
              <p className="mt-2 text-sm text-body">
                Match your commercial operations to the exact regulatory license classification.
              </p>
            </div>
            <Link
              href="/business-licenses"
              className="text-sm font-semibold text-cobalt hover:text-navy"
            >
              View Licenses Directory →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {licenses.map((lic) => (
              <Link
                key={lic.path}
                href={lic.path}
                className="group flex flex-col justify-between rounded-lg border border-soft-grey bg-white p-6 transition-colors hover:border-cobalt"
              >
                <div>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-cobalt">
                    {lic.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-navy group-hover:text-cobalt">
                    {lic.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {lic.subtitle}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                  <span>View Requirements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
