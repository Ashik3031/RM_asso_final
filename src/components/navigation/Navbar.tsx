"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageSquare,
} from "lucide-react";
import { PRIMARY_NAV, type NavItem } from "@/data/navigation";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setVisible(true);
  }

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      setScrolled(currentY > 36);

      if (currentY <= 36) {
        setVisible(true);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (Math.abs(delta) < 6) return;

      if (delta > 0 && currentY > 82) {
        setVisible(false);
      } else if (delta < 0) {
        setVisible(true);
      }

      lastScrollYRef.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key & outside click dismissal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  // Lock body scroll when mobile drawer is open & close drawer if resized to desktop (lg = 1024px)
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const mq = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      mq.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !openMenu && !mobileOpen;
  const isNavbarVisible = visible || Boolean(openMenu) || mobileOpen;

  const isItemActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (pathname.startsWith(item.href)) return true;
    return (
      item.megaMenu?.groups.some((g) =>
        g.items.some(
          (sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`)
        )
      ) ?? false
    );
  };

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const activeMega = PRIMARY_NAV.find((n) => n.label === openMenu)?.megaMenu;

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out motion-reduce:transition-none",
          isTransparent
            ? "border-0 bg-transparent shadow-none"
            : "border-b border-white/10 bg-[#0B0A10]/95 shadow-[0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur-md",
          isNavbarVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none focus-within:translate-y-0 focus-within:opacity-100 focus-within:pointer-events-auto"
        )}
      >
        {/* Skip link */}
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <div className="rma-container flex h-[72px] items-center justify-between gap-2.5 sm:h-[80px] lg:h-[82px] lg:gap-3 min-[1180px]:h-[86px] min-[1180px]:gap-4 xl:gap-6 min-[1440px]:h-[90px] min-[1440px]:gap-8">
          {/* Group 1 — Logo */}
          <div className="flex shrink-0 items-center">
            <Link
              href="/"
              className="rounded-md py-1"
              aria-label="RichMan Associate Home"
            >
              <BrandLogo variant="light" />
            </Link>
          </div>

          {/* Group 2 — Full Desktop Navigation (fits cleanly from 1024px laptops up to ultrawide) */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-center lg:flex"
          >
            <ul className="flex items-center lg:gap-2.5 min-[1140px]:gap-3.5 xl:gap-4.5 min-[1360px]:gap-5.5 min-[1480px]:gap-7 2xl:gap-9">
              {PRIMARY_NAV.map((item) => {
                const active = isItemActive(item);
                const hasMega = Boolean(item.megaMenu);
                const isOpen = openMenu === item.label;

                if (!hasMega) {
                  return (
                    <li key={item.label} className="flex shrink-0 items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative inline-flex items-center px-0.5 py-2 text-[12px] font-normal leading-none tracking-[-0.01em] whitespace-nowrap transition-colors min-[1180px]:px-1 min-[1180px]:text-[13px] xl:text-[14px] min-[1440px]:text-[15.5px] 2xl:text-[16px]",
                          active
                            ? "text-white font-medium"
                            : "text-white/85 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0.5 -bottom-0.5 h-[1.5px] rounded-full bg-gold-soft min-[1180px]:inset-x-1"
                          />
                        )}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.label}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                    className="relative flex shrink-0 items-center"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mega-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setOpenMenu(isOpen ? null : item.label)}
                      className={cn(
                        "relative inline-flex cursor-pointer items-center gap-0.5 px-0.5 py-2 text-[12px] font-normal leading-none tracking-[-0.01em] whitespace-nowrap transition-colors min-[1180px]:gap-1 min-[1180px]:px-1 min-[1180px]:text-[13px] xl:text-[14px] min-[1440px]:text-[15.5px] 2xl:text-[16px]",
                        isOpen || active
                          ? "text-white font-medium"
                          : "text-white/85 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 shrink-0 translate-y-[0.5px] text-white/60 transition-transform duration-200 min-[1180px]:h-3.5 min-[1180px]:w-3.5 min-[1440px]:h-4 min-[1440px]:w-4",
                          isOpen && "rotate-180 text-gold-soft"
                        )}
                        aria-hidden="true"
                      />
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0.5 -bottom-0.5 h-[1.5px] rounded-full bg-gold-soft min-[1180px]:inset-x-1"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Group 3 — Right-side Outlined Pill CTA + Mobile/Tablet Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/contact?intent=consultation"
              className="group hidden min-h-[38px] items-center justify-center gap-1.5 rounded-full border border-[#C9B390]/75 bg-transparent px-3.5 py-1.5 text-[12px] font-normal tracking-[-0.01em] text-white/95 whitespace-nowrap transition-all duration-200 hover:border-gold-soft hover:bg-white/[0.07] hover:text-white sm:inline-flex min-[1180px]:min-h-[40px] min-[1180px]:px-4 min-[1180px]:text-[13px] xl:min-h-[42px] xl:gap-2 xl:px-4.5 xl:text-[14px] min-[1440px]:min-h-[46px] min-[1440px]:px-6 min-[1440px]:text-[15px]"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-soft xl:h-4 xl:w-4"
                aria-hidden="true"
              />
            </Link>

            {/* Mobile & Tablet Menu Trigger (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={cn(
                "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors lg:hidden",
                mobileOpen
                  ? "border-gold-soft/70 bg-white/10 text-gold-soft"
                  : "border-white/15 bg-white/[0.04] text-white/90 hover:border-gold-soft/50 hover:bg-white/10 hover:text-white"
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        <AnimatePresence>
          {openMenu && activeMega && (
            <motion.div
              id={`mega-${openMenu.toLowerCase().replace(/\s+/g, "-")}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current)
                  clearTimeout(closeTimeoutRef.current);
              }}
              onMouseLeave={handleMouseLeave}
              className="hidden max-h-[calc(100svh-90px)] overflow-y-auto border-t border-soft-grey bg-white shadow-xl lg:block"
            >
              <div className="rma-container grid grid-cols-12 gap-6 py-7 xl:gap-8 xl:py-8 min-[1440px]:gap-12">
                {/* Featured Callout */}
                <div className="col-span-4 flex flex-col justify-between rounded-lg border border-soft-grey bg-surface p-5 xl:p-6">
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-cobalt">
                      {activeMega.featured.eyebrow}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold text-navy">
                      {activeMega.featured.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      {activeMega.featured.description}
                    </p>
                  </div>
                  <Link
                    href={activeMega.featured.ctaHref}
                    onClick={() => setOpenMenu(null)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-navy"
                  >
                    <span>{activeMega.featured.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Link Groups */}
                <div
                  className={cn(
                    "col-span-8 grid gap-5 xl:gap-6",
                    activeMega.groups.length === 3 ? "grid-cols-3" : "grid-cols-2"
                  )}
                >
                  {activeMega.groups.map((group) => (
                    <div key={group.groupTitle}>
                      <p className="mb-3 border-b border-soft-grey pb-2 text-xs font-bold uppercase tracking-[0.15em] text-navy">
                        {group.groupTitle}
                      </p>
                      <ul className="space-y-1.5">
                        {group.items.map((link) => {
                          const isLinkActive = pathname === link.href;
                          return (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={() => setOpenMenu(null)}
                                aria-current={isLinkActive ? "page" : undefined}
                                className={cn(
                                  "group block rounded-md p-2 transition-colors hover:bg-surface",
                                  isLinkActive && "bg-surface"
                                )}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={cn(
                                      "text-sm font-semibold transition-colors group-hover:text-cobalt",
                                      isLinkActive ? "text-cobalt" : "text-ink"
                                    )}
                                  >
                                    {link.title}
                                  </span>
                                  {link.badge && (
                                    <span className="rounded bg-gold/20 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-navy">
                                      {link.badge}
                                    </span>
                                  )}
                                </div>
                                {link.description && (
                                  <p className="mt-0.5 text-xs leading-snug text-body">
                                    {link.description}
                                  </p>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile & Tablet Full-Height Navigation Drawer (sibling outside <header> so transform/backdrop-filter never clips fixed height) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col overflow-y-auto border-t border-white/10 bg-gradient-to-b from-[#13061B] via-[#170821] to-[#0D0612] text-white backdrop-blur-xl sm:top-[80px] lg:hidden"
          >
            <div className="rma-container flex flex-1 flex-col justify-between py-5 pb-10">
              <nav
                aria-label="Mobile Navigation"
                className="divide-y divide-white/10"
              >
                {PRIMARY_NAV.map((item) => {
                  const hasMega = Boolean(item.megaMenu);
                  const expanded = mobileExpanded === item.label;
                  const active = isItemActive(item);

                  if (!hasMega) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-[54px] items-center justify-between py-3 text-[16px] font-medium tracking-[-0.01em] transition-colors",
                          active
                            ? "text-gold-soft"
                            : "text-white/90 hover:text-gold-soft"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-white/35"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  }

                  return (
                    <div key={item.label} className="py-1">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() =>
                          setMobileExpanded(expanded ? null : item.label)
                        }
                        className={cn(
                          "flex min-h-[54px] w-full cursor-pointer items-center justify-between py-3 text-left text-[16px] font-medium tracking-[-0.01em] transition-colors",
                          expanded || active
                            ? "text-gold-soft"
                            : "text-white/90 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
                            expanded
                              ? "border-gold-soft/50 bg-gold-soft/15 text-gold-soft"
                              : "border-white/10 bg-white/[0.04] text-white/70"
                          )}
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              expanded && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && item.megaMenu && (
                          <motion.div
                            initial={
                              prefersReduced
                                ? { opacity: 1 }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <div className="mb-3 space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                              <Link
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-soft hover:text-gold"
                              >
                                <span>Explore {item.label}</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </Link>

                              {item.megaMenu.groups.map((g) => (
                                <div key={g.groupTitle}>
                                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                                    {g.groupTitle}
                                  </p>
                                  <ul className="space-y-1">
                                    {g.items.map((sub) => {
                                      const isSubActive = pathname === sub.href;
                                      return (
                                        <li key={sub.href}>
                                          <Link
                                            href={sub.href}
                                            onClick={() => setMobileOpen(false)}
                                            className={cn(
                                              "flex min-h-[42px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors",
                                              isSubActive
                                                ? "bg-gold-soft/15 text-gold-soft"
                                                : "text-white/85 hover:bg-white/[0.06] hover:text-white"
                                            )}
                                          >
                                            <span>{sub.title}</span>
                                            {sub.badge && (
                                              <span className="rounded-full border border-gold-soft/40 bg-gold-soft/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-soft">
                                                {sub.badge}
                                              </span>
                                            )}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>

              {/* Drawer Footer CTAs */}
              <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
                <Link
                  href="/contact?intent=consultation"
                  onClick={() => setMobileOpen(false)}
                  className="bg-gradient-gold flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold text-plum-deep shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition-transform active:scale-[0.98]"
                >
                  <span>Book a Consultation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={COMPANY.phoneHref}
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[13.5px] font-medium text-white/90 transition-colors hover:border-gold-soft/60 hover:text-gold-soft"
                  >
                    <Phone
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-[13.5px] font-medium text-white/90 transition-colors hover:border-gold-soft/60 hover:text-gold-soft"
                  >
                    <MessageSquare
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
