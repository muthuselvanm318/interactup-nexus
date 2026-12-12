import { SITE_CONFIG } from "@/data/site-config";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-soft-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-white p-1.5">
                <Image
                  src="/images/interactup/logo.png"
                  alt="InteractUp logo"
                  width={36}
                  height={36}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-soft-white">
                  INTERACT<span className="text-cyan">UP</span>
                </p>
                <p className="text-xs font-medium text-muted-grey">
                  Where Potential Meets Opportunity
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-grey">
              A national youth-development, public-speaking, leadership, live-project, and
              entrepreneurship ecosystem uniting students, professionals, colleges, and partners.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.officialChannels.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-soft-white transition hover:border-cyan/60 hover:text-cyan"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.officialChannels.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-soft-white transition hover:border-cyan/60 hover:text-cyan"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.officialChannels.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan/40 bg-cyan/10 px-3 py-2 text-xs font-medium text-cyan transition hover:bg-cyan/20"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.officialChannels.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan">Platform</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-grey">
              <li>
                <Link href="/about" className="hover:text-soft-white transition-colors">
                  About InteractUp
                </Link>
              </li>
              <li>
                <Link href="/students" className="hover:text-soft-white transition-colors">
                  For Students
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-soft-white transition-colors">
                  Community &amp; Gallery
                </Link>
              </li>
              <li>
                <Link href="/innovation" className="hover:text-soft-white transition-colors">
                  Startup &amp; Innovation Lab
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-soft-white transition-colors">
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Links */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan">
              Ecosystem &amp; Labs
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-grey">
              <li>
                <Link href="/ecosystem" className="hover:text-soft-white transition-colors">
                  All 14 Specialized Ecosystems
                </Link>
              </li>
              <li>
                <Link href="/find-your-circle" className="hover:text-soft-white transition-colors">
                  Find Your Circle Matcher
                </Link>
              </li>
              <li>
                <Link href="/speaker-booth" className="hover:text-soft-white transition-colors">
                  30-Second Speaker Booth
                </Link>
              </li>
              <li>
                <Link href="/linkedin-builder" className="hover:text-soft-white transition-colors">
                  AI LinkedIn Portfolio Builder
                </Link>
              </li>
              <li>
                <Link href="/streak-simulator" className="hover:text-soft-white transition-colors">
                  Achievement Streak Simulator
                </Link>
              </li>
            </ul>
          </div>

          {/* Opportunities & Partnerships */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cyan">
              Opportunities &amp; Partners
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-grey">
              <li>
                <Link href="/opportunities" className="hover:text-soft-white transition-colors">
                  Opportunity Explorer
                </Link>
              </li>
              <li>
                <Link href="/colleges" className="hover:text-soft-white transition-colors">
                  College &amp; Campus Chapters
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-soft-white transition-colors">
                  Corporate Live Projects &amp; Audits
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.officialChannels.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-soft-white hover:text-cyan transition-colors"
                >
                  Official WhatsApp Community
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-muted-grey sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 InteractUp Community. Designed for InteractUp NEXUS Digital Experience 2.0.
            Verified brand claims originate from{" "}
            <a
              href={SITE_CONFIG.officialChannels.existingWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 hover:text-soft-white"
            >
              interactup.in
            </a>
            .
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-soft-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-soft-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
