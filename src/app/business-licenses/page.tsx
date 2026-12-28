import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MessageSquare,
  Phone,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { LicenseHubExplorer } from "@/components/licenses/LicenseHubExplorer";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const metadata = buildMetadata({
  title:
    "Business Licenses in Dubai & UAE | Professional, Commercial, Industrial & More",
  description:
    "Explore Dubai and UAE trade license categories: Professional, Commercial, Industrial, E-Commerce, General Trading, Consultancy, and Crypto Trading licenses.",
  path: "/business-licenses",
});

const LICENSING_PROTOCOL = [
  {
    code: "01",
    label: "Activity Verification",
    title: "Map Your Exact DET or Free Zone Codes",
    description:
      "Every UAE revenue line corresponds to an official economic activity code. Selecting the right combination upfront prevents bank rejections and license amendments later.",
  },
  {
    code: "02",
    label: "Regulatory Pre-Clearance",
    title: "Confirm External Approvals Early",
    description:
      "Activities involving virtual assets, industrial production, food, healthcare, or media require secondary clearances from VARA, Dubai Municipality, or federal bodies.",
  },
  {
    code: "03",
    label: "Issuance & Banking Alignment",
    title: "Structure for Visas, VAT & Corporate Banking",
    description:
      "We align your trade license wording, shareholding structure, and tenancy footprint so corporate bank onboarding and Emirates ID issuance move smoothly.",
  },
] as const;

export default function BusinessLicensesHubPage() {
  const licenses = getServicesByPaths([
    "/business-licenses/professional",
    "/business-licenses/commercial",
    "/business-licenses/industrial",
    "/business-licenses/ecommerce",
    "/business-licenses/general-trading",
    "/business-licenses/consultancy",
    "/business-licenses/crypto-trading",
  ]);

  const licenseSummaries = licenses.map((lic) => ({
    slug: lic.slug,
    path: lic.path,
    eyebrow: lic.eyebrow,
    title: lic.title,
    subtitle: lic.subtitle,
    highlights: lic.highlights.map((h) => h.title),
  }));

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Business Licenses", path: "/business-licenses" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED IMAGE HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Business Licenses" },
        ]}
        eyebrow="UAE Trade Licensing Directory"
        titlePrefix="UAE Business Licenses & "
        titleAccent="Activity Permits"
        subtitle="Every UAE enterprise requires a license matched to its exact commercial, professional, industrial, or digital revenue model. Filter and compare all 7 core permit tracks below."
        backgroundImage={PAGE_IMAGES.businessLicensesHubHero}
        backgroundAlt="Dubai skyline architectural portals representing UAE trade licensing"
        primaryCta={{
          label: "Confirm Your Activity Code",
          href: "#license-consultation",
        }}
        secondaryCta={{
          label: "Browse All 7 Permits",
          href: "#license-directory",
        }}
        stats={[
          { label: "License Tracks", value: "7 Core Permits" },
          { label: "Activity Codes", value: "2,000+ Approved" },
          { label: "Ownership", value: "Up to 100%" },
          { label: "Authorities", value: "DET & 65+ Zones" },
        ]}
      />

      {/* 02 & 03. INTERACTIVE PHOTOGRAPHIC PERMIT GALLERY + ACTIVITY MATCHER */}
      <LicenseHubExplorer licenses={licenseSummaries} />

      {/* 04. ROYAL PLUM ARCHITECTURAL 3-COLUMN LICENSING PROTOCOL */}
      <section className="bg-gradient-plum-section relative overflow-hidden py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="rma-container relative z-10 flex flex-col gap-12">
          <FormationReveal className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                RichMan Licensing Protocol
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-[38px]">
                Three Checks Before Filing Any{" "}
                <span className="text-gold-soft">UAE Trade License</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-[1.68] text-lavender/85">
              Prevent costly license modifications, banking delays, or authority
              rejections by structuring your permit right the first time.
            </p>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {LICENSING_PROTOCOL.map((step) => (
              <FormationStaggerItem key={step.code}>
                <article className="group flex h-full flex-col justify-between gap-5 border-t border-gold/40 pt-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                        {step.label}
                      </span>
                      <span className="text-[36px] font-semibold leading-none tracking-[-0.04em] text-white/15 transition-colors duration-300 group-hover:text-gold-soft/45 tabular-nums">
                        {step.code}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[20px] font-semibold leading-snug text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-lavender/85">
                      {step.description}
                    </p>
                  </div>
                </article>
              </FormationStaggerItem>
            ))}
          </FormationStagger>
        </div>
      </section>

      {/* 05. EDITORIAL SPLIT CONSULTATION DESK */}
      <section
        id="license-consultation"
        className="bg-white py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 5 Cols: Dark Photographic Advisory Card + Quick Direct Links */}
            <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
              <div className="bg-gradient-plum-section relative overflow-hidden rounded-[24px] text-white shadow-[0_20px_50px_rgba(32,8,46,0.2)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={PAGE_IMAGES.businessLicensesDeskCard}
                    alt="RichMan Associate licensing advisory team in Dubai"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#240A33]/50 to-transparent"
                  />
                </div>
                <div className="flex flex-col gap-4 p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                    Activity Code Desk
                  </span>
                  <h2 className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[28px]">
                    Verify Your Exact DET or Free Zone Activity Codes
                  </h2>
                  <p className="text-[14.5px] leading-[1.68] text-lavender/90">
                    Share your planned revenue activities. Our Dubai advisors
                    return verified UAE activity codes, external clearance
                    requirements, and an itemized fee schedule.
                  </p>

                  <div className="mt-1 flex flex-wrap gap-2.5 border-t border-white/12 pt-5">
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-gold-soft hover:text-gold-soft"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-soft" aria-hidden="true" />
                      <span>{COMPANY.phone}</span>
                    </a>
                    <a
                      href={COMPANY.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-2 text-[13px] font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-plum-deep"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/company-formation"
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-border-soft bg-[#FAF6F0] px-5 py-4 text-[14px] font-semibold text-plum transition-all hover:border-gold hover:bg-white hover:shadow-sm"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Building2
                    className="h-4.5 w-4.5 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>Compare Mainland vs Free Zone Jurisdictions</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </FormationReveal>

            {/* Right 7 Cols: Consultation Form */}
            <FormationReveal delay={0.08} className="lg:col-span-7">
              <ConsultationForm
                defaultService="Freezone Company Formation"
                heading="Verify Your UAE License & Activity"
                subtitle="Receive an itemized license fee breakdown and activity verification from a dedicated Dubai advisor."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
