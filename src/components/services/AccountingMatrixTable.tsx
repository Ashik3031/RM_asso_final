"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Minus, ArrowRight } from "lucide-react";
import {
  ACCOUNTING_FEATURE_MATRIX,
  ACCOUNTING_PACKAGES,
  ACCOUNTING_PRICING_NOTE,
  ONE_TIME_ACCOUNTING_SERVICES,
} from "@/data/accounting";
import { cn } from "@/lib/utils";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export function AccountingMatrixTable() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="space-y-12">
      {/* Header + Billing Toggle */}
      <FormationReveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Accounting &amp; Tax Packages
          </span>
          <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
            Full Package Comparison
          </h2>
          <p className="mt-2 text-[15px] leading-[1.65] text-body">
            Stay compliant month by month, with no backlog to clean up at
            year-end. Pay yearly and receive 1 month free.
          </p>
        </div>

        <div
          role="group"
          aria-label="Accounting billing period"
          className="inline-flex w-fit rounded-full border border-border-soft bg-white p-1 shadow-xs"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
            className={cn(
              "min-h-[40px] cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200",
              billing === "monthly"
                ? "bg-plum text-white shadow-xs"
                : "text-body hover:text-plum"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            aria-pressed={billing === "annual"}
            className={cn(
              "min-h-[40px] cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200",
              billing === "annual"
                ? "bg-plum text-white shadow-xs"
                : "text-body hover:text-plum"
            )}
          >
            Yearly (1 Month Free)
          </button>
        </div>
      </FormationReveal>

      {/* Responsive Comparison Table */}
      <FormationReveal delay={0.08}>
        <div className="overflow-x-auto rounded-[24px] border border-border-soft bg-white shadow-[0_12px_38px_rgba(25,5,31,0.05)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-border-soft bg-surface-warm">
                <th
                  scope="col"
                  className="w-[37%] p-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-plum"
                >
                  Package Features
                </th>
                {ACCOUNTING_PACKAGES.map((pkg) => {
                  const price =
                    billing === "monthly"
                      ? pkg.monthlyPriceAed
                      : pkg.annualPriceAed;
                  return (
                    <th
                      key={pkg.id}
                      scope="col"
                      className={cn(
                        "w-[21%] p-6 align-top",
                        pkg.popular &&
                          "bg-gradient-plum-section text-white"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "text-[16px] font-semibold",
                            pkg.popular ? "text-white" : "text-plum"
                          )}
                        >
                          {pkg.name}
                        </span>
                        {pkg.popular && (
                          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-plum-deep">
                            Popular
                          </span>
                        )}
                      </div>
                      <p
                        className={cn(
                          "mt-2.5 text-[22px] font-semibold tabular-nums",
                          pkg.popular ? "text-gold-soft" : "text-gold-dark"
                        )}
                      >
                        AED {price.toLocaleString("en-US")}
                        <span className="ml-1 text-[12px] font-normal opacity-80">
                          {billing === "monthly" ? "/mo" : "/yr"}
                        </span>
                      </p>
                      <p
                        className={cn(
                          "mt-1.5 text-[12px] font-normal leading-snug",
                          pkg.popular ? "text-lavender" : "text-body"
                        )}
                      >
                        {pkg.whoIsThisFor}
                      </p>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft">
              {ACCOUNTING_FEATURE_MATRIX.map((row) => (
                <tr
                  key={row.feature}
                  className="transition-colors hover:bg-surface-warm/50"
                >
                  <th scope="row" className="px-6 py-4 font-medium text-ink">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                      {row.category}
                    </span>
                    <span className="text-[14px]">{row.feature}</span>
                  </th>
                  {(["starter", "essential", "scale"] as const).map((tier) => {
                    const val = row[tier];
                    const isPopular = tier === "essential";
                    return (
                      <td
                        key={tier}
                        className={cn(
                          "px-5 py-4 text-center font-medium",
                          isPopular && "bg-[#FCF8EE]"
                        )}
                      >
                        {typeof val === "string" ? (
                          <span className="font-semibold text-plum">{val}</span>
                        ) : val ? (
                          <span className="mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-plum text-gold-soft">
                            <Check
                              className="h-3.5 w-3.5"
                              strokeWidth={2.8}
                              aria-label="Included"
                            />
                          </span>
                        ) : (
                          <Minus
                            className="mx-auto h-4 w-4 text-body/30"
                            aria-label="Not included"
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-surface-warm/80">
                <td className="p-5 text-[12.5px] text-body">
                  {ACCOUNTING_PRICING_NOTE}
                </td>
                {ACCOUNTING_PACKAGES.map((pkg) => (
                  <td key={pkg.id} className="p-4 text-center">
                    <Link
                      href={`/contact?intent=accounting&service=${encodeURIComponent(
                        `${pkg.name} Accounting Package`
                      )}`}
                      className={cn(
                        "inline-flex min-h-[44px] w-full items-center justify-center rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5",
                        pkg.popular
                          ? "bg-gradient-gold text-plum-deep hover:brightness-105"
                          : "bg-plum text-white hover:bg-plum-rich"
                      )}
                    >
                      Get Started
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </FormationReveal>

      {/* Additional One-Time Accounting Services */}
      <FormationReveal delay={0.1}>
        <div className="rounded-[24px] border border-border-soft bg-white p-6 shadow-[0_8px_28px_rgba(25,5,31,0.04)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-border-soft pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                One-Time &amp; Catch-Up Services
              </span>
              <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-plum sm:text-[26px]">
                Additional Accounting &amp; Backlog Services
              </h3>
              <p className="mt-1 text-[14px] text-body">
                Clear the backlog first, then transition onto a monthly package
                so you stay effortlessly compliant.
              </p>
            </div>
            <Link
              href="/contact?intent=accounting&service=Backlog+Accounting"
              className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-plum transition-colors hover:text-gold-dark"
            >
              <span>Request Catch-Up Quote</span>
              <ArrowRight
                className="h-4 w-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <FormationStagger className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ONE_TIME_ACCOUNTING_SERVICES.map((item) => (
              <FormationStaggerItem key={item.service}>
                <div className="flex h-full flex-col justify-between rounded-[18px] border border-border-soft bg-surface-warm/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/55 hover:bg-white hover:shadow-md">
                  <div>
                    <p className="text-[15px] font-semibold text-plum">
                      {item.service}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-body">
                      {item.note}
                    </p>
                  </div>
                  <p className="mt-4 text-[16px] font-semibold text-gold-dark tabular-nums">
                    {item.fee}
                  </p>
                </div>
              </FormationStaggerItem>
            ))}
          </FormationStagger>
          <p className="mt-5 text-[12px] text-body">
            All prices are in AED and exclusive of 5% VAT.
          </p>
        </div>
      </FormationReveal>
    </div>
  );
}
