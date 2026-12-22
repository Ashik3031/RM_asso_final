import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { COMPANY } from "@/data/company";

const FEATURED_REVIEWS = [
  {
    id: "sd-consultancy",
    initials: "SD",
    badgeClass: "bg-plum/10 border-plum/15 text-plum",
    author: "SD Consultancy",
    date: "1 September 2025",
    quote:
      "Have been working with them for nearly two years and have had a very good experience. They assist with all queries promptly and facilitate quite well.",
  },
  {
    id: "deep-shikha",
    initials: "D",
    badgeClass: "bg-gold/20 border-gold/30 text-gold-dark",
    author: "Deep Shikha",
    date: "1 September 2025",
    quote:
      "We are extremely pleased with the support and professionalism of Gopika Menon, our Accounts Specialist. She has been efficiently handling all our financial matters.",
  },
  {
    id: "bhiren-jivani",
    initials: "B",
    badgeClass: "bg-plum-rich/10 border-plum-rich/15 text-plum",
    author: "Bhiren Jivani",
    date: "1 September 2025",
    quote:
      "It's a great experience working with RichMan Associate. They are very prompt with responses. Vidhushi Chaturvedi has been very helpful. Great team to work with.",
  },
] as const;

function StarRow({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-0.5 text-gold-dark" aria-label={label}>
      {[0, 1, 2, 3, 4].map((idx) => (
        <Star
          key={idx}
          className="h-3.5 w-3.5 fill-gold-dark text-gold-dark"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="border-b border-border-soft bg-surface-warm py-12"
    >
      <div className="rma-container flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="m-0 text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-plum md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
            Trusted by businesses.{" "}
            <span className="text-body/75">Proven through experience.</span>
          </h2>
          <div className="flex shrink-0 items-center gap-3">
            <span className="text-[22px] font-semibold leading-[28px] text-plum tabular-nums">
              5.0
            </span>
            <div className="flex flex-col">
              <StarRow label="5 out of 5 stars" />
              <span className="text-[12px] font-semibold leading-[16px] text-body">
                Google Reviews
              </span>
            </div>
            <a
              href={COMPANY.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read all Google reviews"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-soft bg-white/70 text-plum backdrop-blur-sm transition-colors hover:border-plum hover:bg-plum hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
          {FEATURED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/65 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-gold/40 hover:bg-white/85"
            >
              <div className="flex flex-col gap-3">
                <StarRow label="5 stars" />
                <p className="text-[13px] leading-relaxed text-body">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[12px] font-semibold leading-[16px] ${review.badgeClass}`}
                >
                  {review.initials}
                </span>
                <div className="flex flex-col">
                  <span className="text-[13px] font-semibold leading-tight text-plum">
                    {review.author}
                  </span>
                  <span className="text-[12px] font-semibold leading-[16px] text-body">
                    {review.date}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div>
          <a
            href={COMPANY.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold leading-[16px] text-plum transition-colors hover:text-gold-dark"
          >
            <span>Read all reviews on Google</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
