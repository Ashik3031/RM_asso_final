import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Building2,
  Database,
  Landmark,
  Layers,
  ReceiptText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";

interface SolutionCard {
  id: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
  metrics: { label: string; icon: LucideIcon }[];
  cta: string;
  href: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

const SOLUTIONS: SolutionCard[] = [
  {
    id: "company-formation",
    titleLine1: "Company",
    titleLine2: "Formation",
    description:
      "Establish your legal entity across Dubai DET Mainland, 65+ UAE Free Zones, or Offshore jurisdictions.",
    icon: Building2,
    featured: true,
    metrics: [
      { label: "65+ Zones", icon: Layers },
      { label: "100% Foreign Ownership", icon: BadgeCheck },
    ],
    cta: "Explore Formation",
    href: "/company-formation",
    image: "/images/hero-dubai-portals.jpg",
    fallbackImage: "/images/formation-mainland.png",
    imageAlt: "Dubai skyline architectural portals",
  },
  {
    id: "accounting-finance",
    titleLine1: "Accounting &",
    titleLine2: "Finance",
    description:
      "IFRS-compliant bookkeeping in Zoho Books, bank reconciliations, management reporting, and audits.",
    icon: Database,
    metrics: [
      { label: "AED 500 / month", icon: ReceiptText },
      { label: "IFRS & Zoho", icon: Layers },
    ],
    cta: "Explore Accounting",
    href: "/corporate-services/accounting",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBI3faadV8iOCZdjUdC3fcTZNUhmTCVGaNVMP5-R1bKje6YL120jwuG5I7b0E-oJVDyYVc5l0R3Znm2n9ZPYBg3QcDdgcg4tN3PW960giyo59pc_2-Lt9N83i1UeldZz9QGweUSTYnOSk-IwcJBF2-I0qBWTF33GZBMPylULaMD8CKAyw-kMfJgKkEf6ImZTzR7WEgPNEeL2sJReFoZsymWF-9caBBckcC4HCx0tsx0yFEWeTrVJqfgwFJUhLRyIg",
    fallbackImage: "/images/formation-freezone.jpg",
    imageAlt: "Modern Dubai financial district office",
  },
  {
    id: "tax-compliance",
    titleLine1: "Tax &",
    titleLine2: "Compliance",
    description:
      "Mandatory FTA EmaraTax registration, 9% Corporate Tax, Small Business Relief, 5% VAT filings, and goAML.",
    icon: ShieldCheck,
    metrics: [
      { label: "0% / 9% Corporate Tax", icon: BarChart3 },
      { label: "VAT & goAML", icon: Layers },
    ],
    cta: "Explore Tax Services",
    href: "/corporate-services/corporate-tax",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDGLDT2rWiUcs_-ZRxy8bEKvkvrO7wpn7QBXgrnaEYwoJTNCJEAwDv0_OAtbjXgYjh0y65fY-tAT-rTU5ppZLuN3l2axZ496xQn-UImhWJJ0mpa9qs61renNZqHoVM4JxQmyWnEch3Em9bDKaLrrDtsu74YE-uFxGk9RJxsDaIkGXfNPn8XUEPCDRJypsCSqmD-UxplZV5LiRlWnjB18YNQPIQ4g6iMDsOsFTPtUGJN0aqJ3y-1Uzxz6TTCkNYcgw",
    fallbackImage: "/images/formation-mainland.jpg",
    imageAlt: "Executive boardroom in Dubai financial district",
  },
  {
    id: "corporate-solutions",
    titleLine1: "Corporate",
    titleLine2: "Solutions",
    description:
      "Corporate bank account onboarding, UAE trademark registration, Golden Visas, and advisory.",
    icon: Briefcase,
    metrics: [
      { label: "5–10 Yr Visa", icon: BadgeCheck },
      { label: "Bank & IP Advisory", icon: Landmark },
    ],
    cta: "Explore Solutions",
    href: "/business-solutions",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBDZ__ufaQsht8wIChGIjoEmyhQItVgjnxWcM82wIIqBIWEW19rdqCT1L08ZfkqtpMdkMe7lbi1mLCawKklhW1EAiDVelfRNx3tVfgf-Bl6m5AuIRRLtY-n9PqyolVWsaapTQDEyaKhADmndms5Jcss4K9ZPQpd6aWnTKgYgkvEJ5waZUGMDOZKW5C_xoBzEs1CNw5_SFpgEXVcz5dbnNdUPWCXWOr8O5uqv6Nu8oY-FKGSJ0KeBTkdneywCnb1r63Jaw",
    fallbackImage: "/images/about-office.jpg",
    imageAlt: "Modern bright corporate office in Dubai",
  },
];

export function CoreServicesSection() {
  return (
    <section
      id="solutions"
      className="border-t border-border-soft bg-surface-warm py-24 lg:py-28"
    >
      <div className="rma-container flex flex-col gap-12 lg:gap-14">
        {/* Top Editorial Header Row */}
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="m-0 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-plum sm:text-[40px] lg:text-[46px]">
              <span className="block">Complete Business</span>
              <span className="block">
                Solutions for the{" "}
                <span className="text-gold-dark">UAE Market</span>
              </span>
            </h2>
          </div>
          <p className="m-0 text-pretty text-[16px] leading-[1.6] text-body sm:text-[18px] lg:col-span-5">
            End-to-end support for company setup, accounting, tax compliance and
            corporate banking — so you can build and grow your business in the
            UAE with confidence.
          </p>
        </div>

        {/* 4-Column Tall Editorial Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {SOLUTIONS.map((item) => {
            const HeaderIcon = item.icon;
            return (
              <article
                key={item.id}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-[22px] border bg-white shadow-[0_6px_26px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)] ${item.featured
                    ? "border-gold/65 hover:border-gold"
                    : "border-border-soft hover:border-plum/30"
                  }`}
              >
                {/* Top Body Content */}
                <div className="flex flex-1 flex-col px-6 pt-7 pb-0 lg:px-7">
                  {/* Circular Icon + 2-Line Title */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#EAE3D8] bg-[#F8F5F0]">
                      <HeaderIcon
                        className="h-[22px] w-[22px] text-gold-dark"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-plum lg:text-[24px]">
                      <span className="block">{item.titleLine1}</span>
                      <span className="block">{item.titleLine2}</span>
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-5 min-h-[76px] text-[14.5px] leading-[1.65] text-body">
                    {item.description}
                  </p>

                  {/* 2-Column Metric Bar */}
                  <div className="mt-5 grid grid-cols-2 divide-x divide-border-soft border-y border-border-soft py-4">
                    {item.metrics.map((metric, idx) => {
                      const MetricIcon = metric.icon;
                      return (
                        <div
                          key={metric.label}
                          className={`flex min-h-[42px] items-center gap-2.5 ${idx === 0 ? "pr-3" : "pl-3.5"
                            }`}
                        >
                          <MetricIcon
                            className="h-[18px] w-[18px] shrink-0 text-gold-dark"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] font-semibold leading-[1.3] text-plum">
                            {metric.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explore CTA Row */}
                  <Link
                    href={item.href}
                    className="group/link mt-5 mb-5 flex items-center justify-between gap-3"
                  >
                    <span className="text-[14.5px] font-semibold leading-[20px] text-plum transition-colors group-hover/link:text-gold-dark">
                      {item.cta}
                    </span>
                    <span
                      className={
                        item.featured
                          ? "flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gold text-plum-deep transition-transform duration-300 group-hover/link:translate-x-0.5"
                          : "flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border border-border-soft bg-white text-plum transition-all duration-300 group-hover/link:border-plum group-hover/link:bg-plum group-hover/link:text-white"
                      }
                    >
                      <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                  </Link>
                </div>

                {/* Bottom Architectural Image Strip with Soft Top White Fade */}
                <div className="relative h-[145px] shrink-0 overflow-hidden lg:h-[160px]">
                  <SafeImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white via-white/60 to-transparent"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
