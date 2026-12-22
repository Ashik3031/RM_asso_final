import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  AlertTriangle,
  Building2,
} from "lucide-react";
import { getServicesByPaths, type ServiceData } from "@/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { AccountingMatrixTable } from "@/components/services/AccountingMatrixTable";

interface ServicePageTemplateProps {
  service: ServiceData;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const related = getServicesByPaths(service.relatedPaths);

  const crumbs = [
    { label: "Home", href: "/" },
    { label: service.categoryLabel, href: service.categoryHref },
    { label: service.title },
  ];

  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: service.categoryLabel, path: service.categoryHref },
      { name: service.title, path: service.path },
    ]),
    serviceSchema({
      name: service.title,
      description: service.seoDescription,
      path: service.path,
      serviceType: service.categoryLabel,
    }),
    ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1 & 2. Breadcrumb + Premium Service Hero */}
      <section className="bg-gradient-dark-primary relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="bg-gradient-dark-overlay absolute inset-0"
        />
        <div className="rma-container relative">
          <Breadcrumb items={crumbs} tone="dark" />

          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
                {service.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#consultation-section"
                  className="bg-gradient-gold inline-flex min-h-[48px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-ink transition-all hover:brightness-105"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {service.variant === "tax" && (
                  <Link
                    href="/tax-calculator"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-gold/40 bg-[#260A32]/75 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:bg-[#32133D]"
                  >
                    <span>Launch UAE Tax Calculator</span>
                  </Link>
                )}
              </div>
            </div>

            {service.heroStats && service.heroStats.length > 0 && (
              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                {service.heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-gold/25 bg-[#260A32]/80 p-4 backdrop-blur-xs"
                  >
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-wider text-gold-soft">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-sans text-base font-bold text-white sm:text-lg">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3 & 4. Overview + Key Highlights / Benefits */}
      <section className="bg-white py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                {service.overviewTitle}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-body">
                {service.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {service.disclaimer && (
                <div className="mt-7 flex items-start gap-3 rounded-lg border border-gold/50 bg-surface p-4 text-xs leading-relaxed text-ink sm:text-sm">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <p>{service.disclaimer}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-soft-grey bg-surface p-6 sm:p-7">
                <h3 className="font-heading text-lg font-bold text-navy">
                  {service.whoIsItForTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.whoIsItFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Key Benefits Grid */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-lg border border-soft-grey bg-white p-6 transition-shadow hover:shadow-md"
              >
                <span className="inline-block h-1 w-8 rounded-full bg-gold" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-base font-bold text-navy">
                  {h.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {h.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Variant-Specific Section: Accounting Matrix OR Jurisdiction Comparison OR Options */}
      {service.variant === "accounting" && (
        <section className="border-y border-soft-grey bg-surface/60 py-16 sm:py-20">
          <div className="rma-container">
            <AccountingMatrixTable />
          </div>
        </section>
      )}

      {service.comparison && (
        <section className="border-y border-soft-grey bg-surface py-16 sm:py-20">
          <div className="rma-container">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                JURISDICTION &amp; ROUTE COMPARISON
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                {service.comparison.title}
              </h2>
              <p className="mt-2 text-sm text-body">{service.comparison.subtitle}</p>
            </div>

            <div className="mt-8 overflow-x-auto rounded-lg border border-soft-grey bg-white shadow-xs">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-soft-grey bg-navy text-white">
                    {service.comparison.headers.map((header) => (
                      <th key={header} scope="col" className="p-4 font-sans font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-soft-grey">
                  {service.comparison.rows.map((row) => (
                    <tr key={row.criterion} className="hover:bg-surface/50">
                      <th scope="row" className="p-4 font-semibold text-navy">
                        {row.criterion}
                      </th>
                      <td className="p-4 text-ink">{row.colA}</td>
                      <td className="p-4 text-ink">{row.colB}</td>
                      {row.colC !== undefined && <td className="p-4 text-ink">{row.colC}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {service.options && service.options.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="rma-container">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              {service.optionsTitle || "Available Structures & Options"}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {service.options.map((opt) => (
                <div
                  key={opt.title}
                  className="rounded-lg border border-soft-grey bg-surface/60 p-6"
                >
                  {opt.badge && (
                    <span className="inline-block rounded bg-navy px-2.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-gold-soft">
                      {opt.badge}
                    </span>
                  )}
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                    {opt.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {opt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Process & Requirements */}
      <section className="border-y border-soft-grey bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 min-[1440px]:gap-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                STEP-BY-STEP WORKFLOW
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                {service.processTitle}
              </h2>
              <div className="mt-8 space-y-5">
                {service.processSteps.map((st) => (
                  <div
                    key={st.step}
                    className="flex gap-4 rounded-lg border border-soft-grey bg-white p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy font-sans text-sm font-bold text-gold-soft">
                      {st.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy">
                        {st.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-body">
                        {st.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-soft-grey bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="h-5 w-5 text-cobalt" aria-hidden="true" />
                  <h2 className="font-heading text-xl font-bold text-navy">
                    {service.requirementsTitle}
                  </h2>
                </div>
                <ul className="mt-5 space-y-3">
                  {service.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 border-b border-soft-grey/70 pb-3 text-sm text-ink last:border-b-0 last:pb-0"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt"
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                {/* 8. Why RichMan Associate */}
                <div className="mt-8 border-t border-soft-grey pt-6">
                  <h3 className="font-heading text-base font-bold text-navy">
                    {service.whyRichManTitle}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {service.whyRichManPoints.map((pt) => (
                      <div key={pt.title}>
                        <p className="text-sm font-semibold text-cobalt">{pt.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-body">
                          {pt.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs */}
      {service.faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="rma-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 min-[1440px]:gap-20">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                  FREQUENTLY ASKED QUESTIONS
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                  {service.title} — FAQs
                </h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={service.faqs} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. Related Services + 11. Consultation Form */}
      <section
        id="consultation-section"
        className="border-t border-soft-grey bg-surface py-16 sm:py-20"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 min-[1440px]:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                EXPLORE RELATED SERVICES
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
                Integrated Corporate Support
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-body">
                Combine {service.title.toLowerCase()} with our complementary UAE advisory, licensing, accounting, and compliance divisions.
              </p>

              <div className="mt-6 space-y-3">
                {related.map((rel) => (
                  <Link
                    key={rel.path}
                    href={rel.path}
                    className="group flex items-center justify-between rounded-lg border border-soft-grey bg-white p-4 transition-colors hover:border-cobalt"
                  >
                    <div className="flex items-center gap-3">
                      <Building2 className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                      <div>
                        <p className="font-sans text-sm font-bold text-navy group-hover:text-cobalt">
                          {rel.title}
                        </p>
                        <p className="text-xs text-body">{rel.categoryLabel}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm
                defaultService={service.title}
                heading={`Enquire About ${service.title}`}
                subtitle="Request an itemized fee breakdown and consultation with a dedicated RichMan Associate specialist."
              />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
