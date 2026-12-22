"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  IdCard,
  KeyRound,
  Landmark,
  Loader2,
  Lock,
  Star,
  X,
} from "lucide-react";

const STORAGE_KEY = "rma_offer_popup_dismissed";
const DELAY_MS = 30_000;

const TIMELINE_OPTIONS = [
  "Immediately (This Month)",
  "Within 1–3 Months",
  "Within 3–6 Months",
  "Just Exploring",
] as const;

const LANGUAGE_OPTIONS = [
  "English",
  "Arabic",
  "Hindi / Urdu",
  "Russian",
  "French",
  "Other",
] as const;

const DIAL_CODES = [
  { code: "+971", label: "AE +971" },
  { code: "+91", label: "IN +91" },
  { code: "+44", label: "GB +44" },
  { code: "+1", label: "US +1" },
  { code: "+966", label: "SA +966" },
  { code: "+974", label: "QA +974" },
  { code: "+965", label: "KW +965" },
  { code: "+92", label: "PK +92" },
] as const;

const BENEFITS = [
  {
    icon: KeyRound,
    title: "100% Foreign Ownership",
    sub: "Keep full equity with no local sponsor",
  },
  {
    icon: IdCard,
    title: "UAE Business & Residence Visa",
    sub: "Fast-track Emirates ID & medical support",
  },
  {
    icon: Building2,
    title: "Private / Virtual Office Setup",
    sub: "Ejari & Free Zone workspace options",
  },
  {
    icon: Landmark,
    title: "Corporate Banking Assistance",
    sub: "Guided Tier-1 UAE bank account onboarding",
  },
] as const;

const FIELD_CLASS =
  "h-[44px] w-full rounded-xl border border-border-soft bg-surface-warm/75 px-3.5 text-[14px] text-plum placeholder:text-body/60 transition-colors focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/20";

