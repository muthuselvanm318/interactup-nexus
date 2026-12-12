import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { EcosystemExplorerSection } from "@/components/sections/EcosystemExplorerSection";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ecosystem Directory",
  description:
    "Search and filter all 14 specialized InteractUp ecosystems across public speaking, career development, live industry projects, startups, mental wellness, and international summits.",
};

export default function EcosystemPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Ecosystem" }]} theme="dark" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
                14 Specialized Ecosystems
              </span>
              <h1 className="text-editorial-hero mt-4 font-extrabold">
                Every Initiative Under One Roof.
              </h1>
              <p className="mt-3 text-base text-muted-grey sm:text-lg">
                Browse, search, and filter every InteractUp community, skill guild, live project
                track, and venture circle—or let our 3-question matcher recommend your fit.
              </p>
            </div>

            <Link
              href="/find-your-circle"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 self-start rounded-xl bg-violet px-5 py-3 text-sm font-semibold text-soft-white transition hover:bg-violet-deep lg:self-auto"
            >
              Not sure where to start? Find Your Circle
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EcosystemExplorerSection showSearch />
        </div>
      </section>
    </>
  );
}
