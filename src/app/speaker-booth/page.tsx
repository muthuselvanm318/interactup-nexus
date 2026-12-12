import { SpeakerBoothClient } from "@/components/interactive/SpeakerBoothClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "30-Second Speaker Booth",
  description:
    "Practice impromptu speaking with a 30-second countdown, live microphone waveform, browser speech transcription, and indicative pace & filler-word feedback.",
};

export default function SpeakerBoothPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Ecosystem", href: "/ecosystem" },
              { label: "30-Second Speaker Booth" },
            ]}
            theme="dark"
          />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Public Speaking Practice Lab
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              The 30-Second Speaker Booth.
            </h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Generate an impromptu prompt, watch your live audio waveform, and review indicative
              pace (WPM) and filler-word cues—100% private inside your browser.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpeakerBoothClient />
        </div>
      </section>
    </>
  );
}
