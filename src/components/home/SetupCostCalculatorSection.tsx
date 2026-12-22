"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Info,
  Layers,
  Loader2,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { COMPANY } from "@/data/company";

type JurisdictionKey = "freezone" | "mainland" | "offshore";
type WorkspaceKey = "flexi" | "office" | "agent";
type TimelineKey = "Immediate (This Month)" | "Within 1–3 Months" | "Exploring Options";

const JURISDICTION_OPTIONS: {
  key: JurisdictionKey;
  label: string;
  optionLabel: string;
  tagline: string;
  baseCost: number;
  timeline: string;
  icon: typeof Layers;
}[] = [
    {
      key: "freezone",
      label: "Free Zone",
      optionLabel: "Dubai Free Zone",
      tagline: "100% ownership · Fast setup",
      baseCost: 12500,
      timeline: "3–5 working days",
      icon: Layers,
    },
    {
      key: "mainland",
      label: "Mainland",
      optionLabel: "Dubai Mainland (DET)",
      tagline: "Trade anywhere in UAE",
      baseCost: 25999,
      timeline: "7–15 working days",
      icon: Building2,
    },
    {
      key: "offshore",
      label: "Offshore",
      optionLabel: "Dubai Offshore",
      tagline: "Asset & IP holding",
      baseCost: 8000,
      timeline: "2–7 working days",
      icon: ShieldCheck,
    },
  ];

const ACTIVITY_OPTIONS = [
  { value: "Consultancy", label: "IT & Consultancy" },
  { value: "E-Commerce", label: "E-Commerce" },
  { value: "General Trading", label: "General Trading" },
  { value: "Real Estate", label: "Real Estate" },
  { value: "Media & Marketing", label: "Media & Marketing" },
  { value: "Holding & Investment", label: "Holding / Investment" },
] as const;

const TIMELINE_OPTIONS: TimelineKey[] = [
  "Immediate (This Month)",
  "Within 1–3 Months",
  "Exploring Options",
];

const DIAL_CODES = [
  "+971",
  "+91",
  "+44",
  "+1",
  "+966",
  "+974",
  "+965",
  "+65",
  "+49",
] as const;

