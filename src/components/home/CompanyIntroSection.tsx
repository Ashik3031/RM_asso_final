
"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const POINTS = [
  "Company registration and structure",
  "Corporate tax and VAT compliance",
  "Licensing and PRO administration",
  "Financial planning and accounting",
];

const VIDEO_SRC = "/videos/WhatsApp%20Video%202026-12-09%20at%206.33.22%20PM.mp4";

const POSTER_IMAGE =
  "https://res.cloudinary.com/bhzf5vmm/image/upload/v1797587680/11582.jpg";

const POSTER_POSITION = "62% 55%";

const EASE = [0.22, 1, 0.36, 1] as const;

function Media({ reduce }: { reduce: boolean }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-navy">
      {VIDEO_SRC && !reduce ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={POSTER_IMAGE}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
      ) : (
        <img
          src={POSTER_IMAGE}
          alt="Dubai skyline corporate district"
          decoding="async"
          style={{ objectPosition: POSTER_POSITION }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export function CompanyIntroSection() {
  const reduce = !!useReducedMotion();

  return (
    <section
      className="w-full bg-surface py-0 font-sans"
      aria-label="Business setup in Dubai"
    >
      {/* FULL WIDTH BACKGROUND */}
      <div className="bg-gradient-plum-showcase relative isolate w-full overflow-hidden text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-stretch">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-between px-7 py-10 sm:px-12 sm:py-12 lg:min-h-[680px] lg:px-16 lg:py-12 xl:px-20 xl:py-14">

            <div>
              {/* LABEL */}
              {/* <motion.span
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: EASE }}
                className="inline-block bg-gold-soft px-3 py-2 text-xs font-semibold text-ink sm:text-sm"
              >
                Company formation services in the UAE
              </motion.span> */}

              {/* HEADING */}
              <motion.h2
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduce ? 0 : 0.8,
                  delay: 0.1,
                  ease: EASE,
                }}
                className="mt-8 max-w-[600px] font-heading text-[42px] font-normal leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[60px] xl:text-[66px]"
              >
                Business setup
                <br />
                in Dubai.
              </motion.h2>

              {/* DESCRIPTION */}
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.75,
                  delay: 0.2,
                  ease: EASE,
                }}
                className="mt-7 max-w-[550px] text-[15px] leading-[1.8] text-white/85 sm:text-base"
              >
                Comprehensive setup services, all in one place, from
                accredited industry experts. We guide you from choosing
                the right structure and securing your trade licence to
                tax registration and ongoing accounting.
              </motion.p>

              {/* POINTS */}
              <motion.ul
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.75,
                  delay: 0.3,
                  ease: EASE,
                }}
                className="mt-7 space-y-3"
              >
                {POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-[7px] w-[7px] shrink-0 bg-gold-soft"
                    />
                    {point}
                  </li>
                ))}
              </motion.ul>

              {/* CTA */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.75,
                  delay: 0.4,
                  ease: EASE,
                }}
                className="mt-8"
              >
                <Link
                  href="/contact?intent=consultation"
                  className="group inline-flex h-[50px] items-center gap-4 bg-gold-soft pl-4 pr-1.5 text-sm font-semibold text-ink transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span>Start your business</span>

                  <span className="flex h-9 w-9 items-center justify-center bg-navy text-gold-soft">
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* BROCHURE CARD */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.85,
                delay: 0.45,
                ease: EASE,
              }}
              className="mt-12 w-full max-w-[550px] bg-surface p-3.5 text-ink sm:p-4"
            >
              <div className="flex items-center gap-4 sm:gap-5">

                {/* BROCHURE IMAGE */}
                <div className="relative h-[100px] w-[88px] shrink-0 overflow-hidden bg-navy sm:h-[112px] sm:w-[105px]">
                  <img
                    src={POSTER_IMAGE}
                    alt="RichMan Associate brochure"
                    decoding="async"
                    style={{ objectPosition: POSTER_POSITION }}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* BROCHURE DETAILS */}
                <div className="flex min-w-0 flex-1 flex-col items-start justify-between self-stretch py-1">
                  <h3 className="font-heading text-lg font-normal leading-[1.2] tracking-tight text-navy sm:text-[1.4rem]">
                    Meet the team behind your company setup
                  </h3>

                  <Link
                    href="/about"
                    className="mt-3 inline-flex items-center gap-2 bg-soft-grey px-3.5 py-2.5 text-xs font-medium text-navy transition-colors hover:bg-gold-soft/40 sm:text-sm"
                  >
                    <span>About RichMan Associate</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

              </div>
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: EASE,
            }}
            className="min-h-[400px] p-4 sm:min-h-[500px] sm:p-6 lg:min-h-[680px] lg:py-7 lg:pl-2 lg:pr-7"
          >
            <div className="h-full min-h-[400px] w-full sm:min-h-[500px] lg:min-h-0">
              <Media reduce={reduce} />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export { CompanyIntroSection as CompanyFormationSection };
export default CompanyIntroSection;
