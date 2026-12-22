"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  IdCard,
  Landmark,
  MapPin,
  Store,
  Tag,
  type LucideIcon,
} from "lucide-react";

interface StepItem {
  number: number;
  question: string;
  subtitle: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

const STEPS: StepItem[] = [
  {
    number: 1,
    question: "What will my company do?",
    subtitle: "Business activity",
    title: "Choose Business Activity",
    description:
      "We assist you in shortlisting the exact business activities that fit your industry domain.",
    href: "#calculator",
    icon: Store,
  },
  {
    number: 2,
    question: "Where should I set up?",
    subtitle: "Jurisdiction",
    title: "Select Your Jurisdiction",
    description:
      "Every entrepreneur has different needs—we help match you to Mainland, Free Zone, or Offshore.",
    href: "#jurisdictions",
    icon: MapPin,
  },
  {
    number: 3,
    question: "Can I use my own name?",
    subtitle: "Trade name",
    title: "Trade Name",
    description:
      "We ensure your trade name meets UAE naming compliance so you never face unnecessary rejections.",
    href: "#calculator",
    icon: Tag,
  },
  {
    number: 4,
    question: "How do I get licensed?",
    subtitle: "Business license",
    title: "Business License",
    description:
      "Our dedicated PRO submits incorporation documents to the relevant authority to obtain your trade license.",
    href: "#calculator",
    icon: BadgeCheck,
  },
  {
    number: 5,
    question: "How do I get residency?",
    subtitle: "Visas",
    title: "Visas",
    description:
      "We structure cost-efficient UAE residence and employee visa allocations aligned with your budget.",
    href: "#calculator",
    icon: IdCard,
  },
  {
    number: 6,
    question: "How do we bank locally?",
    subtitle: "Corporate banking",
    title: "Corporate Bank Account",
    description:
      "We streamline corporate bank account opening by connecting you with the right UAE banking partner.",
    href: "#calculator",
    icon: Landmark,
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Desktop vertical scroll drives horizontal track glide & selected card highlight
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!section || !viewport || !track) return;

      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!isDesktop || reducedMotion) {
        track.style.transform = "";
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) {
        track.style.transform = "translate3d(0px, 0, 0)";
        setActiveIndex(0);
        return;
      }

      const rawProgress = Math.max(
        0,
        Math.min(1, -rect.top / scrollableDistance)
      );

      // Hold at 0% on entry (Step 1 fully framed) and 100% before exit (Step 6 fully framed)
      const startHold = 0.08;
      const endHold = 0.92;
      const progress = Math.max(
        0,
        Math.min(1, (rawProgress - startHold) / (endHold - startHold))
      );

      const maxTranslate = Math.max(
        0,
        track.scrollWidth - viewport.clientWidth
      );
      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;

