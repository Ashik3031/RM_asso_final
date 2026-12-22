import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "Business Licenses in Dubai & UAE | Professional, Commercial, Industrial & More",
  description:
    "Explore Dubai and UAE trade license categories: Professional, Commercial, Industrial, E-Commerce, General Trading, Consultancy, and Crypto Trading licenses.",
  path: "/business-licenses",
});

export default function BusinessLicensesHubPage() {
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
              { name: "Business Licenses", path: "/business-licenses" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Business Licenses" }]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            TRADE LICENSING DIRECTORY
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            UAE Business Licenses &amp; Activity Permits
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Every UAE enterprise requires a license matching its commercial, professional, industrial, or digital activities. Compare requirements and authority routes below.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {licenses.map((lic) => (
              <Link
                key={lic.path}
                href={lic.path}
                className="group flex flex-col justify-between rounded-lg border border-soft-grey bg-white p-7 transition-all hover:border-cobalt hover:shadow-md"
              >
                <div>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-cobalt">
                    {lic.eyebrow}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-navy group-hover:text-cobalt">
                    {lic.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {lic.subtitle}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 border-t border-soft-grey pt-4 text-sm font-semibold text-cobalt">
                  <span>Explore Requirements &amp; Process</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
