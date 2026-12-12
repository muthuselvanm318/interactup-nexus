import { ArrowLeft, Compass, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-navy bg-nexus-grid px-4 py-24 text-soft-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-indigo/70 p-8 text-center sm:p-12">
        <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
          404 • Route Not Found
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
          This pathway hasn&apos;t been charted yet.
        </h1>
        <p className="mt-3 text-sm text-muted-grey sm:text-base">
          The page you requested may have moved or does not exist. Explore our 14 specialized
          ecosystems or head back to the InteractUp homepage.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:bg-violet-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/ecosystem"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:border-cyan/60"
          >
            <Compass className="h-4 w-4 text-cyan" aria-hidden="true" />
            Explore Ecosystem
          </Link>
          <Link
            href="/opportunities"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:border-cyan/60"
          >
            <Search className="h-4 w-4 text-cyan" aria-hidden="true" />
            Opportunity Explorer
          </Link>
        </div>
      </div>
    </section>
  );
}
