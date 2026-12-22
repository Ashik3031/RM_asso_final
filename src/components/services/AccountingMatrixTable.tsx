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

export function AccountingMatrixTable() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="space-y-12">
      {/* Header + Billing Toggle */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
            ACCOUNTING &amp; TAX PACKAGES
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">
            Full Package Comparison
          </h2>
          <p className="mt-2 text-sm text-body">
            Stay compliant month by month, with no backlog to clean up at year-end. Pay yearly and get 1 month free.
          </p>
        </div>

        <div
          role="group"
          aria-label="Accounting billing period"
          className="inline-flex w-fit rounded-lg border border-soft-grey bg-surface p-1"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            aria-pressed={billing === "monthly"}
            className={cn(
              "min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              billing === "monthly" ? "bg-navy text-white" : "text-body hover:text-navy"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("annual")}
            aria-pressed={billing === "annual"}
            className={cn(
              "min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
              billing === "annual" ? "bg-navy text-white" : "text-body hover:text-navy"
            )}
          >
            Yearly (1 Month Free)
          </button>
        </div>
      </div>

      {/* Responsive Comparison Table */}
      <div className="overflow-x-auto rounded-lg border border-soft-grey bg-white shadow-xs">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-soft-grey bg-surface">
              <th scope="col" className="w-[37%] p-5 font-sans text-sm font-bold text-navy">
                Package Features
              </th>
              {ACCOUNTING_PACKAGES.map((pkg) => {
                const price =
                  billing === "monthly" ? pkg.monthlyPriceAed : pkg.annualPriceAed;
                return (
                  <th
                    key={pkg.id}
                    scope="col"
                    className={cn(
                      "w-[21%] p-5 align-top",
                      pkg.popular && "bg-gradient-purple-secondary text-white"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-sans text-base font-bold",
                          pkg.popular ? "text-white" : "text-navy"
                        )}
                      >
                        {pkg.name}
                      </span>
                      {pkg.popular && (
                        <span className="rounded bg-gold px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wider text-ink">
                          Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={cn(
                        "mt-2 font-sans text-xl font-bold tabular-nums",
                        pkg.popular ? "text-gold-soft" : "text-cobalt"
                      )}
                    >
                      AED {price.toLocaleString("en-US")}
                      <span className="ml-1 text-xs font-normal opacity-80">
                        {billing === "monthly" ? "/mo" : "/yr"}
                      </span>
                    </p>
                    <p
                      className={cn(
                        "mt-1 text-xs font-normal",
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
          <tbody className="divide-y divide-soft-grey">
            {ACCOUNTING_FEATURE_MATRIX.map((row) => (
              <tr key={row.feature} className="hover:bg-surface/40">
                <th scope="row" className="px-5 py-3.5 font-medium text-ink">
                  <span className="block text-[0.6875rem] font-semibold uppercase tracking-wider text-body">
                    {row.category}
                  </span>
                  <span>{row.feature}</span>
                </th>
                {(["starter", "essential", "scale"] as const).map((tier) => {
                  const val = row[tier];
                  const isPopular = tier === "essential";
                  return (
                    <td
                      key={tier}
                      className={cn(
                        "px-5 py-3.5 text-center font-medium",
                        isPopular && "bg-navy/[0.03]"
                      )}
                    >
                      {typeof val === "string" ? (
                        <span className="font-semibold text-navy">{val}</span>
                      ) : val ? (
                        <Check
                          className="mx-auto h-4 w-4 text-cobalt"
                          aria-label="Included"
                        />
                      ) : (
                        <Minus
                          className="mx-auto h-4 w-4 text-body/35"
                          aria-label="Not included"
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="bg-surface/70">
              <td className="p-5 text-xs text-body">{ACCOUNTING_PRICING_NOTE}</td>
              {ACCOUNTING_PACKAGES.map((pkg) => (
                <td key={pkg.id} className="p-4 text-center">
                  <Link
                    href={`/contact?intent=accounting&service=${encodeURIComponent(
                      `${pkg.name} Accounting Package`
                    )}`}
                    className={cn(
                      "inline-flex min-h-[42px] w-full items-center justify-center rounded-md px-3 py-2 text-xs font-semibold transition-colors",
                      pkg.popular
                        ? "bg-gradient-gold text-ink hover:brightness-105"
                        : "bg-navy text-white hover:bg-purple"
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

      {/* Additional One-Time Accounting Services */}
      <div className="rounded-lg border border-soft-grey bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-soft-grey pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt">
              ONE-TIME SERVICES
            </p>
            <h3 className="mt-1 font-heading text-xl font-bold text-navy sm:text-2xl">
              Additional Accounting &amp; Catch-Up Services
            </h3>
            <p className="mt-1 text-sm text-body">
              Clear the backlog first, then move on to a monthly package so you stay up to date.
            </p>
          </div>
          <Link
            href="/contact?intent=accounting&service=Backlog+Accounting"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-navy"
          >
            <span>Request Catch-Up Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ONE_TIME_ACCOUNTING_SERVICES.map((item) => (
            <div
              key={item.service}
              className="flex flex-col justify-between rounded-md border border-soft-grey bg-white p-5"
            >
              <div>
                <p className="font-sans text-sm font-bold text-navy">
                  {item.service}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-body">{item.note}</p>
              </div>
              <p className="mt-4 font-sans text-base font-bold text-cobalt">
                {item.fee}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-body">
          All prices are in AED and exclusive of 5% VAT.
        </p>
      </div>
    </div>
  );
}
