import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_INSIGHTS } from "@/data/insights";
import { SafeImage } from "@/components/shared/SafeImage";

const STITCH_FALLBACK_IMAGES = [
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrB6YgJIsd85wFCKXpaUFFDJ8IL7Q2lEkPqFQU6dhV59IRFLu9lLCiBvRYGNd3ccb0qmcueLQgjXK8YH2tFxj4KQkYtScRD0Xc2RSr9cWPdt4NYZ9_p8HmAYLlvznG33ZQrGHGZWSsbmALm2okYecpHtfOZGyBRD9SN5Bx2gR0LM7-n8Vi-uN0q_j1GhNljlmRi7jpsPDQSor_RSq3ZzylGM_cLMkDnUoMpJ5bHGRAsdo2_-5k_E6yfIFKcyFRz6Ihbj",
    local: "/images/formation-freezone.jpg",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrBDZ__ufaQsht8wIChGIjoEmyhQItVgjnxWcM82wIIqBIWEW19rdqCT1L08ZfkqtpMdkMe7lbi1mLCawKklhW1EAiDVelfRNx3tVfgf-Bl6m5AuIRRLtY-n9PqyolVWsaapTQDEyaKhADmndms5Jcss4K9ZPQpd6aWnTKgYgkvEJ5waZUGMDOZKW5C_xoBzEs1CNw5_SFpgEXVcz5dbnNdUPWCXWOr8O5uqv6Nu8oY-FKGSJ0KeBTkdneywCnb1r63Jaw",
    local: "/images/formation-mainland.jpg",
  },
  {
    src: "https://lh3.googleusercontent.com/aida/ALJJyrDJOBrO_ZdUAV5aGNMzzrM9tAw7vBazDtdqbsvZJBIW6y75RsqgcyaP_tZ1tww_0krNeZBNyD6_3b1OwvXMe9S6QlLF-Gp28MYDue3eVVFcIceEc32gYqn-NojO8wbs4NGy0QeSSs3JsV7sfPhBWFz6v4buflaYMSEhyQ7C_J2-D__lVcpUkEldQ3LEcryqU8wd-nJkmUw_zUKszVoYdZZDVOX8Aysln4xtv8WODsPH-hJ4KSujgxldB3AseZ5GNfHxHw",
    local: "/images/formation-offshore.jpg",
  },
];

export function InsightsPreviewSection() {
  const posts = ALL_INSIGHTS.slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section
      id="insights"
      className="border-b border-border-soft bg-white py-12"
    >
      <div className="rma-container grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-3">
          <h2 className="m-0 text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-plum md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
            Insights &amp; Updates
          </h2>
          <p className="m-0 text-pretty text-[13px] leading-[20px] text-body">
            Explore the latest UAE business setup guides, regulatory updates,
            and insights from RichMan Associate.
          </p>
          <div className="pt-2">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[12px] font-semibold uppercase leading-[16px] tracking-wider text-plum transition-colors hover:bg-gold-hover"
            >
              <span>Explore All Insights</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-3 lg:col-span-9">
          {posts.map((post, idx) => {
            const fallback =
              STITCH_FALLBACK_IMAGES[idx % STITCH_FALLBACK_IMAGES.length];
            return (
              <Link
                key={post.id}
                href={`/insights/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-soft bg-surface-warm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50"
              >
                <div className="relative h-40 overflow-hidden bg-plum/5">
                  <SafeImage
                    src={post.featuredImage || fallback.src}
                    fallbackSrc={fallback.local}
                    alt={post.featuredImageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-1.5 p-4">
                  <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-wider text-gold-dark">
                    {post.categoryName}
                  </span>
                  <h3 className="line-clamp-2 text-[17px] font-semibold leading-snug text-plum transition-colors group-hover:text-gold-dark">
                    {post.title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
