import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { SimpleContactForm } from "@/components/forms/SimpleContactForm";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export const metadata = buildMetadata({
  title: "Contact Us | RichMan Associate Business Consultants Dubai",
  description:
    "Get in touch with RichMan Associate in Dubai. Call +971 52 193 4887, message us on WhatsApp, or visit our Sheikh Zayed Road office.",
  path: "/contact",
});

const CONTACT_PILLARS = [
  {
    step: "01",
    title: "Same-Day Dubai Response",
    description:
      "Every message goes directly to our Dubai advisory desk — never a call center — with clear answers within one business day.",
    icon: Clock,
  },
  {
    step: "02",
    title: "Sheikh Zayed Road Office",
    description:
      "Visit us in person at The Tower Plaza Hotel, Trade Center First, minutes from DIFC and Dubai World Trade Centre.",
    icon: MapPin,
  },
  {
    step: "03",
    title: "Global Video & WhatsApp",
    description:
      "Expanding from abroad? Connect with our team across UK, European, Asian, GCC, and US time zones at your convenience.",
    icon: Globe,
  },
] as const;

export default function ContactPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact Us", path: "/contact" },
            ])
          ),
        }}
      />

      {/* 01. COMPACT CENTERED HERO (Matching Cost Calculator Page Rhythm) */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
        eyebrow="Dubai Office · Direct Desk"
        titlePrefix="Contact "
        titleAccent="RichMan Associate"
        subtitle="Have a quick question about Dubai business setup, licensing, or accounting? Reach our team directly by message, phone, or WhatsApp."
        backgroundImage={PAGE_IMAGES.contactHero}
        backgroundAlt="RichMan Associate Dubai office reception"
        stats={[
          { label: "Direct Line", value: COMPANY.phone },
          { label: "Location", value: "Sheikh Zayed Rd" },
          { label: "Office Hours", value: "Mon–Fri · 9–6 GST" },
          { label: "Client Rating", value: "4.8 ★ Verified" },
        ]}
      />

      {/* 02. SIMPLE ROYAL-PLUM CONTACT STUDIO (Same Clean Style as Cost Calculator) */}
      <section className="bg-fluted-luxury py-20 text-white lg:py-24">
        <div className="rma-container grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left 5 Cols: Clean Heading + Single Minimal Contact Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-2">
              <h2 className="text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-white md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]">
                Direct Ways to
                <br />
                Reach Our Team
              </h2>
              <p className="max-w-md text-pretty text-[15px] leading-[24px] text-lavender/90">
                Speak directly with our Dubai office or send a quick note using
                the minimal form alongside.
              </p>
            </div>

            <div className="bg-gradient-plum-section flex flex-col gap-5 rounded-2xl border border-gold/45 p-7 text-white shadow-2xl">
              <div className="flex flex-col gap-3.5 text-[14px]">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-plum-deep/55 px-4 py-3 transition-colors hover:border-gold/55"
                >
                  <Phone
                    className="h-4.5 w-4.5 shrink-0 text-gold-soft"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-lavender/70">
                      Phone
                    </span>
                    <span className="font-semibold text-white tabular-nums">
                      {COMPANY.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-plum-deep/55 px-4 py-3 transition-colors hover:border-gold/55"
                >
                  <MessageSquare
                    className="h-4.5 w-4.5 shrink-0 text-gold-soft"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-lavender/70">
                      WhatsApp
                    </span>
                    <span className="font-semibold text-white">
                      Instant Dubai Advisory Chat
                    </span>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-plum-deep/55 px-4 py-3 transition-colors hover:border-gold/55"
                >
                  <Mail
                    className="h-4.5 w-4.5 shrink-0 text-gold-soft"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-lavender/70">
                      Email
                    </span>
                    <span className="break-all font-semibold text-white">
                      {COMPANY.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-plum-deep/55 px-4 py-3">
                  <MapPin
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold-soft"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-lavender/70">
                      Dubai Office
                    </span>
                    <span className="text-[13.5px] leading-snug text-white/95">
                      {COMPANY.shortAddress}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Minimal 4-Field Contact Form */}
          <div className="lg:col-span-7">
            <SimpleContactForm />
          </div>
        </div>
      </section>

      {/* 03. CLEAN WARM-WHITE STRIP (Matching Cost Calculator Page) */}
      <section className="border-t border-border-soft bg-white py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Need Detailed Structuring?
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                Planning a Full UAE Setup or{" "}
                <span className="text-gold-dark">Tax Strategy?</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/cost-calculator"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-border-soft bg-surface-warm px-5 py-3 text-[13.5px] font-semibold text-plum transition-colors hover:border-gold hover:text-gold-dark"
              >
                <ShieldCheck className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span>Setup Cost Calculator</span>
              </Link>
              <Link
                href="/consultation"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
              >
                <span>Book a Full Consultation</span>
                <ArrowUpRight
                  className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <FormationStaggerItem key={item.step} className="h-full">
                  <div className="group flex h-full flex-col justify-between gap-4 rounded-[22px] border border-border-soft bg-surface-warm/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-[0_16px_38px_rgba(25,5,31,0.07)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum text-gold-soft">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[19px] font-semibold text-plum">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.68] text-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>
    </div>
  );
}
