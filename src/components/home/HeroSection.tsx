"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  CreditCard,
  IdCard,
  Play,
  type LucideIcon,
} from "lucide-react";

const HERO_ARCHITECTURAL_R_IMAGE = "/images/hero-architectural-r-plum.jpg";

// Pixel-traced contour of the upper concrete R cap & shoulders in hero-architectural-r-plum.jpg (1672x941).
// Used on a pixel-locked foreground copy of the exact same source image so "Richman Associates" sits subtly behind the upper R.
const UPPER_R_CLIP_PATH =
  "polygon(29.3% 25.9%, 58.0% 25.9%, 60.0% 26.35%, 62.0% 27.1%, 64.0% 28.27%, 66.0% 30.07%, 68.0% 32.84%, 70.0% 37.94%, 70.8% 43.0%, 60.2% 43.0%, 59.2% 38.0%, 57.9% 36.0%, 56.0% 33.8%, 53.5% 32.5%, 43.9% 32.5%, 43.9% 43.0%, 33.0% 43.0%, 33.0% 33.8%, 32.1% 30.8%, 30.8% 28.8%)";

// Seamless vertical backdrop sampled directly from hero-architectural-r-plum.jpg edges so ultra-wide screens never over-zoom/crop the 16:9 composition.
const SEAMLESS_PLUM_BACKDROP =
  "linear-gradient(180deg, #230B25 0%, #2A102D 10%, #331434 20%, #401B3D 30%, #4F2549 40%, #623353 50%, #82495C 60%, #864750 70%, #693A44 78%, #784651 82%, #6D3F49 88%, #492B37 95%, #3D2330 100%)";

interface ServiceCardItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

const SERVICE_CARDS: readonly ServiceCardItem[] = [
  {
    title: "Company Formation",
    href: "#jurisdictions",
    icon: Building2,
  },
  {
    title: "Corporate Banking",
    href: "#solutions",
    icon: CreditCard,
  },
  {
    title: "UAE Residency",
    href: "#solutions",
    icon: IdCard,
  },
] as const;

