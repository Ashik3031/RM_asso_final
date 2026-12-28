import React from "react";
import Image from "next/image";
import {
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { PAGE_IMAGES } from "@/data/page-images";

const STORY_HIGHLIGHTS = [
  {
    value: "Dubai Headquarters",
    label: "Sheikh Zayed Rd, Trade Center First",
  },
  {
    value: "5,000+ Client Entities",
    label: "Trusted by founders & global firms",
  },
  {
    value: "65+ UAE Authorities",
    label: "Direct multi-jurisdiction fluency",
  },
  {
    value: "100% Fee Clarity",
    label: "Itemized upfront schedules, zero surprises",
  },
] as const;

const MISSION_POINTS = [
  {
    title: "Strategic Clarity",
    sub: "Honest counsel before every filing",
    status: "Core",
  },
  {
    title: "Regulatory Precision",
    sub: "DET, Free Zones, FTA & UAE Banking",
    status: "Verified",
  },
  {
    title: "Enduring Partnership",
    sub: "Guidance well beyond initial setup",
    status: "Long-Term",
  },
] as const;

const VISION_POINTS = [
  {
    title: "Demystifying UAE Rules",
    sub: "Turning complexity into calm execution",
    status: "Clear",
  },
  {
    title: "Modern Advisory Stack",
    sub: "Cloud financial & compliance workflows",
    status: "Digital",
  },
  {
    title: "Global Founder Confidence",
    sub: "A trusted Dubai ally for international growth",
    status: "Global",
  },
] as const;

function CanvasLines({ variant = "a" }: { variant?: "a" | "b" }) {
  if (variant === "b") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 240"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M54 0V200H400M54 200L0 240M280 0L240 48M320 200L370 240"
          stroke="#19051F"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 260"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path
        d="M72 0V212H400M72 212L0 260M330 0V78"
        stroke="#19051F"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  );
}

