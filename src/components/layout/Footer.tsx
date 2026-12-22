import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-gradient-dark-primary border-t border-gold/20 text-white">
      <div className="rma-container pt-14 pb-8 lg:pt-16 lg:pb-10">
        {/* Main Editorial Grid: Brand left, Navigation columns right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <Link
                href="/"
                aria-label="RichMan Associate Home"
                className="inline-block"
              >
                <BrandLogo
                  variant="light"
                  size="footer"
                  className="[&_img]:h-16 sm:[&_img]:h-[72px]"
                />
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-lavender/85">
                {COMPANY.footerIntro}
              </p>
            </div>

            <div
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
              aria-label="Social links"
            >
              {COMPANY.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center text-xs font-medium tracking-wide text-lavender/75 transition-colors hover:text-gold-soft"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* 4 Balanced Navigation Columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8 lg:pt-1">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block text-[13.5px] leading-snug text-lavender/85 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Aligned Contact & Dubai Office Strip */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                  Dubai Office
                </p>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-lavender/80">
                  {COMPANY.address}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
            <a
              href={COMPANY.phoneHref}
              className="group flex items-start gap-2.5 transition-colors"
            >
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                  Telephone
                </p>
                <p className="mt-1 text-sm font-medium text-white/90 transition-colors group-hover:text-gold-soft">
                  {COMPANY.phone}
                </p>
              </div>
            </a>

            <a
              href={COMPANY.emailHref}
              className="group flex items-start gap-2.5 transition-colors"
            >
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                  Email
                </p>
                <p className="mt-1 text-sm font-medium text-white/90 transition-colors group-hover:text-gold-soft">
                  {COMPANY.email}
                </p>
              </div>
            </a>

            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-2.5 transition-colors"
            >
              <MessageSquare
                className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                  WhatsApp Advisory
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-white/90 transition-colors group-hover:text-gold-soft">
                  <span>{COMPANY.phone}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-gold-soft/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-lavender/70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} RichMan Associate. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="transition-colors hover:text-white"
            >
              Terms and Conditions
            </Link>
            <a
              href={COMPANY.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Google Business Profile
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
