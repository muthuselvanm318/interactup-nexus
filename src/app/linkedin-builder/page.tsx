import { LinkedInBuilderClient } from "@/components/interactive/LinkedInBuilderClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI LinkedIn Portfolio Builder",
  description:
    "Turn your speaking sessions, live projects, and community wins into structured, authentic LinkedIn posts.",
};

export default function LinkedInBuilderPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Ecosystem", href: "/ecosystem" },
              { label: "AI LinkedIn Portfolio Builder" },
            ]}
            theme="dark"
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Personal Branding Studio
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              AI LinkedIn Portfolio Builder.
            </h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Translate your debates, audits, and leadership milestones into crisp LinkedIn posts
              with live character counts and instant copy.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LinkedInBuilderClient />
        </div>
      </section>
    </>
  );
}
