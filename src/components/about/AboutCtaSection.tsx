import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/data/company";

export function AboutCtaSection() {
  return (
    <section
      id="dubai-headquarters"
      className="bg-gradient-plum-section relative overflow-hidden py-20 text-white lg:py-24"
    >
      {/* Subtle Crowned-Lion Brand Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.06]"
      >
        <div className="relative h-[560px] w-[560px]">
          <Image
            src="/images/crowned-lion-watermark.png"
            alt=""
            fill
            sizes="560px"
            className="object-contain object-center"
          />
        </div>
      </div>

      <div className="rma-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Invitation */}
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="h-px w-16 bg-gold-soft/80" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              Meet Our Dubai Team
            </span>
            <h2 className="text-balance text-[30px] font-semibold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[46px]">
              Visit Our Sheikh Zayed Rd Office or{" "}
              <span className="text-gold-soft">Connect Online</span>
            </h2>
            <p className="max-w-xl text-pretty text-[15.5px] leading-[1.7] text-lavender/90 sm:text-[17px]">
              Whether you are visiting Dubai or planning your expansion from
              abroad, our senior advisors are ready to listen, understand your
              goals, and map out your next step with complete clarity.
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact?intent=consultation"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] px-7 py-3 text-[14.5px] font-semibold text-[#190C20] shadow-[0_14px_32px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
              >
                <span>Book a Private Consultation</span>
                <ArrowUpRight
                  className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] px-6 py-3 text-[14.5px] font-medium text-white backdrop-blur-md transition-colors hover:border-gold-soft/75 hover:bg-white/[0.1] hover:text-gold-soft"
              >
                <MessageSquare
                  className="h-4 w-4 text-gold-soft"
                  aria-hidden="true"
                />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Minimal Frosted Dubai HQ Glass Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[24px] border border-[#DFB966]/26 bg-[#2A0D3C]/78 p-6 shadow-[0_24px_60px_rgba(25,5,31,0.34)] backdrop-blur-md sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB966]/60 to-transparent"
              />

              <div className="flex items-start gap-3.5">
                <span className="bg-gradient-gold flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-plum-deep">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    Headquarters · Dubai, UAE
                  </span>
                  <p className="text-[16px] font-semibold leading-snug text-white">
                    The Tower Plaza Hotel, Sheikh Zayed Rd
                  </p>
                  <p className="text-[13.5px] leading-[1.6] text-lavender/85">
                    Office 2004 &amp; 2003A, Trade Center First, Dubai, United
                    Arab Emirates
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-white/12 pt-5">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] font-medium text-white tabular-nums transition-colors hover:border-gold-soft/50 hover:text-gold-soft"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>{COMPANY.phone}</span>
                  </span>
                  <span className="text-[11.5px] uppercase tracking-wider text-lavender/75">
                    Direct Line
                  </span>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-[14px] font-medium text-white transition-colors hover:border-gold-soft/50 hover:text-gold-soft"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>{COMPANY.email}</span>
                  </span>
                  <span className="text-[11.5px] uppercase tracking-wider text-lavender/75">
                    Email
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
