import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { CLIENT_STORIES } from "@/data/client-stories";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { FormationReveal } from "@/components/formation/FormationMotion";

interface StoryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CLIENT_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: StoryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = CLIENT_STORIES.find((s) => s.slug === slug);
  if (!story) {
    return buildMetadata({
      title: "Client Success Story | RichMan Associate",
      description:
        "Verified UAE company formation and advisory stories from RichMan Associate.",
      path: "/insights/client-success-stories",
    });
  }

  return buildMetadata({
    title: `${story.fullTitle} | Client Success Story — RichMan Associate`,
    description: story.summary,
    path: `/insights/client-success-stories/${story.slug}`,
    keywords: [
      story.jurisdiction,
      story.categoryLabel,
      "RichMan Associate client story",
      "Dubai business setup case study",
    ],
  });
}

export default async function ClientSuccessStoryDetailPage({
  params,
}: StoryDetailPageProps) {
  const { slug } = await params;
  const storyIndex = CLIENT_STORIES.findIndex((s) => s.slug === slug);
  if (storyIndex === -1) notFound();

  const story = CLIENT_STORIES[storyIndex];
  const nextStory = CLIENT_STORIES[(storyIndex + 1) % CLIENT_STORIES.length];

  const snapshotItems = [
    { label: "Sector", value: story.clientSnapshot.sector },
    { label: "Structure", value: story.clientSnapshot.structure },
    { label: "Scope", value: story.clientSnapshot.teamScope },
    { label: "Turnaround", value: story.clientSnapshot.turnaround },
  ];

  const narrativeRows = [
    {
      number: "01",
      label: "The challenge",
      paragraphs: [story.challenge, story.challengeMore].filter(Boolean),
    },
    {
      number: "02",
      label: "Our approach",
      paragraphs: [story.solution, story.solutionMore].filter(Boolean),
    },
    {
      number: "03",
      label: "The outcome",
      paragraphs: [story.outcome, story.outcomeMore].filter(Boolean),
    },
  ].filter((row) => row.paragraphs.length > 0);

  return (
    <div className="rma-home-theme bg-white selection:bg-gold selection:text-plum-deep">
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
              {
                name: story.shortHeadline,
                path: `/insights/client-success-stories/${story.slug}`,
              },
            ])
          ),
        }}
      />

      {/* 01. COMPACT CENTERED HERO */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          {
            label: "Client Success Stories",
            href: "/insights/client-success-stories",
          },
          { label: story.originRoute || story.shortHeadline },
        ]}
        eyebrow={story.eyebrow}
        titlePrefix=""
        titleAccent={story.shortHeadline}
        subtitle={story.fullTitle}
        backgroundImage={story.image}
        backgroundAlt={story.imageAlt}
        stats={story.keyMetrics}
      />

      {/* 02. SUMMARY, CLIENT SNAPSHOT LEDGER & PRIMARY MEDIA (FLUTED ROYAL PLUM) */}
      <section className="bg-fluted-luxury py-20 text-white lg:py-28">
        <div className="rma-container">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/insights/client-success-stories"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-gold-soft hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All client stories
              </Link>
              <span className="text-[14px] text-white/65">
                {story.originRoute} · {story.jurisdiction}
              </span>
            </div>

            <p className="mt-8 text-balance text-[26px] font-semibold leading-[1.3] tracking-[-0.025em] sm:text-[38px]">
              {story.summary}
            </p>

            {/* Clean 4-Column Hairline Client Snapshot Ledger */}
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 lg:grid-cols-4">
              {snapshotItems.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft/85">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[15px] font-medium leading-snug text-white/95">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Primary Story Media: Vertical Handover Video + Compact Framed Handover Photo */}
            {story.video ? (
              <div className="mt-12 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[24px] border border-white/15 bg-[#160422] shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:max-w-[390px] lg:col-span-6 lg:mx-0">
                  <div className="relative aspect-[9/16] w-full">
                    <video
                      src={story.video}
                      poster={story.image}
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={story.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-6">
                  <figure className="overflow-hidden rounded-[20px] border border-white/15 bg-white/[0.04] p-3 backdrop-blur-sm">
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[14px] bg-[#160422]">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 440px"
                        className="object-cover object-[50%_35%]"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-[12.5px] text-white/75">
                      <span className="font-semibold text-gold-soft">
                        Official License Handover
                      </span>
                      <span>{story.originRoute}</span>
                    </figcaption>
                  </figure>

                  <div className="border-t border-white/15 pt-5">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft/85">
                      Milestone Highlight
                    </p>
                    <p className="mt-2 text-[15.5px] leading-[1.7] text-white/85">
                      {story.outcome}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[24px] bg-white/5 sm:aspect-[16/10]">
                <Image
                  src={story.image}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover object-[50%_35%]"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03. DEEP EDITORIAL CASE NARRATIVE (PURE WHITE, 12-COL TYPOGRAPHIC ROWS) */}
      {narrativeRows.length > 0 && (
        <section className="py-24 lg:py-32">
          <div className="rma-container">
            <div className="mx-auto max-w-5xl">
              {narrativeRows.map((row) => (
                <FormationReveal key={row.label}>
                  <div className="grid gap-4 border-t border-plum/15 py-12 md:grid-cols-12 md:gap-10">
                    <div className="flex flex-col gap-2 md:col-span-5">
                      <span className="text-[12px] font-semibold tracking-[0.18em] text-gold-dark tabular-nums">
                        {row.number}
                      </span>
                      <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-plum sm:text-[34px]">
                        {row.label}
                      </h2>
                    </div>
                    <div className="space-y-5 text-[17px] leading-[1.78] text-body md:col-span-7">
                      {row.paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>
                </FormationReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 04. EXECUTION TIMELINE — HOW IT UNFOLDED (APPLE LIGHT GREY #F5F5F7) */}
      {story.milestones.length > 0 && (
        <section className="bg-[#F5F5F7] py-24 lg:py-32">
          <div className="rma-container">
            <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-12">
              <FormationReveal className="flex flex-col gap-3 md:sticky md:top-28 md:col-span-5 md:self-start">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Execution Timeline
                </span>
                <h2 className="text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-plum sm:text-[36px]">
                  How it unfolded
                </h2>
                <p className="max-w-sm text-[15.5px] leading-[1.7] text-body">
                  Every authority filing, verification, and onboarding step
                  sequenced to avoid unnecessary waiting.
                </p>
              </FormationReveal>

              <ol className="md:col-span-7">
                {story.milestones.map((m) => (
                  <FormationReveal key={m.phase}>
                    <li className="border-t border-plum/15 py-8 first:pt-2 md:first:pt-8">
                      <span className="text-[12.5px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {m.phase}
                      </span>
                      <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-plum sm:text-[26px]">
                        {m.title}
                      </h3>
                      <p className="mt-2.5 text-[16px] leading-[1.72] text-body">
                        {m.detail}
                      </p>
                    </li>
                  </FormationReveal>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* 05. WHAT WE DELIVERED — TYPOGRAPHIC INDEX WITH CONCISE OUTCOMES (PURE WHITE) */}
      {story.deliverableDetails.length > 0 && (
        <section className="py-24 lg:py-32">
          <div className="rma-container">
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-12">
              <FormationReveal className="flex flex-col gap-3 md:col-span-5">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Scope of Mandate
                </span>
                <h2 className="text-[28px] font-semibold tracking-[-0.03em] text-plum sm:text-[36px]">
                  What we delivered
                </h2>
                <p className="max-w-sm text-[15.5px] leading-[1.7] text-body">
                  Handled end to end by one dedicated RichMan Associate Dubai
                  advisory team.
                </p>
              </FormationReveal>

              <ul className="md:col-span-7">
                {story.deliverableDetails.map((item) => (
                  <FormationReveal key={item.title}>
                    <li className="border-t border-plum/15 py-6">
                      <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-plum sm:text-[28px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[15.5px] leading-[1.68] text-body">
                        {item.detail}
                      </p>
                    </li>
                  </FormationReveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 06. MONUMENTAL FOUNDER QUOTE (#F5F5F7) */}
      {story.quote && (
        <section className="bg-[#F5F5F7] py-24 lg:py-32">
          <FormationReveal>
            <figure className="rma-container text-center">
              <blockquote className="mx-auto max-w-4xl text-balance text-[28px] font-semibold leading-[1.3] tracking-[-0.03em] text-plum sm:text-[44px]">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 text-[15px] font-semibold text-gold-dark">
                {story.clientAttribution}
              </figcaption>
            </figure>
          </FormationReveal>
        </section>
      )}

      {/* 07. KEY TAKEAWAYS FOR FOUNDERS (PURE WHITE, 3 CLEAN EDITORIAL COLUMNS) */}
      {story.founderTakeaways.length > 0 && (
        <section className="py-24 lg:py-28">
          <div className="rma-container">
            <div className="mx-auto max-w-5xl">
              <FormationReveal className="max-w-2xl">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Founder Takeaways
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-plum sm:text-[36px]">
                  Lessons from this setup
                </h2>
              </FormationReveal>

              <div className="mt-12 grid gap-8 md:grid-cols-3">
                {story.founderTakeaways.map((item, idx) => (
                  <FormationReveal key={item.title}>
                    <div className="flex flex-col gap-3 border-t border-plum/15 pt-6">
                      <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                        0{idx + 1}
                      </span>
                      <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.02em] text-plum">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.72] text-body">
                        {item.detail}
                      </p>
                    </div>
                  </FormationReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 08. NEXT STORY EDITORIAL STRIP */}
      {nextStory && nextStory.slug !== story.slug && (
        <section className="border-t border-plum/10 bg-[#F5F5F7] py-16 lg:py-20">
          <div className="rma-container">
            <Link
              href={`/insights/client-success-stories/${nextStory.slug}`}
              className="group mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
            >
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Next Client Story · {nextStory.originRoute}
                </span>
                <h2 className="mt-2 text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum transition-colors group-hover:text-gold-dark sm:text-[34px]">
                  {nextStory.shortHeadline}
                </h2>
                <p className="mt-1.5 text-[15px] text-body">
                  {nextStory.jurisdiction}
                </p>
              </div>

              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* 09. MONUMENTAL CLOSING BAND */}
      <section className="bg-gradient-plum-section py-32 text-center text-white lg:py-48">
        <div className="rma-container flex flex-col items-center gap-8">
          <h2 className="text-[clamp(64px,13vw,168px)] font-semibold leading-[0.95] tracking-[-0.055em]">
            Your <span className="text-gold-soft">turn.</span>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link
              href="/consultation"
              className="bg-gradient-gold inline-flex min-h-[56px] items-center rounded-full px-10 text-[16px] font-semibold text-plum-deep transition hover:brightness-105"
            >
              Book a consultation
            </Link>
            {story.relatedHref && (
              <Link
                href={story.relatedHref}
                className="text-[15px] font-semibold text-white underline-offset-4 hover:underline"
              >
                {story.relatedLabel}
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