const LEFT_HEADLINE_LINES = [
  { text: "Establish,", highlightUae: false },
  { text: "Structure & Grow", highlightUae: false },
  { text: "Your Business", highlightUae: false },
  { text: "in the ", highlightUae: true },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  // Desktop architectural 16:9 stage refs
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const stageAmbientRef = useRef<HTMLDivElement>(null);
  const stageCameraRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);
  const floorReflectRef = useRef<HTMLDivElement>(null);
  const scrollVeilRef = useRef<HTMLDivElement>(null);

  const brandHeadlineRef = useRef<HTMLDivElement>(null);
  const brandAnchorRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightCardsRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  const companiesCountRef = useRef<HTMLSpanElement>(null);
  const ownershipCountRef = useRef<HTMLSpanElement>(null);
  const timelineCountRef = useRef<HTMLSpanElement>(null);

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
    let quickAnchorX: ((value: number) => gsap.core.Tween) | null = null;
    let quickAnchorY: ((value: number) => gsap.core.Tween) | null = null;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(curtainRef.current, { autoAlpha: 0 });
        gsap.set(
          [
            ".rma-brand-title",
            ".rma-left-line",
            ".rma-left-cta",
            ".rma-service-card",
            ".rma-stat-item",
            ".rma-scroll-cue",
          ],
          { opacity: 1, x: 0, y: 0, yPercent: 0 }
        );
        gsap.set(".rma-gold-rule", { scaleX: 1 });
        return;
      }

      // Initial cinematic states (starts from Deep Plum #190C20)
      gsap.set(curtainRef.current, { autoAlpha: 1 });
      gsap.set(stageCameraRef.current, {
        scale: 1.055,
        yPercent: 1.2,
        transformOrigin: "49% 60%",
      });
      gsap.set(innerGlowRef.current, { opacity: 0 });
      gsap.set(floorReflectRef.current, { opacity: 0 });

      // Main headline emerges clearly from behind the upper architectural R
      gsap.set(".rma-brand-title", { yPercent: 84, opacity: 0 });
      gsap.set(".rma-gold-rule", { scaleX: 0, transformOrigin: "left center" });
      gsap.set(".rma-left-line", { yPercent: 108, opacity: 0 });
      gsap.set(".rma-left-cta", { opacity: 0, y: 18 });
      gsap.set(".rma-service-card", { opacity: 0, x: 32 });
      gsap.set(".rma-stat-item", { opacity: 0, y: 20 });
      gsap.set(".rma-scroll-cue", { opacity: 0, y: 14 });

      const counters = { companies: 0, ownership: 0, daysMin: 1, daysMax: 3 };
      if (companiesCountRef.current) companiesCountRef.current.textContent = "0+";
      if (ownershipCountRef.current) ownershipCountRef.current.textContent = "0%";
      if (timelineCountRef.current)
        timelineCountRef.current.textContent = "1–3 Days";

      // Coordinated ~5.2s architectural entrance sequence
      const entrance = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          // Restrained continuous ambient breathing (never over-zooms)
          if (stageAmbientRef.current) {
            ambientTween = gsap.to(stageAmbientRef.current, {
              scale: 1.016,
              duration: 16,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              transformOrigin: "49% 60%",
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
              opacity: 0.36,
              xPercent: 1.2,
              duration: 10,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          }
        },
      });

      // 1. Lift Deep Plum curtain -> reveal Dubai architectural environment
      entrance.to(
        curtainRef.current,
        {
          autoAlpha: 0,
          duration: 1.1,
          ease: "power2.inOut",
        },
        0.1
      );

      // 2. Subtle camera settle onto the complete architectural R & skyline
      entrance.to(
        stageCameraRef.current,
        {
          scale: 1,
          yPercent: 0,
          duration: 2.1,
          ease: "power3.out",
        },
        0.2
      );

      entrance.to(
        innerGlowRef.current,
        {
          opacity: 0.28,
          duration: 1.7,
          ease: "power2.out",
        },
        0.8
      );

      entrance.to(
        floorReflectRef.current,
        {
          opacity: 0.24,
          duration: 1.6,
          ease: "power2.out",
        },
        1.0
      );

      // 3. "Richman Associates" rises smoothly from behind the upper concrete R
      entrance.to(
        ".rma-brand-title",
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.45,
          ease: "power4.out",
        },
        1.1
      );

      // 4. Left-side gold rule, 4-line headline & CTA buttons
      entrance.to(
        ".rma-gold-rule",
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.inOut",
        },
        1.95
      );

      entrance.to(
        ".rma-left-line",
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: "power4.out",
        },
        2.1
      );

      entrance.to(
        ".rma-left-cta",
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
        },
        2.7
      );

      // 5. Three right-side service cards glide in individually
      entrance.to(
        ".rma-service-card",
        {
          opacity: 1,
          x: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
        },
        2.95
      );

      // 6. Bottom statistics rise + numeric counters + Scroll cue
      entrance.to(
        ".rma-stat-item",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
        },
        3.5
      );

      entrance.to(
        counters,
        {
          companies: 71830,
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
        3.55
      );

      entrance.to(
        counters,
        {
          ownership: 100,
          duration: 1.25,
          ease: "power2.out",
          onUpdate: () => {
            if (ownershipCountRef.current) {
              ownershipCountRef.current.textContent = `${Math.round(
                counters.ownership
              )}%`;
            }
          },
        },
        3.7
      );

      entrance.to(
        counters,
        {
          daysMin: 3,
          daysMax: 5,
          duration: 0.95,
          ease: "power2.out",
          onUpdate: () => {
            if (timelineCountRef.current) {
              timelineCountRef.current.textContent = `${Math.round(
                counters.daysMin
              )}–${Math.round(counters.daysMax)} Days`;
            }
          },
        },
        3.85
      );

      entrance.to(
        ".rma-scroll-cue",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        4.25
      );

      // ScrollTrigger: Architectural camera push toward the R & layered parallax exit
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
              transformOrigin: "49% 60%",
              ease: "none",
            },
            0
          )
          .to(
            brandHeadlineRef.current,
            {
              y: 44,
              scale: 0.96,
              opacity: 0,
              ease: "none",
            },
            0.05
          )
          .to(
            leftContentRef.current,
            {
              y: -38,
              x: -18,
              opacity: 0,
              ease: "none",
            },
            0.08
          )
          .to(
            rightCardsRef.current,
            {
              y: -34,
              x: 20,
              opacity: 0,
              ease: "none",
            },
            0.08
          )
          .to(
            bottomBarRef.current,
            {
              y: 22,
              opacity: 0,
              ease: "none",
            },
            0.04
          )
          .to(
            scrollVeilRef.current,
            {
              opacity: 0.5,
              ease: "none",
            },
            0.38
          );
      });

      // Responsive 3D depth parallax: foreground architectural R & image glide smoothly while the bold headline stays anchored behind the R
      if (window.matchMedia("(pointer: fine)").matches) {
        if (stageCameraRef.current) {
          quickParallaxX = gsap.quickTo(stageCameraRef.current, "x", {
            duration: 0.9,
            ease: "power3.out",
          });
          quickParallaxY = gsap.quickTo(stageCameraRef.current, "y", {
            duration: 0.9,
            ease: "power3.out",
          });
        }
        if (brandAnchorRef.current) {
          quickAnchorX = gsap.quickTo(brandAnchorRef.current, "x", {
            duration: 0.9,
            ease: "power3.out",
          });
          quickAnchorY = gsap.quickTo(brandAnchorRef.current, "y", {
            duration: 0.9,
            ease: "power3.out",
          });
        }
      }
    }, section);

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      if (quickParallaxX && quickParallaxY) {
        quickParallaxX(-nx * 18);
        quickParallaxY(-ny * 10);
      }
      // Counter-offset keeps the distant headline solidly anchored while the foreground R & image shift smoothly across it
      if (quickAnchorX && quickAnchorY) {
        quickAnchorX(nx * 15);
        quickAnchorY(ny * 8);
      }
    };

    const handlePointerLeave = () => {
      if (quickParallaxX && quickParallaxY) {
        quickParallaxX(0);
        quickParallaxY(0);
      }
      if (quickAnchorX && quickAnchorY) {
        quickAnchorX(0);
        quickAnchorY(0);
      }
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
      aria-label="Richman Associates — UAE Business Advisory"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#190C20] text-[#F5EFE7] lg:h-[100svh] lg:min-h-[680px]"
    >
      {/* Seamless pixel-matched plum twilight backdrop for ultra-wide viewports (> 16:9) & mobile sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ backgroundImage: SEAMLESS_PLUM_BACKDROP }}
      />

      {/* ========================================================================
          DESKTOP (>= 1024px): UNZOOMED 16:9 ARCHITECTURAL STAGE
          Keeps exact 1672x941 aspect ratio so 100% of the R, surrounding skyline,
          Burj Khalifa, businessman + legs + floor reflection stay visible without
          excessive cover-cropping, AND pixel-locks the "Richman Associates"
          headline subtly behind the upper edge of the concrete R.
         ======================================================================== */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden items-end justify-center overflow-hidden lg:flex">
        <div
          ref={stageParallaxRef}
          className="relative flex h-full w-full items-end justify-center will-change-transform"
        >
          <div
            ref={stageAmbientRef}
            className="relative flex h-full w-full items-end justify-center will-change-transform"
          >
            <div
              ref={stageCameraRef}
              className="relative aspect-[1672/941] h-[90%] shrink-0 will-change-transform xl:h-[91%]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
              }}
            >
              {/* Layer 1 (z-10): Untouched high-resolution background image */}
              <Image
                src={HERO_ARCHITECTURAL_R_IMAGE}
                alt="Monumental architectural concrete letter R framing the Dubai skyline and Burj Khalifa with an executive standing on a reflective stone floor under a plum twilight sky"
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-fill"
              />

              {/* Soft top sky seam blend for zoomed-out 91% desktop stage */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#230B25] via-[#230B25]/45 to-transparent"
              />

              {/* Subtle warm inner-R atmospheric light & glossy floor reflection */}
              <div
                ref={innerGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light will-change-transform"
                style={{
                  background:
                    "radial-gradient(32% 38% at 54% 52%, rgba(198, 161, 91, 0.42) 0%, rgba(245, 239, 231, 0.12) 48%, rgba(25, 12, 32, 0) 76%)",
                }}
              />
              <div
                ref={floorReflectRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] mix-blend-soft-light will-change-transform"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(198, 161, 91, 0) 0%, rgba(198, 161, 91, 0.18) 50%, rgba(245, 239, 231, 0.1) 100%)",
                }}
              />

              {/* Layer 2 (z-20): Main Headline — Bigger, thicker logo-matched Cinzel Roman serif on ONE SINGLE LINE, anchored solidly while the foreground R & image shift smoothly */}
              <div
                ref={brandHeadlineRef}
                className="pointer-events-none absolute inset-x-0 bottom-[71.9%] z-20 flex justify-center will-change-transform"
              >
                <div ref={brandAnchorRef} className="will-change-transform">
                  <h1
                    style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
                    className="rma-brand-title whitespace-nowrap font-bold uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(52px,9.2svh,122px)]"
                  >
                    <span className="text-[#F5EFE7] drop-shadow-[0_6px_26px_rgba(25,12,32,0.5)]">
                      <span className="text-[1.12em]">R</span>ichman
                    </span>{" "}
                    <span className="bg-gradient-to-r from-[#E6CA88] via-[#C6A15B] to-[#D8B872] bg-clip-text text-transparent drop-shadow-[0_6px_26px_rgba(25,12,32,0.42)]">
                      Associates
                    </span>
                  </h1>
                </div>
              </div>

              {/* Layer 3 (z-30): Pixel-locked upper concrete R cap overlapping lower ~18% of the headline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30"
                style={{ clipPath: UPPER_R_CLIP_PATH }}
              >
                <Image
                  src={HERO_ARCHITECTURAL_R_IMAGE}
                  alt=""
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-fill"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal directional readability edges on desktop (keeps R, skyline & textures sharp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden h-24 bg-gradient-to-b from-[#190C20]/50 via-[#190C20]/15 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-24 bg-gradient-to-t from-[#190C20]/70 via-[#190C20]/25 to-transparent lg:block"
      />

      {/* Scroll-driven transition veil toward next section */}
      <div
        ref={scrollVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-[#190C20] opacity-0"
      />

      {/* Opening Curtain: Deep Plum (#190C20) lifts cleanly on load */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-50 bg-[#190C20]"
      />

      {/* ========================================================================
          MOBILE & TABLET ARCHITECTURAL STAGE (< 1024px: 360px, 390px, 768px)
          Preserves complete architectural R, Burj Khalifa, surrounding skyline,
          and executive figure without excessive vertical cover-cropping.
         ======================================================================== */}
      <div className="relative z-20 w-full bg-[#230B25] pt-[74px] sm:pt-[82px] lg:hidden">
        <div className="relative flex w-full justify-center overflow-hidden">
          <div className="relative aspect-[1672/941] w-full max-w-none shrink-0">
            {/* Mobile/Tablet Layer 1: High-res architectural R & Dubai skyline (100% unzoomed width) */}
            <Image
              src={HERO_ARCHITECTURAL_R_IMAGE}
              alt="Monumental architectural concrete letter R framing the Dubai skyline and Burj Khalifa with an executive standing on a reflective stone floor under a plum twilight sky"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-fill"
            />

            {/* Mobile/Tablet Layer 2: Bigger, thicker logo-matched Cinzel Roman serif single-line "Richman Associates" subtly behind upper concrete R */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[71.9%] z-20 flex justify-center">
              <p
                style={{ fontFamily: "var(--font-cinzel), Georgia, serif" }}
                className="rma-brand-title whitespace-nowrap font-bold uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(24px,6.8vw,54px)]"
              >
                <span className="text-[#F5EFE7] drop-shadow-[0_4px_16px_rgba(25,12,32,0.5)]">
                  <span className="text-[1.12em]">R</span>ichman
                </span>{" "}
                <span className="bg-gradient-to-r from-[#E6CA88] via-[#C6A15B] to-[#D8B872] bg-clip-text text-transparent">
                  Associates
                </span>
              </p>
            </div>

            {/* Mobile/Tablet Layer 3: Upper concrete R cap overlapping bottom edge of headline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30"
              style={{ clipPath: UPPER_R_CLIP_PATH }}
            >
              <Image
                src={HERO_ARCHITECTURAL_R_IMAGE}
                alt=""
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-fill"
              />
            </div>

            {/* Soft top & bottom seam blends into the plum sky & floor deck */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-10 bg-gradient-to-b from-[#230B25] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-14 bg-gradient-to-t from-[#190C20] to-transparent"
            />
          </div>
        </div>
      </div>

      {/* ========================================================================
          FOREGROUND CONTENT CONTAINER (Three-Zone Desktop + Structured Tablet/Mobile Deck)
         ======================================================================== */}
      <div className="rma-container relative z-40 flex flex-1 flex-col justify-between bg-[#190C20] pt-6 pb-8 md:pt-7 md:pb-8 lg:bg-transparent lg:pt-[clamp(140px,22svh,215px)] lg:pb-[clamp(16px,2.4svh,26px)]">
        {/* THREE-ZONE DESKTOP / TWO-COLUMN TABLET / CENTERED MINIMAL MOBILE */}
        <div className="grid w-full flex-1 grid-cols-1 items-center gap-6 md:grid-cols-2 md:items-center md:gap-8 lg:grid-cols-[minmax(0,25%)_minmax(0,53%)_minmax(0,22%)] lg:gap-5">
          {/* LEFT ZONE (~25% desktop width) — Centered on mobile, cleanly left-aligned on tablet/desktop */}
          <div
            ref={leftContentRef}
            className="flex flex-col items-center text-center md:items-start md:text-left lg:pl-2 will-change-transform"
          >


            <h2 className="text-[27px] font-semibold leading-[1.16] tracking-[-0.025em] text-[#F5EFE7] drop-shadow-[0_4px_16px_rgba(25,12,32,0.5)] sm:text-[32px] md:text-[30px] lg:text-[clamp(22px,1.95vw,33px)] lg:leading-[1.15]">
              {LEFT_HEADLINE_LINES.map((line) => (
                <span key={line.text} className="block overflow-hidden pb-0.5">
                  <span className="rma-left-line block">
                    {line.text}
                    {line.highlightUae && (
                      <span className="text-[#C6A15B]">UAE.</span>
                    )}
                  </span>
                </span>
              ))}
            </h2>

            {/* Action Buttons */}
            <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center md:justify-start lg:flex-col lg:items-start 2xl:flex-row 2xl:items-center">
              <a
                href="#calculator"
                className="rma-left-cta group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B38A3E] via-[#C6A15B] to-[#D9BC7A] px-6 py-2.5 text-[14px] font-semibold tracking-[0.01em] text-[#190C20] shadow-[0_12px_28px_rgba(25,12,32,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] md:min-h-[42px] md:px-5 md:text-[13.5px] xl:min-h-[44px] xl:px-5.5 xl:text-[14px]"
              >
                <span className="whitespace-nowrap">Start Your Business</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#190C20] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#why-dubai"
                className="rma-left-cta group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border border-[#F5EFE7]/25 bg-[#190C20]/45 px-5 py-2.5 text-[14px] font-medium tracking-[0.01em] text-[#F5EFE7] backdrop-blur-md transition-all duration-300 hover:border-[#C6A15B]/80 hover:bg-[#190C20]/70 hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] md:min-h-[42px] md:px-4.5 md:py-2 md:text-[13.5px] xl:min-h-[44px] xl:px-5 xl:text-[14px]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/70 bg-[#C6A15B]/15 transition-colors duration-300 group-hover:bg-[#C6A15B]">
                  <Play
                    className="h-2.5 w-2.5 translate-x-[0.5px] fill-[#C6A15B] text-[#C6A15B] transition-colors group-hover:fill-[#190C20] group-hover:text-[#190C20]"
                    aria-hidden="true"
                  />
                </span>
                <span className="whitespace-nowrap">Watch Overview</span>
              </a>
            </div>
          </div>

          {/* CENTRE ZONE (~53% desktop width) — Dedicated Unobstructed Architectural R, Burj Khalifa & Businessman */}
          <div aria-hidden="true" className="hidden lg:block" />

          {/* RIGHT ZONE (~22% desktop width) — Hidden on mobile (< 768px), vertically aligned on tablet & desktop */}
          <div
            ref={rightCardsRef}
            className="hidden md:flex md:flex-col md:items-end md:gap-3 lg:gap-3.5 lg:pr-3 xl:pr-4 will-change-transform"
          >
            {SERVICE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  className="rma-service-card group flex w-full items-center gap-3 rounded-2xl border border-[#F5EFE7]/18 bg-[#190C20]/50 px-3.5 py-3 shadow-[0_14px_34px_rgba(12,4,18,0.38)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6A15B]/75 hover:bg-[#190C20]/72 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] md:max-w-[280px] lg:max-w-[232px] lg:gap-3.5 lg:px-4 lg:py-3.5 lg:hover:translate-y-0 lg:hover:-translate-x-1 xl:max-w-[248px]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/40 bg-[#352047]/70 text-[#C6A15B] transition-colors duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#190C20] lg:h-10 lg:w-10">
                    <Icon
                      className="h-[17px] w-[17px] lg:h-[18px] lg:w-[18px]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13px] font-medium leading-[18px] tracking-[-0.01em] text-[#F5EFE7] lg:text-[13.5px] xl:text-[14px]">
                    {card.title}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[#F5EFE7]/45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6A15B] lg:h-4 lg:w-4"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* DEDICATED BOTTOM CONTENT AREA — Statistics Left + Scroll to Explore Right (clear of WhatsApp button & businessman) */}
        <div
          ref={bottomBarRef}
          className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-[#F5EFE7]/12 pt-5 sm:flex-row sm:items-end lg:mt-2 lg:border-t-0 lg:pl-2 lg:pt-0 will-change-transform"
        >
          {/* Bottom-Left Horizontal Statistics (centered on mobile, left-aligned on tablet/desktop) */}
          <div className="grid w-full grid-cols-3 divide-x divide-[#F5EFE7]/22 text-center sm:w-auto sm:flex sm:items-center sm:text-left">
            <div className="rma-stat-item flex flex-col items-center gap-0.5 px-2 sm:items-start sm:pl-0 sm:pr-6 lg:pr-8">
              <span
                ref={companiesCountRef}
                className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-[#F5EFE7] tabular-nums sm:text-[21px] sm:leading-[26px] lg:text-[24px]"
              >
                71,830+
              </span>
              <span className="text-[10.5px] font-medium leading-[14px] tracking-[0.02em] text-[#F5EFE7]/75 sm:whitespace-nowrap sm:text-[12px]">
                Companies Formed
              </span>
            </div>

            <div className="rma-stat-item flex flex-col items-center gap-0.5 px-2 sm:items-start sm:px-6 lg:px-8">
              <span
                ref={ownershipCountRef}
                className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-[#C6A15B] tabular-nums sm:text-[21px] sm:leading-[26px] lg:text-[24px]"
              >
                100%
              </span>
              <span className="text-[10.5px] font-medium leading-[14px] tracking-[0.02em] text-[#F5EFE7]/75 sm:whitespace-nowrap sm:text-[12px]">
                Foreign Ownership
              </span>
            </div>

            <div className="rma-stat-item flex flex-col items-center gap-0.5 px-2 sm:items-start sm:pl-6 sm:pr-0 lg:pl-8">
              <span
                ref={timelineCountRef}
                className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-[#F5EFE7] tabular-nums sm:text-[21px] sm:leading-[26px] lg:text-[24px]"
              >
                3–5 Days
              </span>
              <span className="text-[10.5px] font-medium leading-[14px] tracking-[0.02em] text-[#F5EFE7]/75 sm:whitespace-nowrap sm:text-[12px]">
                Setup Timeline
              </span>
            </div>
          </div>

          {/* Bottom-Right: Circular Downward Arrow + Scroll to Explore (clear of fixed bottom-5 right-5 WhatsApp widget) */}
          <a
            href="#why-dubai"
            className="rma-scroll-cue group hidden items-center gap-2.5 self-end pr-[74px] text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFE7]/85 transition-colors duration-300 hover:text-[#C6A15B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] sm:inline-flex lg:gap-3 lg:pr-[78px] lg:text-[11.5px]"
          >
            <span className="whitespace-nowrap">Scroll to Explore</span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5EFE7]/30 bg-[#190C20]/45 backdrop-blur-sm transition-all duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#190C20]/75 lg:h-10 lg:w-10">
              <ArrowDown
                className="h-4 w-4 text-[#C6A15B] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}