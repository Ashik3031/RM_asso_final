"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, ChevronRight, Star } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";

const ABOUT_HERO_IMAGE = PAGE_IMAGES.aboutHero;

const ABOUT_HEADLINE_LINES = [
  { prefix: "Not Just Consultants.", highlight: "", suffix: "" },
  { prefix: "Your Strategic ", highlight: "UAE", suffix: " Partner." },
] as const;

export function AboutHeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageParallaxRef = useRef<HTMLDivElement>(null);
  const stageCameraRef = useRef<HTMLDivElement>(null);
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

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            ".rma-about-fade",
            ".rma-about-line",
            ".rma-about-cta",
            ".rma-about-stat",
            ".rma-about-scroll",
          ],
          { opacity: 1, y: 0, yPercent: 0 }
        );
        return;
      }

      gsap.set(stageCameraRef.current, {
        scale: 1.06,
        transformOrigin: "65% 55%",
      });
      gsap.set(".rma-about-fade", { opacity: 0, y: 14 });
      gsap.set(".rma-about-line", { yPercent: 108, opacity: 0 });
      gsap.set(".rma-about-cta", { opacity: 0, y: 16 });
      gsap.set(".rma-about-stat", { opacity: 0, y: 16 });
      gsap.set(".rma-about-scroll", { opacity: 0, y: 12 });

      const counters = { companies: 0, reviews: 0, experience: 0 };
      if (companiesCountRef.current) companiesCountRef.current.textContent = "0+";
      if (reviewsCountRef.current) reviewsCountRef.current.textContent = "0.0";
      if (experienceCountRef.current)
        experienceCountRef.current.textContent = "0+ Years";

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(
        stageCameraRef.current,
        { scale: 1, duration: 1.8, ease: "power3.out" },
        0
      )
        .to(
          ".rma-about-fade",
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          0.18
        )
        .to(
          ".rma-about-line",
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: "power4.out",
          },
          0.25
        )
        .to(
          ".rma-about-cta",
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
          0.65
        )
        .to(
          ".rma-about-stat",
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 },
          0.9
        )
        .to(
          counters,
          {
            companies: 5000,
            duration: 1.35,
            ease: "power2.out",
            onUpdate: () => {
              if (companiesCountRef.current) {
                companiesCountRef.current.textContent = `${Math.round(
                  counters.companies
                ).toLocaleString("en-US")}+`;
              }
            },
          },
          0.95
        )
        .to(
          counters,
          {
            reviews: 4.8,
            duration: 1.15,
            ease: "power2.out",
            onUpdate: () => {
              if (reviewsCountRef.current) {
                reviewsCountRef.current.textContent =
                  counters.reviews.toFixed(1);
              }
            },
          },
          1.05
        )
        .to(
          counters,
          {
            experience: 5,
            duration: 0.95,
            ease: "power2.out",
            onUpdate: () => {
              if (experienceCountRef.current) {
                experienceCountRef.current.textContent = `${Math.round(
                  counters.experience
                )}+ Years`;
              }
            },
          },
          1.15
        )
        .to(
          ".rma-about-scroll",
          { opacity: 1, y: 0, duration: 0.7 },
          1.25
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
            stageParallaxRef.current,
            {
              scale: 1.09,
              yPercent: 4,
              transformOrigin: "65% 55%",
              ease: "none",
            },
            0
          )
          .to(
            leftContentRef.current,
            { y: -32, opacity: 0.15, ease: "none" },
            0.08
          )
          .to(
            scrollCueRef.current,
            { y: 14, opacity: 0, ease: "none" },
            0.04
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="About RichMan Associate — Your Strategic UAE Business Partner"
      className="relative isolate flex min-h-[92svh] w-full flex-col overflow-hidden bg-[#220831] text-[#F5EFE7] lg:h-[94svh] lg:min-h-[640px] lg:max-h-[920px]"
    >
      {/* Full-Bleed Architectural Plum Twilight Dubai Skyline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 z-10 overflow-hidden"
      >
        <div
          ref={stageParallaxRef}
          className="relative h-full w-full will-change-transform"
        >
          <div
            ref={stageCameraRef}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={ABOUT_HERO_IMAGE}
              alt="Executive walking toward the Burj Khalifa and Dubai skyline beneath a golden architectural canopy at plum twilight"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-[64%_52%] sm:object-[62%_50%] lg:object-center"
            />
          </div>
        </div>
      </div>

      {/* Subtle Centered Royal Plum Contrast Scrims (Synced with Home Page) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "radial-gradient(68% 62% at 50% 48%, rgba(44, 13, 62, 0.78) 0%, rgba(36, 10, 51, 0.6) 56%, rgba(28, 7, 40, 0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#210730]/75 via-[#210730]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#210730]/92 via-[#210730]/40 to-transparent"
      />

      {/* Foreground Content Container */}
      <div className="rma-container relative z-30 flex flex-1 flex-col justify-between pt-[104px] pb-7 sm:pt-[118px] sm:pb-9 lg:pt-[clamp(112px,14svh,140px)] lg:pb-[clamp(24px,3.5svh,38px)]">
        {/* Main Centered Editorial Content */}
        <div className="my-auto flex w-full flex-1 items-center justify-center py-6 lg:py-0">
          <div
            ref={leftContentRef}
            className="mx-auto flex w-full max-w-3xl flex-col items-center text-center will-change-transform"
          >
            {/* Minimal Breadcrumb Pill */}
            <nav
              aria-label="Breadcrumb"
              className="rma-about-fade mb-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#2A0D3B]/65 px-4 py-1.5 text-[12px] font-medium text-lavender/90 backdrop-blur-md"
            >
              <Link
                href="/"
                className="transition-colors hover:text-gold-soft"
              >
                Home
              </Link>
              <ChevronRight
                className="h-3.5 w-3.5 text-gold-soft/75"
                aria-hidden="true"
              />
              <span className="text-gold-soft" aria-current="page">
                About Us
              </span>
            </nav>

            {/* Bold 2-Line Centered Editorial Headline */}
            <h1 className="text-[32px] font-semibold leading-[1.14] tracking-[-0.025em] text-white drop-shadow-[0_6px_24px_rgba(12,4,18,0.55)] sm:text-[42px] md:text-[48px] lg:text-[clamp(40px,3.8vw,58px)] lg:leading-[1.12]">
              {ABOUT_HEADLINE_LINES.map((line) => (
                <span
                  key={line.prefix}
                  className="block overflow-hidden pb-1"
                >
                  <span className="rma-about-line block">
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
            </h1>

            {/* Editorial Subtitle */}
            <p className="rma-about-fade mt-4 max-w-2xl text-pretty text-[15.5px] leading-[1.68] text-lavender/95 sm:text-[17px] lg:mt-5 lg:text-[17.5px]">
              RichMan Associate is a Dubai-based corporate consultancy built on
              integrity, confidentiality, and one-on-one founder counsel across
              the United Arab Emirates.
            </p>

            {/* Dual Rounded-Full Pill CTA Buttons (Centered) */}
            <div className="mt-7 flex w-full max-w-[340px] flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:max-w-none sm:flex-row sm:items-center lg:mt-8 lg:gap-4">
              <a
                href="#meet-our-team"
                className="rma-about-cta group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] px-7 py-3 text-[14.5px] font-semibold tracking-[0.01em] text-[#190C20] shadow-[0_14px_32px_rgba(25,12,32,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] lg:min-h-[52px] lg:px-8 lg:text-[15px]"
              >
                <span className="whitespace-nowrap">Meet Our Dubai Team</span>
                <ArrowUpRight
                  className="h-[18px] w-[18px] shrink-0 text-[#190C20] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#our-story"
                className="rma-about-cta group inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full border border-white/25 bg-[#2A182E]/50 px-6 py-3 text-[14.5px] font-medium tracking-[0.01em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#DFB966]/80 hover:bg-[#2A182E]/80 hover:text-[#E6CA88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] lg:min-h-[52px] lg:px-7 lg:text-[15px]"
              >
                <span className="whitespace-nowrap">Our Story &amp; Values</span>
                <ArrowDown
                  className="h-4 w-4 shrink-0 text-[#DFB966] transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Bottom Bar: Highlighted Minimal Trust Dock + Scroll Cue */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 pt-3 sm:flex-row sm:items-end lg:mt-0 lg:pt-0">
          {/* Bottom-Left Highlighted Minimal Trust Dock (Stays Solid on Scroll) */}
          <div className="relative grid w-full grid-cols-3 divide-x divide-[#DFB966]/18 overflow-hidden rounded-2xl border border-[#DFB966]/26 bg-[#270C37]/72 px-2 py-3 text-center shadow-[0_14px_38px_rgba(25,5,31,0.42)] backdrop-blur-md sm:flex sm:w-auto sm:items-center sm:px-5 sm:py-3 sm:text-left lg:px-5 lg:py-3 xl:px-6 xl:py-3.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB966]/60 to-transparent"
            />

            <div className="rma-about-stat flex flex-col items-center gap-0.5 px-1.5 sm:items-start sm:pl-0 sm:pr-6 lg:pr-5 xl:pr-7 2xl:pr-9">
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
              className="rma-about-stat group flex flex-col items-center gap-0.5 px-1.5 transition-opacity duration-200 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] sm:items-start sm:px-6 lg:px-5 xl:px-7 2xl:px-9"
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

            <div className="rma-about-stat flex flex-col items-center gap-0.5 px-1.5 sm:items-start sm:pl-6 sm:pr-0 lg:pl-5 xl:pl-7 2xl:pl-9">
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

          {/* Bottom-Right: Scroll to Explore Cue (Clear of WhatsApp Widget) */}
          <a
            ref={scrollCueRef}
            href="#our-story"
            className="rma-about-scroll group hidden items-center gap-3 self-end pr-[74px] text-[11.5px] font-medium uppercase tracking-[0.18em] text-white/85 transition-colors duration-300 hover:text-[#DFB966] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB966] sm:inline-flex lg:pr-[82px] lg:text-[12px] will-change-transform"
          >
            <span className="whitespace-nowrap">Scroll to Explore</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#190C20]/40 backdrop-blur-sm transition-all duration-300 group-hover:border-[#DFB966] group-hover:bg-[#190C20]/70">
              <ArrowDown
                className="h-4 w-4 text-[#DFB966] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
