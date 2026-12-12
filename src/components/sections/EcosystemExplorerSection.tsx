"use client";

import { ECOSYSTEM_INITIATIVES } from "@/data/ecosystem";
import type { EcosystemCategory } from "@/types/interactup";
import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const CATEGORIES: EcosystemCategory[] = [
  "All",
  "Public Speaking & Soft Skills",
  "Career & Hard Skills",
  "Live Execution & Startups",
  "Community, Wellness & Global",
];

export function EcosystemExplorerSection({
  showSearch = false,
  compact = false,
}: {
  showSearch?: boolean;
  compact?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<EcosystemCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ECOSYSTEM_INITIATIVES.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.shortTag.toLowerCase().includes(q) ||
        item.audience.some((a) => a.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Optional Search Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Ecosystem categories" className="flex flex-wrap gap-2">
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
                    ? "border-navy bg-navy text-soft-white shadow-sm"
                    : "border-ink-dark/15 bg-white text-ink-body hover:border-violet hover:text-ink-dark"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-body/60"
              aria-hidden="true"
            />
            <label htmlFor="ecosystem-search" className="sr-only">
              Search initiatives
            </label>
            <input
              id="ecosystem-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 14 initiatives..."
              className="h-11 w-full rounded-xl border border-ink-dark/15 bg-white pl-10 pr-4 text-sm text-ink-dark placeholder:text-ink-body/60 focus:border-violet focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-ink-dark/10 bg-white p-10 text-center">
          <p className="font-display text-lg font-bold text-ink-dark">
            No initiatives matched &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-sm text-ink-body">
            Reset filters or search for speaking, audits, startups, or wellness.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-soft-white"
          >
            Show All 14 Initiatives
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-5 sm:grid-cols-2 ${
            compact ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-ink-dark/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-violet/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                <Image
                  src={item.image}
                  alt={`${item.name} — ${item.shortTag}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-cyan backdrop-blur-sm">
                    {item.shortTag}
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink-dark">
                    {item.costLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-ink-dark">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-body">{item.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.audience.slice(0, 2).map((aud) => (
                      <span
                        key={aud}
                        className="rounded-md bg-soft-white px-2 py-0.5 text-[11px] font-medium text-ink-body"
                      >
                        {aud}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ink-dark/8 pt-4">
                  <span className="text-xs font-medium text-ink-body/80">{item.cadence}</span>
                  <Link
                    href={`/ecosystem/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-violet-deep transition hover:text-navy"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