      const nextActive = Math.min(
        STEPS.length - 1,
        Math.round(progress * (STEPS.length - 1))
      );
      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateOnScroll();
      });
    };

    updateOnScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (resizeObserver) {
      if (viewportRef.current) resizeObserver.observe(viewportRef.current);
      if (trackRef.current) resizeObserver.observe(trackRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  // Mobile / tablet horizontal swipe scroll updates selected card highlight
  const handleHorizontalScroll = () => {
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isDesktop && !reducedMotion) return;

    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;

    const ratio = Math.max(0, Math.min(1, viewport.scrollLeft / maxScroll));
    const nextActive = Math.min(
      STEPS.length - 1,
      Math.round(ratio * (STEPS.length - 1))
    );
    setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
  };

  return (
    <section
      ref={sectionRef}
      id="steps"
      className="relative overflow-x-clip bg-surface-warm text-ink lg:h-[300vh]"
    >
      <div className="relative overflow-hidden py-16 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-6 lg:pt-[92px]">
        <Image
          src="/images/steps-lion-bg.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="pointer-events-none object-cover object-left"
        />

        <div className="rma-container relative z-10 flex flex-col">
          <div className="flex flex-col gap-6 lg:gap-7 lg:pl-24 xl:gap-8 xl:pl-36 2xl:pl-44">
            {/* Header */}
            <div className="flex max-w-3xl flex-col gap-2">
              <h2 className="text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-plum sm:text-[38px] lg:text-[42px] xl:text-[46px]">
                Steps to Set Up a Business in{" "}
                <span className="text-gold-dark">Dubai</span>
              </h2>
              <p className="text-pretty text-[15px] leading-[1.5] text-body sm:text-[17px] lg:text-[17px]">
                Our specialists streamline company registration from activity
                selection to corporate banking.
              </p>
            </div>

            {/* Scroll-Driven Horizontal Track (Vertical scroll on desktop, swipe on mobile) */}
            <div
              ref={viewportRef}
              onScroll={handleHorizontalScroll}
              className="-mx-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-5 sm:px-5 lg:mx-0 lg:overflow-hidden lg:px-0 lg:pb-6 lg:pt-2 [&::-webkit-scrollbar]:hidden"
            >
              <ol
                ref={trackRef}
                className="flex w-max snap-x snap-mandatory gap-6 will-change-transform lg:gap-6 lg:px-2"
              >
                {STEPS.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isSelected = activeIndex === idx;
                  const isLast = idx === STEPS.length - 1;

                  return (
                    <li
                      key={step.number}
                      className="flex w-[285px] shrink-0 snap-start flex-col sm:w-[305px] lg:w-[295px] xl:w-[315px] 2xl:w-[335px]"
                    >
                      {/* Step Marker + Connecting Gold Line Directly Above Each Card */}
                      <div className="mb-4 flex items-center gap-3 lg:mb-5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold tabular-nums transition-all duration-300 lg:h-9 lg:w-9 ${isSelected
                            ? "bg-plum text-white ring-4 ring-plum/15"
                            : "bg-plum text-white/90"
                            }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`shrink-0 text-[14px] font-semibold transition-colors duration-300 ${isSelected ? "text-plum" : "text-plum/75"
                            }`}
                        >
                          Step {step.number} of {STEPS.length}
                        </span>
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="-mr-6 ml-2 h-px flex-1 bg-gold/45"
                          />
                        )}
                      </div>

                      {/* Tall Editorial Step Card */}
                      <article
                        className={`flex min-h-[345px] flex-1 flex-col justify-between rounded-[22px] border p-6 transition-all duration-300 lg:min-h-[355px] xl:min-h-[380px] xl:p-7 ${isSelected
                          ? "border-plum/30 bg-[linear-gradient(165deg,#FFFFFF_0%,#FAF4FD_42%,#EFE2F6_100%)] shadow-[0_18px_42px_rgba(25,5,31,0.11)]"
                          : "border-border-soft bg-white shadow-[0_6px_24px_rgba(25,5,31,0.04)] hover:border-plum/25"
                          }`}
                      >
                        {/* Top Question & Gold Subtitle */}
                        <div className="flex flex-col gap-1">
                          <span className="text-[11.5px] font-medium uppercase leading-[16px] tracking-[0.07em] text-body">
                            {step.question}
                          </span>
                          <span className="text-[17px] font-semibold leading-[23px] text-gold-dark">
                            {step.subtitle}
                          </span>
                        </div>

                        {/* Center Elevated Plum Icon Tile */}
                        <div className="my-4 flex justify-center xl:my-5">
                          <span
                            className={`flex h-14 w-14 items-center justify-center rounded-[18px] bg-gradient-to-br from-[#2D0E3B] via-[#1B0624] to-[#110318] text-gold-soft shadow-[0_14px_28px_-6px_rgba(25,5,31,0.4)] transition-transform duration-300 xl:h-16 xl:w-16 ${isSelected ? "scale-[1.04]" : ""
                              }`}
                          >
                            <StepIcon
                              className="h-6 w-6 xl:h-7 xl:w-7"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        {/* Title, Copy & Action Pill */}
                        <div className="flex flex-col gap-2.5">
                          <h3 className="text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-plum xl:text-[23px]">
                            {step.title}
                          </h3>
                          <p className="text-pretty text-[14px] leading-[1.55] text-body">
                            {step.description}
                          </p>

                          <div className="pt-2.5">
                            <a
                              href={step.href}
                              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-semibold leading-[20px] transition-all duration-300 ${isSelected
                                ? "bg-plum text-white shadow-[0_8px_20px_rgba(25,5,31,0.22)] hover:bg-plum-rich"
                                : "border border-plum/25 bg-white text-plum hover:border-plum"
                                }`}
                            >
                              <span>View details</span>
                              <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
