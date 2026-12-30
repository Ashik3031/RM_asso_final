import { Suspense } from "react";
import Image from "next/image";
import { Clock, MapPin, MessageSquare, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export const metadata = buildMetadata({
  title:
    "Book a Corporate Consultation | RichMan Associate Dubai Business Advisors",
  description:
    "Schedule a private 1-on-1 UAE company formation, licensing, banking, or Corporate Tax consultation with RichMan Associate in Dubai.",
  path: "/consultation",
});

const PRE_CALL_ANSWERS = [
  {
    number: "01",
    question: "Is the initial consultation complimentary?",
    answer:
      "Yes. Your initial advisory call or Sheikh Zayed Road office meeting is completely complimentary, including an itemized government and service fee comparison.",
  },
  {
    number: "02",
    question: "Can international founders meet remotely?",
    answer:
      "Yes. We conduct daily video consultations across UK, European, Asian, GCC, and US time zones and handle most UAE Free Zone and Mainland steps remotely.",
  },
  {
    number: "03",
    question: "What should I share before we speak?",
    answer:
      "Just your planned business activity, expected number of UAE visas, and whether you plan to sell directly inside the UAE or internationally.",
  },
] as const;

export default function ConsultationPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Book a Consultation", path: "/consultation" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED BACKGROUND IMAGE HERO */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book a Consultation" },
        ]}
        eyebrow="1-on-1 UAE Corporate Advisory"
        titlePrefix="Book a Private "
        titleAccent="Consultation"
        subtitle="Share your business activity, jurisdiction goals, and visa needs for a structured advisory briefing with a senior Dubai consultant."
        backgroundImage={PAGE_IMAGES.consultationHero}
        backgroundAlt="RichMan Associate Dubai executive boardroom for client consultations"
        stats={[
          { label: "Consultation", value: "Complimentary" },
          { label: "Format", value: "Dubai Office or Video" },
          { label: "Authorities", value: "DET & 65+ Zones" },
          { label: "Response", value: "Within 1 Business Day" },
        ]}
      />

      {/* 02. STRUCTURED CONSULTATION BRIEF STUDIO */}
      <section className="bg-[#FAF6F0] py-16 sm:py-20 lg:py-24">
        <div className="rma-container grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols: Executive Office Card + Direct Line */}
          <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
            <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-plum/12 bg-[#260B36] shadow-[0_20px_50px_rgba(32,8,46,0.16)]">
              <Image
                src={PAGE_IMAGES.contactOfficeCard}
                alt="RichMan Associate Sheikh Zayed Road office in Dubai"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#240A33]/65 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dubai Headquarters</span>
                </div>
                <p className="mt-1.5 text-[16px] font-semibold leading-snug text-white">
                  The Tower Plaza Hotel, Sheikh Zayed Rd
                </p>
                <p className="mt-1 text-[13px] leading-[1.55] text-lavender/90">
                  {COMPANY.address}
                </p>
              </div>
            </div>

            <div className="rounded-[22px] border border-border-soft bg-white p-6 shadow-2xs">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Mon – Fri · 9:00 AM – 6:00 PM GST</span>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-body">
                Prefer to speak immediately? Call or message our Dubai advisory
                desk directly.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-plum-rich"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-soft" aria-hidden="true" />
                  <span>{COMPANY.phone}</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-surface-warm px-4 py-2 text-[13px] font-semibold text-plum transition-colors hover:border-gold hover:text-gold-dark"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </FormationReveal>

          {/* Right 7 Cols: Full Structured Consultation Form */}
          <FormationReveal delay={0.08} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-[24px] border border-border-soft bg-white p-10 text-body">
                  Loading consultation form...
                </div>
              }
            >
              <ConsultationForm />
            </Suspense>
          </FormationReveal>
        </div>
      </section>

      {/* 03. BEFORE WE SPEAK — ROYAL PLUM BAND */}
      <section className="bg-gradient-plum-section py-16 text-white lg:py-20">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="max-w-2xl">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              Before We Speak
            </span>
            <h2 className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[34px]">
              What to Expect From Your First Consultation
            </h2>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-6 border-t border-white/12 pt-8 md:grid-cols-3">
            {PRE_CALL_ANSWERS.map((item) => (
              <FormationStaggerItem key={item.number}>
                <div className="flex flex-col gap-2.5">
                  <span className="text-[12px] font-semibold text-gold-soft tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="text-[18px] font-semibold text-white">
                    {item.question}
                  </h3>
                  <p className="text-[14px] leading-[1.68] text-lavender/85">
                    {item.answer}
                  </p>
                </div>
              </FormationStaggerItem>
            ))}
          </FormationStagger>
        </div>
      </section>
    </div>
  );
}
