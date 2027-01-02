"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Phone,
  MessageSquare,
} from "lucide-react";
import { PRIMARY_NAV, type NavItem, type NavLinkItem } from "@/data/navigation";
import { COMPANY } from "@/data/company";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activeSubHref, setActiveSubHref] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [mobileSubExpanded, setMobileSubExpanded] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subOpenTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setActiveSubHref(null);
    setMobileOpen(false);
    setMobileSubExpanded(null);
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
        setActiveSubHref(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setActiveSubHref(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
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

  const isTransparent = !scrolled && !openMenu && !mobileOpen;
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
    if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
    if (openMenu !== label) setActiveSubHref(null);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
      setActiveSubHref(null);
    }, 140);
  };

  const handleSubItemEnter = (link: NavLinkItem) => {
    if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
    if (link.children?.length) {
      if (activeSubHref === link.href) return;
      subOpenTimeoutRef.current = setTimeout(() => {
        setActiveSubHref(link.href);
      }, 90);
    } else if (activeSubHref) {
      setActiveSubHref(null);
    }
  };

  const handleSubItemLeave = () => {
    if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
  };

  const closeAllDesktopMenus = () => {
    if (subOpenTimeoutRef.current) clearTimeout(subOpenTimeoutRef.current);
    setOpenMenu(null);
    setActiveSubHref(null);
  };

  const activeMega = PRIMARY_NAV.find((n) => n.label === openMenu)?.megaMenu;
  const activeSubItem: NavLinkItem | undefined = activeMega?.groups
    .flatMap((g) => g.items)
    .find((item) => item.href === activeSubHref && item.children?.length);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out motion-reduce:transition-none",
          isTransparent
            ? "border-0 bg-transparent shadow-none"
            : "border-b border-white/12 bg-[#1E062A]/95 shadow-[0_8px_30px_rgba(25,5,31,0.34)] backdrop-blur-md",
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
            <ul className="flex items-center lg:gap-2 min-[1140px]:gap-2.5 xl:gap-3.5 min-[1360px]:gap-4 min-[1480px]:gap-5 2xl:gap-6">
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
                      onClick={() => {
                        setActiveSubHref(null);
                        setOpenMenu(isOpen ? null : item.label);
                      }}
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
              href="/consultation"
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
                <div
                  onMouseEnter={() => {
                    if (subOpenTimeoutRef.current)
                      clearTimeout(subOpenTimeoutRef.current);
                    if (activeSubHref) setActiveSubHref(null);
                  }}
                  className="col-span-4 flex flex-col justify-between rounded-lg border border-soft-grey bg-surface p-5 xl:p-6"
                >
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
                    onClick={closeAllDesktopMenus}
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
                  {activeMega.groups.map((group, groupIdx) => {
                    // When a nested sub-menu (e.g. Freezone Company Formation -> 12 UAE Free Zones)
                    // is open inside a 3-column mega menu, keep column 1 anchored and render the
                    // sub-menu cleanly across columns 2 & 3 without shifting height or overflowing.
                    if (activeSubItem && activeMega.groups.length === 3) {
                      if (groupIdx === 1) {
                        return (
                          <motion.div
                            key={`submenu-${activeSubItem.href}`}
                            initial={
                              prefersReduced
                                ? { opacity: 1 }
                                : { opacity: 0, x: 6 }
                            }
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.16, ease: "easeOut" }}
                            className="col-span-2 border-l border-soft-grey pl-5 xl:pl-6"
                          >
                            <div className="mb-3 flex items-center justify-between gap-3 border-b border-soft-grey pb-2">
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => setActiveSubHref(null)}
                                  aria-label="Back to licenses and specialized activities"
                                  className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded border border-soft-grey bg-surface text-navy transition-colors hover:border-cobalt/40 hover:text-cobalt"
                                >
                                  <ChevronLeft
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-navy">
                                  {activeSubItem.childrenLabel ??
                                    activeSubItem.title}
                                </p>
                                <span className="rounded bg-gold/20 px-1.5 py-0.5 text-[0.65rem] font-semibold text-navy">
                                  {activeSubItem.children?.length}
                                </span>
                              </div>
                              <Link
                                href={activeSubItem.href}
                                onClick={closeAllDesktopMenus}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt transition-colors hover:text-navy"
                              >
                                <span>All Freezones</span>
                                <ArrowRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>

                            <ul className="grid grid-cols-2 gap-x-2.5 gap-y-1 xl:gap-x-3.5">
                              {activeSubItem.children?.map((child) => {
                                const isChildActive = pathname === child.href;
                                return (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      onClick={closeAllDesktopMenus}
                                      aria-current={
                                        isChildActive ? "page" : undefined
                                      }
                                      className={cn(
                                        "group flex items-center justify-between gap-2 rounded-md px-2.5 py-2 transition-colors hover:bg-surface",
                                        isChildActive && "bg-surface"
                                      )}
                                    >
                                      <div className="min-w-0">
                                        <span
                                          className={cn(
                                            "block text-[13px] font-semibold leading-snug transition-colors group-hover:text-cobalt",
                                            isChildActive
                                              ? "text-cobalt"
                                              : "text-ink"
                                          )}
                                        >
                                          {child.title}
                                        </span>
                                        {child.sublabel && (
                                          <span className="mt-0.5 block text-[11px] leading-tight text-body/80">
                                            {child.sublabel}
                                          </span>
                                        )}
                                      </div>
                                      <ArrowUpRight
                                        className={cn(
                                          "h-3.5 w-3.5 shrink-0 transition-all duration-150",
                                          isChildActive
                                            ? "text-cobalt opacity-100"
                                            : "text-body/45 opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt group-hover:opacity-100"
                                        )}
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </motion.div>
                        );
                      }
                      if (groupIdx === 2) {
                        return null;
                      }
                    }

                    return (
                      <div key={group.groupTitle}>
                        <p className="mb-3 border-b border-soft-grey pb-2 text-xs font-bold uppercase tracking-[0.15em] text-navy">
                          {group.groupTitle}
                        </p>
                        <ul className="space-y-1.5">
                          {group.items.map((link) => {
                            const hasChildren = Boolean(link.children?.length);
                            const isSubOpen = activeSubHref === link.href;
                            const isLinkActive =
                              pathname === link.href ||
                              (hasChildren &&
                                pathname.startsWith(`${link.href}/`));

                            return (
                              <li
                                key={link.href}
                                onMouseEnter={() => handleSubItemEnter(link)}
                                onMouseLeave={handleSubItemLeave}
                              >
                                <div
                                  className={cn(
                                    "group rounded-md p-2 transition-colors hover:bg-surface",
                                    (isLinkActive || isSubOpen) && "bg-surface",
                                    isSubOpen && "ring-1 ring-soft-grey"
                                  )}
                                >
                                  <Link
                                    href={link.href}
                                    onClick={closeAllDesktopMenus}
                                    aria-current={
                                      isLinkActive ? "page" : undefined
                                    }
                                    className="block"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span
                                        className={cn(
                                          "text-sm font-semibold transition-colors group-hover:text-cobalt",
                                          isLinkActive || isSubOpen
                                            ? "text-cobalt"
                                            : "text-ink"
                                        )}
                                      >
                                        {link.title}
                                      </span>
                                      {link.badge ? (
                                        <span className="shrink-0 rounded bg-gold/20 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-navy">
                                          {link.badge}
                                        </span>
                                      ) : hasChildren ? (
                                        <ChevronRight
                                          className={cn(
                                            "h-4 w-4 shrink-0 transition-transform duration-150",
                                            isSubOpen
                                              ? "translate-x-0.5 text-cobalt"
                                              : "text-body/55 group-hover:translate-x-0.5 group-hover:text-cobalt"
                                          )}
                                          aria-hidden="true"
                                        />
                                      ) : null}
                                    </div>
                                    {link.description && (
                                      <p className="mt-0.5 text-xs leading-snug text-body">
                                        {link.description}
                                      </p>
                                    )}
                                  </Link>

                                  {hasChildren && (
                                    <button
                                      type="button"
                                      aria-expanded={isSubOpen}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (subOpenTimeoutRef.current)
                                          clearTimeout(
                                            subOpenTimeoutRef.current
                                          );
                                        setActiveSubHref(
                                          isSubOpen ? null : link.href
                                        );
                                      }}
                                      className={cn(
                                        "mt-2 inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wide transition-colors",
                                        isSubOpen
                                          ? "bg-navy text-white"
                                          : "bg-gold/20 text-navy hover:bg-gold/35"
                                      )}
                                    >
                                      <span>
                                        {link.children?.length} Free Zones
                                      </span>
                                      <ChevronRight
                                        className={cn(
                                          "h-3 w-3 transition-transform duration-150",
                                          isSubOpen && "translate-x-0.5"
                                        )}
                                        aria-hidden="true"
                                      />
                                    </button>
                                  )}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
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
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col overflow-y-auto border-t border-white/12 bg-gradient-to-b from-[#20072E] via-[#2B0D3D] to-[#1A0525] text-white backdrop-blur-xl sm:top-[80px] lg:hidden"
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
                                      const hasChildren = Boolean(
                                        sub.children?.length
                                      );
                                      const isSubActive =
                                        pathname === sub.href ||
                                        (hasChildren &&
                                          pathname.startsWith(`${sub.href}/`));
                                      const isMobileSubOpen =
                                        mobileSubExpanded === sub.href;

                                      if (!hasChildren) {
                                        return (
                                          <li key={sub.href}>
                                            <Link
                                              href={sub.href}
                                              onClick={() =>
                                                setMobileOpen(false)
                                              }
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
                                      }

                                      return (
                                        <li key={sub.href}>
                                          <div
                                            className={cn(
                                              "flex min-h-[42px] items-center justify-between gap-2 rounded-xl pl-3 pr-1.5 py-1 transition-colors",
                                              isSubActive || isMobileSubOpen
                                                ? "bg-gold-soft/15"
                                                : "hover:bg-white/[0.06]"
                                            )}
                                          >
                                            <Link
                                              href={sub.href}
                                              onClick={() =>
                                                setMobileOpen(false)
                                              }
                                              className={cn(
                                                "flex-1 py-1.5 text-[14px] font-medium transition-colors",
                                                isSubActive || isMobileSubOpen
                                                  ? "text-gold-soft"
                                                  : "text-white/85 hover:text-white"
                                              )}
                                            >
                                              {sub.title}
                                            </Link>
                                            <button
                                              type="button"
                                              aria-expanded={isMobileSubOpen}
                                              onClick={() =>
                                                setMobileSubExpanded(
                                                  isMobileSubOpen
                                                    ? null
                                                    : sub.href
                                                )
                                              }
                                              className={cn(
                                                "inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                                                isMobileSubOpen
                                                  ? "border-gold-soft/60 bg-gold-soft/20 text-gold-soft"
                                                  : "border-gold-soft/30 bg-gold-soft/10 text-gold-soft/90 hover:border-gold-soft/60"
                                              )}
                                            >
                                              <span>
                                                {sub.children?.length} Zones
                                              </span>
                                              <ChevronDown
                                                className={cn(
                                                  "h-3.5 w-3.5 transition-transform duration-200",
                                                  isMobileSubOpen &&
                                                    "rotate-180"
                                                )}
                                                aria-hidden="true"
                                              />
                                            </button>
                                          </div>

                                          <AnimatePresence initial={false}>
                                            {isMobileSubOpen && (
                                              <motion.div
                                                initial={
                                                  prefersReduced
                                                    ? { opacity: 1 }
                                                    : { opacity: 0, height: 0 }
                                                }
                                                animate={{
                                                  opacity: 1,
                                                  height: "auto",
                                                }}
                                                exit={
                                                  prefersReduced
                                                    ? { opacity: 0 }
                                                    : { opacity: 0, height: 0 }
                                                }
                                                transition={{
                                                  duration: 0.18,
                                                  ease: "easeOut",
                                                }}
                                                className="overflow-hidden"
                                              >
                                                <ul className="ml-3 mt-1.5 space-y-0.5 border-l border-gold-soft/25 pl-3">
                                                  {sub.children?.map(
                                                    (child) => {
                                                      const isChildActive =
                                                        pathname === child.href;
                                                      return (
                                                        <li key={child.href}>
                                                          <Link
                                                            href={child.href}
                                                            onClick={() =>
                                                              setMobileOpen(
                                                                false
                                                              )
                                                            }
                                                            className={cn(
                                                              "flex min-h-[38px] items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors",
                                                              isChildActive
                                                                ? "bg-gold-soft/15 font-semibold text-gold-soft"
                                                                : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                                                            )}
                                                          >
                                                            <span className="truncate">
                                                              {child.title}
                                                            </span>
                                                            {child.sublabel && (
                                                              <span className="shrink-0 text-[11px] text-white/45">
                                                                {child.sublabel}
                                                              </span>
                                                            )}
                                                          </Link>
                                                        </li>
                                                      );
                                                    }
                                                  )}
                                                </ul>
                                              </motion.div>
                                            )}
                                          </AnimatePresence>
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
                  href="/consultation"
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
