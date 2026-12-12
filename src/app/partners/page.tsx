import { CorporatePartnershipForm } from "@/components/forms/CorporatePartnershipForm";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { LiveProjectsExplorer } from "@/components/sections/LiveProjectsExplorer";
import { Info } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Partnerships & Live Projects",
  description:
    "Collaborate with InteractUp on pan-India mystery audits, fixed asset audits, stock audits, youth market research, campus activations, and corporate competitions.",
};

export default function PartnersPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "For Corporate Partners" }]} theme="dark" />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              For Companies, Brands, Agencies &amp; Research Teams
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Pan-India Youth Execution &amp; Structured Field Audits.
            </h1>
            <p className="text-base leading-relaxed text-muted-grey sm:text-lg">
              Mobilize vetted multidisciplinary student leaders across Indian cities for mystery
              audits, asset verification, primary market research, campus activations, and custom
              case competitions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-start gap-3 rounded-2xl border border-ink-dark/10 bg-white p-4 text-xs text-ink-body sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-deep" aria-hidden="true" />
            <p>
              <strong className="text-ink-dark">Transparency Note:</strong> InteractUp does not
              publish unverified client logos or fabricated brand endorsements. Operational tracks
              below reflect service capabilities and past live-project formats described on
              interactup.in.
            </p>
          </div>

          <LiveProjectsExplorer />
        </div>
      </section>

      <section id="corporate-enquiry" className="border-t border-ink-dark/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Corporate Brief Submission
            </span>
            <h2 className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
              Scope a Live Project or Youth Activation
            </h2>
            <p className="mt-2 text-sm text-ink-body">
              Share your target cities, operational requirements, and timeline to explore a
              collaborative rollout.
            </p>
          </div>

          <div className="rounded-3xl border border-ink-dark/12 bg-soft-white p-6 sm:p-10">
            <CorporatePartnershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
