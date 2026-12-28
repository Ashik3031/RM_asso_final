"use client";

import React, { useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, MessageSquare } from "lucide-react";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please include a valid phone or WhatsApp number (with country code)."),
  serviceInterest: z.string().min(1, "Please select the service you need."),
  jurisdiction: z.string().optional(),
  visasRequired: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().max(2000).optional(),
  companyWebsite: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface ConsultationFormProps {
  defaultService?: string;
  compact?: boolean;
  heading?: string;
  subtitle?: string;
}

const SERVICE_OPTIONS = [
  "Mainland Company Formation",
  "Freezone Company Formation",
  "Offshore Company Formation",
  "Accounting & Bookkeeping Package",
  "Corporate Tax & VAT Compliance",
  "Auditing Services",
  "AML Compliance",
  "Crypto Trading License",
  "Bank Account Opening Assistance",
  "Trademark Registration",
  "UAE Golden Visa",
  "General Business Advisory",
];

export function ConsultationForm({
  defaultService = "Freezone Company Formation",
  compact = false,
  heading = "Book a Corporate Consultation",
  subtitle = "Share your business objectives and receive a structured advisory response from our Dubai specialists.",
}: ConsultationFormProps) {
  const formId = useId();
  const startedAtRef = useRef<number>(Date.now());
  const [submitResult, setSubmitResult] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      serviceInterest: defaultService,
      jurisdiction: "Unsure — Recommend Best Option",
      visasRequired: "1–2 Visas",
      timeline: "Within 2 Weeks",
      message: "",
      companyWebsite: "",
    },
  });

  const selectedService = watch("serviceInterest");
  const fullNameVal = watch("fullName");

  async function onSubmit(values: FormValues) {
    setSubmitResult(null);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formStartedAt: startedAtRef.current,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitResult({
          type: "error",
          text:
            data.error ||
            "Unable to submit your request. Please contact us via WhatsApp or info@richmanassociate.ae.",
        });
        return;
      }
      setSubmitResult({
        type: "success",
        text: data.message,
      });
      reset();
      startedAtRef.current = Date.now();
    } catch {
      setSubmitResult({
        type: "error",
        text: "Network error while sending your enquiry. Please try again or reach us directly on WhatsApp.",
      });
    }
  }

  const whatsappPrefill = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
    `Hello RichMan Associate, my name is ${fullNameVal || "[Name]"} and I would like to discuss ${selectedService}.`
  )}`;

  return (
    <div className="rounded-[24px] border border-border-soft bg-white p-6 shadow-[0_12px_38px_rgba(25,5,31,0.06)] sm:p-8 lg:p-9">
      <div className="mb-6">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
          Complimentary Advisory
        </p>
        <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-plum sm:text-[28px]">
          {heading}
        </h2>
        <p className="mt-2 text-[14.5px] leading-[1.65] text-body">{subtitle}</p>
      </div>

      {/* Live region for submission feedback */}
      <div aria-live="polite" className="mb-4">
        {submitResult && (
          <div
            role={submitResult.type === "error" ? "alert" : "status"}
            className={cn(
              "flex items-start gap-3 rounded-lg border p-4 text-sm",
              submitResult.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                : "border-crimson/30 bg-red-50 text-red-950"
            )}
          >
            {submitResult.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crimson" aria-hidden="true" />
            )}
            <div>
              <p className="font-medium">{submitResult.text}</p>
              {submitResult.type === "success" && (
                <a
                  href={whatsappPrefill}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt underline underline-offset-2 hover:text-navy"
                >
                  <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Need an immediate response? Message us on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${formId}-website`}>Company Website</label>
          <input
            id={`${formId}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("companyWebsite")}
          />
        </div>

        <div className={cn("grid gap-5", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Full Name <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              aria-invalid={errors.fullName ? "true" : "false"}
              aria-describedby={errors.fullName ? `${formId}-name-err` : undefined}
              placeholder="e.g. Tariq Al Mansoori"
              {...register("fullName")}
              className="rma-input min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink transition-colors placeholder:text-body/55 focus:border-cobalt focus:bg-white focus:outline-none"
            />
            {errors.fullName && (
              <p id={`${formId}-name-err`} className="mt-1.5 text-xs font-medium text-crimson">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-email`}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Email Address <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? `${formId}-email-err` : undefined}
              placeholder="name@company.com"
              {...register("email")}
              className="rma-input min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink transition-colors placeholder:text-body/55 focus:border-cobalt focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p id={`${formId}-email-err`} className="mt-1.5 text-xs font-medium text-crimson">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className={cn("grid gap-5", compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Phone / WhatsApp Number <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              required
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
              placeholder="+971 50 000 0000"
              {...register("phone")}
              className="rma-input min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink transition-colors placeholder:text-body/55 focus:border-cobalt focus:bg-white focus:outline-none"
            />
            {errors.phone && (
              <p id={`${formId}-phone-err`} className="mt-1.5 text-xs font-medium text-crimson">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-service`}
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Primary Service Needed <span className="text-crimson" aria-hidden="true">*</span>
            </label>
            <select
              id={`${formId}-service`}
              aria-invalid={errors.serviceInterest ? "true" : "false"}
              {...register("serviceInterest")}
              className="rma-input min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink transition-colors focus:border-cobalt focus:bg-white focus:outline-none"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!compact && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label
                htmlFor={`${formId}-jurisdiction`}
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Preferred Jurisdiction
              </label>
              <select
                id={`${formId}-jurisdiction`}
                {...register("jurisdiction")}
                className="min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink focus:border-cobalt focus:bg-white focus:outline-none"
              >
                <option value="Unsure — Recommend Best Option">Unsure — Recommend Best</option>
                <option value="Dubai Mainland (DET)">Dubai Mainland (DET)</option>
                <option value="UAE Free Zone">UAE Free Zone</option>
                <option value="RAK Innovation City Free Zone">RAK Innovation City</option>
                <option value="UAE Offshore (JAFZA / RAK ICC)">UAE Offshore</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${formId}-visas`}
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                UAE Visas Needed
              </label>
              <select
                id={`${formId}-visas`}
                {...register("visasRequired")}
                className="min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink focus:border-cobalt focus:bg-white focus:outline-none"
              >
                <option value="0 Visas (License Only)">0 Visas (License Only)</option>
                <option value="1–2 Visas">1–2 Visas</option>
                <option value="3–5 Visas">3–5 Visas</option>
                <option value="6+ Visas">6+ Visas</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${formId}-timeline`}
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Target Timeline
              </label>
              <select
                id={`${formId}-timeline`}
                {...register("timeline")}
                className="min-h-[48px] w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink focus:border-cobalt focus:bg-white focus:outline-none"
              >
                <option value="Immediately">Immediately</option>
                <option value="Within 2 Weeks">Within 2 Weeks</option>
                <option value="Within 1 Month">Within 1 Month</option>
                <option value="Exploring Options">Exploring Options</option>
              </select>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor={`${formId}-message`}
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Business Activity or Questions (Optional)
          </label>
          <textarea
            id={`${formId}-message`}
            rows={compact ? 3 : 4}
            placeholder="Briefly describe your business activity, target market, or accounting/tax questions..."
            {...register("message")}
            className="w-full rounded-md border border-soft-grey bg-surface/60 px-3.5 py-2.5 text-base text-ink transition-colors placeholder:text-body/55 focus:border-cobalt focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-gold group inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[14.5px] font-semibold text-plum-deep shadow-[0_10px_26px_rgba(25,5,31,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <span>Request Free Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </>
            )}
          </button>

          <a
            href={whatsappPrefill}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-border-soft bg-surface-warm px-6 py-3 text-[14px] font-semibold text-plum transition-colors hover:border-gold hover:bg-white hover:text-gold-dark"
          >
            <MessageSquare className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <p className="text-xs text-body">
          Strictly confidential. Zero hidden charges or obligation. We respond within one UAE business day.
        </p>
      </form>
    </div>
  );
}
