import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/shared/Breadcrumb";

export const metadata = buildMetadata({
  title: "Privacy Policy | RichMan Associate",
  description:
    "Privacy Policy governing website usage, personal data protection, cookies, and security practices at RichMan Associate (richmanassociate.ae).",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy-policy" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-12 text-white sm:pt-32 sm:pb-16">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
            tone="dark"
          />
          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-lavender">
            Scope: RichMan Associate website (richmanassociate.ae)
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="rma-container">
          <div className="prose-insights max-w-4xl">
          <p>
            This privacy policy applies to RichMan Associate&apos;s activities on the{" "}
            <strong>richmanassociate.ae</strong> website and governs how visitor and enquiry data is collected, used, and safeguarded.
          </p>

          <h2>Information Collection</h2>
          <p>
            When you visit richmanassociate.ae, non-personal technical data such as browser type and session duration may be collected to evaluate website performance and improve user experience. When you submit an enquiry, consultation request, or email to RichMan Associate, you may be asked to provide personally identifiable information including your name, email address, telephone number, and business requirements.
          </p>

          <h2>Information Disclosure and Use</h2>
          <p>
            Your personally identifiable information will not be sold, traded, rented, or leased to third parties. We use information gathered on our site strictly to process service requests, respond to consultation enquiries, share requested updates regarding services, and improve our digital operations.
          </p>
          <p>
            No credit or debit card details are stored, sold, shared, rented, or disclosed to third parties through this website. Information may only be disclosed where legally compelled by court order, subpoena, or applicable UAE law enforcement requirements.
          </p>

          <h2>Cookies</h2>
          <p>
            Cookies are small text files stored by your browser to recall session preferences and understand aggregate visitor usage across pages. You may control or disable cookies via your browser settings at any time.
          </p>

          <h2>Security &amp; External Websites</h2>
          <p>
            RichMan Associate implements appropriate technical and organizational measures to safeguard submitted data. However, our website may link to third-party platforms (such as Google Maps, WhatsApp, or regulatory portals) whose privacy practices are governed by their respective policies.
          </p>

          <h2>Minors</h2>
          <p>
            RichMan Associate does not knowingly collect personal information from individuals under the age of 18. Services and consultation enquiries are intended strictly for adult business founders and corporate representatives.
          </p>

          <h2>Corrections, Updates &amp; Contact</h2>
          <p>
            To update, review, or request removal of any contact information previously submitted to RichMan Associate, please contact us at{" "}
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> or{" "}
            <a href={COMPANY.emailHref}>{COMPANY.email}</a>.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            RichMan Associate may periodically update this Privacy Policy as regulatory or operational needs evolve. Updates take effect immediately upon publication on this page.
          </p>
          </div>
        </div>
      </section>
    </>
  );
}
