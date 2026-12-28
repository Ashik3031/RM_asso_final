import React from "react";
import {
  BadgeCheck,
  Clock,
  Globe2,
  Handshake,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";
import { PAGE_IMAGES } from "@/data/page-images";

interface CultureCard {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
  traits: { label: string; icon: LucideIcon }[];
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

const CULTURE_CARDS: CultureCard[] = [
  {
    id: "one-on-one",
    eyebrow: "Advisory Style",
    titleLine1: "One-on-One",
    titleLine2: "Founder Counsel",
    description:
      "We begin by listening to your business model, target markets, and banking needs — advising on the cleanest legal and financial path before a single form is filed.",
    icon: Users,
    featured: true,
    traits: [
      { label: "Dedicated Lead", icon: BadgeCheck },
      { label: "Proactive Guidance", icon: ShieldCheck },
    ],
    image: PAGE_IMAGES.aboutApproachCounsel,
    fallbackImage: PAGE_IMAGES.aboutBoardroom,
    imageAlt: "RichMan Associate advisors reviewing client plans in Dubai",
  },
  {
    id: "global-founders",
    eyebrow: "International Reach",
    titleLine1: "Built for Global",
    titleLine2: "Entrepreneurs",
    description:
      "Our Dubai consultants work seamlessly with founders and corporate groups expanding from Europe, Asia, the UK, North America, and across the GCC.",
    icon: Globe2,
    traits: [
      { label: "Cross-Border Fluency", icon: Globe2 },
      { label: "Remote & In-Person", icon: Clock },
    ],
    image: PAGE_IMAGES.aboutApproachGlobal,
    fallbackImage: PAGE_IMAGES.mainlandHero,
    imageAlt: "Architectural view of the Dubai skyline for global entrepreneurs",
  },
  {
    id: "long-term-ally",
    eyebrow: "Partnership Ethos",
    titleLine1: "Relationships Beyond",
    titleLine2: "Day One",
    description:
      "Our measure of success is multi-year client retention — staying beside founders through renewals, audits, team growth, and regional expansion across the Emirates.",
    icon: Handshake,
    traits: [
      { label: "Multi-Year Retention", icon: Handshake },
      { label: "Continuous Care", icon: BadgeCheck },
    ],
    image: PAGE_IMAGES.aboutApproachPartner,
    fallbackImage: PAGE_IMAGES.aboutBoardroom,
    imageAlt: "Long-term corporate partners collaborating in Dubai",
  },
];

export function AboutApproachSection() {
  return (
    <section
      id="our-approach"
      className="border-t border-border-soft bg-white py-20 lg:py-24"
    >
      <div className="rma-container flex flex-col gap-12 lg:gap-14">
        {/* Top Editorial Header Row (Homepage CoreServicesSection Rhythm) */}
        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="mb-2.5 block text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-gold-dark">
              Our Culture &amp; Approach
            </span>
            <h2 className="m-0 text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-plum sm:text-[38px] lg:text-[44px]">
              <span className="block">Built Around Founders,</span>
              <span className="block">
                Not Just <span className="text-gold-dark">Paperwork</span>
              </span>
            </h2>
          </div>
          <p className="m-0 text-pretty text-[16px] leading-[1.65] text-body sm:text-[17.5px] lg:col-span-5">
            How our Dubai team operates matters as much as what we deliver —
            combining clear communication, speed, and deep respect for every
            client&apos;s ambition.
          </p>
        </div>

        {/* 3-Column Editorial Cards (Homepage Visual Anatomy, Pure About Us Content) */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {CULTURE_CARDS.map((card) => {
            const HeaderIcon = card.icon;
            return (
              <article
                key={card.id}
                className={`group flex h-full flex-col justify-between overflow-hidden rounded-[22px] border bg-white shadow-[0_6px_26px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)] ${
                  card.featured
                    ? "border-gold/65 hover:border-gold"
                    : "border-border-soft hover:border-plum/30"
                }`}
              >
                <div className="flex flex-1 flex-col px-6 pt-7 pb-0 lg:px-7">
                  <span className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {card.eyebrow}
                  </span>

                  <div className="flex items-center gap-4">
                    <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#EAE3D8] bg-[#F8F5F0]">
                      <HeaderIcon
                        className="h-[22px] w-[22px] text-gold-dark"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-plum lg:text-[24px]">
                      <span className="block">{card.titleLine1}</span>
                      <span className="block">{card.titleLine2}</span>
                    </h3>
                  </div>

                  <p className="mt-5 min-h-[88px] text-[14.5px] leading-[1.68] text-body">
                    {card.description}
                  </p>

                  {/* 2-Column Trait Bar */}
                  <div className="mt-5 mb-5 grid grid-cols-2 divide-x divide-border-soft border-y border-border-soft py-4">
                    {card.traits.map((trait, idx) => {
                      const TraitIcon = trait.icon;
                      return (
                        <div
                          key={trait.label}
                          className={`flex min-h-[40px] items-center gap-2.5 ${
                            idx === 0 ? "pr-3" : "pl-3.5"
                          }`}
                        >
                          <TraitIcon
                            className="h-[17px] w-[17px] shrink-0 text-gold-dark"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] font-semibold leading-[1.3] text-plum">
                            {trait.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Editorial Image Strip with Soft Top White Fade */}
                <div className="relative h-[165px] shrink-0 overflow-hidden lg:h-[180px]">
                  <SafeImage
                    src={card.image}
                    fallbackSrc={card.fallbackImage}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white via-white/60 to-transparent"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
