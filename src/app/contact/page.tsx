import { Suspense } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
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
  title: "Get in Touch | Contact RichMan Associate Business Consultants Dubai",
  description:
    "Contact RichMan Associate in Dubai for company formation, Mainland & Free Zone setup, IFRS accounting, VAT, and Corporate Tax advisory. Call +971 52 193 4887.",
  path: "/contact",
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

export default function ContactPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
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

      {/* 01. FULL-BLEED CENTERED IMAGE HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        eyebrow="Dubai Corporate Advisory Office"
        titlePrefix="Let's Build Your "
        titleAccent="UAE Presence"
        titleSuffix=" Together."
        subtitle="Speak directly with our Dubai business setup advisors, corporate tax specialists, and banking desk — on Sheikh Zayed Road or via private video briefing."
        backgroundImage={PAGE_IMAGES.contactHero}
        backgroundAlt="Dubai skyline and RichMan Associate advisory horizon"
        primaryCta={{ label: "Send a Consultation Brief", href: "#contact-desk" }}
        secondaryCta={{
          label: "Explore Company Formation",
          href: "/company-formation",
        }}
        stats={[
          { label: "Direct Line", value: COMPANY.phone },
          { label: "Dubai Office", value: "Sheikh Zayed Rd" },
          { label: "Advisory Hours", value: "Mon–Fri · 9–6 GST" },
          { label: "Client Rating", value: "4.8 ★ Verified" },
        ]}
      />

      {/* 02. WARM-IVORY ARCHITECTURAL CONCIERGE STUDIO */}
      <section
        id="contact-desk"
        className="relative overflow-hidden bg-[#FAF6F0] py-16 sm:py-20 lg:py-24"
      >
        <div className="rma-container flex flex-col gap-12">
          {/* Top Editorial Header Row */}
          <FormationReveal className="flex flex-col justify-between gap-6 border-b border-plum/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="block text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Direct Advisory Channels
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-plum sm:text-[36px]">
                Connect With Our{" "}
                <span className="text-gold-dark">Dubai Advisory Desk</span>
              </h2>
            </div>

            <div className="flex flex-col gap-2 rounded-2xl border border-[#E4D3AE] bg-white px-5 py-4 shadow-2xs lg:max-w-xs">
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                <span>Dubai Advisory Desk</span>
              </div>
              <p className="inline-flex items-center gap-2 text-[13.5px] font-medium text-plum">
                <Clock
                  className="h-4 w-4 shrink-0 text-gold-dark"
                  aria-hidden="true"
                />
                <span>Mon – Fri · 9:00 AM – 6:00 PM GST</span>
              </p>
            </div>
          </FormationReveal>

          {/* Main Asymmetric Two-Panel Studio */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Cols: 2x2 Tactile Direct-Action Tiles + Framed Office Photo */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <FormationStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormationStaggerItem>
                  <a
                    href={COMPANY.phoneHref}
                    className="group flex h-full flex-col justify-between gap-5 rounded-[20px] border border-border-soft bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-gold-soft">
                        <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-plum/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                        Call Direct
                      </p>
                      <p className="mt-1 text-[15px] font-semibold text-plum tabular-nums">
                        {COMPANY.phone}
                      </p>
                    </div>
                  </a>
                </FormationStaggerItem>

                <FormationStaggerItem>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between gap-5 rounded-[20px] border border-plum-rich bg-plum p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gold"
                  >
                    <div className="flex items-center justify-between">
                      <span className="bg-gradient-gold flex h-10 w-10 items-center justify-center rounded-xl text-plum-deep">
                        <MessageSquare
                          className="h-4.5 w-4.5"
                          aria-hidden="true"
                        />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                        WhatsApp Desk
                      </p>
                      <p className="mt-1 text-[15px] font-semibold text-white">
                        Instant Advisory Chat
                      </p>
                    </div>
                  </a>
                </FormationStaggerItem>

                <FormationStaggerItem>
                  <a
                    href={COMPANY.emailHref}
                    className="group flex h-full flex-col justify-between gap-5 rounded-[20px] border border-border-soft bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-warm text-gold-dark transition-colors group-hover:bg-plum group-hover:text-gold-soft">
                        <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-plum/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                        Email
                      </p>
                      <p className="mt-1 break-all text-[14px] font-semibold text-plum">
                        {COMPANY.email}
                      </p>
                    </div>
                  </a>
                </FormationStaggerItem>

                <FormationStaggerItem>
                  <a
                    href={COMPANY.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between gap-5 rounded-[20px] border border-border-soft bg-white p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-warm text-gold-dark transition-colors group-hover:bg-plum group-hover:text-gold-soft">
                        <ExternalLink
                          className="h-4.5 w-4.5"
                          aria-hidden="true"
                        />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-plum/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                        Google Maps
                      </p>
                      <p className="mt-1 text-[14.5px] font-semibold text-plum">
                        4.8 ★ Verified Profile
                      </p>
                    </div>
                  </a>
                </FormationStaggerItem>
              </FormationStagger>

              {/* Framed Dubai Office Architectural Photo Card */}
              <FormationReveal delay={0.1}>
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
                      <span>Visit Our Dubai Office</span>
                    </div>
                    <p className="mt-1.5 text-[16px] font-semibold leading-snug text-white">
                      The Tower Plaza Hotel, Sheikh Zayed Rd
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.55] text-lavender/90">
                      {COMPANY.address}
                    </p>
                  </div>
                </div>
              </FormationReveal>
            </div>

            {/* Right 7 Cols: Elevated Interactive Consultation Form */}
            <FormationReveal delay={0.08} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-[24px] border border-border-soft bg-white p-10 text-body">
                    Loading form...
                  </div>
                }
              >
                <ConsultationForm />
              </Suspense>
            </FormationReveal>
          </div>
        </div>
      </section>

      {/* 03. BEFORE YOUR CONSULTATION — ROYAL PLUM QUICK ANSWERS BAND */}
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
