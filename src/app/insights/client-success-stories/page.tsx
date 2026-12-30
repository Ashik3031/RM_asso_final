import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { FormationReveal } from "@/components/formation/FormationMotion";
import { CLIENT_STORIES } from "@/data/client-stories";

export const metadata = buildMetadata({
  title: "Client Success Stories | RichMan Associate",
  description: "Stories from founders who set up in the UAE with RichMan Associate.",
  path: "/insights/client-success-stories",
  keywords: ["RichMan Associate client stories", "UAE company formation"],
});

const OFFSETS = ["", "md:mt-16"];

const SERVICES = [
  ["Company setup", "Mainland and Free Zone formation."],
  ["Banking", "Support with your corporate bank account."],
  ["Corporate Tax", "Registration, accounting and compliance."],
  ["Golden Visa", "Guidance on long-term UAE residency."],
];

export default function ClientSuccessStoriesPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              {
                name: "Client Success Stories",
                path: "/insights/client-success-stories",
              },
            ])
          ),
        }}
      />

      {/* Hero, matching the contact page */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Client Success Stories" },
        ]}
        eyebrow="RichMan Associate"
        titlePrefix="Client "
        titleAccent="Success Stories"
        subtitle="Meet founders who set up in the UAE with our team."
        backgroundImage={PAGE_IMAGES.clientStoriesHero}
        backgroundAlt="Executives on a Dubai terrace overlooking Burj Khalifa at sunset"
        stats={[
          { label: "Entities Formed", value: "5,000+" },
          { label: "Client Rating", value: "4.8 ★ Google" },
          { label: "UAE Coverage", value: "DET & 65+ Zones" },
          { label: "Avg. Issuance", value: "3–5 Working Days" },
        ]}
      />

      {/* Two clients, offset */}
      <section className="bg-fluted-luxury py-24 text-white lg:py-32">
        <div className="rma-container">
          <h2 className="mx-auto max-w-5xl text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[56px]">
            Founders, in <span className="text-gold-soft">their next chapter</span>
          </h2>

          <div className="mx-auto mt-14 grid max-w-5xl gap-12 md:grid-cols-2 lg:mt-20 lg:gap-10">
            {CLIENT_STORIES.slice(0, 2).map((story, i) => (
              <FormationReveal key={story.shortHeadline} className={OFFSETS[i]}>
                <article className="group">
                  <Link
                    href={`/insights/client-success-stories/${story.slug}`}
                    className="block"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[20px] bg-white/5 md:aspect-[4/5]">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-6 text-[15px] text-gold-soft">
                      {story.clientAttribution}
                    </p>
                    <h3 className="mt-2 text-balance text-[24px] font-semibold leading-[1.18] tracking-[-0.028em] transition-colors group-hover:text-gold-soft sm:text-[30px]">
                      {story.shortHeadline}
                    </h3>
                    <p className="mt-3 text-[15px] text-white/65">
                      {story.jurisdiction}
                    </p>
                    {story.quote && (
                      <blockquote className="mt-5 max-w-xl text-[17px] leading-[1.7] text-white/85">
                        &ldquo;{story.quote}&rdquo;
                      </blockquote>
                    )}
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-gold-soft underline-offset-4 group-hover:underline">
                      Read full story →
                    </span>
                  </Link>
                </article>
              </FormationReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services as a typographic index */}
      <section className="bg-[#F5F5F7] py-24 lg:py-32">
        <div className="rma-container grid gap-10 lg:grid-cols-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-plum lg:col-span-4">
            What we help founders with
          </h2>
          <ul className="lg:col-span-8">
            {SERVICES.map(([name, detail]) => (
              <li
                key={name}
                className="flex flex-col gap-2 border-t border-plum/15 py-7 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-[28px] font-semibold tracking-[-0.03em] text-plum sm:text-[38px]">
                  {name}
                </span>
                <span className="text-[15px] text-plum/65">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-gradient-plum-section py-32 text-center text-white lg:py-52">
        <div className="rma-container flex flex-col items-center gap-8">
          <h2 className="text-balance text-[clamp(64px,13vw,168px)] font-semibold leading-[0.95] tracking-[-0.055em]">
            Your <span className="text-gold-soft">turn.</span>
          </h2>
          <Link
            href="/consultation"
            className="bg-gradient-gold inline-flex min-h-[56px] items-center rounded-full px-10 text-[16px] font-semibold text-plum-deep transition hover:brightness-105"
          >
            Book a consultation
          </Link>
        </div>
      </section>
    </div>
  );
}