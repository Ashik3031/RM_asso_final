import { Suspense } from "react";
import { Phone, Mail, MapPin, MessageSquare, Clock, ExternalLink } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const metadata = buildMetadata({
  title: "Get in Touch | Contact RichMan Associate Business Consultants Dubai",
  description:
    "Contact RichMan Associate in Dubai for company formation, Mainland & Free Zone setup, IFRS accounting, VAT, and Corporate Tax advisory. Call +971 52 193 4887.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} tone="dark" />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            DUBAI CORPORATE ADVISORY OFFICE
          </p>
          <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Speak with Our UAE Business Advisors
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Schedule an in-person meeting at our Sheikh Zayed Road office or connect online for tailored company formation, accounting, and tax guidance.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-soft-grey bg-white p-7">
                <h2 className="font-heading text-xl font-bold text-navy">
                  Direct Contact Channels
                </h2>
                <p className="mt-2 text-sm text-body">
                  Reach our corporate setup and accounting specialists directly via phone, WhatsApp, or email.
                </p>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-cobalt">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">Telephone</p>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-0.5 block font-medium text-cobalt hover:underline"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-cobalt">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">WhatsApp Advisory</p>
                      <a
                        href={COMPANY.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-medium text-cobalt hover:underline"
                      >
                        Message us on WhatsApp ({COMPANY.phone})
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-cobalt">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">Email</p>
                      <a
                        href={COMPANY.emailHref}
                        className="mt-0.5 block font-medium text-cobalt hover:underline"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-cobalt">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">Dubai Office Address</p>
                      <p className="mt-0.5 leading-relaxed text-body">{COMPANY.address}</p>
                      <a
                        href={COMPANY.googleProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline"
                      >
                        <span>View Google Business Profile</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-soft-grey pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface text-cobalt">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">Consultation Hours</p>
                      <p className="mt-0.5 text-body">
                        Monday – Friday: 9:00 AM – 6:00 PM (GST / Dubai)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Consultation Form */}
            <div className="lg:col-span-7">
              <Suspense fallback={<div className="rounded-xl bg-white p-8">Loading form...</div>}>
                <ConsultationForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
