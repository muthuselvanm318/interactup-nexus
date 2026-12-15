"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Compass,
  Flame,
  GraduationCap,
  Menu,
  Mic,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchOverlay } from "./SearchOverlay";

type MenuId = "ecosystem" | "opportunities" | "partners" | null;

const ECOSYSTEM_MENU_LINKS = [
  {
    title: "All 14 Ecosystems",
    desc: "Browse speaking, careers, audits, startups & global tracks",
    href: "/ecosystem",
    icon: Compass,
  },
  {
    title: "Find Your Circle",
    desc: "3-question matcher recommending your best-fit initiatives",
    href: "/find-your-circle",
    icon: Users,
  },
  {
    title: "30-Second Speaker Booth",
    desc: "Live impromptu speaking timer, waveform & fluency diagnostics",
    href: "/speaker-booth",
    icon: Mic,
  },
  {
    title: "AI LinkedIn Portfolio Builder",
    desc: "Server-side OpenAI + instant preset studio for LinkedIn posts",
    href: "/linkedin-builder",
    icon: Sparkles,
  },
  {
    title: "Achievement Streak Simulator",
    desc: "Interactive progression demo with pause-on-loss mechanics",
    href: "/streak-simulator",
    icon: Flame,
  },
  {
    title: "For Students & Professionals",
    desc: "Dedicated pathway for campus and early-career builders",
    href: "/students",
    icon: GraduationCap,
  },
];

const OPPORTUNITIES_MENU_LINKS = [
  {
    title: "Opportunity Explorer",
    desc: "Filter competitions, internships, live projects, debates & workshops",
    href: "/opportunities",
  },
  {
    title: "Find Your Circle",
    desc: "Personalized deterministic matching without creating an account",
    href: "/find-your-circle",
  },
  {
    title: "Startup & Innovation Lab",
    desc: "Founder check-ins, co-founder discovery & private idea submission",
    href: "/innovation",
  },
];

