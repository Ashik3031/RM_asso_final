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
    tag: "Accountability",
    titleLine1: "Single Dedicated",
    titleLine2: "Partner",
    description:
      "Every client works with a dedicated Dubai advisory lead who coordinates formation, banking, and compliance — eliminating fragmented handoffs between brokers.",
    footnote: "One accountable point of contact",
    icon: Handshake,
  },
  {
    number: "02",
    tag: "Discretion",
    titleLine1: "Privacy &",
    titleLine2: "Confidentiality",
    description:
      "Institutional-grade protection of shareholder structures, financial statements, and commercial strategy from initial incorporation through ongoing governance.",
    footnote: "Strict data & corporate discretion",
    icon: Lock,
  },
  {
    number: "03",
    tag: "Senior Counsel",
    titleLine1: "Specialist UAE",
    titleLine2: "Advisory Team",
    description:
      "Experienced corporate consultants, government PRO officers, and IFRS accounting specialists aligning domestic UAE regulations with international standards.",
    footnote: "Regulatory & financial precision",
    icon: Users,
  },
  {
    number: "04",
    tag: "Integrity",
    titleLine1: "Transparency in",
    titleLine2: "Every Dealing",
    description:
      "Itemized government and advisory fee schedules presented clearly upfront — aligned strictly with your commercial objectives and free from hidden charges.",
    footnote: "Zero hidden charges or surprises",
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
        {/* Centered Eyebrow with Flanking Rules + 2-Line Headline */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <div className="flex w-full items-center justify-center gap-5">
            <span
              className="hidden h-px w-20 bg-gradient-to-r from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
            <span className="text-[12px] font-medium uppercase leading-[16px] tracking-[0.28em] text-lavender/90 sm:text-[13px]">
              Our Core Values
            </span>
            <span
              className="hidden h-px w-20 bg-gradient-to-l from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[48px]">
            The Standards Behind
            <br />
            Every Client{" "}
            <span className="text-gold-soft">Relationship</span>
          </h2>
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
