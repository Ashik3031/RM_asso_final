import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/shared/Breadcrumb";

export const metadata = buildMetadata({
  title: "Terms and Conditions | RichMan Associate",
  description:
    "Terms of Use and informational advisory disclaimer for RichMan Associate (richmanassociate.ae) corporate consultancy services in Dubai, UAE.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Terms and Conditions", path: "/terms-of-use" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-12 text-white sm:pt-32 sm:pb-16">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Terms and Conditions" }]}
            tone="dark"
          />
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-lavender">
            Governing access to richmanassociate.ae and informational advisory tools
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="rma-container">
          <div className="prose-insights max-w-4xl">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using richmanassociate.ae, you agree to comply with these Terms and Conditions and applicable laws of the United Arab Emirates.
          </p>

          <h2>2. Informational Content &amp; Tax Calculator Disclaimer</h2>
          <p>
            Articles, guides, fee indications, and interactive tools (including the UAE Tax Savings Calculator) published on this website are provided for general informational purposes only and do not constitute formal legal, tax, or financial advice. Official government fees, Free Zone packages, UAE Corporate Tax treatment, VAT applicability, and bank onboarding approvals depend on individual facts, formal engagement terms, and relevant UAE authority decisions.
          </p>

          <h2>3. Service Engagements</h2>
          <p>
            Formal corporate formation, accounting, auditing, tax filing, and compliance services commence only upon execution of a written engagement agreement or quotation between the client and RichMan Associate and settlement of agreed fees.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All text, brand marks, software calculators, and structured materials on this website belong to RichMan Associate or its licensors and may not be reproduced commercially without prior written consent.
          </p>

          <h2>5. Contact Information</h2>
          <p>
            Questions regarding these Terms may be directed to{" "}
            <a href={COMPANY.emailHref}>{COMPANY.email}</a> or{" "}
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>, {COMPANY.address}.
          </p>
          </div>
        </div>
      </section>
    </>
  );
}
