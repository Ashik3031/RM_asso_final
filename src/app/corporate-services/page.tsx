import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpenCheck,
  Calculator,
  FileSpreadsheet,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { PAGE_IMAGES } from "@/data/page-images";
import { AccountingPackagesSection } from "@/components/home/AccountingPackagesSection";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const metadata = buildMetadata({
  title:
    "Corporate Services in Dubai | Accounting, Auditing, Corporate Tax, VAT & AML",
  description:
    "Integrated UAE corporate services: IFRS accounting packages from AED 500/month, bookkeeping, statutory auditing, Corporate Tax, VAT registration, and AML compliance.",
  path: "/corporate-services",
});

const STUDIO_KPIS = [
  { label: "Monthly IFRS From", value: "AED 500 / mo" },
  { label: "UAE Tax Regime", value: "0% / 9% CT & 5% VAT" },
  { label: "Statutory Portal", value: "FTA EmaraTax & goAML" },
] as const;

const FINANCE_SHADES = [
  { shade: "card-shade-plum", icon: BarChart3 },
  { shade: "card-shade-gold", icon: BookOpenCheck },
  { shade: "card-shade-sage", icon: FileSpreadsheet },
] as const;

const COMPLIANCE_ICONS = [Scale, ShieldCheck, ShieldCheck] as const;

export default function CorporateServicesHubPage() {
  const financeServices = getServicesByPaths([
    "/corporate-services/accounting",
    "/corporate-services/bookkeeping",
    "/corporate-services/auditing",
  ]);
  const taxComplianceServices = getServicesByPaths([
    "/corporate-services/corporate-tax",
    "/corporate-services/vat-registration",
    "/corporate-services/aml-compliance",
  ]);

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Corporate Services", path: "/corporate-services" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED IMAGE HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Corporate Services" },
        ]}
        eyebrow="Finance, Tax & Regulatory Governance"
        titlePrefix="Accounting, Tax, Audit & "
        titleAccent="Compliance"
        subtitle="Dedicated financial and tax specialists helping UAE businesses maintain IFRS accuracy, avoid Federal Tax Authority penalties, and stay audit-ready every month."
        backgroundImage={PAGE_IMAGES.corporateServicesHubHero}
        backgroundAlt="Dubai skyline financial district for UAE accounting, tax, and audit services"
        primaryCta={{
          label: "Request Accounting Proposal",
          href: "#corporate-consultation",
        }}
        secondaryCta={{
          label: "UAE Tax Calculator",
          href: "/tax-calculator",
        }}
        stats={STUDIO_KPIS}
      />

      {/* 02. Track 01: Financial Reporting & Assurance */}
      <section id="financial-track" className="bg-surface-warm py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Track 01 · Financial Clarity
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[38px]">
                IFRS Accounting, Bookkeeping &amp;{" "}
                <span className="text-gold-dark">Auditing</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-[1.65] text-body">
              Clean monthly cloud books in Zoho Books, bank reconciliations, and
              approved audit support for Mainland and Free Zone entities.
            </p>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {financeServices.map((srv, idx) => {
              const style = FINANCE_SHADES[idx % FINANCE_SHADES.length];
              const Icon = style.icon;
              return (
                <FormationStaggerItem key={srv.path} className="h-full">
                  <Link
                    href={srv.path}
                    className={`${style.shade} group flex h-full flex-col justify-between gap-6 rounded-[24px] border p-7 shadow-[0_6px_24px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(25,5,31,0.09)]`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum text-gold-soft shadow-xs transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          0{idx + 1}
                        </span>
                      </div>
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-body">
                        {srv.eyebrow}
                      </span>
                      <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-plum">
                        {srv.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.68] text-body">
                        {srv.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-plum/10 pt-4">
                      <span className="text-[14px] font-semibold text-plum transition-colors group-hover:text-gold-dark">
                        Explore Service
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>

      {/* 03. Track 02: UAE Tax & Regulatory Governance */}
      <section className="bg-fluted-luxury py-20 text-white lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Track 02 · FTA &amp; Statutory Compliance
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                UAE Corporate Tax, VAT &amp;{" "}
                <span className="text-gold-soft">AML Governance</span>
              </h2>
            </div>
            <Link
              href="/tax-calculator"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-[13.5px] font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-plum-deep"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Estimate Your UAE Tax Savings</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {taxComplianceServices.map((srv, idx) => {
              const Icon = COMPLIANCE_ICONS[idx % COMPLIANCE_ICONS.length];
              return (
                <FormationStaggerItem key={srv.path} className="h-full">
                  <Link
                    href={srv.path}
                    className="group flex h-full flex-col justify-between gap-6 rounded-[24px] border border-white/16 bg-[#2B0E3D]/82 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/55 hover:bg-[#35134B]/90"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-[#3B1653] text-gold-soft transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-semibold text-gold-soft tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                          {srv.eyebrow}
                        </span>
                        <h3 className="mt-1.5 text-[21px] font-semibold leading-snug text-white">
                          {srv.title}
                        </h3>
                      </div>

                      <p className="text-[14.5px] leading-[1.68] text-lavender/90">
                        {srv.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/12 pt-5">
                      <span className="text-[14px] font-semibold text-gold-soft">
                        Explore Service
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-gold-soft transition-all group-hover:border-gold group-hover:bg-gold group-hover:text-plum-deep">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>

      {/* 04. Monthly Accounting Packages */}
      <AccountingPackagesSection />

      {/* 05. Direct Advisory Desk */}
      <section
        id="corporate-consultation"
        className="border-t border-border-soft bg-surface-warm py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Dedicated Finance Desk
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                Build an Audit-Ready UAE Finance Function
              </h2>
              <p className="text-[15px] leading-[1.7] text-body">
                Speak directly with our Dubai accounting and FTA tax specialists
                for monthly IFRS packages, backlog cleanup, or Corporate Tax
                registration.
              </p>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService="Accounting & Bookkeeping Package"
                heading="Request a Corporate Services Proposal"
                subtitle="Share your transaction volume and compliance needs for an exact monthly or annual quote."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
