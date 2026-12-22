"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck, AlertTriangle } from "lucide-react";
import {
  COUNTRIES,
  PERSONAS,
  calculateUaeTax,
  formatMoney,
  type PersonaId,
  type TaxCalculatorInput,
} from "@/lib/tax-calculator";

export function TaxComplianceSection() {
  const [countryCode, setCountryCode] = useState("uk");
  const [persona, setPersona] = useState<PersonaId>("owner");
  const [incomeStr, setIncomeStr] = useState("150000");

  const calcResult = useMemo(() => {
    const spec = COUNTRIES[countryCode] || COUNTRIES.uk;
    const income = Math.max(0, Number(incomeStr.replace(/[^0-9]/g, "")) || 0);
    const input: TaxCalculatorInput = {
      countryCode,
      customCurrency: "EUR",
      persona,
      period: "year",
      income,
      expenses: 0,
      homeStruct: "sole",
      uaeMode: persona === "freelancer" ? "company" : persona === "owner" ? "company" : "personal",
      qfzpSharePct: 100,
      statePct: 5,
      usCitizen: false,
      usHousingCost: 0,
      married: false,
      kids: 0,
      knowActualTax: false,
      actualTax: 0,
      divs: 0,
      gains: 0,
      rent: 0,
      rateDiv: spec.inv[0],
      rateCgt: spec.inv[1],
      rateRent: spec.inv[2],
      includeSocialSecurity: true,
      uaeSpend: 0,
      uaeRentAed: 0,
      deductConsumption: false,
      exitGains: 0,
      incomeGrowthPct: 5,
      uaeDays: 200,
      homeDays: 45,
      hasUaeVisa: true,
      ukTies: { family: false, accommodation: false, work: false, ninetyDay: false },
      inCitizen: false,
      inIncome15L: false,
      inHasTrc: true,
    };
    return calculateUaeTax(input);
  }, [countryCode, persona, incomeStr]);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="rma-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 min-[1440px]:gap-16">
          {/* Left Column: Tax & Regulatory Services Editorial */}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Navigate UAE Tax and Regulatory Requirements with Confidence.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              The UAE remains one of the world&apos;s most competitive jurisdictions, yet Federal Tax Authority (FTA) filing rules, registration deadlines, and AML obligations carry real penalties when overlooked.
            </p>

            <div className="mt-8 space-y-4">
              <Link
                href="/corporate-services/corporate-tax"
                className="group block rounded-lg border border-soft-grey bg-surface/60 p-5 transition-colors hover:border-cobalt"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-navy group-hover:text-cobalt">
                    UAE Corporate Tax (0% / 9%)
                  </h3>
                  <ArrowRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-sm text-body">
                  0% on taxable profits up to AED 375,000 and 9% above. Mandatory EmaraTax registration for all companies (avoiding the AED 10,000 late penalty), Small Business Relief, and QFZP reviews.
                </p>
              </Link>

              <Link
                href="/corporate-services/vat-registration"
                className="group block rounded-lg border border-soft-grey bg-surface/60 p-5 transition-colors hover:border-cobalt"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-navy group-hover:text-cobalt">
                    VAT Registration &amp; Return Filing (5%)
                  </h3>
                  <ArrowRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-sm text-body">
                  Mandatory registration above AED 375,000 taxable turnover (voluntary at AED 187,500), TRN issuance from AED 350, input VAT reconciliation, and quarterly FTA submissions.
                </p>
              </Link>

              <Link
                href="/corporate-services/aml-compliance"
                className="group block rounded-lg border border-soft-grey bg-surface/60 p-5 transition-colors hover:border-cobalt"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-navy group-hover:text-cobalt">
                    AML Compliance &amp; goAML Governance
                  </h3>
                  <ArrowRight className="h-4 w-4 text-cobalt" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-sm text-body">
                  FIU goAML registration, Enterprise Risk Assessments, KYC/CDD frameworks, and Compliance Officer support for DNFBPs including real estate, precious metals, and audit/CSP firms.
                </p>
              </Link>
            </div>
          </div>

          {/* Right Column: Functional Tax Savings Calculator Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-soft-grey bg-surface p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-soft-grey pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-navy text-gold">
                    <Calculator className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-cobalt">
                      LIVE INTERACTIVE PREVIEW
                    </p>
                    <h3 className="font-heading text-lg font-bold text-navy">
                      UAE Tax Savings Estimator
                    </h3>
                  </div>
                </div>
                <span className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-navy border border-soft-grey">
                  2026 Tables
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="preview-country"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
                  >
                    Current Tax Residence
                  </label>
                  <select
                    id="preview-country"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="min-h-[46px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm font-medium text-ink focus:border-cobalt focus:outline-none"
                  >
                    {Object.values(COUNTRIES)
                      .filter((c) => !c.custom)
                      .map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.name} ({c.cur})
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="preview-persona"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
                  >
                    Income Profile
                  </label>
                  <select
                    id="preview-persona"
                    value={persona}
                    onChange={(e) => setPersona(e.target.value as PersonaId)}
                    className="min-h-[46px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm font-medium text-ink focus:border-cobalt focus:outline-none"
                  >
                    {(Object.keys(PERSONAS) as PersonaId[]).map((p) => (
                      <option key={p} value={p}>
                        {PERSONAS[p].title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="preview-income"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy"
                >
                  Annual Gross Income / Profit ({calcResult.cur})
                </label>
                <input
                  id="preview-income"
                  type="text"
                  inputMode="numeric"
                  value={incomeStr}
                  onChange={(e) => setIncomeStr(e.target.value.replace(/[^0-9]/g, ""))}
                  className="min-h-[46px] w-full rounded-md border border-soft-grey bg-white px-3.5 text-base font-semibold text-ink tabular-nums focus:border-cobalt focus:outline-none"
                />
              </div>

              {/* Live Output */}
              <div className="bg-gradient-purple-secondary mt-6 rounded-lg border border-gold/25 p-5 text-white">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-soft">
                      Estimated Annual Tax Saving
                    </p>
                    <p className="mt-1 font-sans text-3xl font-bold tabular-nums text-white">
                      {formatMoney(calcResult.positiveSaving, calcResult.cur)}
                      <span className="ml-1.5 text-sm font-normal text-lavender">/ year</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-lavender">5-Year Cumulative</p>
                    <p className="font-sans text-lg font-bold text-gold-soft tabular-nums">
                      {formatMoney(calcResult.fiveYear.total, calcResult.cur)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gold/20 pt-4 text-xs">
                  <div>
                    <p className="text-lavender">Est. Tax in {calcResult.shortName}</p>
                    <p className="mt-0.5 text-sm font-bold tabular-nums">
                      {formatMoney(calcResult.homeTotal, calcResult.cur)} (
                      {(calcResult.effHome * 100).toFixed(1)}%)
                    </p>
                  </div>
                  <div>
                    <p className="text-lavender">Est. Tax in UAE</p>
                    <p className="mt-0.5 text-sm font-bold tabular-nums text-gold-soft">
                      {formatMoney(calcResult.uaeTotal, calcResult.cur)} (
                      {(calcResult.effUae * 100).toFixed(1)}%)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-body">
                <ShieldCheck className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                <span>
                  Models 2026 home brackets, social security &amp; UAE Corporate Tax / Small Business Relief (AED 3M limit).
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/tax-calculator?c=${countryCode}&p=${persona}&i=${incomeStr || "150000"}`}
                  className="bg-gradient-gold inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:brightness-105"
                >
                  <span>Open Full Residency &amp; 5-Year Calculator</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <p className="mt-4 flex items-start gap-2 text-[0.72rem] leading-relaxed text-body">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  Informational estimate only, not formal tax advice. Actual tax liability depends on breaking home-country tax residency and your specific corporate structure.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