export function SetupCostCalculatorSection() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [unlocked, setUnlocked] = useState(false);

  // Level 1: Business Scope
  const [jurisdiction, setJurisdiction] =
    useState<JurisdictionKey>("freezone");
  const [activity, setActivity] = useState<string>("Consultancy");

  // Level 2: Team, Workspace & Timeline
  const [shareholders, setShareholders] = useState<number>(1);
  const [visas, setVisas] = useState<number>(1);
  const [workspace, setWorkspace] = useState<WorkspaceKey>("flexi");
  const [timeline, setTimeline] = useState<TimelineKey>(
    "Immediate (This Month)"
  );

  // Level 3: Contact Lead Capture
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState<string>("+971");
  const [phone, setPhone] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
    const onSelectJurisdiction = (event: Event) => {
      const custom = event as CustomEvent<JurisdictionKey>;
      if (
        custom.detail === "freezone" ||
        custom.detail === "mainland" ||
        custom.detail === "offshore"
      ) {
        setJurisdiction(custom.detail);
        if (custom.detail === "offshore") {
          setVisas(0);
          setWorkspace("agent");
        } else if (custom.detail === "mainland") {
          setWorkspace("office");
        } else {
          setWorkspace("flexi");
        }
        setStep(1);
      }
    };
    window.addEventListener("rma:select-jurisdiction", onSelectJurisdiction);
    return () =>
      window.removeEventListener(
        "rma:select-jurisdiction",
        onSelectJurisdiction
      );
  }, []);

  const selectedMeta = useMemo(
    () =>
      JURISDICTION_OPTIONS.find((j) => j.key === jurisdiction) ??
      JURISDICTION_OPTIONS[0],
    [jurisdiction]
  );

  const effectiveVisas = jurisdiction === "offshore" ? 0 : visas;
  const effectiveWorkspace: WorkspaceKey =
    jurisdiction === "offshore" ? "agent" : workspace;

  const breakdown = useMemo(() => {
    const licenseBase = selectedMeta.baseCost;
    const visaCost = jurisdiction === "offshore" ? 0 : effectiveVisas * 3500;
    const shareholderExtra = shareholders > 1 ? (shareholders - 1) * 1500 : 0;
    const workspaceCost =
      jurisdiction === "offshore"
        ? 0
        : effectiveWorkspace === "office"
          ? 7500
          : 0;

    const total = licenseBase + visaCost + shareholderExtra + workspaceCost;
    const rangeHigh = Math.round((total * 1.14) / 100) * 100;

    const workspaceLabel =
      effectiveWorkspace === "agent"
        ? "Registered Agent"
        : effectiveWorkspace === "office"
          ? "Dedicated Office (Ejari)"
          : "Flexi-Desk Facility";

    const summary =
      `${selectedMeta.label} · ${activity} · ${shareholders} ` +
      `${shareholders === 1 ? "Shareholder" : "Shareholders"} · ${effectiveVisas} ` +
      `${effectiveVisas === 1 ? "Visa" : "Visas"}`;

    return {
      licenseBase,
      visaCost,
      shareholderExtra,
      workspaceCost,
      workspaceLabel,
      total,
      rangeHigh,
      summary,
    };
  }, [
    selectedMeta,
    jurisdiction,
    activity,
    shareholders,
    effectiveVisas,
    effectiveWorkspace,
  ]);

  const handleJurisdictionChange = (next: JurisdictionKey) => {
    setJurisdiction(next);
    if (next === "offshore") {
      setVisas(0);
      setWorkspace("agent");
    } else if (next === "mainland") {
      if (workspace === "agent") setWorkspace("office");
    } else {
      if (workspace === "agent") setWorkspace("flexi");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your full name, work email, and WhatsApp / phone number to unlock your breakdown.",
      });
      return;
    }

    setSubmitting(true);
    const trimmedPhone = phone.trim();
    const formattedPhone = trimmedPhone.startsWith("+")
      ? trimmedPhone
      : `${dialCode} ${trimmedPhone}`;

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          serviceInterest: `${selectedMeta.optionLabel} — ${activity}`,
          jurisdiction: selectedMeta.optionLabel,
          visasRequired: `${effectiveVisas} Visa(s)`,
          timeline,
          message: `3-Step Cost Calculator Lead | Total Estimate: AED ${breakdown.total.toLocaleString("en-US")} | ${breakdown.summary} | Workspace: ${breakdown.workspaceLabel} | Timeline: ${timeline}`,
          companyWebsite,
          formStartedAt: startedAtRef.current || Date.now() - 3000,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Unable to submit your estimate request. Please verify your details.",
        });
      } else {
        setUnlocked(true);
        setStatus({
          type: "success",
          text: "Your itemized Dubai setup estimate is now unlocked! Our senior advisor will also share official authority fee sheets shortly.",
        });
        startedAtRef.current = Date.now();
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error sending your request. Please try again or reach us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
    `Hello RichMan Associate, I just calculated my Dubai setup cost:\n• Jurisdiction: ${selectedMeta.optionLabel}\n• Activity: ${activity}\n• Shareholders: ${shareholders}\n• Visas: ${effectiveVisas}\n• Workspace: ${breakdown.workspaceLabel}\n• Timeline: ${timeline}\n• Estimated Total: AED ${breakdown.total.toLocaleString("en-US")}\nPlease send me the exact official fee sheet.`
  )}`;

  const progressWidth = unlocked
    ? "100%"
    : `${step === 5 ? 95 : step * 20}%`;

  return (
    <section id="calculator" className="bg-fluted-luxury py-24 text-white">
      <div className="rma-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Title & Glowing Live Estimate Card */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-col gap-2">
            {/* <div className="flex items-center gap-4">
              <span className="h-px w-16 bg-gold-soft/60" aria-hidden="true" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                30-Second Cost Estimator
              </span>
            </div> */}
            <h2 className="text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-white md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
              Calculate Your
              <br />
              Business Setup Cost
            </h2>
            <p className="max-w-md text-pretty text-[15px] leading-[24px] text-lavender/90">
              Answer a few quick questions to get a tailored Dubai setup
              estimate with licensing, visa, and workspace costs.
            </p>
          </div>

          {/* High-Conversion Hook Card (Reveals exact AED breakdown only after Step 3 submit) */}
          <div
            aria-live="polite"
            className="bg-gradient-plum-section flex flex-col gap-5 rounded-2xl border border-gold/50 p-7 text-white shadow-2xl sm:p-8"
          >
            {unlocked ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold leading-[18px] text-gold-soft">
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Your Unlocked Setup Estimate</span>
                    </span>
                    <span className="text-[32px] font-semibold leading-[38px] tracking-[-0.6px] text-gold-soft tabular-nums md:text-[46px] md:leading-[52px]">
                      AED {breakdown.total.toLocaleString("en-US")}
                    </span>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-plum-deep/75">
                    <Calculator
                      className="h-5 w-5 text-gold-soft"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <p className="text-balance text-[13px] leading-[20px] text-lavender/90">
                  {breakdown.summary}
                </p>

                <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-plum-deep/60 p-4 text-[13px]">
                  <div className="flex items-center justify-between text-lavender/90">
                    <span>{selectedMeta.label} Trade License</span>
                    <span className="font-semibold text-white tabular-nums">
                      AED {breakdown.licenseBase.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lavender/90">
                    <span>Residence Visas ({effectiveVisas})</span>
                    <span className="font-semibold text-white tabular-nums">
                      AED {breakdown.visaCost.toLocaleString("en-US")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-lavender/90">
                    <span>Workspace ({breakdown.workspaceLabel})</span>
                    <span className="font-semibold text-white tabular-nums">
                      {breakdown.workspaceCost > 0
                        ? `AED ${breakdown.workspaceCost.toLocaleString("en-US")}`
                        : "Included"}
                    </span>
                  </div>
                  {breakdown.shareholderExtra > 0 && (
                    <div className="flex items-center justify-between text-lavender/90">
                      <span>Additional Shareholders ({shareholders - 1})</span>
                      <span className="font-semibold text-white tabular-nums">
                        AED {breakdown.shareholderExtra.toLocaleString("en-US")}
                      </span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.3px] text-white sm:text-[26px] sm:leading-[32px]">
                    Avoid Overpaying Up to{" "}
                    <span className="text-gold-soft">35%</span> on Your Dubai
                    Setup
                  </h3>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-plum-deep/75">
                    <Calculator
                      className="h-5 w-5 text-gold-soft"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <p className="text-pretty text-[14px] leading-[22px] text-lavender/85">
                  Compare 65+ UAE Free Zones and DET Mainland options across
                  visas, workspace, and authority fees in a few quick steps.
                </p>

                {/* Minimal 3-Column Trust Strip */}
                <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-white/10 bg-plum-deep/60 p-4 text-center">
                  <div className="flex flex-col gap-0.5 border-r border-white/10 pr-2">
                    <span className="text-[18px] font-semibold text-gold-soft tabular-nums">
                      30 Sec
                    </span>
                    <span className="text-[11.5px] text-lavender/80">
                      Quick Steps
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 border-r border-white/10 px-1">
                    <span className="text-[18px] font-semibold text-white tabular-nums">
                      65+ Zones
                    </span>
                    <span className="text-[11.5px] text-lavender/80">
                      Compared
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 pl-1">
                    <span className="text-[18px] font-semibold text-gold-soft tabular-nums">
                      5.0 ★
                    </span>
                    <span className="text-[11.5px] text-lavender/80">
                      Google Rated
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Dark Frosted Glass 5-Step Micro-Wizard */}
        <div className="rounded-2xl border border-white/15 bg-plum-deep/75 p-6 shadow-2xl backdrop-blur-md md:p-8 lg:col-span-7">
          {/* Minimal Progress Bar Only */}
          <div className="mb-6 flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px] font-medium text-lavender/75">
              <span>Quick Setup Estimator</span>
              <span className="tabular-nums text-gold-soft">
                Step {step} of 5
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="bg-gradient-gold h-full rounded-full transition-all duration-300"
                style={{ width: progressWidth }}
              />
            </div>
          </div>

          {/* STEP 1: Single Question — Jurisdiction */}
          {step === 1 && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[18px] font-semibold leading-[24px] text-white sm:text-[20px]">
                  Where would you like to establish your company?
                </h3>
                <p className="mt-1 text-[13px] text-lavender/80">
                  Pick the Dubai structure that best fits how and where you plan
                  to trade.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {JURISDICTION_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = jurisdiction === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleJurisdictionChange(opt.key)}
                      className={`relative flex cursor-pointer flex-col items-start gap-2.5 rounded-xl border p-5 text-left transition-all duration-200 ${active
                          ? "border-gold bg-plum-mid/95 shadow-[0_0_24px_rgba(195,160,82,0.18)]"
                          : "border-white/15 bg-plum-mid/45 hover:border-gold/40 hover:bg-plum-mid/70"
                        }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-xl ${active
                              ? "bg-gold text-plum-deep"
                              : "bg-white/10 text-gold-soft"
                            }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        {active && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-plum-deep">
                            <Check
                              className="h-3 w-3"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-col gap-0.5">
                        <span className="text-[16px] font-semibold text-white">
                          {opt.label}
                        </span>
                        <span className="text-[12.5px] text-lavender/80">
                          {opt.tagline}
                        </span>
                      </div>
                      <span className="mt-1 text-[12px] font-semibold text-gold-soft">
                        {opt.timeline}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:brightness-105"
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Single Question — Business Activity */}
          {step === 2 && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[18px] font-semibold leading-[24px] text-white sm:text-[20px]">
                  What is your primary business activity?
                </h3>
                <p className="mt-1 text-[13px] text-lavender/80">
                  Activity type determines your exact license category and
                  eligible UAE zones.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ACTIVITY_OPTIONS.map((opt) => {
                  const active = activity === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActivity(opt.value)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left text-[14px] font-medium transition-all duration-200 ${active
                          ? "border-gold bg-gold/15 text-gold-soft"
                          : "border-white/15 bg-plum-mid/50 text-lavender/90 hover:border-white/30 hover:text-white"
                        }`}
                    >
                      <span>{opt.label}</span>
                      {active && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-plum-deep">
                          <Check
                            className="h-3 w-3"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-lavender transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:brightness-105"
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Two Quick Counters — Shareholders & Visas */}
          {step === 3 && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[18px] font-semibold leading-[24px] text-white sm:text-[20px]">
                  How many shareholders &amp; UAE visas do you need?
                </h3>
                <p className="mt-1 text-[13px] text-lavender/80">
                  Adjust both counts to size your license quota accurately.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-3 rounded-xl border border-white/15 bg-plum-mid/55 p-5">
                  <span className="text-[13.5px] font-semibold text-white">
                    Number of Shareholders
                  </span>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-label="Decrease shareholders"
                      disabled={shareholders <= 1}
                      onClick={() => setShareholders((n) => Math.max(1, n - 1))}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-plum-deep/80 text-white transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-[26px] font-semibold text-gold-soft tabular-nums">
                      {shareholders}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase shareholders"
                      disabled={shareholders >= 6}
                      onClick={() => setShareholders((n) => Math.min(6, n + 1))}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-plum-deep/80 text-white transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-white/15 bg-plum-mid/55 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-white">
                      UAE Residence Visas
                    </span>
                    {jurisdiction === "offshore" && (
                      <span className="text-[11px] font-medium text-lavender/70">
                        N/A Offshore
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-label="Decrease visas"
                      disabled={
                        jurisdiction === "offshore" || effectiveVisas <= 0
                      }
                      onClick={() => setVisas((n) => Math.max(0, n - 1))}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-plum-deep/80 text-white transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-[26px] font-semibold text-gold-soft tabular-nums">
                      {effectiveVisas}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase visas"
                      disabled={
                        jurisdiction === "offshore" || effectiveVisas >= 10
                      }
                      onClick={() => setVisas((n) => Math.min(10, n + 1))}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-plum-deep/80 text-white transition-colors hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-lavender transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:brightness-105"
                >
                  <span>Next Question</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Two Quick Pickers — Workspace & Timeline */}
          {step === 4 && (
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-[18px] font-semibold leading-[24px] text-white sm:text-[20px]">
                  Office setup &amp; target launch timeline?
                </h3>
                <p className="mt-1 text-[13px] text-lavender/80">
                  Almost done — just two final preferences to calculate your
                  exact fee breakdown.
                </p>
              </div>

              <div>
                <p className="mb-2.5 text-[13px] font-semibold text-white">
                  Workspace Preference
                </p>
                {jurisdiction === "offshore" ? (
                  <div className="rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 text-[13px] text-gold-soft">
                    Registered Agent Address Included — No physical office
                    required for Offshore entities.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        key: "flexi" as WorkspaceKey,
                        title: "Flexi-Desk / Shared Office",
                        sub: "Cost-effective · Included in package",
                      },
                      {
                        key: "office" as WorkspaceKey,
                        title: "Dedicated Office (Ejari)",
                        sub: "Private suite · Higher visa quota",
                      },
                    ].map((opt) => {
                      const active = effectiveWorkspace === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWorkspace(opt.key)}
                          className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border px-4 py-3.5 text-left transition-all ${active
                              ? "border-gold bg-gold/15 text-white"
                              : "border-white/15 bg-plum-mid/50 text-lavender/90 hover:border-white/30"
                            }`}
                        >
                          <span className="text-[14px] font-semibold text-white">
                            {opt.title}
                          </span>
                          <span className="text-[12px] text-lavender/80">
                            {opt.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <p className="mb-2.5 text-[13px] font-semibold text-white">
                  When do you plan to launch?
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTimeline(opt)}
                        className={`cursor-pointer rounded-xl border px-3 py-3 text-center text-[12.5px] font-medium transition-all ${active
                            ? "border-gold bg-gold/15 text-gold-soft"
                            : "border-white/15 bg-plum-mid/50 text-lavender/85 hover:border-white/30 hover:text-white"
                          }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-lavender transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:brightness-105"
                >
                  <span>Calculate My Cost</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Lead Capture to Unlock Itemized Breakdown */}
          {step === 5 && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="visually-hidden"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />

              {/* Recap Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/30 bg-plum-mid/65 px-4 py-3 text-[12.5px]">
                <span className="text-lavender/90">
                  <strong className="text-white">{selectedMeta.label}</strong> ·{" "}
                  {activity} · {shareholders} SH · {effectiveVisas}{" "}
                  {effectiveVisas === 1 ? "Visa" : "Visas"}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="cursor-pointer font-semibold text-gold-soft hover:underline"
                >
                  Edit selections
                </button>
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-[18px] font-semibold text-white">
                  Where should we send your itemized Dubai cost breakdown?
                </h3>
                <p className="text-[13px] text-lavender/80">
                  Enter your details to immediately reveal line-by-line
                  authority fees and receive your custom setup plan.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold leading-[18px] text-white">
                    Full Name
                  </span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-white/15 bg-plum-mid/80 px-4 py-3 text-[15px] leading-[24px] text-white placeholder:text-lavender/65 focus:border-gold focus:ring-2 focus:ring-gold/25 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold leading-[18px] text-white">
                    Work Email
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 h-4 w-4 text-lavender/80"
                    />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="w-full rounded-lg border border-white/15 bg-plum-mid/80 py-3 pr-4 pl-11 text-[15px] leading-[24px] text-white placeholder:text-lavender/65 focus:border-gold focus:ring-2 focus:ring-gold/25 focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="calc-phone-input"
                  className="text-[13px] font-semibold leading-[18px] text-white"
                >
                  Phone / WhatsApp
                </label>
                <div className="flex gap-2.5">
                  <select
                    aria-label="Country dial code"
                    value={dialCode}
                    onChange={(e) => setDialCode(e.target.value)}
                    className="w-24 shrink-0 rounded-lg border border-white/15 bg-plum-mid/80 px-2.5 py-3 text-[14px] font-semibold text-gold-soft focus:border-gold focus:ring-2 focus:ring-gold/25 focus:outline-none"
                  >
                    {DIAL_CODES.map((code) => (
                      <option
                        key={code}
                        value={code}
                        className="bg-plum-deep text-white"
                      >
                        {code}
                      </option>
                    ))}
                  </select>
                  <input
                    id="calc-phone-input"
                    type="tel"
                    required
                    autoComplete="tel-national"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="50 000 0000"
                    className="min-w-0 flex-1 rounded-lg border border-white/15 bg-plum-mid/80 px-4 py-3 text-[15px] leading-[24px] text-white placeholder:text-lavender/65 focus:border-gold focus:ring-2 focus:ring-gold/25 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-[13px] font-semibold text-lavender transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold leading-[20px] tracking-[0.2px] text-plum-deep transition-all duration-200 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Unlocking Quote...</span>
                    </>
                  ) : (
                    <>
                      <span>Unlock Exact Setup Quote</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>

              <p className="inline-flex items-center gap-2 text-[12px] text-lavender/75">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-lavender/75"
                  aria-hidden="true"
                />
                <span>100% confidential. No hidden charges or spam.</span>
              </p>

              {status && (
                <div
                  role={status.type === "error" ? "alert" : "status"}
                  className={
                    status.type === "success"
                      ? "flex flex-col gap-3 rounded-xl border border-gold/45 bg-plum-mid/90 p-4"
                      : "flex items-center gap-2.5 rounded-xl border border-red-400/50 bg-red-950/60 p-4"
                  }
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === "success" ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-gold-soft"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
                        aria-hidden="true"
                      />
                    )}
                    <p className="text-[13px] leading-[20px] text-white">
                      {status.text}
                    </p>
                  </div>

                  {status.type === "success" && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/45 bg-plum-deep/80 px-4 py-2 text-[12.5px] font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-plum-deep"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Receive Official Fee Sheet on WhatsApp</span>
                    </a>
                  )}
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
