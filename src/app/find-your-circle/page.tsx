import { FindYourCircleClient } from "@/components/interactive/FindYourCircleClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Your Circle",
  description:
    "Answer 3 quick questions to get transparent, tailored InteractUp ecosystem recommendations—no account required.",
};

export default function FindYourCirclePage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Ecosystem", href: "/ecosystem" },
              { label: "Find Your Circle" },
            ]}
            theme="dark"
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Interactive Matching Experience
            </span>
            <h1 className="text-editorial-hero font-extrabold">Find Your Circle.</h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Three transparent questions. Instant, deterministic matching across InteractUp&apos;s
              14 specialized ecosystems—zero account sign-up required.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FindYourCircleClient />
        </div>
      </section>
    </>
  );
}