export function AboutStorySection() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-surface-warm py-20 lg:py-24"
    >
      {/* Subtle Brand Lion Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden opacity-[0.06]"
      >
        <div className="relative -right-24 h-[680px] w-[680px]">
          <Image
            src="/images/crowned-lion-watermark.png"
            alt=""
            fill
            sizes="680px"
            className="object-contain object-center"
          />
        </div>
      </div>

      <div className="rma-container relative z-10 flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-gold-dark">
            Who We Are
          </span>
          <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px] md:text-[42px]">
            Built on Integrity, Precision, and{" "}
            <span className="text-gold-dark">One-on-One Counsel</span>
          </h2>
          <p className="text-pretty text-[16px] leading-[26px] text-body md:text-[18px] md:leading-[28px]">
            Founded in Dubai to replace fragmented brokers with a single,
            accountable corporate partner for ambitious founders.
          </p>
        </div>

        {/* Row 1: Editorial Story Card + Executive Portrait */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: RichMan Associate Story */}
          <article className="flex flex-col justify-between gap-7 rounded-[24px] border border-border-soft bg-white p-6 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:border-gold/45 hover:shadow-[0_18px_40px_rgba(25,5,31,0.08)] sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-4">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#E9D5A7] bg-[#FBF3E0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Our Story
              </span>

              <div className="space-y-4 text-[15px] leading-[1.72] text-body sm:text-[15.5px]">
                <p>
                  RichMan Associate is a Dubai-based corporate consultancy
                  founded on a simple belief: building a business in the UAE
                  should feel clear, protected, and personally supported — never
                  bureaucratic or transactional.
                </p>
                <p>
                  Over 5+ years in the business, our advisors, PRO officers, and
                  financial specialists have guided 5,000+ entrepreneurs,
                  startups, and international corporate groups through the
                  nuances of operating across the Emirates.
                </p>
                <p>
                  We pride ourselves on our one-on-one approach — taking time to
                  understand each founder&apos;s commercial vision, spotting
                  regulatory or banking obstacles early, and standing beside our
                  clients as a long-term strategic ally.
                </p>
              </div>
            </div>

            {/* 2x2 Verified Proof Grid */}
            <div className="grid grid-cols-1 gap-3.5 border-t border-border-soft pt-6 sm:grid-cols-2">
              {STORY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.value}
                  className="flex items-start gap-3 rounded-[16px] border border-border-soft/80 bg-surface-warm/70 px-4 py-3.5"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft">
                    <Check
                      className="h-3 w-3"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[14.5px] font-semibold leading-[20px] text-plum">
                      {item.value}
                    </span>
                    <span className="text-[12.5px] leading-[18px] text-body">
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Right 5 Cols: Executive Boardroom Visual + Dubai HQ Glass Tag */}
          <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[24px] border border-border-soft bg-plum-deep shadow-[0_12px_36px_rgba(25,5,31,0.1)] lg:col-span-5 lg:min-h-[460px]">
            <Image
              src={PAGE_IMAGES.aboutBoardroom}
              alt="RichMan Associate corporate advisory meeting in Dubai overlooking Downtown skyline"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#16061C] via-[#16061C]/72 to-transparent"
            />

            <div className="relative z-10 m-5 rounded-[18px] border border-white/18 bg-[#16081D]/72 p-5 text-white shadow-[0_16px_38px_rgba(0,0,0,0.38)] backdrop-blur-md sm:m-6">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-gold flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-plum-deep">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                    Dubai Headquarters
                  </span>
                  <span className="text-[15px] font-semibold leading-snug text-white">
                    The Tower Plaza Hotel, Sheikh Zayed Rd
                  </span>
                </div>
              </div>
              <p className="mt-2.5 text-[13px] leading-[20px] text-lavender/90">
                Office 2004 &amp; 2003A, Trade Center First, Dubai, UAE —
                minutes from DIFC and Dubai World Trade Centre.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: Mission & Vision Bento Cards (Homepage Pastel Micro-UI Canvas Language) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Mission Card */}
          <article className="flex h-full flex-col justify-between gap-6 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)] sm:p-6">
            <div
              className="relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #FDF7E9 0%, #F2DBAA 52%, #DFB86B 100%)",
              }}
            >
              <CanvasLines variant="a" />
              <div className="relative z-10 flex flex-col gap-2.5">
                {MISSION_POINTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 rounded-[13px] bg-white px-4 py-2.5 shadow-[0_8px_22px_rgba(25,5,31,0.08)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-plum text-gold-soft">
                        <Compass className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[13.5px] font-semibold leading-[18px] text-plum">
                          {item.title}
                        </span>
                        <span className="text-[11.5px] leading-[15px] text-body">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-plum px-2.5 py-0.5 text-[11px] font-semibold text-gold-soft">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-plum text-gold-soft">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-[24px] font-semibold leading-[30px] tracking-[-0.02em] text-plum">
                    Our Mission
                  </h3>
                </div>
                <p className="text-pretty text-[15px] leading-[24px] text-body">
                  To enable both newly established ventures and expanding
                  international enterprises to succeed in the global economy. We
                  serve as the trusted bridge between strategic plans and
                  compliant execution through honesty, specialist advice, and
                  client-first service.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border-soft pt-4">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  01 · Purpose
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-plum">
                  <ShieldCheck
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  Client-First Execution
                </span>
              </div>
            </div>
          </article>

          {/* Vision Card */}
          <article className="flex h-full flex-col justify-between gap-6 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)] sm:p-6">
            <div
              className="relative flex min-h-[210px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #F8F2FC 0%, #E7D5F2 55%, #CFAEE5 100%)",
              }}
            >
              <CanvasLines variant="b" />
              <div className="relative z-10 flex flex-col gap-2.5">
                {VISION_POINTS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 rounded-[13px] bg-white px-4 py-2.5 shadow-[0_8px_22px_rgba(25,5,31,0.08)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FBF3E0] text-gold-dark">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[13.5px] font-semibold leading-[18px] text-plum">
                          {item.title}
                        </span>
                        <span className="text-[11.5px] leading-[15px] text-body">
                          {item.sub}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF3E0] px-2.5 py-0.5 text-[11px] font-semibold text-gold-dark">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="bg-gradient-gold flex h-9 w-9 items-center justify-center rounded-xl text-plum-deep">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-[24px] font-semibold leading-[30px] tracking-[-0.02em] text-plum">
                    Our Vision
                  </h3>
                </div>
                <p className="text-pretty text-[15px] leading-[24px] text-body">
                  To build a business environment where entrepreneurs and
                  investors launch, scale, and operate with complete confidence
                  — backed by a proactive advisory ally that demystifies UAE
                  regulatory complexity and embraces modern financial
                  technology.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border-soft pt-4">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  02 · Horizon
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-plum">
                  <Sparkles
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  Future-Ready Advisory
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

