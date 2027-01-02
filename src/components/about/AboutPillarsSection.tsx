import React from "react";
import {
  Handshake,
  Lock,
  ReceiptText,
  Users,
  type LucideIcon,
} from "lucide-react";

interface AdvisoryPillar {
  number: string;
  tag: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  footnote: string;
  icon: LucideIcon;
}

const PILLARS: AdvisoryPillar[] = [
  {
    number: "01",
    tag: "Full Scope",
    titleLine1: "Extensive Service",
    titleLine2: "Line-up",
    description:
      "We cover everything that a business needs to get started. Our services cover business setup needs, business licenses, and business support services.",
    footnote: "Setup, licenses & ongoing support",
    icon: Handshake,
  },
  {
    number: "02",
    tag: "Discretion",
    titleLine1: "Privacy &",
    titleLine2: "Confidentiality",
    description:
      "From registration to license approvals, we provide continuous support in maintaining confidentiality and privacy to help you establish your business in the competitive UAE market.",
    footnote: "Complete assurance of privacy",
    icon: Lock,
  },
  {
    number: "03",
    tag: "Expertise",
    titleLine1: "Specialist",
    titleLine2: "Team",
    description:
      "Our team selects relevant trade licenses that help in company incorporation. As your partner in assisting in setting up your business, we help in completing the paperwork to provide a solid footing in the business area of the UAE.",
    footnote: "Solid footing across the UAE",
    icon: Users,
  },
  {
    number: "04",
    tag: "Integrity",
    titleLine1: "Transparency in",
    titleLine2: "Dealings",
    description:
      "Our goals are aligned with our clients’ business objectives. We involve our trusted and proven resources that maintain transparency helping meet client expectations.",
    footnote: "Aligned with client objectives",
    icon: ReceiptText,
  },
];

export function AboutPillarsSection() {
  return (
    <section
      id="our-pillars"
      className="bg-fluted-luxury py-20 text-white lg:py-28"
    >
      <div className="rma-container flex flex-col gap-12 lg:gap-16">
        {/* Centered Eyebrow with Flanking Rules + 2-Line Headline & Why Choose Us Copy */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <div className="flex w-full items-center justify-center gap-5">
            <span
              className="hidden h-px w-20 bg-gradient-to-r from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
            <span className="text-[12px] font-medium uppercase leading-[16px] tracking-[0.28em] text-lavender/90 sm:text-[13px]">
              Why Choose Us?
            </span>
            <span
              className="hidden h-px w-20 bg-gradient-to-l from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[48px]">
            Peace of Mind and a Clear Route
            <br />
            to Your <span className="text-gold-soft">Business Goals</span>
          </h2>
          <div className="mt-2 space-y-3.5 text-pretty text-[15px] leading-[1.72] text-lavender/90 sm:text-[16px]">
            <p>
              Selecting RichMan Associate is selecting peace of mind and a clear
              route to your business goals. With us, you receive not only
              guidance, but tangible recommendations and ongoing assurance at
              every turn. We hope to transform complicated issues into simple
              opportunities so you can concentrate on what you do best: managing
              your business.
            </p>
            <p>
              We know that founding and developing a business can be
              intimidating, so we&apos;ve developed our strategy to be as
              client-focused as possible. We take great pride in our one-on-one
              approach, taking the time to really get to know your specific
              requirements and adjust our plans accordingly. Our experienced
              team has a comprehensive knowledge of domestic laws and global
              best practices, enabling us to see potential issues ahead and
              offer effective solutions.
            </p>
          </div>
        </div>

        {/* 4-Column Dark Luxury Glass Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.number}
                className="group relative flex h-full flex-col justify-between gap-7 overflow-hidden rounded-[22px] border border-white/16 bg-[#2A0D3B]/85 p-7 shadow-[0_24px_60px_rgba(25,5,31,0.34)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-[#341248]/90"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/35 bg-gradient-to-br from-[#45195E] via-[#311044] to-[#230931] text-gold-soft shadow-[0_12px_24px_rgba(25,5,31,0.3)] transition-transform duration-300 group-hover:scale-105">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-lavender">
                        {pillar.tag}
                      </span>
                      <span className="text-[12px] font-semibold tracking-wider text-gold-soft tabular-nums">
                        {pillar.number}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="text-[22px] font-semibold leading-[1.22] tracking-[-0.02em] text-white lg:text-[24px]">
                      <span className="block">{pillar.titleLine1}</span>
                      <span className="block">{pillar.titleLine2}</span>
                    </h3>
                    <p className="text-pretty text-[14.5px] leading-[1.68] text-lavender/85">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <span className="text-[12.5px] font-medium text-gold-soft/90">
                    {pillar.footnote}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
