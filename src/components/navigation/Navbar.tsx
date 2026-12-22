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

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !openMenu && !mobileOpen;
  const isNavbarVisible = visible || Boolean(openMenu) || mobileOpen;

  const isItemActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (pathname.startsWith(item.href)) return true;
    return (
      item.megaMenu?.groups.some((g) =>
        g.items.some((sub) => pathname === sub.href || pathname.startsWith(`${sub.href}/`))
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

      <div className="rma-container flex h-[90px] items-center justify-between gap-4 lg:gap-6 xl:gap-8">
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

        {/* Group 2 — Desktop Navigation */}
        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center lg:flex">
          <ul className="flex items-center lg:gap-3.5 xl:gap-6 min-[1440px]:gap-8 min-[1680px]:gap-10">
            {PRIMARY_NAV.map((item) => {
              const active = isItemActive(item);
              const hasMega = Boolean(item.megaMenu);
              const isOpen = openMenu === item.label;

              if (!hasMega) {
                return (
                  <li key={item.label} className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center px-1 py-2 text-[0.875rem] font-normal leading-none tracking-[-0.01em] whitespace-nowrap transition-colors xl:text-[0.96875rem] min-[1440px]:text-[1.03125rem]",
                        active
                          ? "text-white font-medium"
                          : "text-white/85 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1 -bottom-0.5 h-[1.5px] rounded-full bg-gold-soft"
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
                  className="relative flex items-center"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mega-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setOpenMenu(isOpen ? null : item.label)}
                    className={cn(
                      "relative inline-flex cursor-pointer items-center gap-1 px-1 py-2 text-[0.875rem] font-normal leading-none tracking-[-0.01em] whitespace-nowrap transition-colors xl:text-[0.96875rem] min-[1440px]:text-[1.03125rem]",
                      isOpen || active
                        ? "text-white font-medium"
                        : "text-white/85 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 shrink-0 translate-y-[0.5px] text-white/60 transition-transform duration-200 xl:h-4 xl:w-4",
                        isOpen && "rotate-180 text-gold-soft"
                      )}
                      aria-hidden="true"
                    />
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-0.5 h-[1.5px] rounded-full bg-gold-soft"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Group 3 — Desktop Right-side Outlined Pill CTA */}
        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            href="/contact?intent=consultation"
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C9B390]/75 bg-transparent px-5 py-2.5 text-[0.875rem] font-normal tracking-[-0.01em] text-white/95 whitespace-nowrap transition-all duration-200 hover:border-gold-soft hover:bg-white/[0.07] hover:text-white xl:min-h-[46px] xl:px-6 xl:text-[0.95rem]"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-soft"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-md text-white/90 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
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
              if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
            className="hidden border-t border-soft-grey bg-white shadow-xl lg:block"
          >
            <div className="rma-container grid grid-cols-12 gap-8 py-8 min-[1440px]:gap-12">
              {/* Featured Callout */}
              <div className="col-span-4 flex flex-col justify-between rounded-lg bg-surface p-6 border border-soft-grey">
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
                  "col-span-8 grid gap-6",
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

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[88px] bottom-0 z-40 overflow-y-auto bg-white px-4 pb-10 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="divide-y divide-soft-grey">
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
                        "flex min-h-[52px] items-center justify-between py-3 font-sans text-base font-semibold",
                        active ? "text-cobalt" : "text-navy"
                      )}
                    >
                      <span>{item.label}</span>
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
                        "flex min-h-[52px] w-full items-center justify-between py-3 text-left font-sans text-base font-semibold",
                        active ? "text-cobalt" : "text-navy"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 text-cobalt transition-transform",
                          expanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && item.megaMenu && (
                      <div className="mb-3 space-y-4 rounded-lg bg-surface p-4">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-cobalt"
                        >
                          <span>Overview: {item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {item.megaMenu.groups.map((g) => (
                          <div key={g.groupTitle}>
                            <p className="mb-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-body">
                              {g.groupTitle}
                            </p>
                            <ul className="space-y-1">
                              {g.items.map((sub) => (
                                <li key={sub.href}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex min-h-[44px] items-center rounded px-2 py-1.5 text-sm font-medium text-ink hover:bg-white hover:text-cobalt"
                                  >
                                    {sub.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-soft-grey pt-6">
              <Link
                href="/contact?intent=consultation"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-gradient-gold px-5 py-3 text-sm font-semibold text-ink transition-all hover:brightness-105"
              >
                Book a Consultation
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-soft-grey px-3 py-2.5 text-sm font-semibold text-navy"
                >
                  <Phone className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-soft-grey px-3 py-2.5 text-sm font-semibold text-navy"
                >
                  <MessageSquare className="h-4 w-4 text-cobalt" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
