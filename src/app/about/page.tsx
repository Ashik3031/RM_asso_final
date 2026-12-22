import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Target, Eye } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";

export const metadata = buildMetadata({
  title: "About RichMan Associate | Business Setup & Corporate Advisory in Dubai, UAE",
  description:
    "About RichMan Associate: 15+ years providing company formation, accounting, auditing, Corporate Tax, and compliance advisory in Dubai and across the UAE.",
  path: "/about",
});

const PILLARS = [
  {
    title: "Extensive Service Line-Up",
    description:
      "End-to-end coverage across UAE company formation, trade licensing, corporate banking, IFRS accounting, auditing, VAT, and Corporate Tax.",
  },
  {
    title: "Privacy & Confidentiality",
    description:
      "Strict protection of shareholder records, financial statements, and commercial strategy from initial incorporation through ongoing compliance.",
  },
  {
    title: "Specialist Advisory Team",
    description:
      "Dedicated business setup consultants and accounting specialists matching domestic UAE laws with international corporate governance standards.",
  },
  {
    title: "Transparency in Dealings",
    description:
      "Itemized government and service fee schedules upfront — aligned with your business goals and free from hidden charges.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-dark-primary relative overflow-hidden pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About Us" }]} tone="dark" />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            ABOUT RICHMAN ASSOCIATE
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Not Just Consultants. Your Strategic Partner in the UAE.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            With over 15 years of UAE industry experience, RichMan Associate helps entrepreneurs, startups, SMEs, and international investors establish and govern thriving businesses across the Emirates.
          </p>
        </div>
      </section>

      {/* Split Editorial Intro */}
      <section className="bg-white py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-soft-grey">
                <Image
                  src="/images/why-richman-advisory.jpg"
                  alt="RichMan Associate corporate consulting team in Dubai"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Built on Integrity, Precision, and One-on-One Counsel
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-body">
                <p>
                  We are a dynamic corporate consultancy in Dubai specializing in business establishment, sustainable financial governance, and hassle-free regulatory compliance. Our success is founded on integrity and technical expertise — making even complex multi-authority procedures straightforward.
                </p>
                <p>
                  From incorporation and trade licensure across 65+ UAE jurisdictions to corporate bank onboarding, monthly Zoho Books accounting, VAT, Corporate Tax, and trademark registration, we deliver integrated assistance built for long-term resilience.
                </p>
                <p>
                  We take pride in our one-on-one approach: taking time to understand each client&apos;s commercial model, identifying regulatory or banking risks early, and providing clear, actionable execution.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-soft-grey pt-6">
                {COMPANY.verifiedCredentials.map((c) => (
                  <div key={c.value} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                    <div>
                      <p className="font-heading text-sm font-bold text-navy">{c.value}</p>
                      <p className="text-xs text-body">{c.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-soft-grey bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-soft-grey bg-white p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-navy">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-body">
                To enable businesses — both newly established ventures and expanding international enterprises — to succeed in the global economy. We serve as the trusted bridge between strategic plans and compliant execution through honesty, specialist advice, and client-first service.
              </p>
            </div>

            <div className="rounded-lg border border-soft-grey bg-white p-8">
              <div className="bg-gradient-gold flex h-11 w-11 items-center justify-center rounded-md text-ink">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-2xl font-bold text-navy">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-body">
                To build a business environment where entrepreneurs and investors launch, scale, and operate with complete confidence — backed by a proactive advisory ally that demystifies UAE regulatory complexity and embraces modern financial technology.
              </p>
            </div>
          </div>

          {/* 4 Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <div key={p.title} className="rounded-lg border border-soft-grey bg-white p-6">
                <ShieldCheck className="h-5 w-5 text-cobalt" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-base font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{p.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/contact?intent=consultation"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-navy px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FinalCtaSection />
    </>
  );
}
