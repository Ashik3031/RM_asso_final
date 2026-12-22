"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  Copy,
  MessageSquare,
  ArrowRight,
  Check,
} from "lucide-react";
import {
  COUNTRIES,
  EXIT_INFO,
  FX_TO_AED_DEFAULT,
  PERSONAS,
  RATES_UPDATED,
  calculateUaeTax,
  formatMoney,
  type HomeStruct,
  type PeriodType,
  type PersonaId,
  type TaxCalculatorInput,
  type UaeMode,
} from "@/lib/tax-calculator";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

type OutputTab = "overview" | "residency" | "exit" | "fiveyear" | "assumptions";

export function TaxCalculatorClient() {
  const searchParams = useSearchParams();
  const initialCountry = (() => {
    const qc = searchParams.get("c");
    return qc && COUNTRIES[qc] ? qc : "uk";
  })();
  const initialPersona = (() => {
    const qp = searchParams.get("p") as PersonaId | null;
    return qp && PERSONAS[qp] ? qp : "owner";
  })();
  const initialIncome = (() => {
    const qi = searchParams.get("i");
    return qi && Number(qi) > 0 ? Math.round(Number(qi)) : 150000;
  })();
  const initialCur = (() => {
    const qcur = searchParams.get("cur");
    return qcur && FX_TO_AED_DEFAULT[qcur] ? qcur : "EUR";
  })();

  const [fxRates, setFxRates] = useState<Record<string, number>>(FX_TO_AED_DEFAULT);
  const [fxLive, setFxLive] = useState(false);
  const [activeTab, setActiveTab] = useState<OutputTab>("overview");
  const [copiedToast, setCopiedToast] = useState(false);

  const [countryCode, setCountryCode] = useState(initialCountry);
  const [customCurrency, setCustomCurrency] = useState(initialCur);
  const [persona, setPersona] = useState<PersonaId>(initialPersona);
  const [period, setPeriod] = useState<PeriodType>("year");
  const [income, setIncome] = useState(initialIncome);
  const [expenses, setExpenses] = useState(0);
  const [homeStruct, setHomeStruct] = useState<HomeStruct>("sole");
  const [uaeMode, setUaeMode] = useState<UaeMode>(
    initialPersona === "freelancer"
      ? "natural"
      : initialPersona === "owner"
      ? "company"
      : "personal"
  );
  const [qfzpSharePct, setQfzpSharePct] = useState(100);
  const [statePct, setStatePct] = useState(5);
  const [usCitizen, setUsCitizen] = useState(false);
  const [usHousingCost, setUsHousingCost] = useState(0);
  const [married, setMarried] = useState(false);
  const [kids, setKids] = useState(0);
  const [knowActualTax, setKnowActualTax] = useState(Boolean(COUNTRIES[initialCountry]?.custom));
  const [actualTax, setActualTax] = useState(0);

  const [divs, setDivs] = useState(0);
  const [gains, setGains] = useState(0);
  const [rent, setRent] = useState(0);
  const [rateDiv, setRateDiv] = useState(COUNTRIES[initialCountry].inv[0]);
  const [rateCgt, setRateCgt] = useState(COUNTRIES[initialCountry].inv[1]);
  const [rateRent, setRateRent] = useState(COUNTRIES[initialCountry].inv[2]);
  const [includeSocialSecurity, setIncludeSocialSecurity] = useState(true);

  const [uaeSpend, setUaeSpend] = useState(0);
  const [uaeRentAed, setUaeRentAed] = useState(0);
  const [deductConsumption, setDeductConsumption] = useState(false);

  const [exitGains, setExitGains] = useState(0);
  const [incomeGrowthPct, setIncomeGrowthPct] = useState(5);

  const [uaeDays, setUaeDays] = useState(200);
  const [homeDays, setHomeDays] = useState(45);
  const [hasUaeVisa, setHasUaeVisa] = useState(true);
  const [ukTies, setUkTies] = useState({
    family: false,
    accommodation: false,
    work: false,
    ninetyDay: false,
  });
  const [inCitizen, setInCitizen] = useState(true);
  const [inIncome15L, setInIncome15L] = useState(false);
  const [inHasTrc, setInHasTrc] = useState(true);

  // Fetch live exchange rates with clean timeout fallback
  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    fetch("https://open.er-api.com/v6/latest/AED", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((d) => {
        clearTimeout(timer);
        if (d?.rates) {
          const next = { ...FX_TO_AED_DEFAULT };
          for (const k of Object.keys(FX_TO_AED_DEFAULT)) {
            if (k !== "AED" && d.rates[k] > 0) next[k] = 1 / d.rates[k];
          }
          setFxRates(next);
          setFxLive(true);
        }
      })
      .catch(() => {
        clearTimeout(timer);
      });
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, []);

  const spec = COUNTRIES[countryCode] || COUNTRIES.uk;
  const isBiz = persona === "freelancer" || persona === "owner";

  const handleCountryChange = (nextCode: string) => {
    setCountryCode(nextCode);
    const nextSpec = COUNTRIES[nextCode] || COUNTRIES.uk;
    setRateDiv(nextSpec.inv[0]);
    setRateCgt(nextSpec.inv[1]);
    setRateRent(nextSpec.inv[2]);
    if (nextSpec.custom) setKnowActualTax(true);
  };

  const handlePersonaChange = (nextP: PersonaId) => {
    setPersona(nextP);
    if (nextP === "freelancer") setUaeMode("natural");
    else if (nextP === "owner") setUaeMode("company");
    else setUaeMode("personal");
  };

  const calcInput: TaxCalculatorInput = {
    countryCode,
    customCurrency,
    persona,
    period,
    income,
    expenses,
    homeStruct,
    uaeMode,
    qfzpSharePct,
    statePct,
    usCitizen,
    usHousingCost,
    married,
    kids,
    knowActualTax,
    actualTax,
    divs,
    gains,
    rent,
    rateDiv,
    rateCgt,
    rateRent,
    includeSocialSecurity,
    uaeSpend,
    uaeRentAed,
    deductConsumption,
    exitGains,
    incomeGrowthPct,
    uaeDays,
    homeDays,
    hasUaeVisa,
    ukTies,
    inCitizen,
    inIncome15L,
    inHasTrc,
  };

  const result = calculateUaeTax(calcInput, fxRates);

  const exitMeta = EXIT_INFO[countryCode] || EXIT_INFO.def;

  const whatsappHref = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
    `Hi RichMan Associate, I used your UAE Tax Savings Calculator.\nProfile: ${PERSONAS[persona].title}\nCurrent country: ${
      spec.custom ? "Other" : spec.name
    }${usCitizen && spec.us ? " (US citizen)" : ""}\nAnnual income: ${formatMoney(
      income * (period === "month" ? 12 : 1),
      result.cur
    )}\nEstimated saving: ${formatMoney(result.positiveSaving, result.cur)} per year\nResidency status: ${
      result.residency.label
    }\nI'd like to discuss relocating or incorporating in the UAE.`
  )}`;

  const handleCopyShareLink = async () => {
    const url = new URL(window.location.href);
    url.search = "";
    url.searchParams.set("c", countryCode);
    url.searchParams.set("p", persona);
    url.searchParams.set("i", String(Math.round(income * (period === "month" ? 12 : 1))));
    if (spec.custom) url.searchParams.set("cur", customCurrency);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 3500);
    } catch {}
  };

  const renderStatusIcon = (type: "ok" | "warn" | "bad" | "info") => {
    if (type === "ok") return <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />;
    if (type === "warn") return <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />;
    if (type === "bad") return <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />;
    return <Info className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />;
  };

  const barMax = Math.max(result.homeTotal, result.uaeTotal, 1);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* LEFT PANEL — INPUTS */}
      <div className="space-y-6 rounded-xl border border-soft-grey bg-white p-6 shadow-xs lg:col-span-5">
        <div>
          <span className="block text-xs font-bold uppercase tracking-[0.16em] text-cobalt">
            1. YOUR PROFILE
          </span>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {(Object.keys(PERSONAS) as PersonaId[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePersonaChange(p)}
                className={cn(
                  "rounded-lg border p-3 text-left transition-colors",
                  persona === p
                    ? "border-navy bg-navy text-white"
                    : "border-soft-grey bg-surface/60 text-ink hover:border-cobalt"
                )}
              >
                <span className="block font-sans text-xs font-bold sm:text-sm">
                  {PERSONAS[p].title}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block text-[0.7rem]",
                    persona === p ? "text-white/75" : "text-body"
                  )}
                >
                  {PERSONAS[p].subtitle}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Country & Currency */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className={!spec.custom ? "sm:col-span-2" : ""}>
            <label htmlFor="calc-country" className="mb-1.5 block text-xs font-semibold text-navy">
              Current Tax Residence
            </label>
            <select
              id="calc-country"
              value={countryCode}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="min-h-[46px] w-full rounded-md border border-soft-grey bg-surface/60 px-3 text-sm font-medium text-ink focus:border-cobalt focus:bg-white focus:outline-none"
            >
              {Object.values(COUNTRIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {spec.custom && (
            <div>
              <label htmlFor="calc-cur" className="mb-1.5 block text-xs font-semibold text-navy">
                Currency
              </label>
              <select
                id="calc-cur"
                value={customCurrency}
                onChange={(e) => setCustomCurrency(e.target.value)}
                className="min-h-[46px] w-full rounded-md border border-soft-grey bg-surface/60 px-3 text-sm font-medium text-ink focus:border-cobalt focus:bg-white focus:outline-none"
              >
                {Object.keys(FX_TO_AED_DEFAULT).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Period & Gross Income */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="calc-income" className="text-xs font-semibold text-navy">
              {PERSONAS[persona].label} ({result.cur})
            </label>
            <div className="inline-flex rounded border border-soft-grey bg-surface p-0.5 text-[0.7rem]">
              <button
                type="button"
                onClick={() => setPeriod("year")}
                className={cn(
                  "rounded px-2.5 py-1 font-semibold",
                  period === "year" ? "bg-navy text-white" : "text-body"
                )}
              >
                Per year
              </button>
              <button
                type="button"
                onClick={() => setPeriod("month")}
                className={cn(
                  "rounded px-2.5 py-1 font-semibold",
                  period === "month" ? "bg-navy text-white" : "text-body"
                )}
              >
                Per month
              </button>
            </div>
          </div>
          <input
            id="calc-income"
            type="number"
            min={0}
            value={income}
            onChange={(e) => setIncome(Math.max(0, Number(e.target.value) || 0))}
            className="min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 text-base font-bold text-ink tabular-nums focus:border-cobalt focus:bg-white focus:outline-none"
          />
          <p className="mt-1 text-xs text-body">{PERSONAS[persona].hint}</p>
        </div>

        {/* Business Expenses & UAE Structure */}
        {isBiz && (
          <div className="space-y-4 rounded-lg border border-soft-grey bg-surface/60 p-4">
            <div>
              <label htmlFor="calc-exp" className="mb-1 block text-xs font-semibold text-navy">
                Deductible Business Costs ({result.cur} / {period})
              </label>
              <input
                id="calc-exp"
                type="number"
                min={0}
                value={expenses}
                onChange={(e) => setExpenses(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[44px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm font-semibold tabular-nums"
              />
            </div>

            {persona === "owner" && (
              <div>
                <label htmlFor="calc-hs" className="mb-1 block text-xs font-semibold text-navy">
                  Home-Country Business Structure
                </label>
                <select
                  id="calc-hs"
                  value={homeStruct}
                  onChange={(e) => setHomeStruct(e.target.value as HomeStruct)}
                  className="min-h-[44px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm"
                >
                  <option value="sole">Sole trader / self-employed (income tax)</option>
                  <option value="company">Own company (corporation tax + dividends)</option>
                </select>
              </div>
            )}

            <div>
              <label htmlFor="calc-uae-mode" className="mb-1 block text-xs font-semibold text-navy">
                UAE Earning Structure
              </label>
              <select
                id="calc-uae-mode"
                value={uaeMode}
                onChange={(e) => setUaeMode(e.target.value as UaeMode)}
                className="min-h-[44px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm"
              >
                {persona === "freelancer" && (
                  <option value="natural">Freelance permit in my own name</option>
                )}
                <option value="company">Standard UAE company (Corporate Tax rules)</option>
                <option value="qfzp">Qualifying Free Zone company (0% on qualifying income)</option>
              </select>
            </div>

            {uaeMode === "qfzp" && (
              <div>
                <label htmlFor="calc-qshare" className="mb-1 block text-xs font-semibold text-navy">
                  Qualifying Free Zone Income Share (%)
                </label>
                <input
                  id="calc-qshare"
                  type="number"
                  min={0}
                  max={100}
                  value={qfzpSharePct}
                  onChange={(e) => setQfzpSharePct(Number(e.target.value) || 0)}
                  className="min-h-[44px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm tabular-nums"
                />
              </div>
            )}
          </div>
        )}

        {/* Country-specific toggles */}
        {spec.us && (
          <div className="space-y-3 rounded-lg border border-soft-grey bg-surface/60 p-4">
            <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
              <input
                type="checkbox"
                checked={usCitizen}
                onChange={(e) => setUsCitizen(e.target.checked)}
                className="h-4 w-4 accent-navy"
              />
              <span>I&apos;m a US citizen or green card holder</span>
            </label>
            <div>
              <label htmlFor="calc-state" className="mb-1 block text-xs font-semibold text-navy">
                State Income Tax (approx. %)
              </label>
              <input
                id="calc-state"
                type="number"
                min={0}
                max={15}
                value={statePct}
                onChange={(e) => setStatePct(Number(e.target.value) || 0)}
                className="min-h-[42px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm"
              />
            </div>
            {usCitizen && (
              <div>
                <label htmlFor="calc-housing" className="mb-1 block text-xs font-semibold text-navy">
                  Annual UAE Housing Cost (USD, optional)
                </label>
                <input
                  id="calc-housing"
                  type="number"
                  min={0}
                  value={usHousingCost}
                  onChange={(e) => setUsHousingCost(Number(e.target.value) || 0)}
                  className="min-h-[42px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm"
                />
              </div>
            )}
          </div>
        )}

        {spec.family && (
          <div className="space-y-3 rounded-lg border border-soft-grey bg-surface/60 p-4">
            <label className="flex items-center gap-2.5 text-sm font-medium text-ink">
              <input
                type="checkbox"
                checked={married}
                onChange={(e) => setMarried(e.target.checked)}
                className="h-4 w-4 accent-navy"
              />
              <span>Married / Civil Partnership (household income above)</span>
            </label>
            {countryCode === "fr" && (
              <div>
                <label htmlFor="calc-kids" className="mb-1 block text-xs font-semibold text-navy">
                  Dependent Children (French family quotient)
                </label>
                <input
                  id="calc-kids"
                  type="number"
                  min={0}
                  max={10}
                  value={kids}
                  onChange={(e) => setKids(Number(e.target.value) || 0)}
                  className="min-h-[42px] w-full rounded-md border border-soft-grey bg-white px-3 text-sm"
                />
              </div>
            )}
          </div>
        )}

        {/* Exact Tax Override + Social Security */}
        <div className="space-y-3 border-t border-soft-grey pt-4">
          <label className="flex items-center gap-2.5 text-xs font-medium text-ink">
            <input
              type="checkbox"
              checked={includeSocialSecurity}
              onChange={(e) => setIncludeSocialSecurity(e.target.checked)}
              className="h-4 w-4 accent-navy"
            />
            <span>Include employee social security / NI (approx.)</span>
          </label>
          <label className="flex items-center gap-2.5 text-xs font-medium text-ink">
            <input
              type="checkbox"
              checked={knowActualTax}
              disabled={spec.custom}
              onChange={(e) => setKnowActualTax(e.target.checked)}
              className="h-4 w-4 accent-navy"
            />
            <span>I know my exact home income tax — let me enter it</span>
          </label>
          {knowActualTax && (
            <div>
              <label htmlFor="calc-actual" className="mb-1 block text-xs font-semibold text-navy">
                Your Income Tax ({result.cur} / {period})
              </label>
              <input
                id="calc-actual"
                type="number"
                min={0}
                value={actualTax}
                onChange={(e) => setActualTax(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[44px] w-full rounded-md border border-soft-grey bg-surface/60 px-3 text-sm font-semibold"
              />
            </div>
          )}
        </div>

        {/* Collapsible Other Income & UAE Living Costs */}
        <details className="rounded-lg border border-soft-grey bg-surface/40 p-4">
          <summary className="cursor-pointer font-sans text-xs font-bold uppercase tracking-wider text-navy">
            Optional: Dividends, Capital Gains, Rental &amp; UAE Living VAT
          </summary>
          <div className="mt-4 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="calc-divs" className="mb-1 block font-semibold text-ink">
                  Dividends / Interest ({result.cur}/yr)
                </label>
                <input
                  id="calc-divs"
                  type="number"
                  min={0}
                  value={divs}
                  onChange={(e) => setDivs(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-rdiv" className="mb-1 block font-semibold text-ink">
                  Home Dividend Rate (%)
                </label>
                <input
                  id="calc-rdiv"
                  type="number"
                  min={0}
                  max={100}
                  value={rateDiv}
                  onChange={(e) => setRateDiv(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-gains" className="mb-1 block font-semibold text-ink">
                  Capital Gains ({result.cur}/yr)
                </label>
                <input
                  id="calc-gains"
                  type="number"
                  min={0}
                  value={gains}
                  onChange={(e) => setGains(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-rcgt" className="mb-1 block font-semibold text-ink">
                  Home Gains Rate (%)
                </label>
                <input
                  id="calc-rcgt"
                  type="number"
                  min={0}
                  max={100}
                  value={rateCgt}
                  onChange={(e) => setRateCgt(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-rent" className="mb-1 block font-semibold text-ink">
                  Home Rental Income ({result.cur}/yr)
                </label>
                <input
                  id="calc-rent"
                  type="number"
                  min={0}
                  value={rent}
                  onChange={(e) => setRent(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-rrent" className="mb-1 block font-semibold text-ink">
                  Home Rent Rate (%)
                </label>
                <input
                  id="calc-rrent"
                  type="number"
                  min={0}
                  max={100}
                  value={rateRent}
                  onChange={(e) => setRateRent(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-soft-grey pt-3">
              <div>
                <label htmlFor="calc-spend" className="mb-1 block font-semibold text-ink">
                  UAE Yearly Spend ({result.cur})
                </label>
                <input
                  id="calc-spend"
                  type="number"
                  min={0}
                  value={uaeSpend}
                  onChange={(e) => setUaeSpend(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
              <div>
                <label htmlFor="calc-rent-aed" className="mb-1 block font-semibold text-ink">
                  UAE Yearly Rent (AED)
                </label>
                <input
                  id="calc-rent-aed"
                  type="number"
                  min={0}
                  value={uaeRentAed}
                  onChange={(e) => setUaeRentAed(Number(e.target.value) || 0)}
                  className="min-h-[40px] w-full rounded border border-soft-grey bg-white px-2.5"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 font-medium text-ink">
              <input
                type="checkbox"
                checked={deductConsumption}
                onChange={(e) => setDeductConsumption(e.target.checked)}
                className="h-4 w-4 accent-navy"
              />
              <span>Deduct UAE 5% VAT &amp; Dubai 5% housing fee from saving</span>
            </label>
          </div>
        </details>
      </div>

      {/* RIGHT PANEL — LIVE RESULTS */}
      <div className="space-y-6 lg:col-span-7">
        {/* Headline Result Banner */}
        <div className="bg-gradient-purple-secondary rounded-xl border border-gold/25 p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                ESTIMATED ANNUAL TAX SAVING
              </p>
              <p className="mt-2 font-sans text-4xl font-bold tabular-nums text-white sm:text-5xl">
                {result.netSaving >= 0
                  ? formatMoney(result.positiveSaving, result.cur)
                  : "No saving"}
                {result.netSaving >= 0 && (
                  <span className="ml-2 text-lg font-normal text-lavender">/ year</span>
                )}
              </p>
              <p className="mt-2 text-sm text-lavender">
                {result.cur !== "AED" && result.netSaving >= 0
                  ? `≈ ${formatMoney(result.positiveSaving * result.fx, "AED")} / year · `
                  : ""}
                Effective rate: {(result.effHome * 100).toFixed(1)}% in {result.shortName} vs{" "}
                {(result.effUae * 100).toFixed(1)}% in the UAE
              </p>
            </div>

            <span
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-bold",
                result.residency.status === "green"
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                  : result.residency.status === "amber"
                  ? "bg-amber-500/20 text-amber-200 border border-amber-400/40"
                  : "bg-crimson/30 text-red-100 border border-red-400/40"
              )}
            >
              {result.residency.label}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-white/70">Tax in {result.shortName} / yr</p>
              <p className="mt-1 font-sans text-lg font-bold tabular-nums">
                {formatMoney(result.homeTotal, result.cur)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/70">Tax in UAE / yr</p>
              <p className="mt-1 font-sans text-lg font-bold tabular-nums text-gold-soft">
                {formatMoney(result.uaeTotal, result.cur)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/70">Extra per month</p>
              <p className="mt-1 font-sans text-lg font-bold tabular-nums">
                {formatMoney(result.netSaving / 12, result.cur)}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/70">5-Year Saving</p>
              <p className="mt-1 font-sans text-lg font-bold tabular-nums text-gold-soft">
                {formatMoney(result.fiveYear.total, result.cur)}
              </p>
            </div>
          </div>
        </div>

        {/* 5 Analysis Tabs */}
        <div className="rounded-xl border border-soft-grey bg-white p-6 shadow-xs">
          <div
            role="tablist"
            aria-label="Tax analysis views"
            className="flex flex-wrap gap-2 border-b border-soft-grey pb-4"
          >
            {(
              [
                ["overview", "Overview & Breakdown"],
                ["residency", "Residency Check"],
                ["exit", "Cost of Leaving"],
                ["fiveyear", "5-Year View"],
                ["assumptions", "Assumptions"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  activeTab === id
                    ? "bg-navy text-white"
                    : "bg-surface text-body hover:text-navy"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab 1: Overview */}
          {activeTab === "overview" && (
            <div className="mt-6 space-y-6">
              {/* Visual comparison bars */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-navy">
                    <span>{spec.custom ? "Your current country" : spec.name}</span>
                    <span className="tabular-nums">{formatMoney(result.homeTotal, result.cur)}</span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-purple transition-all"
                      style={{ width: `${Math.max((result.homeTotal / barMax) * 100, 2)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-navy">
                    <span>Living in the UAE</span>
                    <span className="tabular-nums">{formatMoney(result.uaeTotal, result.cur)}</span>
                  </div>
                  <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-cobalt transition-all"
                      style={{ width: `${Math.max((result.uaeTotal / barMax) * 100, result.uaeTotal > 0 ? 3 : 1)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Breakdown Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-soft-grey text-left text-xs uppercase tracking-wider text-body">
                      <th className="py-2.5 pr-4">Tax Item</th>
                      <th className="py-2.5 px-4 text-right">{result.shortName}</th>
                      <th className="py-2.5 pl-4 text-right">UAE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-soft-grey">
                    <tr>
                      <td className="py-3 pr-4 font-medium text-ink">
                        {result.homeCo
                          ? "Corporation tax + dividend tax"
                          : isBiz
                          ? "Home income tax on profit"
                          : "Home income tax"}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums">
                        {formatMoney(result.homeMain, result.cur)}
                      </td>
                      <td className="py-3 pl-4 text-right tabular-nums">—</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-ink">
                        {isBiz ? "UAE Corporate Tax" : "UAE personal income tax"}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums">—</td>
                      <td className="py-3 pl-4 text-right tabular-nums">
                        {formatMoney(result.uaeMain, result.cur)}
                      </td>
                    </tr>
                    {result.homeSS > 0 && (
                      <tr>
                        <td className="py-3 pr-4 font-medium text-ink">
                          Employee social security / NI (approx.)
                        </td>
                        <td className="py-3 px-4 text-right tabular-nums">
                          {formatMoney(result.homeSS, result.cur)}
                        </td>
                        <td className="py-3 pl-4 text-right tabular-nums">—</td>
                      </tr>
                    )}
                    {result.uaeUS > 0 && (
                      <tr>
                        <td className="py-3 pr-4 font-medium text-ink">
                          US tax still payable while in UAE
                        </td>
                        <td className="py-3 px-4 text-right tabular-nums">—</td>
                        <td className="py-3 pl-4 text-right tabular-nums">
                          {formatMoney(result.uaeUS, result.cur)}
                        </td>
                      </tr>
                    )}
                    {(result.homeInv > 0 || result.uaeInv > 0) && (
                      <tr>
                        <td className="py-3 pr-4 font-medium text-ink">
                          Dividends, capital gains &amp; home rental
                        </td>
                        <td className="py-3 px-4 text-right tabular-nums">
                          {formatMoney(result.homeInv, result.cur)}
                        </td>
                        <td className="py-3 pl-4 text-right tabular-nums">
                          {formatMoney(result.uaeInv, result.cur)}
                        </td>
                      </tr>
                    )}
                    <tr className="bg-surface font-bold text-navy">
                      <td className="py-3 pr-4">Total Estimated Annual Tax</td>
                      <td className="py-3 px-4 text-right tabular-nums">
                        {formatMoney(result.homeTotal, result.cur)}
                      </td>
                      <td className="py-3 pl-4 text-right tabular-nums text-cobalt">
                        {formatMoney(result.uaeTotal, result.cur)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Compare UAE Structures for Business */}
              {isBiz && result.modes && (
                <div className="rounded-lg border border-soft-grey bg-surface p-4">
                  <h3 className="font-heading text-sm font-bold text-navy">
                    Compare UAE Business Tax Structures
                  </h3>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {Object.entries(result.modes).map(([key, info]) => (
                      <div
                        key={key}
                        className={cn(
                          "rounded border p-3 text-xs",
                          uaeMode === key
                            ? "border-cobalt bg-white"
                            : "border-soft-grey bg-white/60"
                        )}
                      >
                        <p className="font-bold text-navy capitalize">
                          {key === "natural"
                            ? "Freelance Permit"
                            : key === "qfzp"
                            ? "Qualifying Free Zone"
                            : "Standard UAE Company"}
                        </p>
                        <p className="mt-1 font-heading text-base font-semibold text-cobalt tabular-nums">
                          {formatMoney(info.tax / result.fx, result.cur)} / yr
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Residency Check */}
          {activeTab === "residency" && (
            <div className="mt-6 space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-uae-days" className="mb-1 block text-xs font-semibold text-navy">
                    Days per year in the UAE
                  </label>
                  <input
                    id="res-uae-days"
                    type="number"
                    min={0}
                    max={365}
                    value={uaeDays}
                    onChange={(e) => setUaeDays(Number(e.target.value) || 0)}
                    className="min-h-[42px] w-full rounded-md border border-soft-grey px-3 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label htmlFor="res-home-days" className="mb-1 block text-xs font-semibold text-navy">
                    Days per year in {result.shortName}
                  </label>
                  <input
                    id="res-home-days"
                    type="number"
                    min={0}
                    max={365}
                    value={homeDays}
                    onChange={(e) => setHomeDays(Number(e.target.value) || 0)}
                    className="min-h-[42px] w-full rounded-md border border-soft-grey px-3 text-sm font-semibold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-ink">
                <input
                  type="checkbox"
                  checked={hasUaeVisa}
                  onChange={(e) => setHasUaeVisa(e.target.checked)}
                  className="h-4 w-4 accent-navy"
                />
                <span>I will hold a UAE residence visa and maintain a UAE home or company</span>
              </label>

              {countryCode === "uk" && (
                <div className="rounded-lg border border-soft-grey bg-surface p-4 space-y-2 text-xs">
                  <p className="font-bold text-navy">UK Statutory Residence Test Ties (Leaver)</p>
                  {(
                    [
                      ["family", "Family tie: UK-resident spouse/partner or minor child"],
                      ["accommodation", "Accommodation tie: UK home available 91+ days and used"],
                      ["work", "Work tie: working in the UK 40+ days/year"],
                      ["ninetyDay", "90-day tie: spent >90 UK days in either of prior 2 tax years"],
                    ] as const
                  ).map(([k, txt]) => (
                    <label key={k} className="flex items-center gap-2 text-ink">
                      <input
                        type="checkbox"
                        checked={ukTies[k]}
                        onChange={(e) => setUkTies((prev) => ({ ...prev, [k]: e.target.checked }))}
                        className="h-4 w-4 accent-navy"
                      />
                      <span>{txt}</span>
                    </label>
                  ))}
                </div>
              )}

              {countryCode === "in" && (
                <div className="rounded-lg border border-soft-grey bg-surface p-4 space-y-2 text-xs">
                  <p className="font-bold text-navy">India Residency Flags</p>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={inCitizen}
                      onChange={(e) => setInCitizen(e.target.checked)}
                      className="h-4 w-4 accent-navy"
                    />
                    <span>Indian citizen or person of Indian origin</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={inIncome15L}
                      onChange={(e) => setInIncome15L(e.target.checked)}
                      className="h-4 w-4 accent-navy"
                    />
                    <span>Indian-source income exceeds ₹15 lakh/year</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={inHasTrc}
                      onChange={(e) => setInHasTrc(e.target.checked)}
                      className="h-4 w-4 accent-navy"
                    />
                    <span>Will obtain a UAE Tax Residency Certificate (TRC)</span>
                  </label>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-soft-grey p-4">
                  <h3 className="font-heading text-sm font-bold text-navy">UAE Residency Test</h3>
                  <ul className="mt-3 space-y-2.5 text-xs text-ink">
                    {result.residency.uae.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        {renderStatusIcon(item.type)}
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-soft-grey p-4">
                  <h3 className="font-heading text-sm font-bold text-navy">
                    {result.shortName} Exit Residency Test
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-xs text-ink">
                    {result.residency.home.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        {renderStatusIcon(item.type)}
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Cost of Leaving */}
          {activeTab === "exit" && (
            <div className="mt-6 space-y-5">
              {exitMeta.amt && (
                <div>
                  <label htmlFor="calc-exit-gains" className="mb-1.5 block text-xs font-semibold text-navy">
                    Unrealised Capital Gains on Shares / Investments ({result.cur})
                  </label>
                  <input
                    id="calc-exit-gains"
                    type="number"
                    min={0}
                    value={exitGains}
                    onChange={(e) => setExitGains(Math.max(0, Number(e.target.value) || 0))}
                    className="min-h-[44px] w-full rounded-md border border-soft-grey px-3 text-sm font-semibold"
                  />
                  {exitGains > 0 && (
                    <div className="mt-3 rounded-lg border border-gold/50 bg-surface p-4">
                      <p className="text-xs font-semibold text-cobalt">
                        Estimated One-Off Exit Tax (Upper Bound)
                      </p>
                      <p className="mt-1 font-heading text-2xl font-semibold text-navy">
                        {formatMoney(result.exitCost, result.cur)}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-lg border border-soft-grey bg-surface/60 p-5">
                <h3 className="font-heading text-sm font-bold text-navy">
                  Departure &amp; Exit-Tax Considerations for {result.shortName}
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-body">
                  {exitMeta.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Tab 4: 5-Year View */}
          {activeTab === "fiveyear" && (
            <div className="mt-6 space-y-5">
              <div className="max-w-xs">
                <label htmlFor="calc-growth" className="mb-1.5 block text-xs font-semibold text-navy">
                  Expected Annual Income Growth (%)
                </label>
                <input
                  id="calc-growth"
                  type="number"
                  min={-20}
                  max={50}
                  value={incomeGrowthPct}
                  onChange={(e) => setIncomeGrowthPct(Number(e.target.value) || 0)}
                  className="min-h-[42px] w-full rounded-md border border-soft-grey px-3 text-sm font-semibold"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-soft-grey text-left text-xs uppercase tracking-wider text-body">
                      <th className="py-2">Year</th>
                      <th className="py-2 text-right">Tax at Home</th>
                      <th className="py-2 text-right">Tax in UAE</th>
                      <th className="py-2 text-right">Annual Saving</th>
                      <th className="py-2 text-right">Cumulative</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-soft-grey">
                    {result.fiveYear.rows.map((r) => (
                      <tr key={r.y}>
                        <td className="py-2.5 font-semibold text-navy">Year {r.y}</td>
                        <td className="py-2.5 text-right tabular-nums">
                          {formatMoney(r.home, result.cur)}
                        </td>
                        <td className="py-2.5 text-right tabular-nums">
                          {formatMoney(r.uae, result.cur)}
                        </td>
                        <td className="py-2.5 text-right tabular-nums font-medium text-cobalt">
                          {formatMoney(r.net, result.cur)}
                        </td>
                        <td className="py-2.5 text-right tabular-nums font-bold text-navy">
                          {formatMoney(r.cum, result.cur)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 5: Assumptions */}
          {activeTab === "assumptions" && (
            <div className="mt-6 space-y-3">
              <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-body">
                {result.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
                <li>
                  {result.cur !== "AED"
                    ? `Converted at ${fxLive ? "live" : "indicative"} rate: 1 ${result.cur} = ${result.fx.toFixed(4)} AED.`
                    : "All figures in AED."}
                </li>
                <li>Tax tables reviewed: {RATES_UPDATED}.</li>
              </ul>
            </div>
          )}

          {/* Action Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-soft-grey pt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple"
            >
              <MessageSquare className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Get Free Relocation Plan on WhatsApp</span>
            </a>

            <Link
              href="/contact?intent=consultation&service=Corporate+Tax+%26+VAT+Compliance"
              className="bg-gradient-gold inline-flex min-h-[46px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-ink transition-all hover:brightness-105"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-soft-grey px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-cobalt"
            >
              {copiedToast ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  <span>Copy Shareable Result</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-5 text-[0.75rem] leading-relaxed text-body">
            <strong>Disclaimer:</strong> Indicative estimate only based on {RATES_UPDATED} tax tables for standard resident profiles. Savings depend on legitimately terminating home-country tax residency and complying with UAE Corporate Tax registration and substance requirements. This tool does not constitute formal legal or tax advice.
          </p>
        </div>
      </div>
    </div>
  );
}
