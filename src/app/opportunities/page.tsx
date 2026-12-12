import { OpportunityExplorerClient } from "@/components/interactive/OpportunityExplorerClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { OpportunityCategory } from "@/types/interactup";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Opportunity Explorer",
  description:
    "Discover active competitions, internships, live projects, workshops, debates, networking circles, and entrepreneurship tracks on InteractUp.",
};

const VALID_CATEGORIES = new Set<OpportunityCategory>([
  "All",
  "Competitions",
  "Internships",
  "Live Projects",
  "Workshops",
  "Debates",
  "Networking",
  "Entrepreneurship",
]);

async function ExplorerWithSearchParams({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const candidate = sp?.category as OpportunityCategory | undefined;
  const initialCategory = candidate && VALID_CATEGORIES.has(candidate) ? candidate : "All";
  return <OpportunityExplorerClient initialCategory={initialCategory} />;
}

export default function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Opportunities" }]} theme="dark" />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Opportunity Explorer
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Competitions, Cohorts &amp; Real-World Tracks.
            </h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Filter by category, search keywords, inspect eligibility, and apply directly through
              verified pathways.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="rounded-2xl bg-white p-8 text-sm text-ink-body">Loading opportunities...</div>}>
            <ExplorerWithSearchParams searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
