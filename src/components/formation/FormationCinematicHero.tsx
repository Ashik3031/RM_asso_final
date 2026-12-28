"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";

export interface HeroBreadcrumbItem {
  label: string;
  href?: string;
}

export interface HeroStatItem {
  label: string;
  value: string;
}

interface FormationCinematicHeroProps {
  breadcrumbs: HeroBreadcrumbItem[];
  indexCode: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Accent: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  backgroundPosition?: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  stats: readonly HeroStatItem[];
}

export function FormationCinematicHero({
  breadcrumbs,
  indexCode,
  eyebrow,
  titleLine1,
  titleLine2Prefix,
  titleLine2Accent,
  subtitle,
  backgroundImage,
  backgroundAlt,
  backgroundPosition = "object-center",
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  stats,
}: FormationCinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const bgCameraRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            ".rma-fh-fade",
            ".rma-fh-line",
            ".rma-fh-rule",
            ".rma-fh-cta",
            ".rma-fh-stat",
          ],
          { opacity: 1, y: 0, yPercent: 0, scaleX: 1 }
        );
        return;
      }

      gsap.set(bgCameraRef.current, {
        scale: 1.07,
        transformOrigin: "60% 50%",
      });
      gsap.set(".rma-fh-fade", { opacity: 0, y: 12 });
      gsap.set(".rma-fh-line", { yPercent: 108, opacity: 0 });
      gsap.set(".rma-fh-rule", { scaleX: 0, transformOrigin: "center center" });
      gsap.set(".rma-fh-cta", { opacity: 0, y: 14 });
      gsap.set(".rma-fh-stat", { opacity: 0, y: 14 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(
        bgCameraRef.current,
        { scale: 1, duration: 1.75, ease: "power3.out" },
        0
      )
        .to(
          ".rma-fh-fade",
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          0.12
        )
        .to(
          ".rma-fh-line",
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power4.out",
          },
          0.2
        )
        .to(
          ".rma-fh-rule",
          { scaleX: 1, duration: 0.8, ease: "power3.out" },
          0.5
        )
        .to(
          ".rma-fh-cta",
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
          0.58
        )
        .to(
          ".rma-fh-stat",
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.08 },
          0.72
        );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        scrollTl
          .to(
            bgParallaxRef.current,
            {
              scale: 1.08,
              yPercent: 4,
              transformOrigin: "60% 50%",
              ease: "none",
            },
            0
          )
          .to(
            contentRef.current,
            { y: -26, opacity: 0.25, ease: "none" },
            0.12
          )
          .to(
            scrollCueRef.current,
            { opacity: 0, y: 10, ease: "none" },
            0.05
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate flex min-h-[90svh] w-full flex-col overflow-hidden bg-[#220831] text-white lg:h-[92svh] lg:min-h-[650px] lg:max-h-[900px]"
    >
      {/* Full-Bleed Architectural Photography Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 z-10 overflow-hidden"
      >
        <div
          ref={bgParallaxRef}
          className="relative h-full w-full will-change-transform"
        >
          <div
            ref={bgCameraRef}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={backgroundImage}
              alt={backgroundAlt}
              fill
              priority
              unoptimized
              sizes="100vw"
              className={`object-cover ${backgroundPosition}`}
            />
          </div>
        </div>
      </div>

      {/* Calm Centered Royal Plum Vignettes (Synced with Home Page Plum Palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "radial-gradient(68% 62% at 50% 48%, rgba(44, 13, 62, 0.78) 0%, rgba(36, 10, 51, 0.62) 56%, rgba(28, 7, 40, 0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#210730]/80 via-[#210730]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#210730]/92 via-[#210730]/58 to-transparent"
      />

      {/* Ultra-Subtle Symmetric Architectural Grid Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
      >
        <div className="rma-container relative h-full">
          <span className="absolute inset-y-0 left-[12%] w-px bg-white/[0.04]" />
          <span className="absolute inset-y-0 right-[12%] w-px bg-white/[0.04]" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="rma-container relative z-30 flex flex-1 flex-col justify-between pt-[108px] pb-7 sm:pt-[122px] sm:pb-9 lg:pt-[132px] lg:pb-10">
        {/* Center Editorial Headline & Minimal Actions */}
        <div className="my-auto flex flex-1 flex-col items-center justify-center py-6 text-center lg:py-0">
          <div
            ref={contentRef}
            className="mx-auto flex w-full max-w-3xl flex-col items-center text-center will-change-transform"
          >
            {/* Centered Breadcrumb Pill */}
            <nav
              aria-label="Breadcrumb"
              className="rma-fh-fade mb-5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#2A0D3B]/65 px-4 py-1.5 text-[12px] font-medium tracking-[0.02em] text-lavender/90 backdrop-blur-md"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={crumb.label}>
                    {idx > 0 && (
                      <ChevronRight
                        className="h-3.5 w-3.5 text-gold-soft/70"
                        aria-hidden="true"
                      />
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-gold-soft"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        className="text-gold-soft"
                        aria-current={isLast ? "page" : undefined}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>

            {/* Centered Index + Eyebrow */}
            <div className="rma-fh-fade mb-3.5 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-soft/90">
              <span
                className="hidden h-px w-10 bg-gradient-to-r from-transparent to-gold-soft/65 sm:block"
                aria-hidden="true"
              />
              <span className="tabular-nums">{indexCode}</span>
              <span className="h-1 w-1 rounded-full bg-gold-soft/75" aria-hidden="true" />
              <span>{eyebrow}</span>
              <span
                className="hidden h-px w-10 bg-gradient-to-l from-transparent to-gold-soft/65 sm:block"
                aria-hidden="true"
              />
            </div>

            <h1 className="text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_8px_28px_rgba(10,3,15,0.55)] sm:text-[46px] md:text-[54px] lg:text-[clamp(44px,4.2vw,64px)]">
              <span className="block overflow-hidden pb-1">
                <span className="rma-fh-line block">{titleLine1}</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="rma-fh-line block">
                  {titleLine2Prefix}
                  <span className="bg-gradient-to-r from-[#ECD296] via-[#DFB966] to-[#C39B4A] bg-clip-text text-transparent">
                    {titleLine2Accent}
                  </span>
                </span>
              </span>
            </h1>

            {/* Centered Expanding Gold Architectural Hairline */}
            <span
              aria-hidden="true"
              className="rma-fh-rule mt-5 block h-px w-20 bg-gradient-to-r from-transparent via-[#DFB966] to-transparent"
            />

            {/* Centered Lead Copy */}
            <p className="rma-fh-fade mt-4 max-w-2xl text-pretty text-[15.5px] leading-[1.7] text-lavender/95 sm:text-[17px]">
              {subtitle}
            </p>

            {/* Centered Primary Pill + Editorial Secondary Action */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:mt-9 lg:gap-6">
              <a
                href={primaryCtaHref}
                className="rma-fh-cta group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] px-7 py-3 text-[14.5px] font-semibold tracking-[0.01em] text-[#17091E] shadow-[0_14px_34px_rgba(0,0,0,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:min-h-[52px] lg:px-8 lg:text-[15px]"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowUpRight
                  className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={secondaryCtaHref}
                className="rma-fh-cta group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full border border-white/25 bg-[#2B0E3D]/60 px-6 py-3 text-[14.5px] font-medium text-white/95 backdrop-blur-md transition-all duration-300 hover:border-gold-soft/80 hover:bg-[#35134B]/80 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:min-h-[52px] lg:px-7 lg:text-[15px]"
              >
                <span>{secondaryCtaLabel}</span>
                <ArrowDown
                  className="h-4 w-4 text-gold-soft transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Centered Architectural Spec Rail */}
        <div className="relative mt-6 flex flex-col items-center justify-center gap-4 pt-2 lg:mt-4">
          <div className="relative grid w-full max-w-4xl grid-cols-2 gap-y-4 overflow-hidden rounded-2xl border border-[#DFB966]/26 bg-[#270C37]/72 px-4 py-4 shadow-[0_14px_38px_rgba(25,5,31,0.38)] backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-[#DFB966]/18">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB966]/60 to-transparent"
            />
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rma-fh-stat flex flex-col items-center justify-center gap-0.5 px-3 text-center"
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft/90">
                  {stat.label}
                </span>
                <span className="text-[16px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[18px]">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          <a
            ref={scrollCueRef}
            href={secondaryCtaHref}
            className="rma-fh-stat group hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75 transition-colors hover:text-gold-soft lg:inline-flex will-change-transform"
          >
            <span>Scroll to Explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 text-gold-soft transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
