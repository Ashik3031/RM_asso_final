import React from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/data/faqs";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#FAF6F0] px-6 py-24 sm:py-28"
    >
      {/* Subtle Centered Crowned-Lion Brand Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="relative h-[620px] w-[620px] opacity-[0.09] sm:h-[760px] sm:w-[760px] lg:h-[860px] lg:w-[860px] [mask-image:linear-gradient(to_bottom,black_58%,transparent_100%)]">
          <Image
            src="/images/crowned-lion-watermark.png"
            alt=""
            fill
            sizes="(max-width: 640px) 620px, 860px"
            className="object-contain object-center"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[900px] flex-col gap-9">
        {/* Header */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-[0.16em] text-gold-dark">
            Knowledge Base
          </span>
          <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px] md:text-[42px]">
            Frequently Asked Questions
          </h2>
          <p className="text-pretty text-[16px] leading-[26px] text-body sm:text-[18px] sm:leading-[28px]">
            Clear answers on ownership, timelines, Free Zones, and corporate tax
            compliance in the UAE.
          </p>
        </div>

        {/* Clean Centered Accordion List */}
        <div className="border-t border-plum/10">
          {HOMEPAGE_FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              name="faq-group"
              open={idx === 0}
              className="rma-details group border-b border-plum/10 py-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark [&::-webkit-details-marker]:hidden">
                <span className="text-[16px] font-semibold leading-[24px] tracking-[-0.01em] text-plum sm:text-[17.5px]">
                  {faq.question}
                </span>
                <Plus
                  className="h-[18px] w-[18px] shrink-0 text-gold-dark transition-transform duration-300 ease-in-out group-open:rotate-45"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3.5 pr-8 sm:pr-12">
                <p className="text-[15px] leading-[24px] text-body">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
