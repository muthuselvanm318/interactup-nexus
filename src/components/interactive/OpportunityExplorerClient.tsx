"use client";

import { useActiveOpportunities } from "@/hooks/useActiveOpportunities";
import type { OpportunityCategory, OpportunityItem } from "@/types/interactup";
import { ArrowRight, ArrowUpRight, Calendar, Info, MapPin, Search, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const CATEGORIES: OpportunityCategory[] = [
  "All",
  "Competitions",
  "Internships",
  "Live Projects",
  "Workshops",
  "Debates",
  "Networking",
  "Entrepreneurship",
];

export function OpportunityExplorerClient({
  initialCategory = "All",
}: {
  initialCategory?: OpportunityCategory;
}) {
  const [selectedCategory, setSelectedCategory] = useState<OpportunityCategory>(initialCategory);
  const [query, setQuery] = useState("");
  const [activeOpp, setActiveOpp] = useState<OpportunityItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeOpportunities = useActiveOpportunities();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeOpportunities.filter((item) => {
      const catMatch = selectedCategory === "All" || item.category === selectedCategory;
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.eligibility.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [activeOpportunities, selectedCategory, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeOpp && !dialog.open) {
      dialog.showModal();
    } else if (!activeOpp && dialog.open) {
      dialog.close();
    }
  }, [activeOpp]);

  return (
    <div className="space-y-8">
      {/* Honesty Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-violet/25 bg-violet/5 p-4 text-xs text-ink-body sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-deep" aria-hidden="true" />
        <p>
          <strong className="text-ink-dark">Verified Pathways vs. Demonstration Samples:</strong>{" "}
          Official InteractUp cohorts link directly to verified registration forms and community
          channels. Entries marked <span className="font-mono font-semibold">Demonstration Sample</span>{" "}
          illustrate structured competition, audit, and internship formats where live cohort dates
          are refreshed per season. Expired listings are automatically excluded.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Opportunity categories" className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "border-navy bg-navy text-soft-white"
                    : "border-ink-dark/15 bg-white text-ink-body hover:border-violet hover:text-ink-dark"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-body/60"
            aria-hidden="true"
          />
          <label htmlFor="opportunity-search" className="sr-only">
            Search opportunities
          </label>
          <input
            id="opportunity-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search debates, audits, workshops..."
            className="h-11 w-full rounded-xl border border-ink-dark/15 bg-white pl-10 pr-4 text-sm text-ink-dark placeholder:text-ink-body/60 focus:border-violet focus:outline-none"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-ink-dark/10 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-ink-dark">
            No active opportunities match your filter.
          </p>
          <p className="mt-1 text-sm text-ink-body">
            Try switching to &ldquo;All&rdquo; or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-soft-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((opp) => {
            const isSample = opp.dataStatus === "Demonstration Sample";
            const isExternal = opp.applyUrl.startsWith("http");
            return (
              <article
                key={opp.id}
                className="flex flex-col justify-between rounded-2xl border border-ink-dark/12 bg-white p-6 shadow-sm transition hover:border-violet/50 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-cyan">
                      {opp.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isSample
                          ? "bg-amber-100 text-amber-900"
                          : "bg-emerald-100 text-emerald-900"
                      }`}
                    >
                      {opp.dataStatus}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-ink-dark">{opp.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-body">{opp.description}</p>
                </div>

                <div className="mt-5 space-y-4 border-t border-ink-dark/10 pt-4">
                  <div className="space-y-1.5 text-xs text-ink-body">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-violet-deep" aria-hidden="true" />
                      <span>
                        <strong className="text-ink-dark">Schedule:</strong> {opp.deadline}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-deep" aria-hidden="true" />
                      <span>
                        <strong className="text-ink-dark">Format:</strong> {opp.location}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveOpp(opp)}
                      className="text-xs font-bold text-ink-dark underline decoration-ink-dark/30 hover:text-violet-deep"
                    >
                      View Details
                    </button>

                    {isExternal ? (
                      <a
                        href={opp.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-violet px-3.5 py-2 text-xs font-semibold text-soft-white hover:bg-violet-deep"
                      >
                        {opp.applyLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={opp.applyUrl}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-navy px-3.5 py-2 text-xs font-semibold text-soft-white hover:bg-indigo"
                      >
                        {opp.applyLabel}
                        <ArrowRight className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Accessible Opportunity Detail Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="opp-modal-title"
        onClose={() => setActiveOpp(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveOpp(null);
        }}
        className="m-auto w-[min(92vw,36rem)] rounded-3xl border border-ink-dark/15 bg-white p-0 text-ink-dark shadow-2xl backdrop:bg-navy/70 backdrop:backdrop-blur-sm"
      >
        {activeOpp && (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-semibold text-violet-deep">
                  {activeOpp.category} • {activeOpp.dataStatus}
                </span>
                <h2 id="opp-modal-title" className="mt-3 text-2xl font-extrabold text-ink-dark">
                  {activeOpp.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveOpp(null)}
                aria-label="Close opportunity details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-dark/15 text-ink-body hover:bg-soft-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-ink-body">{activeOpp.description}</p>

            <dl className="grid gap-3 rounded-2xl bg-soft-white p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-bold text-ink-dark">Eligibility</dt>
                <dd className="mt-1 text-ink-body">{activeOpp.eligibility}</dd>
              </div>
              <div>
                <dt className="font-bold text-ink-dark">Deadline / Intake</dt>
                <dd className="mt-1 text-ink-body">{activeOpp.deadline}</dd>
              </div>
              <div>
                <dt className="font-bold text-ink-dark">Location</dt>
                <dd className="mt-1 text-ink-body">{activeOpp.location}</dd>
              </div>
              <div>
                <dt className="font-bold text-ink-dark">Status</dt>
                <dd className="mt-1 text-ink-body">{activeOpp.status}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveOpp(null)}
                className="min-h-[42px] rounded-xl border border-ink-dark/15 px-4 py-2 text-xs font-semibold text-ink-dark"
              >
                Close
              </button>
              {activeOpp.applyUrl.startsWith("http") ? (
                <a
                  href={activeOpp.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-violet px-5 py-2 text-xs font-semibold text-soft-white hover:bg-violet-deep"
                >
                  {activeOpp.applyLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={activeOpp.applyUrl}
                  onClick={() => setActiveOpp(null)}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-navy px-5 py-2 text-xs font-semibold text-soft-white hover:bg-indigo"
                >
                  {activeOpp.applyLabel}
                  <ArrowRight className="h-4 w-4 text-cyan" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