const PARTNERS_MENU_LINKS = [
  {
    title: "Corporate & Brand Partnerships",
    desc: "Pan-India mystery audits, stock audits, research & case leagues",
    href: "/partners",
    icon: Briefcase,
  },
  {
    title: "Startup & Innovation Lab",
    desc: "Venture mentoring, co-founder discovery & pitch showcases",
    href: "/innovation",
    icon: Sparkles,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? "border-b border-white/10 bg-navy/95 backdrop-blur-md shadow-lg shadow-navy/20"
            : "border-b border-white/10 bg-navy"
        }`}
      >
        <nav
          ref={navRef}
          aria-label="Primary"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 text-soft-white transition hover:opacity-90"
          >
            <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-soft-white p-1 shadow-sm">
              <Image
                src="/images/interactup/logo.png"
                alt="InteractUp logo"
                width={36}
                height={36}
                className="h-8 w-8 object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight text-soft-white">
                INTERACT<span className="text-cyan">UP</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium tracking-widest text-muted-grey uppercase whitespace-nowrap">
                Potential × Opportunity
              </span>
            </div>
          </Link>

          {/* Center: Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-sm font-medium text-soft-white/90 whitespace-nowrap">
            <li>
              <Link
                href="/about"
                className={`rounded-lg px-2.5 xl:px-3 py-2 transition ${
                  isActive("/about") ? "bg-white/10 text-cyan" : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                About
              </Link>
            </li>

            {/* Ecosystem Mega-Menu */}
            <li
              className="relative"
              onMouseEnter={() => setOpenMenu("ecosystem")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "ecosystem"}
                onClick={() => setOpenMenu(openMenu === "ecosystem" ? null : "ecosystem")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 transition ${
                  isActive("/ecosystem") ||
                  isActive("/find-your-circle") ||
                  isActive("/speaker-booth") ||
                  isActive("/linkedin-builder") ||
                  isActive("/streak-simulator")
                    ? "bg-white/10 text-cyan"
                    : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                Ecosystem
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMenu === "ecosystem" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "ecosystem" && (
                <div className="absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-white/15 bg-indigo p-4 shadow-2xl">
                    <div className="grid grid-cols-2 gap-2">
                      {ECOSYSTEM_MENU_LINKS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/8"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet/20 text-cyan">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-soft-white group-hover:text-cyan">
                                {item.title}
                              </p>
                              <p className="mt-0.5 text-xs text-muted-grey leading-snug">{item.desc}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* Opportunities Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setOpenMenu("opportunities")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "opportunities"}
                onClick={() => setOpenMenu(openMenu === "opportunities" ? null : "opportunities")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 transition ${
                  isActive("/opportunities")
                    ? "bg-white/10 text-cyan"
                    : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                Opportunities
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openMenu === "opportunities" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "opportunities" && (
                <div className="absolute left-0 top-full w-80 pt-2">
                  <div className="rounded-2xl border border-white/15 bg-indigo p-3 shadow-2xl space-y-1">
                    {OPPORTUNITIES_MENU_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl p-3 transition hover:bg-white/8"
                      >
                        <p className="text-sm font-semibold text-soft-white">{item.title}</p>
                        <p className="mt-0.5 text-xs text-muted-grey">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li>
              <Link
                href="/colleges"
                className={`whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-2 transition ${
                  isActive("/colleges") ? "bg-white/10 text-cyan" : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                For Colleges
              </Link>
            </li>

            {/* For Partners Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setOpenMenu("partners")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                aria-expanded={openMenu === "partners"}
                onClick={() => setOpenMenu(openMenu === "partners" ? null : "partners")}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 transition ${
                  isActive("/partners") || isActive("/innovation")
                    ? "bg-white/10 text-cyan"
                    : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                For Partners
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMenu === "partners" ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "partners" && (
                <div className="absolute left-0 top-full w-80 pt-2">
                  <div className="rounded-2xl border border-white/15 bg-indigo p-3 shadow-2xl space-y-1">
                    {PARTNERS_MENU_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/8"
                        >
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                          <div>
                            <p className="text-sm font-semibold text-soft-white">{item.title}</p>
                            <p className="mt-0.5 text-xs text-muted-grey">{item.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </li>

            <li>
              <Link
                href="/community"
                className={`rounded-lg px-3 py-2 transition ${
                  isActive("/community") ? "bg-white/10 text-cyan" : "hover:bg-white/5 hover:text-soft-white"
                }`}
              >
                Community
              </Link>
            </li>
          </ul>

          {/* Right: Search + CTA + Mobile toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-muted-grey transition hover:border-cyan/60 hover:text-soft-white"
            >
              <Search className="h-4 w-4 text-cyan" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-muted-grey">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/contact?category=Student+Membership"
              className="hidden sm:inline-flex h-10 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl bg-violet px-4 text-sm font-semibold text-soft-white shadow-sm transition hover:bg-violet-deep"
            >
              Join InteractUp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-soft-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-white/10 bg-indigo lg:hidden"
            >
              <div className="max-h-[80dvh] overflow-y-auto px-4 py-5 space-y-4">
                <div className="grid gap-1.5">
                  {[
                    { label: "About InteractUp", href: "/about" },
                    { label: "Explore Ecosystem (14 Initiatives)", href: "/ecosystem" },
                    { label: "Opportunity Explorer", href: "/opportunities" },
                    { label: "For Students & Professionals", href: "/students" },
                    { label: "For Colleges & Universities", href: "/colleges" },
                    { label: "For Corporate Partners", href: "/partners" },
                    { label: "Startup & Innovation Lab", href: "/innovation" },
                    { label: "Community & Gallery", href: "/community" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive(link.href)
                          ? "bg-violet/20 text-cyan"
                          : "text-soft-white hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 text-muted-grey" aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="px-1 text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    Interactive Signature Labs
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <Link
                      href="/find-your-circle"
                      className="rounded-xl border border-white/10 bg-navy/60 p-3 text-xs font-semibold text-soft-white"
                    >
                      Find Your Circle
                    </Link>
                    <Link
                      href="/speaker-booth"
                      className="rounded-xl border border-white/10 bg-navy/60 p-3 text-xs font-semibold text-soft-white"
                    >
                      30s Speaker Booth
                    </Link>
                    <Link
                      href="/linkedin-builder"
                      className="rounded-xl border border-white/10 bg-navy/60 p-3 text-xs font-semibold text-soft-white"
                    >
                      LinkedIn Builder
                    </Link>
                    <Link
                      href="/streak-simulator"
                      className="rounded-xl border border-white/10 bg-navy/60 p-3 text-xs font-semibold text-soft-white"
                    >
                      Streak Simulator
                    </Link>
                  </div>
                </div>

                <Link
                  href="/contact?category=Student+Membership"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-violet px-4 py-3 text-sm font-semibold text-soft-white"
                >
                  Join InteractUp
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
