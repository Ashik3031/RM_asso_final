"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
} from "lucide-react";
import { COMPANY } from "@/data/company";

export function SimpleContactForm() {
  const formId = useId();
  const startedAtRef = useRef(0);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (fullName.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your name." });
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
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
          phone: phone.trim(),
          serviceInterest: "General Contact Enquiry",
          message: message.trim(),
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
            "Unable to send your message right now. Please try WhatsApp or email us directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: "Thank you — your message has been received. Our Dubai team will reply shortly.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus({
        type: "error",
        text: "Network error sending your message. Please try again or chat with us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-plum-deep/75 p-6 shadow-2xl backdrop-blur-md md:p-8">
      <div className="mb-6 flex flex-col gap-1 border-b border-white/10 pb-5">
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white sm:text-[22px]">
          Send Us a Message
        </h3>
        <p className="text-[13.5px] text-lavender/85">
          Fill in the basics below and our Dubai office will get right back to
          you.
        </p>
      </div>

      {status && (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={`mb-5 flex items-start gap-3 rounded-xl border p-4 text-[13.5px] leading-[1.55] ${
            status.type === "success"
              ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-100"
              : "border-rose-400/40 bg-rose-500/15 text-rose-100"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-300"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-300"
              aria-hidden="true"
            />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {/* Honeypot */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
          className="hidden"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${formId}-name`}
              className="text-[12.5px] font-medium text-lavender/90"
            >
              Full Name <span className="text-gold-soft">*</span>
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-12 w-full rounded-xl border border-white/15 bg-plum-mid/60 px-4 text-[14px] text-white placeholder:text-lavender/45 transition-colors focus:border-gold focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={`${formId}-email`}
              className="text-[12.5px] font-medium text-lavender/90"
            >
              Email Address <span className="text-gold-soft">*</span>
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full rounded-xl border border-white/15 bg-plum-mid/60 px-4 text-[14px] text-white placeholder:text-lavender/45 transition-colors focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-phone`}
            className="text-[12.5px] font-medium text-lavender/90"
          >
            Phone or WhatsApp{" "}
            <span className="text-lavender/55">(Optional)</span>
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+971 50 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="h-12 w-full rounded-xl border border-white/15 bg-plum-mid/60 px-4 text-[14px] text-white placeholder:text-lavender/45 transition-colors focus:border-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-message`}
            className="text-[12.5px] font-medium text-lavender/90"
          >
            Message
          </label>
          <textarea
            id={`${formId}-message`}
            rows={4}
            placeholder="Tell us briefly how we can help..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full resize-none rounded-xl border border-white/15 bg-plum-mid/60 px-4 py-3 text-[14px] leading-relaxed text-white placeholder:text-lavender/45 transition-colors focus:border-gold focus:outline-none"
          />
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <a
            href={COMPANY.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-lavender/85 transition-colors hover:text-gold-soft"
          >
            <MessageSquare className="h-4 w-4 text-gold-soft" aria-hidden="true" />
            <span>Prefer WhatsApp?</span>
          </a>

          <button
            type="submit"
            disabled={submitting}
            className="bg-gradient-gold inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
