"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, UserRound } from "lucide-react";
import { FOUNDERS } from "@/data/founders";
import { FormationReveal } from "@/components/formation/FormationMotion";

// Placeholders: edit the roles, then add each person's name and photo path.
const TEAM: { role: string; name?: string; image?: string }[] = [
  { role: "Business Setup Consultant" },
  { role: "Tax & Accounting Advisor" },
  { role: "Visa & PRO Officer" },
  { role: "Client Relations Manager" },
];

const ARROW =
  "flex size-10 items-center justify-center rounded-full bg-plum/5 text-plum transition-colors hover:bg-plum/10 focus-visible:outline-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-30";

export function AboutTeamSection() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  // Track whether there is more to scroll in each direction.
  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    update();
    const observer = new ResizeObserver(update);
    observer.observe(trackRef.current!);
    return () => observer.disconnect();
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = trackRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * el.clientWidth * 0.8,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  // Three across when the count divides evenly, otherwise two.
  const columns =
    FOUNDERS.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section id="meet-our-team" className="w-full bg-[#f5f5f7] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-12">
        <FormationReveal>
          <h2 className="text-[40px] font-semibold leading-none tracking-[-0.035em] text-plum sm:text-[56px]">
            Our team
          </h2>
        </FormationReveal>

        {/* Leadership */}
        <ul className={`mt-10 grid max-w-[900px] gap-6 ${columns}`}>
          {FOUNDERS.map((founder) => (
            <li key={founder.slug}>
              <Link
                href={founder.path}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F2F1EE]">
                  {founder.portraitImage ? (
                    <Image
                      src={founder.portraitImage}
                      alt={founder.name}
                      fill
                      sizes="(max-width: 767px) 100vw, 440px"
                      className="object-cover object-[50%_12%] transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-full items-center justify-center text-[72px] font-semibold text-gold-soft"
                    >
                      {founder.initials}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[13.5px] font-medium text-plum/60">
                    {founder.role}
                  </p>
                  <h3 className="mt-1 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-plum sm:text-[26px]">
                    {founder.name}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-plum/70">
                    {founder.shortTitle}
                  </p>
                  <span className="mt-auto flex items-center gap-0.5 pt-4 text-[14.5px] font-medium text-plum group-hover:underline">
                    View profile
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Team: horizontal scroll */}
        <div className="mt-20 flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-plum sm:text-[32px]">
            The people behind your setup
          </h3>
          {!(edge.start && edge.end) && (
            <div className="hidden gap-2 sm:flex">
              <button type="button" aria-label="Previous team members" disabled={edge.start} onClick={() => scroll(-1)} className={ARROW}>
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" aria-label="Next team members" disabled={edge.end} onClick={() => scroll(1)} className={ARROW}>
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
        </div>

        <ul
          ref={trackRef}
          onScroll={update}
          className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:-mx-12 lg:scroll-px-12 lg:px-12 [&::-webkit-scrollbar]:hidden"
        >
          {TEAM.map((member) => (
            <li key={member.role} className="w-[68vw] shrink-0 snap-start sm:w-[300px]">
              <div className="h-full overflow-hidden rounded-[22px] bg-white">
                <div className="relative flex aspect-square items-center justify-center bg-plum/[0.04]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name ?? member.role}
                      fill
                      sizes="(max-width: 639px) 68vw, 300px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <UserRound aria-hidden="true" strokeWidth={1} className="size-16 text-plum/25" />
                  )}
                </div>
                <div className="p-5">
                  <h4 className="text-[18px] font-semibold leading-snug tracking-[-0.01em] text-plum">
                    {member.name ?? "Name to be added"}
                  </h4>
                  <p className="mt-1 text-[14px] leading-snug text-plum/60">
                    {member.role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}