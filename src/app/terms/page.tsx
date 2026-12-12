import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms of use, community conduct, and demonstration disclaimers for InteractUp Digital Experience 2.0.",
};

export default function TermsPage() {
  return (
    <section className="bg-soft-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} theme="light" />
        <h1 className="text-3xl font-extrabold text-ink-dark sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="text-sm text-ink-body">Last updated: December 2026</p>

        <div className="space-y-6 rounded-3xl border border-ink-dark/10 bg-white p-6 text-sm leading-relaxed text-ink-body sm:p-8">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">1. Community Standards</h2>
            <p>
              InteractUp fosters respectful, ego-free peer collaboration across campuses and
              professions. Harassment, plagiarism, or abusive behavior inside speaking sessions or
              community circles is strictly prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">2. Interactive Practice &amp; Demo Tools</h2>
            <p>
              Diagnostic indicators inside the 30-Second Speaker Booth and progression ranks inside
              the Achievement Streak Simulator are indicative practice and demonstration tools—not
              scientifically validated assessments or official certificates.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">3. Organizational Claims &amp; Verification</h2>
            <p>
              Statistics such as cumulative community members (6,000+) and campus reach (45+)
              reflect public claims published on interactup.in and are explicitly marked where
              independent audit verification applies.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
