"use client";

import { LIVE_PROJECT_TRACKS } from "@/data/live-projects";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function LiveProjectsExplorer() {
  const [selectedId, setSelectedId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const active =
    LIVE_PROJECT_TRACKS.find((track) => track.id === selectedId) ?? LIVE_PROJECT_TRACKS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* Selector Rail */}
      <div className="space-y-2.5 lg:col-span-5" role="tablist" aria-label="Live project tracks">
        {LIVE_PROJECT_TRACKS.map((track, idx) => {
          const isSelected = track.id === active.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(track.id)}
              className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-navy bg-navy text-soft-white shadow-lg"
                  : "border-ink-dark/12 bg-white text-ink-dark hover:border-violet/50"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isSelected ? "text-cyan" : "text-violet-deep"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-bold">{track.title}</h3>
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isSelected ? "text-muted-grey" : "text-ink-body"
                  }`}
                >
                  {track.tagline}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  isSelected ? "bg-white/10 text-cyan" : "bg-soft-white text-ink-body"
                }`}
              >
                Inspect
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Project Detail Panel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink-dark/10 pb-5">
          <div>
            <span className="inline-flex rounded-full bg-violet/10 px-3 py-1 text-xs font-semibold text-violet-deep">
              {active.badge}
            </span>
            <h3 className="mt-2.5 text-2xl font-extrabold text-ink-dark">{active.title}</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {active.cities.slice(0, 3).map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1 rounded-full border border-ink-dark/10 bg-soft-white px-2.5 py-1 text-xs font-medium text-ink-body"
              >
                <MapPin className="h-3 w-3 text-violet-deep" aria-hidden="true" />
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-body/70">
              Overview &amp; Execution Scope
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-dark">{active.description}</p>
          </div>

          <div className="rounded-2xl bg-soft-white p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-violet-deep">
              Why Organizations &amp; Students Run This Track
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-ink-body">{active.purpose}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-body/70">
                Required Skills
              </h4>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {active.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-ink-dark/10 bg-soft-white px-3 py-1.5 text-xs font-semibold text-ink-dark"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-body/70">
                4-Step Execution Process
              </h4>
              <ol className="mt-2.5 space-y-2">
                {active.process.map((step, i) => (
                  <li key={step} className="flex items-start gap-2 text-xs text-ink-body">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-deep" aria-hidden="true" />
                    <span>
                      <strong className="text-ink-dark">{i + 1}.</strong> {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-dark/10 pt-5">
            <Link
              href={active.relevantOpportunityHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:bg-indigo"
            >
              {active.relevantOpportunityLabel}
              <ArrowRight className="h-4 w-4 text-cyan" aria-hidden="true" />
            </Link>
            <Link
              href="/contact?category=Live+Project"
              className="text-sm font-semibold text-violet-deep hover:underline"
            >
              Enquire as a Student Lead →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
