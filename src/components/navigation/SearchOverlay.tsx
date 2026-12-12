"use client";

import { ECOSYSTEM_INITIATIVES } from "@/data/ecosystem";
import { useActiveOpportunities } from "@/hooks/useActiveOpportunities";
import { ArrowRight, Compass, Search, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const STATIC_PAGES = [
  { title: "About InteractUp", description: "Story, mission, vision, and confirmed organizational facts", href: "/about", tag: "Page" },
  { title: "Find Your Circle", description: "3-step interactive questionnaire matching you to initiatives", href: "/find-your-circle", tag: "Interactive Tool" },
  { title: "30-Second Speaker Booth", description: "Live impromptu speaking timer, audio waveform & fluency feedback", href: "/speaker-booth", tag: "Interactive Tool" },
  { title: "AI LinkedIn Portfolio Builder", description: "Convert wins & skills into structured LinkedIn posts", href: "/linkedin-builder", tag: "Interactive Tool" },
  { title: "Achievement Streak Simulator", description: "Explore progression levels and pause-on-loss mechanics", href: "/streak-simulator", tag: "Demo Lab" },
  { title: "For Students & Young Professionals", description: "Speaking circles, career prep, live projects & internships", href: "/students", tag: "Pathway" },
  { title: "College Partnerships", description: "Official campus chapters, R&D, immersion & placement collaborations", href: "/colleges", tag: "Pathway" },
  { title: "Corporate Partnerships & Live Projects", description: "Mystery audits, fixed asset audits, stock audits & youth research", href: "/partners", tag: "Pathway" },
  { title: "Startup & Innovation Lab", description: "Founder check-ins, co-founder discovery & private idea submission", href: "/innovation", tag: "Lab" },
  { title: "Community & Live Gallery", description: "InspireTalk sessions, debate battles & offline city meetups", href: "/community", tag: "Community" },
  { title: "Contact & Enquiries", description: "7 enquiry pathways with validated routing", href: "/contact", tag: "Contact" },
];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const opportunities = useActiveOpportunities();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = STATIC_PAGES.filter(
      (p) => !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
    const ecosystems = ECOSYSTEM_INITIATIVES.filter(
      (e) =>
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    ).slice(0, q ? 8 : 4);
    const opps = opportunities
      .filter(
        (o) =>
          !q ||
          o.title.toLowerCase().includes(q) ||
          o.category.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q)
      )
      .slice(0, q ? 6 : 3);

    return { pages, ecosystems, opps };
  }, [query, opportunities]);

  const hasResults =
    results.pages.length > 0 || results.ecosystems.length > 0 || results.opps.length > 0;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-dialog-title"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto w-[min(92vw,46rem)] rounded-2xl border border-white/15 bg-navy p-0 text-soft-white shadow-2xl backdrop:bg-navy/75 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col max-h-[82dvh]">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-cyan" aria-hidden="true" />
          <label htmlFor="global-search-input" id="search-dialog-title" className="sr-only">
            Search InteractUp pages, ecosystems, tools, and opportunities
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ecosystems, Speaker Booth, audits, colleges..."
            className="w-full bg-transparent text-base text-soft-white placeholder:text-muted-grey focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search overlay"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-muted-grey transition hover:border-cyan/60 hover:text-soft-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain p-5 space-y-6">
          {!hasResults ? (
            <div className="rounded-xl border border-white/10 bg-indigo/40 p-6 text-center">
              <p className="font-medium text-soft-white">No matching pages or initiatives found.</p>
              <p className="mt-1 text-sm text-muted-grey">
                Try searching for &ldquo;Fluency&rdquo;, &ldquo;Mystery Audit&rdquo;, &ldquo;Startup&rdquo;, or &ldquo;Colleges&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {results.pages.length > 0 && (
                <div>
                  <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    Destinations &amp; Interactive Labs
                  </h2>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {results.pages.slice(0, 6).map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-indigo/45 p-3 transition hover:border-violet/70 hover:bg-indigo/80"
                        >
                          <div>
                            <span className="text-[11px] font-medium text-cyan">{item.tag}</span>
                            <p className="text-sm font-semibold text-soft-white">{item.title}</p>
                            <p className="mt-0.5 text-xs text-muted-grey line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-grey transition group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.ecosystems.length > 0 && (
                <div>
                  <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    <Compass className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                    Ecosystem Initiatives
                  </h2>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {results.ecosystems.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/ecosystem/${item.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-cyan/60 hover:bg-white/[0.07]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-soft-white">{item.name}</p>
                            <p className="truncate text-xs text-muted-grey">{item.shortTag}</p>
                          </div>
                          <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[11px] text-cyan">
                            {item.costLabel}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.opps.length > 0 && (
                <div>
                  <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-grey">
                    <Sparkles className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                    Opportunities &amp; Tracks
                  </h2>
                  <ul className="space-y-2">
                    {results.opps.map((opp) => (
                      <li key={opp.id}>
                        <Link
                          href="/opportunities"
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-violet/60 hover:bg-white/[0.07]"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-soft-white">{opp.title}</p>
                            <p className="truncate text-xs text-muted-grey">
                              {opp.category} • {opp.deadline}
                            </p>
                          </div>
                          <span className="shrink-0 text-xs font-medium text-violet">View</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-muted-grey">
          <span>Press Esc to close</span>
          <span>Shortcut: Cmd/Ctrl + K</span>
        </div>
      </div>
    </dialog>
  );
}
