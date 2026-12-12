import { StreakSimulatorClient } from "@/components/interactive/StreakSimulatorClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievement Streak Simulator",
  description:
    "Interactive demonstration of InteractUp's pause-on-loss achievement progression system from Newcomer to Leader.",
};

export default function StreakSimulatorPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Ecosystem", href: "/ecosystem" },
              { label: "Achievement Streak Simulator" },
            ]}
            theme="dark"
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Gamification Mechanics Demo
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Achievement Streak Simulator.
            </h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Explore how consistent speaking and showcase wins advance your rank—and how a loss or
              break pauses rather than erases progress.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StreakSimulatorClient />
        </div>
      </section>
    </>
  );
}
