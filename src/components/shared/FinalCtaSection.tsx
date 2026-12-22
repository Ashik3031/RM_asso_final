"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertCircle, ChevronDown, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

interface FinalCtaSectionProps {
  heading?: string;
  description?: string;
}

const SERVICE_OPTIONS = [
  "Company Formation (Mainland / Free Zone / Offshore)",
  "Accounting, Bookkeeping & Auditing",
  "UAE Corporate Tax & VAT Services",
  "Corporate Bank Account Opening",
  "UAE Golden Visa & Residency",
  "Trademark Registration & Compliance",
  "General Business Advisory",
] as const;

const DIAL_CODES = [
  ["AE", "+971"], ["IN", "+91"], ["SA", "+966"], ["QA", "+974"], ["OM", "+968"],
  ["KW", "+965"], ["BH", "+973"], ["PK", "+92"], ["GB", "+44"], ["US", "+1"],
];

const COUNTRIES = [
  "United Arab Emirates", "India", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain",
  "Pakistan", "United Kingdom", "United States", "Other",
];

const CHANNELS = [
  { label: "Call us", value: COMPANY.phone, href: COMPANY.phoneHref, icon: Phone, external: false },
  { label: "WhatsApp", value: "Advisory Desk", href: COMPANY.whatsappHref, icon: MessageCircle, external: true },
  { label: "Email", value: COMPANY.email, href: COMPANY.emailHref, icon: Mail, external: false },
];

// text-base on mobile stops iOS from zooming into focused fields
const FIELD =
  "h-[46px] w-full rounded-[10px] border border-soft-grey bg-white px-4 text-base font-medium text-ink placeholder:text-ink/80 focus:border-cobalt focus:outline-none focus:ring-4 focus:ring-cobalt/10 sm:text-sm";

function Chevron() {
  return <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink" />;
}

