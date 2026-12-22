import React from "react";
import { ArrowRight, CheckSquare } from "lucide-react";

interface SetupOfferPackage {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  popular?: boolean;
  goldTitle?: boolean;
  features: string[];
}

const SETUP_OFFER_PACKAGES: SetupOfferPackage[] = [
  {
    id: "uae-freezone-license",
    name: "UAE Freezone License",
    price: "AED 4,999",
    subtitle: "Multi-activity zero-visa corporate license",
    features: [
      "Trade License",
      "Add upto 10 Business Activities",
      "Upto 10 Shareholders",
      "Shared Office Facility",
      "Free Consultation",
    ],
  },
  {
    id: "uae-freezone-one-visa",
    name: "UAE Freezone + One Visa",
    price: "AED 13,200",
    subtitle: "Complete license & residency starter setup",
    popular: true,
    goldTitle: true,
    features: [
      "Trade License",
      "One Visa Included",
      "Single Shareholder",
      "Shared Office Facility",
      "100% Ownership",
      "Health Insurance",
    ],
  },
  {
    id: "dubai-freezone-license",
    name: "Dubai Freezone License",
    price: "AED 19,300",
    subtitle: "Full Dubai Free Zone residency & establishment",
    goldTitle: true,
    features: [
      "Trade License",
      "100% Ownership",
      "Lifetime Free Visa",
      "Establishment Card",
      "Change of Status",
      "Medical & Emirates ID",
    ],
  },
];

export function AccountingPackagesSection() {
  return (
    <section
      id="packages"
      className="bg-fluted-luxury py-24 text-white"
    >
      <div className="rma-container flex flex-col gap-12">
        {/* Centered Header */}
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
          <div className="flex w-full items-center justify-center gap-4">
            <span
              className="hidden h-px w-14 bg-white/20 sm:block"
              aria-hidden="true"
            />
            <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-lavender/90">
              Setup Packages
            </span>
            <span
              className="hidden h-px w-14 bg-white/20 sm:block"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-white md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
            Choose The Best Packages or{" "}
            <span className="text-gold-soft">Limited Time Offer</span>
          </h2>
          <p className="text-pretty text-[18px] leading-[28px] text-lavender/85">
            Get tailored business setup packages in Dubai. Choose only what you
            need—business licensing, bank account, and offices—guided by expert
            business setup consultants in Dubai.
          </p>
        </div>

        {/* 3-Column Package Cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {SETUP_OFFER_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`relative flex h-full flex-col justify-between gap-6 rounded-2xl border p-8 shadow-2xl backdrop-blur-md transition-all duration-200 hover:-translate-y-1 ${
                pkg.popular
                  ? "border-gold/55 bg-plum-mid/95 hover:border-gold"
                  : "border-white/15 bg-plum-deep/90 hover:border-gold/40"
              }`}
            >
              <div className="flex flex-col gap-4">
                <div
                  className={`flex flex-col items-center gap-2 text-center ${
                    pkg.popular ? "" : "pt-2"
                  }`}
                >
                  {pkg.popular && (
                    <span className="inline-flex items-center rounded-full bg-gold px-3.5 py-1 text-[12px] font-semibold uppercase leading-[16px] tracking-wider text-plum">
                      Most Popular
                    </span>
                  )}
                  <h3
                    className={`text-[22px] font-semibold leading-[28px] tracking-[-0.2px] ${
                      pkg.popular ? "mt-1" : ""
                    } ${pkg.goldTitle ? "text-gold-soft" : "text-white"}`}
                  >
                    {pkg.name}
                  </h3>
                  <div className="text-[40px] font-semibold leading-[48px] tracking-[-1px] text-white tabular-nums sm:text-[48px] sm:leading-[54px]">
                    {pkg.price}
                  </div>
                  <p
                    className={`max-w-xs text-pretty text-[13px] leading-[20px] ${
                      pkg.popular ? "text-lavender/85" : "text-lavender/80"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>
                </div>

                <div
                  className={`h-px w-full ${
                    pkg.popular ? "bg-gold/25" : "bg-white/10"
                  }`}
                />

                <ul className="flex flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-center gap-3 text-[13px] leading-[20px] ${
                        pkg.popular ? "text-white" : "text-lavender/90"
                      }`}
                    >
                      <CheckSquare
                        className="h-4 w-4 shrink-0 text-gold-soft"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center pt-2">
                <a
                  href="#calculator"
                  className={
                    pkg.popular
                      ? "inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-semibold leading-[18px] text-plum transition-all duration-200 hover:bg-gold-hover"
                      : "inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-plum-mid px-6 py-3 text-[13px] font-semibold leading-[18px] text-white transition-all duration-200 hover:border-gold/50 hover:bg-plum-rich"
                  }
                >
                  <span>Get Quote</span>
                  <ArrowRight
                    className={`h-4 w-4 ${pkg.popular ? "" : "text-gold-soft"}`}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
