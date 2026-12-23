import React from "react";
import Image from "next/image";
import { VERIFIED_ECOSYSTEM_LOGOS } from "@/data/company";

export function WorkWithSection() {
  const logos = VERIFIED_ECOSYSTEM_LOGOS;
  const loopedLogos = [...logos, ...logos];

  return (
    <section
      aria-label="UAE government bodies and free zones we work with"
      className="border-b border-border-soft bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="rma-container flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
        {/* Left Side Minimal Label Block */}
        <div className="shrink-0 lg:w-[300px] lg:border-r lg:border-border-soft lg:pr-8 xl:w-[330px]">
          <span className="block text-[11.5px] font-semibold uppercase leading-[16px] tracking-[0.18em] text-gold-dark">
            UAE Authorities &amp; Zones
          </span>
          <p className="mt-1.5 text-[19px] font-medium leading-[1.3] tracking-[-0.015em] text-body sm:text-[21px] lg:text-[22px]">
            Accredited bodies{" "}
            <span className="font-semibold text-plum">we work with</span>
          </p>
        </div>

        {/* Right Side Smooth Full-Color Official Logo Loop */}
        <div className="marquee-wrapper relative min-w-0 flex-1 overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
          />

          <ul className="animate-marquee items-center">
            {loopedLogos.map((logo, idx) => {
              const isDuplicate = idx >= logos.length;
              return (
                <li
                  key={`${logo.name}-${idx}`}
                  aria-hidden={isDuplicate || undefined}
                  className="flex shrink-0 items-center justify-center px-6 sm:px-8 lg:px-10"
                >
                  <div className="flex h-[76px] w-[160px] items-center justify-center sm:h-[84px] sm:w-[180px] lg:h-[92px] lg:w-[205px]">
                    <Image
                      src={logo.src}
                      alt={isDuplicate ? "" : logo.name}
                      width={260}
                      height={110}
                      className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
