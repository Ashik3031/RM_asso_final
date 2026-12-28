"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";
import { FOUNDERS } from "@/data/founders";
import { FormationReveal } from "@/components/formation/FormationMotion";

// Placeholders: edit the roles, then add each person's name and photo path.
const TEAM: { role: string; name?: string; image?: string }[] = [
  { role: "Business Setup Consultant" },
  { role: "Tax & Accounting Advisor" },
  { role: "Visa & PRO Officer" },
  { role: "Client Relations Manager" },
];

// Pin only on roomy screens, and never for people who asked for less motion.
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

export function AboutTeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  // How far the row of cards must travel sideways. 0 means no pinning.
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const view = viewRef.current!;
    const track = trackRef.current!;
    const media = window.matchMedia(PIN_QUERY);
    const measure = () =>
      setDistance(
        media.matches ? Math.max(0, track.offsetWidth - view.clientWidth) : 0,
      );
    const observer = new ResizeObserver(measure);
    observer.observe(view);
    observer.observe(track);
    media.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current!;
    if (!distance) return;
    viewRef.current!.scrollLeft = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = sectionRef.current!.getBoundingClientRect().top;
      const x = Math.min(distance, Math.max(0, -top));
      track.style.transform = `translate3d(${-x}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${x / distance})`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      track.style.transform = "";
    };
  }, [distance]);

  // Keyboard users: scroll the page so the focused card comes into view.
  const reveal = (card: HTMLElement) => {
    if (!distance) return;
    const start = sectionRef.current!.getBoundingClientRect().top + window.scrollY;
    const x = card.parentElement!.offsetLeft - 48;
    window.scrollTo({ top: start + Math.min(distance, Math.max(0, x)) });
  };

  const pinned = distance > 0;

  return (
    <section
      ref={sectionRef}
      id="meet-our-team"
      className="relative w-full border-t border-border-soft bg-[#f8f6fa]"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center gap-8"
            : "flex flex-col gap-8 py-16"
        }
      >
        <FormationReveal className="px-5 lg:px-12">
          <h2 className="text-[34px] font-semibold leading-none tracking-[-0.035em] text-plum sm:text-[52px]">
            Our team
          </h2>
        </FormationReveal>

        {/* Swipeable row by default; driven by page scroll when pinned */}
        <div
          ref={viewRef}
          className={
            pinned ? "overflow-clip" : "snap-x snap-mandatory overflow-x-auto"
          }
        >
          <ul
            ref={trackRef}
            className={`relative flex w-max gap-5 px-5 py-2 lg:px-12 ${pinned ? "h-[min(600px,calc(100vh-240px))]" : "h-[500px]"
              }`}
          >
            {FOUNDERS.map((founder) => (
              <li key={founder.slug} className="w-[82vw] shrink-0 snap-center sm:w-[440px]">
                <Link
                  href={founder.path}
                  onFocus={(e) => reveal(e.currentTarget)}
                  className="group flex h-full flex-col rounded-3xl bg-white p-3 ring-1 ring-plum/10 transition-shadow duration-300 hover:ring-gold focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-plum-deep">
                    {founder.portraitImage ? (
                      <Image
                        src={founder.portraitImage}
                        alt={founder.name}
                        fill
                        sizes="(max-width: 639px) 82vw, 440px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center text-[64px] font-semibold text-gold-soft"
                      >
                        {founder.initials}
                      </span>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[12.5px] font-semibold text-plum-deep">
                      {founder.role}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4 px-2 pb-2 pt-4">
                    <div className="min-w-0">
                      <h3 className="text-[23px] font-semibold leading-tight tracking-[-0.02em] text-plum">
                        {founder.name}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-snug text-plum/70">
                        {founder.shortTitle}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-11 shrink-0 items-center justify-center rounded-full bg-plum text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-plum-deep"
                    >
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}

            {TEAM.map((member) => (
              <li key={member.role} className="w-[68vw] shrink-0 snap-center sm:w-[320px]">
                <div className="flex h-full flex-col rounded-3xl bg-white p-3 ring-1 ring-plum/10">
                  <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-plum/5">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name ?? member.role}
                        fill
                        sizes="(max-width: 639px) 68vw, 320px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <UserRound
                        aria-hidden="true"
                        strokeWidth={1.25}
                        className="size-16 text-plum/30"
                      />
                    )}
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="text-[17px] font-semibold leading-snug text-plum">
                      {member.name ?? "Name to be added"}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-snug text-plum/70">
                      {member.role}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {pinned && (
          <div aria-hidden="true" className="mx-12 h-0.5 bg-plum/10">
            <span ref={barRef} className="block h-full origin-left bg-gold" style={{ transform: "scaleX(0)" }} />
          </div>
        )}
      </div>
    </section>
  );
}