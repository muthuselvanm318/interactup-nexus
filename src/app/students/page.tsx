import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SITE_CONFIG } from "@/data/site-config";
import { ArrowRight, ArrowUpRight, Flame, Mic, Sparkles, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Students & Young Professionals",
  description:
    "Explore speaking circles, fluency coaching, live audits, career readiness, Mind Nutrients, and interactive labs designed for students and young professionals.",
};

const STUDENT_TRACKS = [
  {
    title: "Overcome Stage Fear & Speak Fluently",
    description:
      "Start solo inside the 30-Second Speaker Booth, then enter Mrs. Shweta Shukla's 4-person coaching batches and weekend JAM / Turncoat debates.",
    href: "/speaker-booth",
    cta: "Try 30s Speaker Booth",
    icon: Mic,
  },
  {
    title: "Match With Your Best-Fit Circles",
    description:
      "Take our 3-question Find Your Circle questionnaire to receive transparent recommendations across all 14 ecosystems.",
    href: "/find-your-circle",
    cta: "Find Your Circle",
    icon: Users,
  },
  {
    title: "Build Visible Career Proof",
    description:
      "Turn wins into crisp LinkedIn narratives, attend CV review clinics, and apply for pan-India live field projects.",
    href: "/linkedin-builder",
    cta: "Open LinkedIn Builder",
    icon: Sparkles,
  },
  {
    title: "Understand Progression & Streaks",
    description:
      "Test our interactive Streak Simulator to see how InteractUp's pause-on-loss progression system works.",
    href: "/streak-simulator",
    cta: "Launch Streak Simulator",
    icon: Flame,
  },
];

export default function StudentsPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "For Students & Professionals" }]} theme="dark" />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Audience Pathway 01
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              From Classroom Hesitation to Confident Real-World Execution.
            </h1>
            <p className="text-base leading-relaxed text-muted-grey sm:text-lg">
              Built for students across Engineering, Medicine, Law, Management, Commerce, and Arts—plus
              working professionals seeking domain circles, city mixers, and real execution.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/find-your-circle"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white hover:bg-violet-deep"
              >
                Find Your Circle
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.officialChannels.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-soft-white hover:border-cyan"
              >
                Join Official WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {STUDENT_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <article
                  key={track.href}
                  className="flex flex-col justify-between rounded-3xl border border-ink-dark/10 bg-white p-8 shadow-sm"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cyan">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-ink-dark">{track.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{track.description}</p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href={track.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-violet-deep hover:text-navy"
                    >
                      {track.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
