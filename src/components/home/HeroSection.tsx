"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Play, Star } from "lucide-react";
import { COMPANY } from "@/data/company";

const HERO_ARCHITECTURAL_RM_IMAGE = "/images/hero-architectural-rm.png";
const HERO_ARCHITECTURAL_RM_MOBILE_IMAGE = "/images/hero-architectural-rm-mobile.png";

const HERO_DESKTOP_HEADLINE_LINES = [
  { prefix: "Your Gateway to Business", highlight: "", suffix: "" },
  { prefix: "Setup in ", highlight: "Dubai", suffix: " and Beyond." },
] as const;

const HERO_MOBILE_HEADLINE_LINES = [
  { prefix: "Your Gateway to", highlight: "", suffix: "" },
  { prefix: "Business Setup in", highlight: "", suffix: "" },
  { prefix: "", highlight: "Dubai", suffix: " and Beyond." },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const stageAmbientRef = useRef<HTMLDivElement>(null);
  const stageCameraRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);
  const floorReflectRef = useRef<HTMLDivElement>(null);
  const scrollVeilRef = useRef<HTMLDivElement>(null);

  const leftContentRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLAnchorElement>(null);

  const companiesCountRef = useRef<HTMLSpanElement>(null);
  const reviewsCountRef = useRef<HTMLSpanElement>(null);
  const experienceCountRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ambientTween: gsap.core.Tween | null = null;
    let glowTween: gsap.core.Tween | null = null;
    let reflectTween: gsap.core.Tween | null = null;
    let quickParallaxX: ((value: number) => gsap.core.Tween) | null = null;
    let quickParallaxY: ((value: number) => gsap.core.Tween) | null = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(curtainRef.current, { autoAlpha: 0 });
        gsap.set(
          [".rma-left-line", ".rma-left-cta", ".rma-stat-item", ".rma-scroll-cue"],
          { opacity: 1, x: 0, y: 0, yPercent: 0 }
        );
        return;
      }

      // Initial cinematic states
      gsap.set(curtainRef.current, { autoAlpha: 1 });
      gsap.set(stageCameraRef.current, {
        scale: 1.05,
        yPercent: 1,
        transformOrigin: "62% 58%",
      });
      gsap.set(innerGlowRef.current, { opacity: 0 });
      gsap.set(floorReflectRef.current, { opacity: 0 });

      gsap.set(".rma-left-line", { yPercent: 108, opacity: 0 });
      gsap.set(".rma-left-cta", { opacity: 0, y: 18 });
      gsap.set(".rma-stat-item", { opacity: 0, y: 20 });
      gsap.set(".rma-scroll-cue", { opacity: 0, y: 14 });

      const counters = { companies: 0, reviews: 0, experience: 0 };
      if (companiesCountRef.current) companiesCountRef.current.textContent = "0+";
      if (reviewsCountRef.current) reviewsCountRef.current.textContent = "0.0";
      if (experienceCountRef.current)
        experienceCountRef.current.textContent = "0+ Years";

      const entrance = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          if (stageAmbientRef.current) {
            ambientTween = gsap.to(stageAmbientRef.current, {
              scale: 1.02,
              duration: 16,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              transformOrigin: "62% 58%",
            });
          }
          if (innerGlowRef.current) {
            glowTween = gsap.to(innerGlowRef.current, {
              opacity: 0.42,
              scale: 1.04,
              duration: 8.5,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          }
          if (floorReflectRef.current) {
            reflectTween = gsap.to(floorReflectRef.current, {
              opacity: 0.34,
              xPercent: 1.2,
              duration: 10,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          }
        },
      });

      // 1. Lift Deep Plum opening curtain
      entrance.to(
        curtainRef.current,
        {
          autoAlpha: 0,
          duration: 1.0,
          ease: "power2.inOut",
        },
        0.08
      );

      // 2. Smooth architectural camera settle on RM & Dubai skyline
      entrance.to(
        stageCameraRef.current,
        {
          scale: 1,
          yPercent: 0,
          duration: 2.0,
          ease: "power3.out",
        },
        0.15
      );

      entrance.to(
        innerGlowRef.current,
        {
          opacity: 0.28,
          duration: 1.6,
          ease: "power2.out",
        },
        0.75
      );

      entrance.to(
        floorReflectRef.current,
        {
          opacity: 0.22,
          duration: 1.5,
          ease: "power2.out",
        },
        0.95
      );

      // 3. Left bold two-line headline & dual pill CTAs
      entrance.to(
        ".rma-left-line",
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: "power4.out",
        },
        0.75
      );

      entrance.to(
        ".rma-left-cta",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
        },
        1.25
      );

      // 4. Bottom statistics + numeric counters + Scroll cue
      entrance.to(
        ".rma-stat-item",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
        },
        1.65
      );

      entrance.to(
        counters,
        {
          companies: 5000,
          duration: 1.5,
          ease: "power2.out",
          onUpdate: () => {
            if (companiesCountRef.current) {
              companiesCountRef.current.textContent = `${Math.round(
                counters.companies
              ).toLocaleString("en-US")}+`;
            }
          },
        },
        1.7
      );

      entrance.to(
        counters,
        {
          reviews: 4.8,
          duration: 1.25,
          ease: "power2.out",
          onUpdate: () => {
            if (reviewsCountRef.current) {
              reviewsCountRef.current.textContent = counters.reviews.toFixed(1);
            }
          },
        },
        1.85
      );

      entrance.to(
        counters,
        {
          experience: 5,
          duration: 1.05,
          ease: "power2.out",
          onUpdate: () => {
            if (experienceCountRef.current) {
              experienceCountRef.current.textContent = `${Math.round(
                counters.experience
              )}+ Years`;
            }
          },
        },
        2.0
      );

      entrance.to(
        ".rma-scroll-cue",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        2.15
      );

      // ScrollTrigger: Architectural push toward RM & layered exit
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });

        scrollTl
          .to(
            stageParallaxRef.current,
            {
              scale: 1.1,
              yPercent: 3.5,
              transformOrigin: "62% 58%",
              ease: "none",
            },
            0
          )
          .to(
            leftContentRef.current,
            {
              y: -40,
              x: -20,
              opacity: 0,
              ease: "none",
            },
            0.06
          )
          .to(
            scrollCueRef.current,
            {
              y: 16,
              opacity: 0,
              ease: "none",
            },
            0.04
          )
          .to(
            scrollVeilRef.current,
            {
              opacity: 0.48,
              ease: "none",
            },
            0.38
          );
      });

      // Responsive fine-pointer cursor parallax on desktop
      if (window.matchMedia("(pointer: fine)").matches && stageCameraRef.current) {
        quickParallaxX = gsap.quickTo(stageCameraRef.current, "x", {
          duration: 0.95,
          ease: "power3.out",
        });
        quickParallaxY = gsap.quickTo(stageCameraRef.current, "y", {
          duration: 0.95,
          ease: "power3.out",
        });
      }
    }, section);

    const handlePointerMove = (e: PointerEvent) => {
      if (!quickParallaxX || !quickParallaxY) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      quickParallaxX(-nx * 14);
      quickParallaxY(-ny * 8);
    };

    const handlePointerLeave = () => {
      if (!quickParallaxX || !quickParallaxY) return;
      quickParallaxX(0);
      quickParallaxY(0);
    };

    if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
      section.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      section.addEventListener("pointerleave", handlePointerLeave, {
        passive: true,
      });
    }

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      ambientTween?.kill();
      glowTween?.kill();
      reflectTween?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="RichMan Associate — Your Gateway to Business Setup in Dubai and Beyond"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#19091F] text-[#F5EFE7] lg:h-[100svh] lg:min-h-[660px] lg:bg-[#1D0822]"
    >
      {/* ========================================================================
          DESKTOP (>= 1024px): FULL-BLEED HIGH-RESOLUTION ARCHITECTURAL RM SCENE
         ======================================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 z-10 hidden overflow-hidden lg:block"
      >
        <div
          ref={stageParallaxRef}
          className="relative h-full w-full will-change-transform"
        >
          <div
            ref={stageAmbientRef}
            className="relative h-full w-full will-change-transform"
          >
            <div
              ref={stageCameraRef}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={HERO_ARCHITECTURAL_RM_IMAGE}
                alt="Monumental architectural concrete RM letters framing the Dubai skyline and Burj Khalifa with an executive standing on a reflective stone floor under a plum twilight sky"
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-[56%_50%] xl:object-[54%_50%] 2xl:object-center"
              />

              {/* Subtle warm inner-RM golden glow & glossy floor reflection */}
              <div
                ref={innerGlowRef}
                className="pointer-events-none absolute inset-0 mix-blend-soft-light will-change-transform"
                style={{
                  background:
                    "radial-gradient(30% 38% at 64% 55%, rgba(223, 185, 102, 0.4) 0%, rgba(245, 239, 231, 0.1) 48%, rgba(25, 12, 32, 0) 76%)",
                }}
              />
              <div
                ref={floorReflectRef}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] mix-blend-soft-light will-change-transform"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(198, 161, 91, 0) 0%, rgba(198, 161, 91, 0.16) 50%, rgba(245, 239, 231, 0.08) 100%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Minimal top & bottom edge readability vignettes on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-24 bg-gradient-to-b from-[#1A071E]/55 via-[#1A071E]/15 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-28 bg-gradient-to-t from-[#190C20]/75 via-[#190C20]/28 to-transparent lg:block"
      />

      {/* Scroll-driven transition veil toward next section */}
      <div
        ref={scrollVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#190C20] opacity-0"
      />

      {/* Opening Curtain: Deep Plum lifts cleanly on load */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-50 bg-[#190C20]"
      />

      {/* ========================================================================
          MOBILE & TABLET ARCHITECTURAL RM SHOWCASE (< 1024px)
          Centered monumental RM starting right behind the transparent navbar,
          dissolving seamlessly into the deep plum lower canvas.
         ======================================================================== */}
      <div className="relative z-20 w-full shrink-0 lg:hidden">
        <div className="relative aspect-[1148/865] max-h-[48svh] w-full overflow-hidden sm:max-h-[50svh]">
          <Image
            src={HERO_ARCHITECTURAL_RM_MOBILE_IMAGE}
            alt="Centered monumental architectural concrete RM letters framing the Dubai skyline and Burj Khalifa with an executive standing on a reflective stone floor"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1A0720]/70 via-[#1A0720]/20 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#19091F] via-[#19091F]/78 to-transparent"
          />
        </div>
      </div>

      {/* ========================================================================
          FOREGROUND EDITORIAL LAYOUT (Matches Reference Composition Exactly)
         ======================================================================== */}
      <div className="rma-container relative z-40 -mt-5 flex flex-1 flex-col justify-between bg-transparent pt-2 pb-6 sm:-mt-4 sm:pb-8 lg:mt-0 lg:pt-[clamp(100px,13svh,132px)] lg:pb-[clamp(22px,3.2svh,36px)]">
        {/* Main Editorial Row: Centered Mobile Stack | Left Desktop 2-Line Headline + Dual Pill CTAs */}
        <div className="my-auto flex w-full flex-1 items-center py-2 lg:py-0">
          <div
            ref={leftContentRef}
            className="flex w-full flex-col items-center text-center lg:w-auto lg:max-w-[40%] lg:items-start lg:text-left xl:max-w-[41%] 2xl:max-w-[43%] will-change-transform"
          >
            <h1 className="text-[31px] font-semibold leading-[1.16] tracking-[-0.025em] text-white drop-shadow-[0_6px_24px_rgba(12,4,18,0.55)] sm:text-[38px] md:text-[42px] lg:text-[clamp(24px,2.45vw,32px)] lg:leading-[1.16] xl:text-[clamp(31px,2.55vw,38px)] 2xl:text-[clamp(40px,2.75vw,54px)] 2xl:leading-[1.15]">
              {/* Mobile & Tablet (< 1024px): Balanced centered 3-line editorial lockup */}
              <span className="block lg:hidden">
                {HERO_MOBILE_HEADLINE_LINES.map((line) => (
                  <span
                    key={`${line.prefix}-${line.highlight}`}
                    className="block overflow-hidden pb-0.5 whitespace-nowrap"
                  >
                    <span className="rma-left-line block">
                      {line.prefix}
                      {line.highlight && (
                        <span className="bg-gradient-to-r from-[#E6CA88] via-[#DFB966] to-[#C6A15B] bg-clip-text font-semibold text-transparent">
                          {line.highlight}
                        </span>
                      )}
                      {line.suffix}
                    </span>
                  </span>
                ))}
              </span>

              {/* Desktop (>= 1024px): Exact 2-line left-aligned lockup */}
              <span className="hidden lg:block">
                {HERO_DESKTOP_HEADLINE_LINES.map((line) => (
                  <span
                    key={line.prefix}
                    className="block overflow-hidden pb-1 whitespace-nowrap"
                  >
                    <span className="rma-left-line block">
                      {line.prefix}
                      {line.highlight && (
                        <span className="bg-gradient-to-r from-[#E6CA88] via-[#DFB966] to-[#C6A15B] bg-clip-text font-semibold text-transparent">
                          {line.highlight}
                        </span>
                      )}
                      {line.suffix}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Dual Rounded-Full Pill CTA Buttons */}
            <div className="mt-6 flex w-full max-w-[340px] flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:max-w-none sm:flex-row sm:items-center lg:mt-6 lg:justify-start lg:gap-2.5 xl:mt-7 xl:gap-3.5 2xl:mt-8 2xl:gap-4">
              <a
                href="#calculator"
                className="rma-left-cta group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] px-7 py-3 text-[15px] font-semibold tracking-[0.01em] text-[#190C20] shadow-[0_14px_32px_rgba(25,12,32,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] lg:min-h-[42px] lg:gap-1.5 lg:px-5 lg:py-2 lg:text-[13px] xl:min-h-[46px] xl:gap-2 xl:px-6 xl:py-2.5 xl:text-[14px] 2xl:min-h-[52px] 2xl:gap-2.5 2xl:px-8 2xl:py-3 2xl:text-[15.5px]"
              >
                <span className="whitespace-nowrap">Start Your Business</span>
                <ArrowUpRight
                  className="h-[18px] w-[18px] shrink-0 text-[#190C20] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:h-[15px] lg:w-[15px] xl:h-[16px] xl:w-[16px] 2xl:h-[18px] 2xl:w-[18px]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#why-dubai"
                className="rma-left-cta group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-white/25 bg-[#2A182E]/50 px-6 py-3 text-[15px] font-medium tracking-[0.01em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#DFB966]/80 hover:bg-[#2A182E]/80 hover:text-[#E6CA88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] lg:min-h-[42px] lg:gap-2 lg:px-4 lg:py-2 lg:text-[13px] xl:min-h-[46px] xl:gap-2.5 xl:px-5 xl:py-2.5 xl:text-[14px] 2xl:min-h-[52px] 2xl:gap-3 2xl:px-7 2xl:py-3 2xl:text-[15.5px]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DFB966]/75 bg-[#DFB966]/10 transition-colors duration-300 group-hover:bg-[#DFB966] lg:h-5 lg:w-5 xl:h-6 xl:w-6 2xl:h-7 2xl:w-7">
                  <Play
                    className="h-3 w-3 translate-x-[0.5px] fill-[#DFB966] text-[#DFB966] transition-colors group-hover:fill-[#190C20] group-hover:text-[#190C20] lg:h-2.5 lg:w-2.5 2xl:h-3 2xl:w-3"
                    aria-hidden="true"
                  />
                </span>
                <span className="whitespace-nowrap">Watch Overview</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Bottom Bar: 3 Trust Factors + Right Scroll to Explore (clear of WhatsApp widget) */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 pt-3 sm:flex-row sm:items-end lg:mt-0 lg:pt-0">
            {/* Bottom-Left Highlighted Minimal Trust Dock */}
            <div className="relative grid w-full grid-cols-3 divide-x divide-[#DFB966]/18 overflow-hidden rounded-2xl border border-[#DFB966]/24 bg-[#16081D]/62 px-2 py-3 text-center shadow-[0_14px_38px_rgba(10,3,15,0.48)] backdrop-blur-md sm:flex sm:w-auto sm:items-center sm:px-5 sm:py-3 sm:text-left lg:px-5 lg:py-3 xl:px-6 xl:py-3.5">
              {/* Subtle hairline gold top sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB966]/60 to-transparent"
              />

              <div className="rma-stat-item flex flex-col items-center gap-0.5 px-1.5 sm:items-start sm:pl-0 sm:pr-6 lg:pr-5 xl:pr-7 2xl:pr-9">
                <span
                  ref={companiesCountRef}
                  className="whitespace-nowrap text-[19px] font-semibold leading-[24px] tracking-[-0.02em] text-white tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[22px] sm:leading-[28px] lg:text-[20px] lg:leading-[25px] xl:text-[23px] xl:leading-[29px] 2xl:text-[26px] 2xl:leading-[32px]"
                >
                  5,000+
                </span>
                <span className="text-[10.5px] font-medium leading-[14px] text-white/75 sm:whitespace-nowrap sm:text-[12.5px] lg:text-[11.5px] xl:text-[12.5px]">
                  Companies Formed
                </span>
              </div>

              <a
                href={COMPANY.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="4.8 Star Google Reviews for RichMan Associate"
                className="rma-stat-item group flex flex-col items-center gap-0.5 px-1.5 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] sm:items-start sm:px-6 lg:px-5 xl:px-7 2xl:px-9"
              >
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[19px] font-semibold leading-[24px] tracking-[-0.02em] text-[#E6CA88] tabular-nums drop-shadow-[0_0_12px_rgba(223,185,102,0.32)] sm:text-[22px] sm:leading-[28px] lg:text-[20px] lg:leading-[25px] xl:text-[23px] xl:leading-[29px] 2xl:text-[26px] 2xl:leading-[32px]">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 sm:h-[17px] sm:w-[17px] lg:h-[15px] lg:w-[15px] xl:h-[17px] xl:w-[17px] 2xl:h-[18px] 2xl:w-[18px]"
                  >
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.94-2.86l-3.88-3c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.34a7.2 7.2 0 0 1 0-4.68V6.57H1.29a12 12 0 0 0 0 10.86l3.99-3.09Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.7c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.14 15.24 0 12 0A12 12 0 0 0 1.29 6.57l3.99 3.09C6.23 6.81 8.88 4.7 12 4.7Z"
                    />
                  </svg>
                  <span ref={reviewsCountRef}>4.8</span>
                  <Star
                    className="h-3.5 w-3.5 shrink-0 fill-[#DFB966] text-[#DFB966] sm:h-[17px] sm:w-[17px] lg:h-[15px] lg:w-[15px] xl:h-[17px] xl:w-[17px] 2xl:h-[18px] 2xl:w-[18px]"
                    aria-hidden="true"
                  />
                </span>
                <span className="text-[10.5px] font-medium leading-[14px] text-white/80 transition-colors group-hover:text-[#E6CA88] sm:whitespace-nowrap sm:text-[12.5px] lg:text-[11.5px] xl:text-[12.5px]">
                  Google Reviews
                </span>
              </a>

              <div className="rma-stat-item flex flex-col items-center gap-0.5 px-1.5 sm:items-start sm:pl-6 sm:pr-0 lg:pl-5 xl:pl-7 2xl:pl-9">
                <span
                  ref={experienceCountRef}
                  className="whitespace-nowrap text-[19px] font-semibold leading-[24px] tracking-[-0.02em] text-white tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[22px] sm:leading-[28px] lg:text-[20px] lg:leading-[25px] xl:text-[23px] xl:leading-[29px] 2xl:text-[26px] 2xl:leading-[32px]"
                >
                  5+ Years
                </span>
                <span className="text-[10.5px] font-medium leading-[14px] text-white/75 sm:whitespace-nowrap sm:text-[12.5px] lg:text-[11.5px] xl:text-[12.5px]">
                  In The Business
                </span>
              </div>
            </div>

            {/* Bottom-Right: SCROLL TO EXPLORE + Circular Downward Arrow (clear of fixed bottom-5 right-5 WhatsApp widget) */}
            <a
              ref={scrollCueRef}
              href="#why-dubai"
              className="rma-scroll-cue group hidden items-center gap-3 self-end pr-[74px] text-[11.5px] font-medium uppercase tracking-[0.18em] text-white/85 transition-colors duration-300 hover:text-[#DFB966] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] sm:inline-flex lg:pr-[82px] lg:text-[12px] will-change-transform"
            >
              <span className="whitespace-nowrap">Scroll to Explore</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#190C20]/40 backdrop-blur-sm transition-all duration-300 group-hover:border-[#DFB966] group-hover:bg-[#190C20]/70">
                <ArrowDown
                  className="h-4 w-4 text-[#DFB966] transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div >
        </div >
    </section >
  );
}