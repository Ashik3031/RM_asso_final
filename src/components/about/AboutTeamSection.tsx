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

// Group & culture collage photos — swap any src below with your own team photos anytime.
const TEAM_COLLAGE_PHOTOS: {
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}[] = [
    {
      src: "/images/client-stories/mr-spay-license-handover.jpg",
      alt: "RichMan Associate founders and client celebrating a UAE trade license handover",
      caption: "Client License Handover · Dubai",
      objectPosition: "object-center",
    },
    {
      src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
      alt: "RichMan Associate corporate advisory team collaborating in Dubai",
      caption: "Corporate Advisory & Strategy",
      objectPosition: "object-center",
    },
    {
      src: "/images/about/founders-award-story.jpg",
      alt: "RichMan Associate co-founders Midhun Mohandas Nair and Rogin Tom Roy at an industry awards ceremony",
      caption: "Breakthrough Achiever Recognition",
      objectPosition: "object-[50%_20%]",
    },
    {
      src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
      alt: "Client consultation and business formation planning session",
      caption: "One-on-One Founder Guidance",
      objectPosition: "object-center",
    },
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      alt: "RichMan Associate specialists working together on client compliance",
      caption: "Our Dubai Operations Desk",
      objectPosition: "object-center",
    },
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
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Leadership & People
          </span>
          <h2 className="mt-2 text-[40px] font-semibold leading-none tracking-[-0.035em] text-plum sm:text-[56px]">
            Our Team
          </h2>
        </FormationReveal>

        {/* Founders */}
        <div className="mt-12 sm:mt-14">
          <FormationReveal>
            <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-plum sm:text-[32px]">
              Founders
            </h3>
          </FormationReveal>

          <ul className={`mt-6 grid max-w-[900px] gap-6 ${columns}`}>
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
                    <h4 className="mt-1 text-[24px] font-semibold leading-tight tracking-[-0.025em] text-plum sm:text-[26px]">
                      {founder.name}
                    </h4>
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
        </div>

        {/* Team Moments & Group Photo Collage */}
        <FormationReveal className="mt-20">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Inside RichMan Associate
              </span>
              <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.025em] text-plum sm:text-[30px]">
                Together in Dubai
              </h3>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-plum/65">
              Client handovers, milestones, and everyday collaboration across our Dubai advisory desk.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-12 md:grid-rows-[230px_230px] lg:grid-rows-[255px_255px]">
            {/* Primary Group Photo (Tall Left Feature) */}
            <figure className="group relative col-span-2 aspect-[16/10] overflow-hidden rounded-[22px] bg-plum-deep md:col-span-5 md:row-span-2 md:aspect-auto">
              <Image
                src={TEAM_COLLAGE_PHOTOS[0].src}
                alt={TEAM_COLLAGE_PHOTOS[0].alt}
                fill
                sizes="(max-width: 767px) 100vw, 42vw"
                className={`object-cover ${TEAM_COLLAGE_PHOTOS[0].objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#19051F]/80 via-[#19051F]/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-block rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[11.5px] font-medium text-white backdrop-blur-sm">
                  {TEAM_COLLAGE_PHOTOS[0].caption}
                </span>
              </figcaption>
            </figure>

            {/* Top-Middle */}
            <figure className="group relative col-span-1 aspect-[4/3] overflow-hidden rounded-[22px] bg-plum-deep md:col-span-4 md:aspect-auto">
              <Image
                src={TEAM_COLLAGE_PHOTOS[1].src}
                alt={TEAM_COLLAGE_PHOTOS[1].alt}
                fill
                sizes="(max-width: 767px) 50vw, 33vw"
                className={`object-cover ${TEAM_COLLAGE_PHOTOS[1].objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19051F]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[12px] font-medium text-white">
                  {TEAM_COLLAGE_PHOTOS[1].caption}
                </span>
              </figcaption>
            </figure>

            {/* Top-Right */}
            <figure className="group relative col-span-1 aspect-[4/3] overflow-hidden rounded-[22px] bg-plum-deep md:col-span-3 md:aspect-auto">
              <Image
                src={TEAM_COLLAGE_PHOTOS[2].src}
                alt={TEAM_COLLAGE_PHOTOS[2].alt}
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
                className={`object-cover ${TEAM_COLLAGE_PHOTOS[2].objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19051F]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[12px] font-medium text-white">
                  {TEAM_COLLAGE_PHOTOS[2].caption}
                </span>
              </figcaption>
            </figure>

            {/* Bottom-Middle */}
            <figure className="group relative col-span-1 aspect-[4/3] overflow-hidden rounded-[22px] bg-plum-deep md:col-span-3 md:aspect-auto">
              <Image
                src={TEAM_COLLAGE_PHOTOS[3].src}
                alt={TEAM_COLLAGE_PHOTOS[3].alt}
                fill
                sizes="(max-width: 767px) 50vw, 25vw"
                className={`object-cover ${TEAM_COLLAGE_PHOTOS[3].objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19051F]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[12px] font-medium text-white">
                  {TEAM_COLLAGE_PHOTOS[3].caption}
                </span>
              </figcaption>
            </figure>

            {/* Bottom-Right */}
            <figure className="group relative col-span-1 aspect-[4/3] overflow-hidden rounded-[22px] bg-plum-deep md:col-span-4 md:aspect-auto">
              <Image
                src={TEAM_COLLAGE_PHOTOS[4].src}
                alt={TEAM_COLLAGE_PHOTOS[4].alt}
                fill
                sizes="(max-width: 767px) 50vw, 33vw"
                className={`object-cover ${TEAM_COLLAGE_PHOTOS[4].objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#19051F]/75 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[12px] font-medium text-white">
                  {TEAM_COLLAGE_PHOTOS[4].caption}
                </span>
              </figcaption>
            </figure>
          </div>
        </FormationReveal>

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