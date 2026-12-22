import React from "react";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Globe,
  Plane,
  ShieldCheck,
} from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";

const WATERMARK_IMAGE =
  "https://lh3.googleusercontent.com/aida/ALJJyrAj79vApB15oGAonlwp1vq3S4xIFqB50wbkEX4ul2zo8sr-9gU4fxp3_iI7wWHZEJLPZO00uJpslhW64aDtjU52OJ0yCjB_qB1fcS_qmsOd8xPN9O_2FNCKdQz77CNSNdWDgQ1upiF77Ew2fOaAjxIgcDpYiRaTP_LkMnZznJ9wKp5cgBivPXEoH4NU_tRj3m8xyy6wYIn0QJQrYJ0QQ25g_vt3zPN0VsTX_AoLo-vlXdOr8HLG91EKpAlw";

const MACRO_METRICS = [
  {
    tag: "Dubai Chamber of Commerce",
    value: "71,830",
    valueClass: "text-plum",
    title: "New Companies Added in 2025",
    description:
      "Ranked highly in global FDI and start-up projects across high-growth commercial and service sectors.",
    accentBg: "bg-[#F4ECF8] text-plum border-[#E2D2EC]",
    image:
      "https://images.unsplash.com/photo-1759177000910-c406ca6928da?auto=format&fit=crop&w=400&q=80",
    fallbackImage: "/images/formation-mainland.jpg",
    imageAlt: "Dubai DIFC financial district skyscrapers",
  },
  {
    tag: "10-Year Vision",
    value: "D33",
    valueClass: "text-gold-dark",
    title: "Economic Agenda",
    description:
      "Designed to double the size of Dubai's economy over the next ten years with broader sectorial growth.",
    accentBg: "bg-[#FBF3E0] text-gold-dark border-[#E9D5A7]",
    image:
      "https://images.unsplash.com/photo-1686918269961-507270a5a238?auto=format&fit=crop&w=400&q=80",
    fallbackImage: "/images/formation-freezone.jpg",
    imageAlt: "Dubai Museum of the Future at golden hour",
  },
  {
    tag: "Invest in Dubai",
    value: "30",
    valueClass: "text-plum",
    title: "Future Unicorns Backed",
    description:
      "Institutional capital, incubators, and policy backing for thirty future high-growth global unicorns.",
    accentBg: "bg-[#F9EDF0] text-plum border-[#E9CFD6]",
    image:
      "https://images.unsplash.com/photo-1667592441284-b590021411e3?auto=format&fit=crop&w=400&q=80",
    fallbackImage: "/images/dubai-architecture-alt.jpg",
    imageAlt: "Dubai futuristic landmark and innovation towers",
  },
] as const;

const STRATEGIC_BULLETS = [
  "4-hour flight radius to one-third of the world's population",
  "Direct East–West trade, air cargo, and sea logistics corridors",
  "100% capital mobility with zero foreign currency restrictions",
  "World-class port, customs, and cross-border e-commerce hubs",
] as const;

const GLOBAL_CORRIDORS = [
  { region: "Europe", transit: "6h Direct", status: "Connected" },
  { region: "GCC & MENA", transit: "2h Hub", status: "Connected" },
  { region: "Asia-Pacific", transit: "4h Gateway", status: "Connected" },
] as const;

const POLICY_STEPS = [
  { step: "Trade Name", authority: "DET Portal", status: "Approved" },
  { step: "Initial Approval", authority: "100% Digital", status: "Issued" },
  { step: "Trade License", authority: "Fast-Track", status: "Active" },
] as const;

const FREE_ZONE_PERKS = [
  "100% Foreign Ownership",
  "Fast-Track Visas & 0% Customs",
  "Full Capital & Profit Repatriation",
] as const;

const FLAGSHIP_EVENTS = [
  { name: "GITEX", sub: "Tech & AI" },
  { name: "The Big 5", sub: "Industry" },
  { name: "ATM Dubai", sub: "Global Trade" },
] as const;