export function OfferConsultationPopup() {
  const [open, setOpen] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("");
  const [language, setLanguage] = useState("English");
  const [businessIdea, setBusinessIdea] = useState("");
  const [dialCode, setDialCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const openedAtRef = useRef(0);

  // Open 30 seconds after website load (once per browser session)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in restricted modes
    }

    const timer = window.setTimeout(() => {
      openedAtRef.current = Date.now();
      setOpen(true);
    }, DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  // Escape key & body scroll lock
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePopup();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (
      !fullName.trim() ||
      !email.trim() ||
      !timeline ||
      !businessIdea.trim() ||
      !phone.trim()
    ) {
      setFeedback({
        type: "error",
        text: "Please complete all required fields to request your offer.",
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
          serviceInterest: `Dubai Setup Offer — ${businessIdea.trim()}`,
          timeline,
          message: `Timed Offer Popup Lead | Business: ${businessIdea.trim()} | Preferred Language: ${language} | Start Timeline: ${timeline}`,
          companyWebsite,
          formStartedAt: openedAtRef.current || Date.now() - 3000,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Unable to submit your request right now. Please verify your details.",
        });
      } else {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Ignore storage access errors
        }
        setFeedback({
          type: "success",
          text: "Thank you — our Dubai advisor will reach out within 15 minutes with your official 2026 fee breakdown.",
        });
        setFullName("");
        setEmail("");
        setTimeline("");
        setBusinessIdea("");
        setPhone("");
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error sending your request. Please try again or call +971 52 193 4887.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rma-offer-popup-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
      className="rma-home-theme fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-[#09040E]/75 p-4 backdrop-blur-md"
    >
      <div className="relative my-auto grid w-full max-w-[900px] grid-cols-1 overflow-hidden rounded-[24px] border border-white/15 bg-white shadow-[0_36px_100px_rgba(10,3,16,0.6)] md:grid-cols-12">
        {/* Left Visual Showcase Panel with Vivid Dubai Twilight Skyline */}
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-plum-deep p-7 text-white sm:p-8 md:col-span-5">
          {/* Vivid Burj Khalifa Twilight Background Image */}
          <Image
            src="/images/hero-burj-twilight.jpg"
            alt="Downtown Dubai twilight skyline featuring the Burj Khalifa"
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="pointer-events-none object-cover object-center"
          />
          {/* Balanced Plum Editorial Vignette so Skyline Glows at Top & Copy Pops Below */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14031C]/50 via-[#14031C]/78 to-[#14031C]/96"
          />

          <div className="relative z-10 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-plum-deep/65 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft backdrop-blur-sm">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold-soft"
                  aria-hidden="true"
                />
                Limited Offer
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <Star
                  className="h-3 w-3 fill-gold-soft text-gold-soft"
                  aria-hidden="true"
                />
                5.0 Google
              </span>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lavender/90">
                Start Your
              </p>
              <h2
                id="rma-offer-popup-title"
                className="mt-1 text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[34px]"
              >
                Business in <span className="text-gold-soft">Dubai</span>
              </h2>
            </div>

            {/* Frosted Starting Offer Highlight Card */}
            <div className="rounded-2xl border border-gold/40 bg-plum-deep/70 p-4 backdrop-blur-md">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-lavender/85">
                All-Inclusive Starting From
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[34px] font-semibold leading-none tracking-[-0.02em] text-gold-soft tabular-nums">
                  AED 4,999
                </span>
                <span className="text-[12px] text-lavender/80">
                  / 100% Ownership
                </span>
              </div>
            </div>

            {/* Detailed Value Points */}
            <ul className="flex flex-col gap-3">
              {BENEFITS.map(({ icon: Icon, title, sub }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-plum-deep/65 text-gold-soft backdrop-blur-sm">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[13.5px] font-semibold leading-[18px] text-white">
                      {title}
                    </span>
                    <span className="text-[11.5px] leading-[16px] text-lavender/80">
                      {sub}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Trust Strip */}
          <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/15 pt-4 text-[11.5px] font-medium text-lavender/90">
            <span>3–5 Days License</span>
            <span className="h-1 w-1 rounded-full bg-gold-soft/70" aria-hidden="true" />
            <span>65+ UAE Zones</span>
            <span className="h-1 w-1 rounded-full bg-gold-soft/70" aria-hidden="true" />
            <span>Free Advisory</span>
          </div>
        </div>

        {/* Right Clean White Lead Form Panel */}
        <div className="relative flex flex-col justify-between bg-white p-6 sm:p-8 md:col-span-7">
          {/* Header + Close Button */}
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Free Consultation &amp; Fee Sheet
              </span>
              <h3 className="mt-1 text-[23px] font-semibold leading-[28px] tracking-[-0.02em] text-plum sm:text-[26px]">
                Get the Offer Now
              </h3>
              <p className="mt-1 text-[13.5px] leading-[20px] text-body">
                Tell us your plan and our Dubai specialist will share your exact
                setup roadmap and fee sheet.
              </p>
            </div>
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close offer popup"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-soft bg-surface-warm text-plum/75 transition-colors hover:border-plum/30 hover:bg-white hover:text-plum"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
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

            {/* Name & Email */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-plum">
                  Full Name <span className="text-gold-dark">*</span>
                </span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className={FIELD_CLASS}
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-plum">
                  Work Email <span className="text-gold-dark">*</span>
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={FIELD_CLASS}
                />
              </label>
            </div>

            {/* Timeline & Language */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-plum">
                  When do you want to start?{" "}
                  <span className="text-gold-dark">*</span>
                </span>
                <div className="relative">
                  <select
                    required
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className={`${FIELD_CLASS} appearance-none pr-9`}
                  >
                    <option value="" disabled>
                      Select timeline
                    </option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-body"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold text-plum">
                  Preferred Language
                </span>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className={`${FIELD_CLASS} appearance-none pr-9`}
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-body"
                  />
                </div>
              </label>
            </div>

            {/* Business Idea */}
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-plum">
                Which business do you want to start?{" "}
                <span className="text-gold-dark">*</span>
              </span>
              <input
                type="text"
                required
                value={businessIdea}
                onChange={(e) => setBusinessIdea(e.target.value)}
                placeholder="e.g. Consultancy, E-Commerce, General Trading, Real Estate..."
                className={FIELD_CLASS}
              />
            </label>

            {/* Phone Number */}
            <div className="flex flex-col gap-1">
              <label
                htmlFor="popup-phone"
                className="text-[12px] font-semibold text-plum"
              >
                Phone / WhatsApp{" "}
                <span className="font-normal text-body">(The call is free)</span>
              </label>
              <div className="flex gap-2">
                <div className="relative w-[108px] shrink-0">
                  <select
                    aria-label="Country code"
                    value={dialCode}
                    onChange={(e) => setDialCode(e.target.value)}
                    className={`${FIELD_CLASS} appearance-none pr-7 pl-2.5 text-[13px] font-medium`}
                  >
                    {DIAL_CODES.map((d) => (
                      <option key={d.code} value={d.code}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-body"
                  />
                </div>
                <input
                  id="popup-phone"
                  type="tel"
                  required
                  autoComplete="tel-national"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone or WhatsApp number"
                  className={`${FIELD_CLASS} min-w-0 flex-1`}
                />
              </div>
            </div>

            {/* Prominent Primary Gold CTA */}
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-gold mt-1 inline-flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 text-[14.5px] font-semibold text-plum-deep shadow-[0_12px_28px_rgba(195,160,82,0.35)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Preparing Your Offer...</span>
                </>
              ) : (
                <>
                  <span>Book Free Consultation &amp; Get Offer</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>

            {feedback && (
              <div
                role={feedback.type === "error" ? "alert" : "status"}
                className={`flex items-start gap-2 rounded-xl border p-3 text-[12.5px] leading-[18px] ${
                  feedback.type === "success"
                    ? "border-gold/45 bg-[#FBF4E4] text-plum"
                    : "border-red-200 bg-red-50 text-red-900"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                    aria-hidden="true"
                  />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <p className="flex items-start gap-1.5 pt-0.5 text-[11px] leading-[16px] text-body/75">
              <Lock
                className="mt-0.5 h-3 w-3 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <span>
                100% confidential. RichMan Associate is a licensed private
                corporate advisory firm in Dubai, UAE — not a government agency.
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