export function FinalCtaSection({
  heading = "Your next chapter in the UAE starts here.",
}: FinalCtaSectionProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dialCode, setDialCode] = useState("+971");
  const [phone, setPhone] = useState("");
  const [serviceInterest, setServiceInterest] = useState("");
  const [message, setMessage] = useState("");
  const [residence, setResidence] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (fullName.trim().length < 2 || !email.trim() || phone.trim().length < 7) {
      setFeedback({ type: "error", text: "Please enter your name, email address, and a valid phone or WhatsApp number." });
      return;
    }

    // Country is sent inside the message, so your API doesn't need to change
    const note = [message.trim(), residence && `Country of residence: ${residence}`].filter(Boolean).join("\n");
    const number = phone.trim();

    setSubmitting(true);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: number.startsWith("+") ? number : `${dialCode} ${number}`,
          serviceInterest: serviceInterest || SERVICE_OPTIONS[0],
          message: note || undefined,
          companyWebsite,
          formStartedAt: startedAtRef.current || Date.now() - 3000,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({ type: "error", text: data.error || "Unable to submit your enquiry right now. Please try again." });
      } else {
        setFeedback({ type: "success", text: "Thank you. Your enquiry has been received by our Dubai advisory team—we will respond within one business day." });
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setResidence("");
        startedAtRef.current = Date.now();
      }
    } catch {
      setFeedback({ type: "error", text: "Network error sending your request. Please try again or reach us via WhatsApp." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative isolate overflow-hidden border-t border-soft-grey bg-[#faf7f2] text-navy">
      <Image src="/images/aerial-view.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-center" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#faf7f2]/95 via-[#faf7f2]/60 to-[#faf7f2]/25" />

      <div className="rma-container grid grid-cols-1 gap-10 pb-10 lg:grid-cols-2 lg:gap-12 lg:py-12">
        {/* Heading at the top, contact links at the bottom, picture in between */}
        <div className="flex flex-col pt-16 lg:pt-8">
          <p className="text-base font-medium uppercase">Contact us</p>
          <h2 className="mt-3 max-w-[560px] font-heading text-3xl font-normal leading-tight tracking-tight sm:text-4xl lg:text-[2.625rem]">
            {heading}
          </h2>

          <div className="mt-16 lg:mt-auto lg:pt-32">
            <ul className="max-w-[460px] divide-y divide-navy/10 border-y border-navy/10">
              {CHANNELS.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-4 py-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cobalt"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/80 text-cobalt transition-colors group-hover:bg-navy group-hover:text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-body">{label}</span>
                      <span className="block break-words text-sm font-medium">{value}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-navy/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/contact?intent=consultation" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold underline decoration-gold decoration-2 underline-offset-[6px] hover:text-cobalt">
              Open full consultation booking
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Frosted form panel, flush with the top of the section */}
        <div className="w-full max-w-[540px] self-center rounded-xl border border-white/70 bg-white/35 px-5 py-7 lg:justify-self-end backdrop-blur-xl sm:px-7">
          <h3 className="font-heading text-2xl font-normal leading-snug tracking-tight">
            Request a consultation
            <span className="block">We reply within 1 business day.</span>
          </h3>

          <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            {/* Honeypot */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="visually-hidden"
              value={companyWebsite} onChange={(e) => setCompanyWebsite(e.target.value)} />

            <input type="text" required autoComplete="name" aria-label="Full name" placeholder="Enter Your Full Name"
              value={fullName} onChange={(e) => setFullName(e.target.value)} className={FIELD} />

            <div className="flex gap-3">
              <div className="relative w-[116px] shrink-0">
                <select aria-label="Country code" value={dialCode} onChange={(e) => setDialCode(e.target.value)} className={cn(FIELD, "appearance-none pl-3 pr-7")}>
                  {DIAL_CODES.map(([iso, code]) => (
                    <option key={iso} value={code}>{iso} {code}</option>
                  ))}
                </select>
                <Chevron />
              </div>
              <input type="tel" required autoComplete="tel-national" aria-label="Phone or WhatsApp number" placeholder="Enter Phone Number"
                value={phone} onChange={(e) => setPhone(e.target.value)} className={cn(FIELD, "min-w-0 flex-1")} />
            </div>

            <input type="email" required autoComplete="email" aria-label="Email address" placeholder="Enter Email Address"
              value={email} onChange={(e) => setEmail(e.target.value)} className={FIELD} />

            <input type="text" aria-label="Business activity or brief note" placeholder="Enter Business Activity"
              value={message} onChange={(e) => setMessage(e.target.value)} className={FIELD} />

            <div className="relative">
              <select required aria-label="Service needed" value={serviceInterest} onChange={(e) => setServiceInterest(e.target.value)} className={cn(FIELD, "appearance-none truncate pr-10")}>
                <option value="" disabled>Service Needed</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <Chevron />
            </div>

            <div className="relative">
              <select aria-label="Current country of residence" value={residence} onChange={(e) => setResidence(e.target.value)} className={cn(FIELD, "appearance-none pr-10")}>
                <option value="">Current Country of Residence</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <Chevron />
            </div>

            <label className="flex items-start gap-2.5 text-xs leading-[18px] text-ink">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-navy" />
              <span>
                I confirm that I have read and understood the{" "}
                <Link href="/terms" className="underline">Terms</Link> and{" "}
                <Link href="/privacy-policy" className="underline">Privacy Policy</Link> and consent to the processing of my personal data.
              </span>
            </label>

            {feedback && (
              <div
                role={feedback.type === "error" ? "alert" : "status"}
                className={cn(
                  "flex items-start gap-2.5 rounded-lg border p-3.5 text-sm",
                  feedback.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-crimson/30 bg-red-50 text-red-950"
                )}
              >
                {feedback.type === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> : <AlertCircle className="h-4 w-4 shrink-0 text-crimson" />}
                <span>{feedback.text}</span>
              </div>
            )}

            <button type="submit" disabled={submitting} className="group inline-flex h-[42px] items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-white transition hover:bg-purple disabled:opacity-70">
              {submitting ? "Sending request..." : "Request consultation"}
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}