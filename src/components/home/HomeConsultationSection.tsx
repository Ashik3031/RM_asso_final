"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, Loader2, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

const TOPIC_LABELS: Record<string, string> = {
  freezone: "Free Zone Company Formation",
  mainland: "Mainland Business Setup",
  offshore: "Offshore & Holding Structure",
  tax: "Accounting, VAT & Corporate Tax",
  visa: "Golden Visa & Corporate Banking",
};

const FIELD_CLASS =
  "w-full rounded-xl border border-white/25 bg-white/12 px-4 py-3 text-[14px] leading-[20px] text-white placeholder:text-white/75 backdrop-blur-sm transition-colors focus:border-gold focus:bg-white/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";

export function HomeConsultationSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!fullName.trim() || !email.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter your full name and work email.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          serviceInterest:
            TOPIC_LABELS[topic] || "Dubai Business Setup Consultation",
          companyWebsite,
          formStartedAt: startedAtRef.current || Date.now() - 3000,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Unable to submit your inquiry right now. Please try again.",
        });
      } else {
        setFeedback({
          type: "success",
          text: "Thank you — our Dubai advisory team has received your inquiry and will reach out shortly.",
        });
        setFullName("");
        setEmail("");
        setPhone("");
        setTopic("");
        startedAtRef.current = Date.now();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error sending your inquiry. Please call us or reach out on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="consultation"
      className="relative overflow-hidden bg-plum-deep py-24 text-white lg:py-28"
    >
      {/* Clean Full-Bleed Background Photograph (No Dark Overlay) */}
      <Image
        src="/images/consultation-dubai-bg.jpg"
        alt="Executive business setup consultation overlooking the Dubai skyline"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="rma-container relative z-10 flex flex-col gap-10">
        {/* Minimal Editorial Header */}
        <div className="flex max-w-xl flex-col gap-2.5">
          <span className="h-px w-16 bg-gold-soft/80" aria-hidden="true" />
          <h2 className="text-balance text-[28px] font-semibold leading-tight tracking-[-0.02em] text-white [text-shadow:0_4px_24px_rgba(12,5,18,0.65)] sm:text-[38px] md:text-[46px] md:leading-[52px]">
            Ready to Establish
            <br />
            Your Business in <span className="text-gold-soft">Dubai?</span>
          </h2>
          <p className="text-pretty text-[15px] leading-[24px] text-white/95 [text-shadow:0_2px_14px_rgba(12,5,18,0.75)] md:text-[17px] md:leading-[26px]">
            Speak with our business setup experts and get a clear, tailored plan
            for your goals.
          </p>
        </div>

        {/* Minimal Frosted Glass Consultation Form */}
        <div className="mx-auto w-full max-w-[560px] rounded-2xl border border-white/25 bg-[#16081D]/55 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-7">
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

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="consult-name" className="sr-only">
                  Full name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className={FIELD_CLASS}
                />
              </div>
              <div>
                <label htmlFor="consult-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="consult-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email"
                  className={FIELD_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor="consult-phone" className="sr-only">
                  Phone or WhatsApp
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp"
                  className={FIELD_CLASS}
                />
              </div>
              <div className="relative">
                <label htmlFor="consult-topic" className="sr-only">
                  How can we help you?
                </label>
                <select
                  id="consult-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`${FIELD_CLASS} appearance-none pr-10`}
                >
                  <option value="" className="bg-plum-deep text-white">
                    How can we help?
                  </option>
                  <option value="freezone" className="bg-plum-deep text-white">
                    Free Zone Formation
                  </option>
                  <option value="mainland" className="bg-plum-deep text-white">
                    Mainland Setup
                  </option>
                  <option value="offshore" className="bg-plum-deep text-white">
                    Offshore Structure
                  </option>
                  <option value="tax" className="bg-plum-deep text-white">
                    Accounting &amp; Tax
                  </option>
                  <option value="visa" className="bg-plum-deep text-white">
                    Golden Visa &amp; Banking
                  </option>
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-white/75"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1.5">
              <button
                type="submit"
                disabled={submitting}
                className="bg-gradient-gold inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold leading-[18px] text-plum-deep transition-all hover:brightness-105 disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Request a Consultation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold leading-[20px] text-white tabular-nums transition-colors hover:text-gold-soft"
              >
                <Phone
                  className="h-3.5 w-3.5 text-gold-soft"
                  aria-hidden="true"
                />
                <span>{COMPANY.phone}</span>
              </a>
            </div>

            {feedback && (
              <p
                role={feedback.type === "error" ? "alert" : "status"}
                className={
                  feedback.type === "success"
                    ? "rounded-xl border border-gold/40 bg-gold/15 px-3.5 py-2.5 text-[13px] leading-[20px] text-gold-soft"
                    : "rounded-xl border border-red-400/45 bg-red-950/60 px-3.5 py-2.5 text-[13px] leading-[20px] text-red-200"
                }
              >
                {feedback.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
