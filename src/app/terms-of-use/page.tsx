import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { FormationReveal } from "@/components/formation/FormationMotion";

export const metadata = buildMetadata({
  title: "Terms and Conditions | RichMan Associate",
  description:
    "Terms of Use and informational advisory disclaimer for RichMan Associate (richmanassociate.ae) corporate consultancy services in Dubai, UAE.",
  path: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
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

      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
        eyebrow="Legal & Engagement Terms"
        titlePrefix="Terms & "
        titleAccent="Conditions"
        subtitle="Governing access to richmanassociate.ae, corporate consultancy engagements, and informational advisory tools."
        backgroundImage={PAGE_IMAGES.legalHero}
        backgroundAlt="Dubai architectural business skyline at twilight"
      />

      <section className="bg-surface-warm py-14 sm:py-20">
        <div className="rma-container">
          <FormationReveal>
            <div className="prose-insights max-w-4xl rounded-[24px] border border-border-soft bg-white p-7 shadow-[0_8px_30px_rgba(25,5,31,0.04)] sm:p-11">
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using richmanassociate.ae, you agree to comply
                with these Terms and Conditions and applicable laws of the
                United Arab Emirates.
              </p>

              <h2>2. Informational Content &amp; Tax Calculator Disclaimer</h2>
              <p>
                Articles, guides, fee indications, and interactive tools
                (including the UAE Tax Savings Calculator) published on this
                website are provided for general informational purposes only and
                do not constitute formal legal, tax, or financial advice.
                Official government fees, Free Zone packages, UAE Corporate Tax
                treatment, VAT applicability, and bank onboarding approvals
                depend on individual facts, formal engagement terms, and
                relevant UAE authority decisions.
              </p>

              <h2>3. Service Engagements</h2>
              <p>
                Formal corporate formation, accounting, auditing, tax filing,
                and compliance services commence only upon execution of a
                written engagement agreement or quotation between the client and
                RichMan Associate and settlement of agreed fees.
              </p>

              <h2>4. Intellectual Property</h2>
              <p>
                All text, brand marks, software calculators, and structured
                materials on this website belong to RichMan Associate or its
                licensors and may not be reproduced commercially without prior
                written consent.
              </p>

              <h2>5. Contact Information</h2>
              <p>
                Questions regarding these Terms may be directed to{" "}
                <a href={COMPANY.emailHref}>{COMPANY.email}</a> or{" "}
                <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>,{" "}
                {COMPANY.address}.
              </p>
            </div>
          </FormationReveal>
        </div>
      </section>
    </div>
  );
}
