"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { AnimatedEmblem } from "./AnimatedEmblem";
import "./partners.css";

// x / y = card centre on the desktop stage, in %.
const PARTNERS = [
  {
    name: "Richman Associate",
    logo: "/images/partners/richman-associate.jpg",
    bg: "#241421",
    light: false,
    x: 22,
    y: 12,
  },
  {
    name: "FOB Media",
    logo: "/images/partners/fob-media.jpg",
    bg: "#FED604",
    light: true,
    x: 10,
    y: 37,
  },
  {
    name: "360 Accounting",
    logo: "/images/partners/360-accounting.jpg",
    bg: "#FFFFFF",
    light: true,
    x: 10,
    y: 63,
  },
  {
    name: "Start A Company",
    logo: "/images/partners/start-a-company.jpg",
    bg: "#041B11",
    light: false,
    x: 22,
    y: 88,
  },
  {
    name: "Richman Advisory",
    logo: "/images/partners/richman-advisory.jpg",
    bg: "#0B1727",
    light: false,
    x: 78,
    y: 12,
  },
  {
    name: "Rising Minds",
    logo: "/images/partners/rising-minds.jpg",
    bg: "#001D7B",
    light: false,
    x: 90,
    y: 37,
  },
  {
    name: "For Ur Business",
    logo: "/images/partners/for-ur-business.jpg",
    bg: "#FFFFFF",
    light: true,
    x: 90,
    y: 63,
  },
  {
    name: "Richman Interiors",
    logo: "/images/partners/richman-interiors.jpg",
    bg: "#F5F1EE",
    light: true,
    x: 78,
    y: 88,
  },
];

/** Shows the official logo file; shows the partner name until (or unless) it loads. */
function PartnerCard({
  name,
  logo,
  bg,
  light,
}: {
  name: string;
  logo: string;
  bg: string;
  light: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      style={{ backgroundColor: bg }}
      className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#BB954E]/40 shadow-[0_10px_24px_rgba(0,0,0,0.32)] transition duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:border-[#BB954E] lg:group-data-[play=true]/rmp:animate-[rmp-hit_4.8s_ease_calc(4.4s+var(--i)*0.6s)_infinite]"
    >
      {!loaded && (
        <span
          className={`absolute inset-0 flex items-center justify-center px-2 text-center text-[11.5px] font-semibold leading-snug ${light ? "text-[#241322]" : "text-white"
            }`}
        >
          {name}
        </span>
      )}
      <Image
        src={logo}
        alt={name}
        width={200}
        height={200}
        // next/image can fire onLoad for a broken file, so check it has real pixels
        onLoad={(e) => setLoaded(e.currentTarget.naturalWidth > 0)}
        className={`h-full w-full object-cover ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

export function PartnersSection() {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(false);
  const [run, setRun] = useState(0); // bump to replay the emblem

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="partners"
      data-play={play}
      className="group/rmp relative overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_58%,#3a1f3b_0%,#241322_55%,#1b0d1a_100%)] py-10 lg:py-12"
    >
      <div className="rma-container">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#BB954E]">
            The RichMan Business Ecosystem
          </span>
          <h2 className="mt-1.5 text-[clamp(20px,2.5vw,34px)] font-semibold leading-[1.16] tracking-[-0.025em] text-white md:whitespace-nowrap">
            Everything Your Business Needs.{" "}<br />
            <span className="text-white/50">Under One Roof.</span>
          </h2>
        </div>

        <div className="relative mx-auto mt-6 max-w-[960px] lg:h-[420px] xl:h-[445px]">
          {/* connector beams (desktop) */}
          <svg
            className="absolute inset-0 hidden h-full w-full overflow-visible fill-none lg:block"
            viewBox="0 0 1000 450"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {PARTNERS.map((p, i) => {
              const x = p.x * 10;
              const y = p.y * 4.5;
              const d = `M500 225 C ${(500 + x) / 2} 225, ${(500 + x) / 2} ${y}, ${x} ${y}`;
              return (
                <g key={p.name} style={{ "--i": i } as CSSProperties}>
                  <path d={d} className="stroke-[#BB954E]/20 stroke-1" />
                  <path
                    d={d}
                    className="stroke-[#E7CB8B] stroke-2 opacity-0 [stroke-dasharray:48_1000] [stroke-dashoffset:48] [stroke-linecap:round] group-data-[play=true]/rmp:animate-[rmp-pulse_4.8s_linear_calc(3.4s+var(--i)*0.6s)_infinite]"
                  />
                </g>
              );
            })}
          </svg>

          <button
            type="button"
            onClick={() => setRun((n) => n + 1)}
            aria-label="Replay logo animation"
            className="relative mx-auto mb-6 block aspect-square w-[min(52vw,200px)] cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#BB954E] sm:mb-8 lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:w-[250px] lg:-translate-x-1/2 lg:-translate-y-1/2 xl:w-[275px]"
          >
            <span className="absolute inset-[8%] animate-[rmp-breathe_5s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(187,149,78,0.3),transparent_68%)]" />
            <span className="absolute inset-0 flex animate-[rmp-float_6s_ease-in-out_3.2s_infinite] items-center justify-center">
              <AnimatedEmblem
                key={run}
                className="aspect-[540/645] h-[76%] w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              />
            </span>
          </button>

          <ul className="m-0 grid list-none grid-cols-2 justify-items-center gap-3 p-0 sm:grid-cols-4 lg:block">
            {PARTNERS.map((p, i) => (
              <li
                key={p.name}
                style={{ "--i": i, "--x": `${p.x}%`, "--y": `${p.y}%` } as CSSProperties}
                className="w-full max-w-[116px] sm:max-w-[110px] lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:w-[92px] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2 xl:w-[98px]"
              >
                <div
                  data-reveal
                  className="translate-y-[16px] opacity-0 transition-all duration-700 [transition-delay:calc(0.4s+var(--i)*0.1s)] group-data-[play=true]/rmp:translate-y-0 group-data-[play=true]/rmp:opacity-100"
                >
                  <PartnerCard name={p.name} logo={p.logo} bg={p.bg} light={p.light} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
