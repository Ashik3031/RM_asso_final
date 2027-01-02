import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Mail,
  MessageSquare,
  Plus,
} from "lucide-react";
import type { FounderProfile } from "@/data/founders";
import { FOUNDERS } from "@/data/founders";
import { COMPANY } from "@/data/company";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FormationReveal } from "@/components/formation/FormationMotion";

interface FounderProfileViewProps {
  founder: FounderProfile;
}

const H2 =
  "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[46px]";

export function FounderProfileView({ founder }: FounderProfileViewProps) {
  const otherFounder = FOUNDERS.find((f) => f.slug !== founder.slug);
  const firstName = founder.firstName.split(" ")[0];
  const isLongName = founder.name.length > 15;
  const heroPortrait = founder.heroCutoutImage || founder.portraitImage;

  const stats = founder.stats?.length ? founder.stats : undefined;
  const quickFacts = founder.quickFacts?.length ? founder.quickFacts : undefined;
  const bioParagraphs = founder.bioParagraphs?.length
    ? founder.bioParagraphs
    : undefined;
  const credentials = founder.credentials?.length
    ? founder.credentials
    : undefined;
  const focusAreas = founder.focusAreas?.length ? founder.focusAreas : undefined;
  const expertise = founder.expertise?.length ? founder.expertise : undefined;
  const leadershipSection = founder.leadershipSection;
  const visionSection = founder.visionSection;
  const ventures = founder.ventures?.length ? founder.ventures : undefined;
  const faqs = founder.faqs?.length ? founder.faqs : undefined;

  const contactLinks = [
    founder.linkedinHref
      ? {
        label: "LinkedIn",
        href: founder.linkedinHref,
        icon: ArrowUpRight,
        external: true,
      }
      : null,
    founder.email
      ? {
        label: "Email",
        href: `mailto:${founder.email}`,
        icon: Mail,
        external: false,
      }
      : null,
    founder.whatsappHref
      ? {
        label: "WhatsApp",
        href: founder.whatsappHref,
        icon: MessageSquare,
        external: true,
      }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  const hasAboutSidebar = Boolean(quickFacts || contactLinks.length > 0);
  const hasAboutBody = Boolean(
    bioParagraphs || founder.quote || credentials || focusAreas
  );
  const hasAboutSection = hasAboutSidebar || hasAboutBody;

  const secondaryHeroCta = ventures
    ? { href: "#founder-ventures", label: "See ventures" }
    : expertise
      ? { href: "#founder-expertise", label: "See expertise" }
      : null;

  const exploreAnchor = hasAboutSection
    ? "#about-founder"
    : expertise
      ? "#founder-expertise"
      : "#founder-consultation";

  return (
    <div className="rma-home-theme bg-white selection:bg-gold selection:text-plum-deep">
      {/* Hero: Full-Viewport Royal Plum Radial Stage + Monumental Condensed Name Behind Cutout Portrait */}
      <section
        className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden text-white lg:h-[100svh] lg:min-h-[600px] lg:max-h-[1020px] xl:min-h-[660px] 2xl:min-h-[760px]"
        style={{
          background:
            "radial-gradient(54% 58% at 50% 42%, #4C156E 0%, #2F0B47 48%, #160422 100%)",
        }}
      >
        <div className="rma-container relative z-10 flex flex-1 flex-col pt-[84px] pb-8 sm:pt-[96px] lg:pt-[84px] lg:pb-7 xl:pt-[100px] xl:pb-10 2xl:pt-[112px] 2xl:pb-14">
          {/* Top-Left Minimal Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="relative z-30 flex flex-wrap items-center gap-x-2 text-[12px] text-white/55 xl:text-[13px]"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/about" className="transition-colors hover:text-white">
              About Us
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/about#meet-our-team"
              className="transition-colors hover:text-white"
            >
              Leadership
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-white">
              {founder.name}
            </span>
          </nav>

          {/* Monumental Full-Width Condensed Slanted Name Layer (Behind Founder Cutout) */}
          <div className="relative z-10 mt-5 w-full select-none [container-type:inline-size] sm:mt-7 lg:mt-4 xl:mt-6 2xl:mt-8">
            <h1
              className={`w-full whitespace-nowrap text-center font-black uppercase italic leading-[0.88] text-[#F6F2EC] -skew-x-[7deg] ${isLongName
                ? "text-[6.8cqw] tracking-[-0.025em] scale-y-[1.36] sm:text-[7cqw] lg:text-[6.9cqw] xl:scale-y-[1.46] xl:text-[7.1cqw]"
                : "text-[10.2cqw] tracking-[-0.022em] scale-y-[1.28] sm:text-[10.5cqw] lg:text-[10.3cqw] xl:scale-y-[1.38] xl:text-[10.7cqw]"
                }`}
              style={{
                wordSpacing: isLongName ? "0.26em" : "0.24em",
                textShadow: "0 12px 40px rgba(14, 3, 24, 0.35)",
              }}
            >
              {founder.name}
            </h1>
          </div>

          {/* Mobile / Tablet Cutout Portrait (Overlaps Bottom of Giant Name) */}
          {heroPortrait && (
            <div className="relative z-20 mx-auto -mt-8 flex w-full max-w-[360px] justify-center sm:-mt-12 sm:max-w-[430px] lg:hidden">
              <Image
                src={heroPortrait}
                alt={`${founder.name}, ${founder.role}`}
                width={900}
                height={1100}
                priority
                unoptimized
                className="h-auto max-h-[440px] w-auto object-contain drop-shadow-[0_24px_48px_rgba(10,2,18,0.6)]"
              />
            </div>
          )}

          {/* Lower Editorial Grid: Left Content + Center Open Space for Portrait + Optional Right Stats Rail */}
          <div className="relative z-30 mt-8 grid flex-1 grid-cols-1 items-end gap-8 lg:mt-auto lg:grid-cols-12 lg:items-end lg:gap-4 lg:pt-4 xl:gap-6 xl:pt-8 2xl:pt-12">
            {/* Left Column: Gold Eyebrow + Hairline, Optional Headline, Pill CTAs, Scroll Cue */}
            <div className="flex flex-col items-start gap-3.5 lg:col-span-4 lg:pb-1 xl:gap-5 xl:pb-2">
              <div className="flex items-center gap-3">
                <p className="text-[12.5px] font-semibold tracking-[0.01em] text-[#E6C77E] sm:text-[13.5px] lg:text-[12.5px] xl:text-[14px] 2xl:text-[14.5px]">
                  {founder.eyebrow}
                </p>
                <span
                  aria-hidden="true"
                  className="hidden h-px w-8 bg-[#E6C77E]/65 xl:block 2xl:w-10"
                />
              </div>

              {founder.headline && (
                <p className="max-w-sm text-pretty text-[17px] font-normal leading-[1.45] tracking-[-0.01em] text-white/95 sm:text-[19px] lg:text-[16.5px] lg:leading-[1.42] xl:text-[19px] xl:leading-[1.5] 2xl:text-[21px]">
                  {founder.headline}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5 xl:gap-3 xl:pt-1">
                <a
                  href="#founder-consultation"
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 text-[12.5px] font-semibold text-plum-deep shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold xl:min-h-[46px] xl:gap-2 xl:px-6 xl:text-[14px]"
                >
                  <span>Consult with {firstName}</span>
                  <ArrowUpRight className="size-3.5 xl:size-4" aria-hidden="true" />
                </a>
                {secondaryHeroCta && (
                  <a
                    href={secondaryHeroCta.href}
                    className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border border-white/25 bg-[#240836]/45 px-4 text-[12.5px] font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-gold-soft hover:text-gold-soft xl:min-h-[46px] xl:px-6 xl:text-[14px]"
                  >
                    {secondaryHeroCta.label}
                  </a>
                )}
              </div>

              <a
                href={exploreAnchor}
                className="group mt-2 hidden items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-white/65 transition-colors hover:text-gold-soft lg:inline-flex xl:mt-4 xl:gap-3 xl:text-[11px] 2xl:mt-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 transition-colors group-hover:border-gold-soft group-hover:text-gold-soft xl:h-9 xl:w-9">
                  <ArrowDown
                    className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5 xl:size-4"
                    aria-hidden="true"
                  />
                </span>
                <span>Scroll to explore</span>
              </a>
            </div>

            {/* Center 5 Cols Spacer (Reserved for Overlapping Desktop Portrait Cutout) */}
            <div aria-hidden="true" className="hidden lg:col-span-5 lg:block" />

            {/* Right Column: Optional Clean Vertical-Bordered Stats Rail */}
            {stats && (
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-5 lg:col-span-3 lg:flex lg:flex-col lg:gap-3.5 lg:border-t-0 lg:border-l lg:border-white/15 lg:py-1 lg:pl-5 xl:gap-5 xl:py-2 xl:pl-7 2xl:gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <dd className="text-[16px] font-semibold leading-[1.2] tracking-[-0.015em] text-white sm:text-[18px] lg:text-[15.5px] xl:text-[18.5px] 2xl:text-[21px]">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-[11.5px] leading-snug text-white/55 xl:mt-1 xl:text-[12.5px] 2xl:text-[13px]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {/* Desktop Centered Foreground Cutout Portrait (Overlaps Giant Name, Flush to Bottom) */}
        {heroPortrait && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden justify-center lg:flex">
            <Image
              src={heroPortrait}
              alt={`${founder.name}, ${founder.role}`}
              width={1100}
              height={1400}
              priority
              unoptimized
              className="h-[72svh] max-h-[490px] w-auto max-w-[42vw] object-contain object-bottom drop-shadow-[0_24px_54px_rgba(10,2,18,0.65)] xl:h-[76svh] xl:max-h-[640px] xl:max-w-[45vw] 2xl:h-[78svh] 2xl:max-h-[760px] 2xl:max-w-[46vw]"
            />
          </div>
        )}
      </section>

      {/* Optional Biography, Facts, Quote, Credentials & Focus Areas */}
      {hasAboutSection && (
        <section id="about-founder" className="py-20 lg:py-28">
          <div className="rma-container grid items-start gap-12 lg:grid-cols-12">
            {hasAboutSidebar && (
              <aside className="flex flex-col gap-7 lg:sticky lg:top-28 lg:col-span-4">
                <h2 className={`${H2} text-plum`}>About {firstName}</h2>

                {quickFacts && (
                  <dl className="divide-y divide-plum/10 border-y border-plum/10">
                    {quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex justify-between gap-6 py-3 text-[14px]"
                      >
                        <dt className="text-plum/60">{fact.label}</dt>
                        <dd className="text-right font-semibold text-plum">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {contactLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {contactLinks.map(({ label, href, icon: Icon, external }) => (
                      <a
                        key={label}
                        href={href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-plum/15 px-4 text-[13px] font-semibold text-plum transition-colors hover:bg-plum hover:text-white"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        {label}
                      </a>
                    ))}
                  </div>
                )}
              </aside>
            )}

            {hasAboutBody && (
              <div
                className={
                  hasAboutSidebar
                    ? "flex flex-col gap-12 lg:col-span-7 lg:col-start-6"
                    : "mx-auto flex max-w-3xl flex-col gap-12 lg:col-span-12"
                }
              >
                {!hasAboutSidebar && (
                  <h2 className={`${H2} text-plum`}>About {firstName}</h2>
                )}

                {bioParagraphs && (
                  <FormationReveal className="space-y-5 text-[16px] leading-[1.8] text-body">
                    {bioParagraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className={
                          idx === 0
                            ? "text-[21px] leading-[1.6] text-plum sm:text-[25px]"
                            : undefined
                        }
                      >
                        {para}
                      </p>
                    ))}
                  </FormationReveal>
                )}

                {founder.quote && (
                  <FormationReveal>
                    <blockquote className="border-l-4 border-gold pl-6 sm:pl-9">
                      <p className="text-balance text-[26px] font-semibold leading-[1.3] tracking-[-0.025em] text-plum sm:text-[34px]">
                        &ldquo;{founder.quote}&rdquo;
                      </p>
                      <footer className="mt-4 text-[14px] text-plum/65">
                        {founder.quoteAttribution ??
                          `${founder.name}, ${founder.role}`}
                      </footer>
                    </blockquote>
                  </FormationReveal>
                )}

                {(credentials || focusAreas) && (
                  <div
                    className={`grid gap-10 ${credentials && focusAreas ? "sm:grid-cols-2" : ""
                      }`}
                  >
                    {credentials && (
                      <div>
                        <h3 className="text-[18px] font-semibold text-plum">
                          Credentials and roles
                        </h3>
                        <ul className="mt-4 divide-y divide-plum/10 border-t border-plum/10">
                          {credentials.map((cred) => (
                            <li
                              key={cred}
                              className="py-3 text-[14px] leading-[1.6] text-ink"
                            >
                              {cred}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {focusAreas && (
                      <div>
                        <h3 className="text-[18px] font-semibold text-plum">
                          Jurisdictions and focus
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-2 border-t border-plum/10 pt-4">
                          {focusAreas.map((area) => (
                            <li
                              key={area}
                              className="rounded-full bg-plum/5 px-3.5 py-1.5 text-[13px] font-medium text-plum"
                            >
                              {area}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Optional Expertise Index */}
      {expertise && (
        <section id="founder-expertise" className="bg-[#f8f6fa] py-20 lg:py-24">
          <div className="rma-container">
            <FormationReveal className="mb-10 flex flex-col gap-3">
              <h2 className={`${H2} text-plum`}>
                {founder.expertiseTitle ?? "Areas of advisory expertise"}
              </h2>
              {founder.expertiseSubtitle && (
                <p className="max-w-xl text-[15px] leading-[1.7] text-body">
                  {founder.expertiseSubtitle}
                </p>
              )}
            </FormationReveal>
            <ul className="border-t border-plum/15">
              {expertise.map((item) => {
                const hasTags = Boolean(item.tags && item.tags.length > 0);
                return (
                  <li
                    key={item.code}
                    className="group grid gap-3 border-b border-plum/15 py-7 transition-colors hover:bg-white lg:grid-cols-12 lg:gap-8 lg:px-5"
                  >
                    <h3 className="text-[23px] font-semibold leading-snug tracking-[-0.02em] text-plum lg:col-span-4">
                      {item.title}
                    </h3>
                    <p
                      className={`text-[15px] leading-[1.7] text-body ${hasTags ? "lg:col-span-5" : "lg:col-span-8"
                        }`}
                    >
                      {item.description}
                    </p>
                    {hasTags && (
                      <ul className="flex flex-wrap content-start gap-1.5 lg:col-span-3 lg:justify-end">
                        {item.tags!.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-plum/15 px-3 py-1 text-[12px] font-semibold text-plum transition-colors group-hover:border-gold group-hover:bg-gold/15"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Optional Leadership Priorities Section */}
      {leadershipSection && (
        <section
          id="founder-leadership"
          className="bg-gradient-plum-section py-20 text-white lg:py-28"
        >
          <div className="rma-container grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
              <h2 className={`${H2} text-white`}>{leadershipSection.title}</h2>
              <p className="text-[16px] leading-[1.75] text-lavender/90">
                {leadershipSection.intro}
              </p>
            </FormationReveal>

            <FormationReveal delay={0.08} className="lg:col-span-7">
              {leadershipSection.listHeading && (
                <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-gold-soft">
                  {leadershipSection.listHeading}
                </p>
              )}
              <ol className="divide-y divide-white/15 border-y border-white/15">
                {leadershipSection.priorities.map((priority, index) => (
                  <li
                    key={priority}
                    className="flex items-start gap-5 py-5 text-[16px] leading-[1.65] text-white/95 sm:text-[17px]"
                  >
                    <span className="mt-0.5 text-[13px] font-semibold tracking-[0.08em] text-gold-soft">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{priority}</span>
                  </li>
                ))}
              </ol>
            </FormationReveal>
          </div>
        </section>
      )}

      {/* Optional Vision & Leadership Philosophy Section */}
      {visionSection && (
        <section id="founder-vision" className="py-20 lg:py-28">
          <div className="rma-container grid items-start gap-10 lg:grid-cols-12">
            <FormationReveal className="lg:col-span-4">
              <h2 className={`${H2} text-plum`}>{visionSection.title}</h2>
            </FormationReveal>

            <FormationReveal
              delay={0.08}
              className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6"
            >
              <div className="space-y-5 text-[16px] leading-[1.8] text-body">
                {visionSection.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-[20px] leading-[1.6] text-plum sm:text-[23px]"
                        : undefined
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>

              {visionSection.philosophyHighlight && (
                <p className="mt-2 border-l-4 border-gold pl-5 text-[20px] font-semibold leading-[1.45] tracking-[-0.02em] text-plum sm:text-[24px]">
                  {visionSection.philosophyHighlight}
                </p>
              )}
            </FormationReveal>
          </div>
        </section>
      )}

      {/* Optional Ventures Section */}
      {ventures && (
        <section
          id="founder-ventures"
          className="bg-gradient-plum-section py-20 text-white lg:py-28"
        >
          <div className="rma-container">
            <FormationReveal className="mb-12 flex flex-col gap-3">
              <h2 className={`${H2} text-white`}>
                Companies built and leadership record
              </h2>
              <p className="text-[14px] text-lavender/85">{founder.location}</p>
            </FormationReveal>
            {ventures.map((venture) => (
              <FormationReveal key={venture.organization}>
                <article className="grid gap-5 border-t border-white/15 py-10 lg:grid-cols-12 lg:gap-8">
                  <p className="text-[15px] font-semibold text-gold-soft lg:col-span-3">
                    {venture.period}
                  </p>
                  <div className="lg:col-span-5">
                    <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] sm:text-[34px]">
                      {venture.organization}
                    </h3>
                    <p className="mt-2 text-[14px] text-gold-soft">
                      {venture.role}, {venture.location}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.75] text-lavender/90">
                      {venture.summary}
                    </p>
                  </div>
                  <ul className="divide-y divide-white/10 lg:col-span-4">
                    {venture.highlights.map((h) => (
                      <li
                        key={h}
                        className="py-3 text-[14px] leading-[1.6] text-white/90 first:pt-0"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </article>
              </FormationReveal>
            ))}
          </div>
        </section>
      )}

      {/* Optional FAQs Section */}
      {faqs && (
        <section className="py-20 lg:py-24">
          <div className="rma-container">
            <div className="mx-auto max-w-3xl">
              <h2 className={`${H2} text-center text-plum`}>
                Questions about founder advisory
              </h2>
              <div className="mt-10 border-t border-plum/12">
                {faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    name={`founder-faq-${founder.slug}`}
                    open={idx === 0}
                    className="rma-details group border-b border-plum/12 py-5"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                      <span className="text-[17px] font-semibold leading-snug text-plum">
                        {faq.question}
                      </span>
                      <Plus
                        className="size-5 shrink-0 text-gold-dark transition-transform duration-300 group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 pr-10 text-[15px] leading-[1.72] text-body">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Consultation Section */}
      <section
        id="founder-consultation"
        className="border-t border-plum/10 bg-[#f8f6fa] py-20 lg:py-24"
      >
        <div className="rma-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <FormationReveal className="flex flex-col gap-4 lg:col-span-5">
            <h2 className={`${H2} text-plum`}>
              {founder.connectCta?.title ?? `Consult with ${founder.name}`}
            </h2>
            {founder.connectCta?.subtitle && (
              <p className="text-[15px] leading-[1.72] text-body">
                {founder.connectCta.subtitle}
              </p>
            )}
            <p className="text-[14px] font-medium text-plum">
              {COMPANY.shortAddress}
            </p>
          </FormationReveal>
          <FormationReveal delay={0.1} className="lg:col-span-7">
            <ConsultationForm
              defaultService={founder.consultationDefaultService}
              heading={`Book a Consultation With ${founder.name}`}
              subtitle={
                founder.connectCta?.subtitle ??
                "In-Person (Dubai HQ) & Global Video Consultations."
              }
            />
          </FormationReveal>
        </div>
      </section>

      {/* Hand-off to the other founder */}
      {otherFounder && (
        <section className="py-10">
          <div className="rma-container flex flex-col gap-4">
            <Link
              href={otherFounder.path}
              className="group flex items-center gap-5"
            >
              <span className="relative size-24 shrink-0 overflow-hidden rounded-tl-[40px] bg-plum-deep sm:size-32">
                {otherFounder.portraitImage ? (
                  <Image
                    src={otherFounder.portraitImage}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                  />
                ) : (
                  <span className="flex h-full items-center justify-center text-[24px] font-semibold text-gold-soft">
                    {otherFounder.initials}
                  </span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[26px] font-semibold leading-tight tracking-[-0.03em] text-plum sm:text-[40px]">
                  Meet {otherFounder.name}
                </span>
                <span className="mt-1 block text-[14px] text-body">
                  {otherFounder.shortTitle}
                </span>
              </span>
              <ArrowUpRight
                className="size-10 shrink-0 text-plum transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/about#meet-our-team"
              className="inline-flex items-center gap-2 self-start py-2 text-[14px] font-semibold text-plum hover:text-gold-dark"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All team
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}