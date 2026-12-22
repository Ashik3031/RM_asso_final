import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { AccountingPackagesSection } from "@/components/home/AccountingPackagesSection";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "Corporate Services in Dubai | Accounting, Auditing, Corporate Tax, VAT & AML",
  description:
    "Integrated UAE corporate services: IFRS accounting packages from AED 500/month, bookkeeping, statutory auditing, Corporate Tax, VAT registration, and AML compliance.",
  path: "/corporate-services",
});

export default function CorporateServicesHubPage() {
  const services = getServicesByPaths([
    "/corporate-services/accounting",
    "/corporate-services/bookkeeping",
    "/corporate-services/auditing",
    "/corporate-services/corporate-tax",
    "/corporate-services/vat-registration",
    "/corporate-services/aml-compliance",
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Corporate Services", path: "/corporate-services" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Corporate Services" }]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            FINANCE, TAX &amp; REGULATORY GOVERNANCE
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Accounting, Tax, Audit &amp; Compliance Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Dedicated financial and tax specialists helping UAE businesses maintain IFRS accuracy, avoid FTA administrative penalties, and streamline reporting.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => (
              <Link
                key={srv.path}
                href={srv.path}
                className="group flex flex-col justify-between rounded-lg border border-soft-grey bg-surface/50 p-7 transition-all hover:border-cobalt hover:bg-white hover:shadow-md"
              >
                <div>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-cobalt">
                    {srv.eyebrow}
                  </p>
                  <h2 className="mt-2 font-heading text-xl font-bold text-navy group-hover:text-cobalt">
                    {srv.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {srv.subtitle}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 border-t border-soft-grey pt-4 text-sm font-semibold text-cobalt">
                  <span>View Service Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AccountingPackagesSection />
      <FinalCtaSection />
    </>
  );
}
