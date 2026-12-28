import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calculator,
  Check,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const metadata = buildMetadata({
  title:
    "Business Solutions in Dubai | Bank Account Opening, Trademark, Golden Visa & Tax Calculator",
  description:
    "Explore RichMan Associate's UAE corporate solutions: corporate bank account opening, trademark registration, 10-year Golden Visas, and interactive UAE Tax Savings Calculator.",
  path: "/business-solutions",
});

const SOLUTION_MEDIA: Record<
  string,
  { image: string; icon: typeof Landmark; badge: string }
> = {
  "bank-account-opening": {
    image: PAGE_IMAGES.bankingCard,
    icon: Landmark,
    badge: "KYC & Banking Readiness",
  },
  "trademark-registration": {
    image: PAGE_IMAGES.trademarkCard,
    icon: ShieldCheck,
    badge: "Brand & IP Protection",
  },
  "golden-visa": {
    image: PAGE_IMAGES.goldenVisaCard,
    icon: Award,
    badge: "Long-Term UAE Residency",
  },
};

export default function BusinessSolutionsHubPage() {
  const solutions = getServicesByPaths([
    "/business-solutions/bank-account-opening",
    "/business-solutions/trademark-registration",
    "/business-solutions/golden-visa",
  ]);

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Business Solutions", path: "/business-solutions" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED IMAGE HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Business Solutions" },
        ]}
        eyebrow="Executive & Private Concierge"
        titlePrefix="Banking, Residency & "
        titleAccent="Brand Protection"
        subtitle="Essential post-incorporation services supporting founders, investors, and regional headquarters across the United Arab Emirates."
        backgroundImage={PAGE_IMAGES.businessSolutionsHubHero}
        backgroundAlt="Dubai skyline representing executive UAE banking, Golden Visa, and IP protection"
        primaryCta={{
          label: "Speak With Private Concierge",
          href: "#solutions-consultation",
        }}
        secondaryCta={{
          label: "UAE Tax Calculator",
          href: "/tax-calculator",
        }}
        stats={[
          { label: "Banking Network", value: "Tier-1 UAE Banks" },
          { label: "Residency", value: "5 & 10-Yr Golden Visa" },
          { label: "IP Protection", value: "UAE Ministry of Economy" },
          { label: "Tax Modeling", value: "19+ Countries" },
        ]}
      />

      {/* 02. REVERSED DEEP-PLUM EXECUTIVE SOLUTIONS SHOWCASE */}
      <section className="bg-plum py-20 text-white lg:py-24">
        <div className="rma-container flex flex-col gap-12">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Post-Setup Essentials
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px]">
                Protect &amp; Elevate Your{" "}
                <span className="text-gold-soft">UAE Footprint</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-[1.65] text-lavender/85">
              One private advisory desk managing banking KYC, long-term
              residency, and brand protection across the Emirates.
            </p>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {solutions.map((sol) => {
              const media = SOLUTION_MEDIA[sol.slug] ?? {
                image: sol.heroImage,
                icon: Landmark,
                badge: sol.eyebrow,
              };
              const Icon = media.icon;
              return (
                <FormationStaggerItem key={sol.path} className="h-full">
                  <Link
                    href={sol.path}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/16 bg-[#2A0D3B]/88 shadow-[0_24px_60px_rgba(25,5,31,0.34)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/55 hover:bg-[#341248]/92"
                  >
                    <div className="relative h-[200px] w-full shrink-0 overflow-hidden">
                      <Image
                        src={media.image}
                        alt={sol.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#260B36] via-[#260B36]/35 to-transparent"
                      />
                      <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-[#2A0D3B]/85 px-3 py-1 text-[11px] font-semibold text-gold-soft backdrop-blur-md">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{media.badge}</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                      <div className="flex flex-col gap-3">
                        <h3 className="text-[22px] font-semibold leading-snug text-white transition-colors group-hover:text-gold-soft">
                          {sol.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.65] text-lavender/85">
                          {sol.subtitle}
                        </p>
                        <ul className="mt-2 space-y-2 border-t border-white/10 pt-4">
                          {sol.highlights.slice(0, 3).map((h) => (
                            <li
                              key={h.title}
                              className="flex items-start gap-2 text-[13px] text-white/90"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-soft"
                                strokeWidth={2.8}
                                aria-hidden="true"
                              />
                              <span>{h.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[14px] font-semibold text-gold-soft">
                        <span>Explore Solution</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>

          {/* Warm Champagne Interactive Tax Calculator Strip */}
          <FormationReveal delay={0.1}>
            <Link
              href="/tax-calculator"
              className="group flex flex-col justify-between gap-6 rounded-[24px] border border-[#E4D3AE] bg-[linear-gradient(100deg,#FFFFFF_0%,#FBF5E8_55%,#F2E4C6_100%)] p-7 text-plum shadow-[0_24px_60px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 sm:p-9 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-plum px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Interactive Tool · 2026 Tax Tables</span>
                </div>
                <h3 className="mt-3.5 text-[24px] font-semibold leading-tight text-plum sm:text-[30px]">
                  UAE Tax Savings &amp; Residency Calculator
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-body">
                  Compare 2026 personal income, dividend, and corporate taxes
                  across 19+ countries against UAE residency and model 5-year
                  cumulative savings.
                </p>
              </div>
              <span className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-plum px-7 py-3 text-[14.5px] font-semibold text-white transition-colors group-hover:bg-plum-rich">
                <span>Launch Calculator</span>
                <ArrowUpRight className="h-4.5 w-4.5 text-gold-soft" aria-hidden="true" />
              </span>
            </Link>
          </FormationReveal>
        </div>
      </section>

      {/* 03. Executive Consultation Desk */}
      <section
        id="solutions-consultation"
        className="bg-white py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Executive Advisory Desk
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                Coordinate Banking, Visas &amp; IP Under One Roof
              </h2>
              <p className="text-[15px] leading-[1.7] text-body">
                Speak directly with our senior Dubai advisors to map your
                corporate bank account preparation, Golden Visa eligibility, or
                UAE trademark filing.
              </p>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService="Bank Account Opening Assistance"
                heading="Request Executive Solution Advisory"
                subtitle="Strictly confidential guidance from our Sheikh Zayed Rd team."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