function CanvasLines({ variant = "a" }: { variant?: "a" | "b" | "c" }) {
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
  if (variant === "c") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 240"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M325 0V195H0M325 195L385 240M90 0L145 52"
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

export default function WhyDubaiSection() {
  return (
    <section
      id="why-dubai"
      className="relative overflow-hidden bg-surface-warm py-24"
    >
      <SafeImage
        src={WATERMARK_IMAGE}
        hideOnError
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />

      <div className="rma-container relative z-10 flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex max-w-3xl flex-col gap-3">
          <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-gold-dark">
            Market Momentum
          </span>
          <h2 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.4px] text-plum md:text-[40px] md:leading-[46px] md:tracking-[-0.7px]">
            Why Set Up a Business in Dubai?
          </h2>
          <p className="text-pretty text-[16px] leading-[26px] text-body md:text-[18px] md:leading-[28px]">
            Whether you are a manufacturer, a tech entrepreneur, or a global
            firm, Dubai combines rapid sectorial growth with pro-business
            governance.
          </p>
        </div>

        {/* 3 Macro Insight Metric Cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {MACRO_METRICS.map((metric) => (
            <article
              key={metric.title}
              className="flex h-full flex-col justify-between gap-4 rounded-[22px] border border-border-soft bg-white p-6 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.08)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span
                    className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-[16px] ${metric.accentBg}`}
                  >
                    {metric.tag}
                  </span>
                  <span
                    className={`mt-1 text-[34px] font-semibold leading-[40px] tracking-[-0.8px] tabular-nums md:text-[46px] md:leading-[52px] ${metric.valueClass}`}
                  >
                    {metric.value}
                  </span>
                </div>
                <SafeImage
                  src={metric.image}
                  fallbackSrc={metric.fallbackImage}
                  alt={metric.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover shadow-sm sm:h-28 sm:w-28"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-[19px] font-semibold leading-[25px] tracking-[-0.2px] text-plum">
                  {metric.title}
                </h3>
                <p className="text-[14px] leading-[21px] text-body">
                  {metric.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Row 1 Bento (Asymmetric 2:1 Feature Layout matching reference) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {/* Card 1 (Wide 2-col): Strategic Location */}
          <article className="grid grid-cols-1 gap-6 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)] sm:p-6 md:grid-cols-12 lg:col-span-2">
            {/* Left Copy, Checklist & Dark CTA */}
            <div className="flex flex-col justify-between gap-6 p-1 md:col-span-6 md:pr-2">
              <div className="flex flex-col gap-2.5">
                <span className="text-[11px] font-semibold uppercase leading-[16px] tracking-[0.14em] text-gold-dark">
                  01 · Global Reach
                </span>
                <h3 className="text-[24px] font-semibold leading-[30px] tracking-[-0.4px] text-plum sm:text-[28px] sm:leading-[34px]">
                  Strategic Location
                </h3>
                <p className="text-pretty text-[15px] leading-[23px] text-body">
                  Gateway between West and East, providing fast access to
                  markets across Europe, the Middle East, and Asia for
                  logistics, trade, and e-commerce.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {STRATEGIC_BULLETS.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-[13.5px] leading-[20px] text-ink/90"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] bg-surface-warm border border-border-soft text-gold-dark">
                      <Check className="h-3 w-3" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1">
                <a
                  href="#jurisdictions"
                  className="group inline-flex items-center gap-2.5 rounded-[10px] bg-plum px-5 py-3 text-[14px] font-semibold leading-[20px] text-white transition-colors duration-200 hover:bg-plum-rich focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>Explore Dubai Jurisdictions</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Right Framed Champagne-Gold Micro-UI Visual Canvas */}
            <div
              className="relative flex min-h-[260px] flex-col justify-center overflow-hidden rounded-[18px] p-5 sm:p-6 md:col-span-6"
              style={{
                background:
                  "linear-gradient(145deg, #FDF7E9 0%, #F2DBAA 52%, #DFB86B 100%)",
              }}
            >
              <CanvasLines variant="a" />

              <div className="relative z-10 flex flex-col gap-3">
                {GLOBAL_CORRIDORS.map((row) => (
                  <div
                    key={row.region}
                    className="flex items-center justify-between gap-3 rounded-[14px] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(25,5,31,0.08)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-plum text-gold-soft">
                        <Plane className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold leading-[18px] text-plum">
                          {row.region}
                        </span>
                        <span className="text-[12px] leading-[16px] text-body tabular-nums">
                          {row.transit}
                        </span>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-plum px-3 py-1 text-[11px] font-semibold leading-[16px] text-gold-soft">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-gold-soft"
                        aria-hidden="true"
                      />
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 2 (1-col): Business-Friendly Policies */}
          <article className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)]">
            {/* Top Framed Soft-Plum Visual Canvas */}
            <div
              className="relative flex min-h-[215px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #F8F2FC 0%, #E7D5F2 55%, #CFAEE5 100%)",
              }}
            >
              <CanvasLines variant="b" />

              <div className="relative z-10 flex flex-col gap-2.5">
                {POLICY_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_6px_18px_rgba(25,5,31,0.07)]"
                  >
                    <div className="flex flex-col">
                      <span className="text-[13px] font-semibold leading-[17px] text-plum">
                        {item.step}
                      </span>
                      <span className="text-[11px] leading-[15px] text-body">
                        {item.authority}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF3E0] px-2.5 py-0.5 text-[11px] font-semibold text-gold-dark">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Content + Square Arrow Action */}
            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.3px] text-plum">
                  Business-Friendly Policies
                </h3>
                <p className="text-pretty text-[14px] leading-[22px] text-body">
                  Authorities facilitate company setup through digital
                  documentation, e-governance systems, streamlined registration,
                  and quick licensing procedures.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  02 · Governance
                </span>
                <a
                  href="#steps"
                  aria-label="Explore setup process steps"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-plum text-white transition-colors duration-200 hover:bg-gold hover:text-plum-deep"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Row 2 Bento (3 Equal Cards matching reference bottom row) */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {/* Card 3: Free Trading Zones */}
          <article className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)]">
            <div
              className="relative flex min-h-[215px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #EEF6F1 0%, #D4E8DC 55%, #B5D6C3 100%)",
              }}
            >
              <CanvasLines variant="c" />

              <div className="relative z-10 flex flex-col gap-2.5">
                {FREE_ZONE_PERKS.map((perk) => (
                  <div
                    key={perk}
                    className="flex items-center gap-2.5 rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_6px_18px_rgba(25,5,31,0.07)]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-semibold leading-[18px] text-plum">
                      {perk}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.3px] text-plum">
                  Free Trading Zones
                </h3>
                <p className="text-pretty text-[14px] leading-[22px] text-body">
                  100% foreign ownership, fast-track visa processing, zero
                  customs duties, and full capital and profit repatriation.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  03 · Tax &amp; Ownership
                </span>
                <a
                  href="#jurisdictions"
                  aria-label="Explore Free Zone options"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-plum text-white transition-colors duration-200 hover:bg-gold hover:text-plum-deep"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 4: Global Credibility */}
          <article className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)]">
            <div
              className="relative flex min-h-[215px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #FAF1F3 0%, #EDD5DC 55%, #DFB5C1 100%)",
              }}
            >
              <CanvasLines variant="a" />

              <div className="relative z-10 flex flex-col gap-2.5">
                <div className="flex items-center gap-3.5 rounded-[14px] bg-white p-3.5 shadow-[0_8px_22px_rgba(25,5,31,0.08)]">
                  <span className="bg-gradient-plum-section flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-gold-soft shadow-sm">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-body">
                      Accredited Entity
                    </span>
                    <span className="text-[15px] font-semibold leading-[20px] text-plum">
                      Dubai Trade License
                    </span>
                    <span className="text-[12px] text-body">
                      DET Mainland &amp; 65+ Zones
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_6px_18px_rgba(25,5,31,0.07)]">
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-body">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-gold-dark"
                      aria-hidden="true"
                    />
                    Global status
                  </span>
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-semibold text-plum-deep">
                    Tier-1 International Hub
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.3px] text-plum">
                  Global Credibility
                </h3>
                <p className="text-pretty text-[14px] leading-[22px] text-body">
                  A Dubai business license strengthens your reputation and
                  authority when serving intercontinental clients across Asia,
                  Europe, and the GCC.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  04 · Authority
                </span>
                <a
                  href="#comparison"
                  aria-label="Compare Dubai jurisdictions"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-plum text-white transition-colors duration-200 hover:bg-gold hover:text-plum-deep"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 5: Networking Opportunities */}
          <article className="flex h-full flex-col justify-between gap-5 rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_2px_12px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_40px_rgba(25,5,31,0.09)]">
            <div
              className="relative flex min-h-[215px] flex-col justify-center overflow-hidden rounded-[18px] p-5"
              style={{
                background:
                  "linear-gradient(145deg, #EFF4FA 0%, #D8E4F2 55%, #BBCDE4 100%)",
              }}
            >
              <CanvasLines variant="b" />

              <div className="relative z-10 flex flex-col gap-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {FLAGSHIP_EVENTS.map((ev) => (
                    <div
                      key={ev.name}
                      className="flex flex-col items-center justify-center rounded-[12px] bg-white px-2 py-2.5 text-center shadow-[0_6px_16px_rgba(25,5,31,0.07)]"
                    >
                      <Award
                        className="mb-1 h-4 w-4 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span className="text-[12px] font-semibold leading-[15px] text-plum">
                        {ev.name}
                      </span>
                      <span className="text-[10px] leading-[14px] text-body">
                        {ev.sub}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2 rounded-[12px] bg-white px-3.5 py-2.5 shadow-[0_6px_18px_rgba(25,5,31,0.07)]">
                  <div className="flex items-center gap-2">
                    <Globe
                      className="h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span className="text-[12px] font-semibold text-plum">
                      Expo Legacy &amp; Summits
                    </span>
                  </div>
                  <span className="rounded-full bg-plum px-2.5 py-0.5 text-[10.5px] font-semibold text-gold-soft">
                    Year-Round
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 px-1">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.3px] text-plum">
                  Networking Opportunities
                </h3>
                <p className="text-pretty text-[14px] leading-[22px] text-body">
                  Direct access to flagship global conferences including Dubai
                  Expo legacy events, GITEX Global, The Big 5, and Arabian
                  Travel Market.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-gold-dark">
                  05 · Ecosystem
                </span>
                <a
                  href="#consultation"
                  aria-label="Speak with our Dubai advisory team"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-plum text-white transition-colors duration-200 hover:bg-gold hover:text-plum-deep"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
