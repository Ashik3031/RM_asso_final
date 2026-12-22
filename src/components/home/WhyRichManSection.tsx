
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Zap,
  ShieldCheck,
  Wallet,
  SlidersHorizontal,
  Layers,
  type LucideIcon,
} from "lucide-react";

type Reason = {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  ctaLabel: string;
  href: string;
  icon: LucideIcon;
};

const REASONS: Reason[] = [
  {
    number: "01",
    eyebrow: "Experience & Advisory",
    title: "Practical solutions backed by extensive industry experience",
    description:
      "As an established business setup consultancy in Dubai with over 15 years of UAE experience, we align your initial corporate structure with long-term accounting systems and financial planning—ensuring a seamless transition into active operations.",
    highlights: [
      "Accredited advisory across 65+ UAE jurisdictions",
      "Unified company setup and financial planning",
      "Dedicated senior consultant from day one",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796965540/pexels-m7kk-5045851.jpg",
    alt: "Business setup and financial planning review in Dubai",
    ctaLabel: "Consult our advisors",
    href: "/about",
    icon: Award,
  },
  {
    number: "02",
    eyebrow: "Speed & Execution",
    title: "Fast and hassle-free business setup support",
    description:
      "Our goal in company formation in Dubai is to make every regulatory procedure predictable and effortless—managing trade name approvals, licensing, tax registrations, bookkeeping systems, and ongoing administrative compliance under one roof.",
    highlights: [
      "Free Zone incorporation in 3–5 working days",
      "Direct PRO submissions across DET & Free Zones",
      "Turnkey VAT, Corporate Tax & Zoho Books onboarding",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796965540/pexels-mikhail-nilov-9301860.jpg",
    alt: "Dubai commercial district and business towers",
    ctaLabel: "Explore setup timelines",
    href: "/company-formation",
    icon: Zap,
  },
  {
    number: "03",
    eyebrow: "Regulatory Governance",
    title: "Compliant with local UAE laws and tax frameworks",
    description:
      "RichMan Associate guides organisations through evolving federal and emirate-level obligations—combining legal licensing requirements, Federal Tax Authority deadlines, and AML governance so your company operates with confidence.",
    highlights: [
      "FTA EmaraTax Corporate Tax & VAT registration",
      "goAML compliance and KYC/CDD documentation",
      "Annual audit-ready IFRS financial reporting",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796966045/Golden_Hour_Dubai_Office_Desk.png",
    alt: "Modern Dubai financial centre",
    ctaLabel: "View tax & compliance",
    href: "/corporate-services/corporate-tax",
    icon: ShieldCheck,
  },
  {
    number: "04",
    eyebrow: "Value & Transparency",
    title: "Cost-efficient services with zero hidden charges",
    description:
      "We structure your UAE venture efficiently without compromising advisory quality—giving founders itemized government fee visibility, clear fixed-fee monthly accounting tiers from AED 500/month, and sustainable overhead control.",
    highlights: [
      "Upfront, itemized licensing & visa cost breakdown",
      "Fixed-fee IFRS accounting packages from AED 500/mo",
      "Jurisdiction matching tailored to your budget",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796964651/Dubai_Skyline_at_Golden_Hour.png",
    alt: "Dubai skyline at golden hour",
    ctaLabel: "Estimate your setup cost",
    href: "/#setup-cost-calculator",
    icon: Wallet,
  },
  {
    number: "05",
    eyebrow: "Tailored Structuring",
    title: "Customised corporate structures for every business model",
    description:
      "No two commercial plans are identical. Whether you are launching an international holding entity, expanding a European group into Dubai, or licensing a consultancy or e-commerce brand, we design structures built around your goals.",
    highlights: [
      "100% foreign ownership across eligible activities",
      "Local market Mainland vs global Free Zone guidance",
      "Investor, partner & employee UAE Golden Visa pathways",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796965539/pexels-mike-1946995-3601722.jpg",
    alt: "Corporate advisory team in a Dubai office",
    ctaLabel: "Compare structures",
    href: "/company-formation/mainland",
    icon: SlidersHorizontal,
  },
  {
    number: "06",
    eyebrow: "End-to-End Coverage",
    title: "Comprehensive business setup expertise across the Emirates",
    description:
      "Full-lifecycle support spanning Offshore, Free Zone, and Mainland incorporation for startups, SMEs, and multinational subsidiaries—covering licensing, residence visas, tax setup, corporate bank onboarding, and government liaison.",
    highlights: [
      "UAE corporate bank account KYC & onboarding support",
      "Authorized RAK Innovation City Free Zone partner",
      "Ministry of Economy trademark & IP registration",
    ],
    image:
      "https://res.cloudinary.com/bhzf5vmm/image/upload/v1796965541/Dubai_Coastline_at_Golden_Hour.png",
    alt: "Dubai coastline and business district at twilight",
    ctaLabel: "Explore corporate solutions",
    href: "/business-solutions",
    icon: Layers,
  },
];

export function WhyRichManSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#19051F] py-20 text-white sm:py-28 lg:py-32">
      {/* Ambient background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-48 top-0 h-[34rem] w-[34rem] rounded-full bg-[#6E3A55]/15 blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-[30rem] w-[30rem] rounded-full bg-[#B9954E]/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(25,5,31,0.12)_0%,rgba(15,3,22,0.4)_100%)]" />
      </div>

      <div className="rma-container">
        {/* Section heading */}
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-14">
          <div className="lg:col-span-7">
            <h2 className="max-w-[17ch] font-heading text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
              More than a setup.
              <span className="block text-[#D6AD68]">
                A partner in your growth.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              From your first licence to long-term business operations,
              RichMan Associate brings formation, financial expertise and
              regulatory guidance together under one roof.
            </p>

            <div className="mt-6 flex items-center gap-5">
              <div>
                <p className="font-sans text-2xl font-medium text-white">
                  15+
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
                  Years of experience
                </p>
              </div>

              <span className="h-10 w-px bg-white/15" />

              <div>
                <p className="font-sans text-2xl font-medium text-white">
                  65+
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
                  UAE jurisdictions
                </p>
              </div>

              <span className="h-10 w-px bg-white/15" />

              <div>
                <p className="font-sans text-2xl font-medium text-white">
                  360°
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-white/45">
                  Business support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Benefit cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 xl:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.number}
                className="group relative isolate flex min-h-[440px] flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.11] bg-[#24112B] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#D6AD68]/50 hover:shadow-[0_24px_70px_rgba(0,0,0,0.3)] sm:min-h-[470px] sm:p-7"
              >
                {/* Card photography, fading into the card surface */}
                <div className="absolute inset-x-0 top-0 -z-20 h-[48%] overflow-hidden">
                  <Image
                    src={reason.image}
                    alt={reason.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover opacity-35 transition-all duration-700 group-hover:scale-105 group-hover:opacity-50"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(25,5,31,0.12)_0%,rgba(25,5,31,0.72)_32%,#24112B_58%,#24112B_100%)]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent"
                />

                {/* Card top row */}
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6AD68]/25 bg-[#19051F]/55 text-[#D6AD68] backdrop-blur-md transition-colors duration-300 group-hover:border-[#D6AD68]/60 group-hover:bg-[#D6AD68]/10">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>

                  <span className="font-sans text-sm font-medium tracking-[0.12em] text-white/45">
                    {reason.number}
                  </span>
                </div>

                {/* Card content */}
                <div className="mt-auto pt-24">
                  <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#D6AD68]">
                    {reason.eyebrow}
                  </p>

                  <h3 className="max-w-[22ch] font-heading text-[1.55rem] font-normal leading-[1.18] tracking-[-0.02em] text-white sm:text-[1.7rem]">
                    {reason.title}
                  </h3>

                  <p className="mt-4 text-[0.84rem] leading-6 text-white/60">
                    {reason.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {reason.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[0.78rem] leading-5 text-white/75"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6AD68]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card action */}
                <div className="mt-6 border-t border-white/10 pt-4">
                  <Link
                    href={reason.href}
                    className="group/link inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-white/80 transition-colors hover:text-[#D6AD68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD68]"
                  >
                    {reason.ctaLabel}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Hover accent */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-gradient-to-r from-[#D6AD68] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            );
          })}
        </div>

        {/* Minimal consultation CTA */}
        <div className="relative mt-8 overflow-hidden rounded-[1.4rem] border border-[#D6AD68]/20 bg-[#24112B] px-6 py-8 sm:px-9 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#D6AD68]/10 blur-[90px]"
          />

          <div className="relative">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#D6AD68]">
              Let&apos;s build your next chapter
            </p>
            <h3 className="mt-3 max-w-[25ch] font-heading text-2xl font-normal leading-tight text-white sm:text-3xl">
              Get the right advice before you make your next move.
            </h3>
          </div>

          <Link
            href="/contact?intent=consultation"
            className="relative mt-6 inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#D6AD68] px-6 py-3 text-sm font-semibold text-[#19051F] transition-all duration-300 hover:bg-[#E7C58A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#24112B] lg:mt-0"
          >
            Speak with an advisor
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
