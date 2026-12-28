import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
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
import {
  FormationReveal,
} from "@/components/formation/FormationMotion";

interface FounderProfileViewProps {
  founder: FounderProfile;
}

const H2 =
  "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[46px]";

export function FounderProfileView({ founder }: FounderProfileViewProps) {
  const otherFounder = FOUNDERS.find((f) => f.slug !== founder.slug);
  const firstName = founder.firstName.split(" ")[0];

  return (
    <div className="rma-home-theme bg-white selection:bg-gold selection:text-plum-deep">
      {/* Hero: royal plum editorial cover, the name running into the portrait */}
      <section className="bg-gradient-plum-section overflow-hidden pt-[104px] text-white">
        <div className="rma-container">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-x-2 text-[13px] text-white/55">
            <Link href="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/about" className="hover:text-white">About Us</Link>
            <span aria-hidden="true">/</span>
            <Link href="/about#meet-our-team" className="hover:text-white">Leadership</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-white">{founder.name}</span>
          </nav>

          <div className="flex flex-col gap-7 [container-type:inline-size] lg:relative lg:block lg:h-[clamp(500px,calc(100svh-170px),620px)]">
            <h1 className="text-[42px] font-semibold leading-[1] tracking-[-0.04em] sm:text-[60px] lg:pointer-events-none lg:absolute lg:bottom-10 lg:left-0 lg:z-10 lg:text-[length:min(6.8cqw,84px)]">
              <span className="block">{founder.firstName}</span>{" "}
              <span className="block">{founder.lastName}</span>
            </h1>

            <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[96px] bg-plum lg:absolute lg:inset-y-0 lg:left-[42%] lg:aspect-auto lg:w-[38%] lg:rounded-tl-[160px]">
              {founder.portraitImage ? (
                <Image
                  src={founder.portraitImage}
                  alt={`${founder.name}, ${founder.role}`}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 480px"
                  className="object-cover object-top"
                />
              ) : (
                <span aria-hidden="true" className="flex h-full items-center justify-center text-[96px] font-semibold text-gold-soft">
                  {founder.initials}
                </span>
              )}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#240A33] via-[#240A33]/55 to-transparent" />
            </div>

            <div className="flex flex-col items-start gap-4 lg:absolute lg:left-0 lg:top-2 lg:w-[36%]">
              <p className="text-[14px] font-semibold text-gold-soft">{founder.eyebrow}</p>
              <p className="text-[17px] leading-[1.6] text-white/85 lg:text-[19px]">{founder.headline}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a href="#founder-consultation" className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-plum-deep transition-colors hover:bg-gold">
                  Consult with {firstName}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href="#founder-ventures" className="inline-flex min-h-[46px] items-center rounded-full border border-white/25 px-5 text-[14px] font-semibold transition-colors hover:border-white">
                  See ventures
                </a>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-6 pb-10 lg:absolute lg:bottom-10 lg:right-0 lg:flex lg:w-[17%] lg:flex-col lg:pb-0">
              {founder.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col border-t border-white/20 pt-3">
                  <dt className="order-2 mt-1.5 text-[13px] leading-snug text-white/60">{stat.label}</dt>
                  <dd className="order-1 text-[22px] font-semibold leading-tight tracking-[-0.02em]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Biography, with facts and contact pinned alongside */}
      <section className="py-20 lg:py-28">
        <div className="rma-container grid items-start gap-12 lg:grid-cols-12">
          <aside className="flex flex-col gap-7 lg:sticky lg:top-28 lg:col-span-4">
            <h2 className={`${H2} text-plum`}>About {firstName}</h2>
            <dl className="divide-y divide-plum/10 border-y border-plum/10">
              {founder.quickFacts.map((fact) => (
                <div key={fact.label} className="flex justify-between gap-6 py-3 text-[14px]">
                  <dt className="text-plum/60">{fact.label}</dt>
                  <dd className="text-right font-semibold text-plum">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "LinkedIn", href: founder.linkedinHref, icon: ArrowUpRight, external: true },
                { label: "Email", href: `mailto:${founder.email}`, icon: Mail, external: false },
                { label: "WhatsApp", href: founder.whatsappHref, icon: MessageSquare, external: true },
              ].map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-plum/15 px-4 text-[13px] font-semibold text-plum transition-colors hover:bg-plum hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </aside>

          <div className="flex flex-col gap-12 lg:col-span-7 lg:col-start-6">
            <FormationReveal className="space-y-5 text-[16px] leading-[1.8] text-body">
              {founder.bioParagraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? "text-[21px] leading-[1.6] text-plum sm:text-[25px]" : undefined}>
                  {para}
                </p>
              ))}
            </FormationReveal>

            <FormationReveal>
              <blockquote className="border-l-4 border-gold pl-6 sm:pl-9">
                <p className="text-balance text-[26px] font-semibold leading-[1.3] tracking-[-0.025em] text-plum sm:text-[34px]">
                  &ldquo;{founder.quote}&rdquo;
                </p>
                <footer className="mt-4 text-[14px] text-plum/65">
                  {founder.name}, {founder.role}
                </footer>
              </blockquote>
            </FormationReveal>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="text-[18px] font-semibold text-plum">Credentials and roles</h3>
                <ul className="mt-4 divide-y divide-plum/10 border-t border-plum/10">
                  {founder.credentials.map((cred) => (
                    <li key={cred} className="py-3 text-[14px] leading-[1.6] text-ink">{cred}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[18px] font-semibold text-plum">Jurisdictions and focus</h3>
                <ul className="mt-4 flex flex-wrap gap-2 border-t border-plum/10 pt-4">
                  {founder.focusAreas.map((area) => (
                    <li key={area} className="rounded-full bg-plum/5 px-3.5 py-1.5 text-[13px] font-medium text-plum">{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise as an index of wide rows instead of a card grid */}
      <section className="bg-[#f8f6fa] py-20 lg:py-24">
        <div className="rma-container">
          <FormationReveal className="mb-10 flex flex-col gap-3">
            <h2 className={`${H2} text-plum`}>Areas of advisory expertise</h2>
            <p className="max-w-xl text-[15px] leading-[1.7] text-body">
              Practitioner-led guidance shaped by real regulatory filings, UAE
              authority coordination, and multi-industry client mandates.
            </p>
          </FormationReveal>
          <ul className="border-t border-plum/15">
            {founder.expertise.map((item) => (
              <li key={item.code} className="group grid gap-3 border-b border-plum/15 py-7 transition-colors hover:bg-white lg:grid-cols-12 lg:gap-8 lg:px-5">
                <h3 className="text-[23px] font-semibold leading-snug tracking-[-0.02em] text-plum lg:col-span-4">{item.title}</h3>
                <p className="text-[15px] leading-[1.7] text-body lg:col-span-5">{item.description}</p>
                <ul className="flex flex-wrap content-start gap-1.5 lg:col-span-3 lg:justify-end">
                  {item.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-plum/15 px-3 py-1 text-[12px] font-semibold text-plum transition-colors group-hover:border-gold group-hover:bg-gold/15">{tag}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ventures: period on the left, story on the right */}
      <section id="founder-ventures" className="bg-gradient-plum-section py-20 text-white lg:py-28">
        <div className="rma-container">
          <FormationReveal className="mb-12 flex flex-col gap-3">
            <h2 className={`${H2} text-white`}>Companies built and leadership record</h2>
            <p className="text-[14px] text-lavender/85">{founder.location}</p>
          </FormationReveal>
          {founder.ventures.map((venture) => (
            <FormationReveal key={venture.organization}>
              <article className="grid gap-5 border-t border-white/15 py-10 lg:grid-cols-12 lg:gap-8">
                <p className="text-[15px] font-semibold text-gold-soft lg:col-span-3">{venture.period}</p>
                <div className="lg:col-span-5">
                  <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] sm:text-[34px]">{venture.organization}</h3>
                  <p className="mt-2 text-[14px] text-gold-soft">{venture.role}, {venture.location}</p>
                  <p className="mt-4 text-[15px] leading-[1.75] text-lavender/90">{venture.summary}</p>
                </div>
                <ul className="divide-y divide-white/10 lg:col-span-4">
                  {venture.highlights.map((h) => (
                    <li key={h} className="py-3 text-[14px] leading-[1.6] text-white/90 first:pt-0">{h}</li>
                  ))}
                </ul>
              </article>
            </FormationReveal>
          ))}
        </div>
      </section>

      {founder.faqs.length > 0 && (
        <section className="py-20 lg:py-24">
          <div className="rma-container">
            <div className="mx-auto max-w-3xl">
              <h2 className={`${H2} text-center text-plum`}>Questions about founder advisory</h2>
              <p className="mx-auto mt-4 max-w-xl text-center text-[15px] leading-[1.7] text-body">
                Clarifying how executive consultations, structuring reviews, and
                ongoing company support work at RichMan Associate.
              </p>
              <div className="mt-10 border-t border-plum/12">
                {founder.faqs.map((faq, idx) => (
                  <details key={faq.question} name={`founder-faq-${founder.slug}`} open={idx === 0} className="rma-details group border-b border-plum/12 py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                      <span className="text-[17px] font-semibold leading-snug text-plum">{faq.question}</span>
                      <Plus className="size-5 shrink-0 text-gold-dark transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 pr-10 text-[15px] leading-[1.72] text-body">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Consultation */}
      <section id="founder-consultation" className="bg-[#f8f6fa] py-20 lg:py-24">
        <div className="rma-container grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <FormationReveal className="flex flex-col gap-4 lg:col-span-5">
            <h2 className={`${H2} text-plum`}>Schedule a strategy session with our founding desk</h2>
            <p className="text-[15px] leading-[1.72] text-body">
              Share your planned UAE venture, jurisdiction questions, or tax
              structuring priorities. Our Dubai headquarters will confirm a
              private in-office or video consultation promptly.
            </p>
            <p className="text-[14px] font-medium text-plum">{COMPANY.shortAddress}</p>
          </FormationReveal>
          <FormationReveal delay={0.1} className="lg:col-span-7">
            <ConsultationForm
              defaultService={founder.consultationDefaultService}
              heading={`Book a Consultation With ${founder.name}`}
              subtitle="Private Dubai headquarters meeting or global video briefing."
            />
          </FormationReveal>
        </div>
      </section>

      {/* Hand-off to the other founder */}
      {otherFounder && (
        <section className="py-10">
          <div className="rma-container flex flex-col gap-4">
            <Link href={otherFounder.path} className="group flex items-center gap-5">
              <span className="relative size-24 shrink-0 overflow-hidden rounded-tl-[40px] bg-plum-deep sm:size-32">
                {otherFounder.portraitImage ? (
                  <Image src={otherFounder.portraitImage} alt="" fill sizes="128px" className="object-cover object-top" />
                ) : (
                  <span className="flex h-full items-center justify-center text-[24px] font-semibold text-gold-soft">{otherFounder.initials}</span>
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[26px] font-semibold leading-tight tracking-[-0.03em] text-plum sm:text-[40px]">Meet {otherFounder.name}</span>
                <span className="mt-1 block text-[14px] text-body">{otherFounder.shortTitle}</span>
              </span>
              <ArrowUpRight className="size-10 shrink-0 text-plum transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link href="/about#meet-our-team" className="inline-flex items-center gap-2 self-start py-2 text-[14px] font-semibold text-plum hover:text-gold-dark">
              <ArrowLeft className="size-4" aria-hidden="true" />
              All team
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}