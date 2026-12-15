import { HeroNetwork } from "@/components/hero/HeroNetwork";
import { EcosystemExplorerSection } from "@/components/sections/EcosystemExplorerSection";
import { ImpactCounters } from "@/components/sections/ImpactCounters";
import { LiveProjectsExplorer } from "@/components/sections/LiveProjectsExplorer";
import { COMMUNITY_STORIES } from "@/data/community";
import { getActiveOpportunities } from "@/data/opportunities";
import { SITE_CONFIG } from "@/data/site-config";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  Flame,
  GraduationCap,
  Handshake,
  Lightbulb,
  Mic,
  Sparkles,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "InteractUp — Where Potential Meets Opportunity",
  description:
    "Discover opportunities, develop real-world skills, connect with ambitious peers, and turn ideas into meaningful impact across 14+ youth, leadership, live-project, and startup ecosystems.",
};

const AUDIENCE_PATHWAYS = [
  {
    title: "Students & Young Professionals",
    eyebrow: "Skill Building & Mobility",
    description:
      "Conquer stage fear in 4-person fluency circles, compete nationally, execute live field audits, and connect with peers across Engineering, Medical, Law, Management, Commerce & Arts.",
    cta: "Explore Student Pathway",
    href: "/students",
    icon: GraduationCap,
    accent: "border-cyan/30 hover:border-cyan",
    pill: "bg-cyan/15 text-cyan",
  },
  {
    title: "Colleges & Universities",
    eyebrow: "Campus Chapters & R&D",
    description:
      "Launch an official InteractUp Campus Chapter bringing student-support R&D, structured speaking competitions, live industry projects, internships, and New Delhi immersion cohorts.",
    cta: "Partner as a Campus",
    href: "/colleges",
    icon: Building2,
    accent: "border-violet/35 hover:border-violet",
    pill: "bg-violet/20 text-soft-white",
  },
  {
    title: "Companies & Corporate Partners",
    eyebrow: "Pan-India Field Execution",
    description:
      "Deploy vetted student cohorts for Mystery Audits, Fixed Asset Audits, Stock Audits, Youth Market Research, Campus Activations, and custom branded case leagues.",
    cta: "Explore Corporate Collab",
    href: "/partners",
    icon: Handshake,
    accent: "border-white/20 hover:border-cyan",
    pill: "bg-white/10 text-soft-white",
  },
  {
    title: "Founders & Entrepreneurs",
    eyebrow: "Startup & Innovation Lab",
    description:
      "Validate early concepts through weekly builder check-ins, discover complementary co-founders across disciplines, and pitch at weekend venture showcases.",
    cta: "Enter Startup Lab",
    href: "/innovation",
    icon: Lightbulb,
    accent: "border-cyan/30 hover:border-violet",
    pill: "bg-cyan/15 text-cyan",
  },
];

const SIGNATURE_LABS = [
  {
    title: "Find Your Circle",
    badge: "3-Step Matcher",
    description: "Answer 3 quick questions to get transparent, tailored ecosystem matches—no login needed.",
    href: "/find-your-circle",
    icon: Users,
  },
  {
    title: "30-Second Speaker Booth",
    badge: "Live Audio & Transcript",
    description: "Practice impromptu speaking with a live waveform, 30s timer, WPM, and filler-word feedback.",
    href: "/speaker-booth",
    icon: Mic,
  },
  {
    title: "AI LinkedIn Portfolio Builder",
    badge: "Career Storytelling",
    description: "Transform wins and skills into structured, ready-to-share LinkedIn posts.",
    href: "/linkedin-builder",
    icon: Sparkles,
  },
  {
    title: "Achievement Streak Simulator",
    badge: "Interactive Demo",
    description: "Test how InteractUp's pause-on-loss progression ladder rewards consistent participation.",
    href: "/streak-simulator",
    icon: Flame,
  },
];

export default function HomePage() {
  const featuredOpportunities = getActiveOpportunities().slice(0, 4);
  const featuredStories = COMMUNITY_STORIES.slice(0, 5);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy bg-nexus-grid text-soft-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan/10 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-24">
          <div className="min-w-0 lg:col-span-6 space-y-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-indigo/80 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wide text-cyan">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate sm:whitespace-normal">INTERACTUP — WHERE POTENTIAL MEETS OPPORTUNITY</span>
            </div>

            <h1 className="text-editorial-hero font-extrabold text-soft-white">
              Your Potential Deserves a{" "}
              <span className="text-cyan">Bigger Platform.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-grey sm:text-lg">
              Discover opportunities, develop real-world skills, connect with ambitious people and
              turn your ideas into meaningful impact.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/opportunities"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white shadow-lg shadow-violet/25 transition hover:bg-violet-deep"
              >
                Explore Your Opportunities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-soft-white transition hover:border-cyan/60 hover:bg-white/10"
              >
                Discover InteractUp
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-muted-grey">
              <span>Free Public Speaking &amp; Debate Circles</span>
              <span aria-hidden="true">•</span>
              <span>AI Career &amp; Speaking Studio</span>
              <span aria-hidden="true">•</span>
              <span>Pan-India Live Industry Projects</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HeroNetwork />
          </div>
        </div>
      </section>

      {/* 2. IMPACT STATISTICS */}
      <ImpactCounters />

      {/* 3. EXPLORE THE ECOSYSTEM (14 INITIATIVES) */}
      <section aria-labelledby="ecosystem-heading" className="bg-soft-white bg-light-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
                Everything Under One Roof
              </p>
              <h2 id="ecosystem-heading" className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
                Explore the 14 Specialized Ecosystems
              </h2>
              <p className="mt-3 text-base text-ink-body">
                From conquering stage fear in 4-person fluency circles to executing corporate field
                audits and testing startup blueprints—filter by your growth goal.
              </p>
            </div>

            <Link
              href="/ecosystem"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-ink-dark/15 bg-white px-4 py-2.5 text-sm font-semibold text-ink-dark transition hover:border-violet hover:text-violet-deep md:self-auto"
            >
              Open Full Ecosystem Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <EcosystemExplorerSection compact />
        </div>
      </section>

      {/* 4. FEATURED OPPORTUNITIES */}
      <section aria-labelledby="opportunities-heading" className="bg-navy py-20 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan">
                Live Discovery Feed
              </p>
              <h2 id="opportunities-heading" className="text-editorial-h2 mt-2 font-extrabold">
                Featured Opportunities &amp; Active Tracks
              </h2>
              <p className="mt-3 text-base text-muted-grey">
                Curated cohorts, debate arenas, workshops, and representative industry programs.
                Sample previews are clearly labeled when official cycle dates await verification.
              </p>
            </div>

            <Link
              href="/opportunities"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl bg-cyan px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-cyan/90 md:self-auto"
            >
              Browse All Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredOpportunities.map((opp) => {
              const isExternal = opp.applyUrl.startsWith("http");
              return (
                <article
                  key={opp.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-indigo/75 p-6 transition hover:border-cyan/50"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-violet/25 px-3 py-1 text-xs font-semibold text-cyan">
                          {opp.category}
                        </span>
                        <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[11px] text-soft-white">
                          {opp.status}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-muted-grey">
                        {opp.dataStatus}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-soft-white">{opp.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-grey">{opp.description}</p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/10 pt-4">
                    <div className="grid gap-2 text-xs text-muted-grey sm:grid-cols-2">
                      <div>
                        <span className="block font-semibold text-soft-white/80">Eligibility</span>
                        {opp.eligibility}
                      </div>
                      <div>
                        <span className="block font-semibold text-soft-white/80">Schedule / Deadline</span>
                        {opp.deadline}
                      </div>
                    </div>

                    {isExternal ? (
                      <a
                        href={opp.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                      >
                        {opp.applyLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={opp.applyUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                      >
                        {opp.applyLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LIVE PROJECTS SECTION */}
      <section aria-labelledby="live-projects-heading" className="bg-soft-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Real-World Execution Beyond Textbooks
            </p>
            <h2 id="live-projects-heading" className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
              Interactive Live Projects Explorer
            </h2>
            <p className="mt-3 text-base text-ink-body">
              Select any pan-India operational track to inspect its scope, purpose, required
              competencies, and 4-step field delivery workflow.
            </p>
          </div>

          <LiveProjectsExplorer />
        </div>
      </section>

      {/* 6. FOUR AUDIENCE PATHWAYS */}
      <section aria-labelledby="pathways-heading" className="bg-indigo py-20 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan">
              Tailored Entry Points
            </p>
            <h2 id="pathways-heading" className="text-editorial-h2 mt-2 font-extrabold">
              Four Dedicated Pathways Into InteractUp
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {AUDIENCE_PATHWAYS.map((pathway) => {
              const Icon = pathway.icon;
              return (
                <div
                  key={pathway.href}
                  className={`flex flex-col justify-between rounded-3xl border bg-navy/75 p-7 transition ${pathway.accent}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${pathway.pill}`}>
                        {pathway.eyebrow}
                      </span>
                      <Icon className="h-6 w-6 text-cyan" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-soft-white">{pathway.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-grey">
                      {pathway.description}
                    </p>
                  </div>

                  <div className="mt-7">
                    <Link
                      href={pathway.href}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:border-cyan hover:bg-cyan hover:text-navy"
                    >
                      {pathway.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE SIGNATURE & AI LABS */}
      <section aria-labelledby="labs-heading" className="border-b border-ink-dark/10 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
                AI &amp; Interactive Practice Studio — No Account Required
              </p>
              <h2 id="labs-heading" className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
                Practice, Match &amp; Build With AI Assistance
              </h2>
              <p className="mt-3 text-base text-ink-body">
                Test real-time speaking diagnostics, run our transparent circle matcher, or craft
                verified LinkedIn achievement narratives powered by server-side OpenAI with instant
                local fallback.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-ink-dark/10 bg-soft-white px-4 py-3 text-xs font-medium text-ink-dark">
              <Sparkles className="h-4 w-4 text-violet-deep" aria-hidden="true" />
              <span>AI LinkedIn Studio + Live Audio Booth + Mind Nutrients AI Briefs</span>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SIGNATURE_LABS.map((lab) => {
              const Icon = lab.icon;
              return (
                <Link
                  key={lab.href}
                  href={lab.href}
                  className="group relative flex flex-col justify-between rounded-2xl border border-ink-dark/12 bg-soft-white p-6 transition hover:-translate-y-0.5 hover:border-violet hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cyan transition group-hover:bg-violet group-hover:text-soft-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-violet/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-violet-deep">
                        {lab.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink-dark group-hover:text-violet-deep">
                      {lab.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-body">{lab.description}</p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-ink-dark group-hover:text-violet-deep">
                    Launch Interactive Experience
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. COMMUNITY STORIES & ARCHIVE */}
      <section aria-labelledby="stories-heading" className="bg-soft-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
                Real Sessions &amp; Verified Media
              </p>
              <h2 id="stories-heading" className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
                Inside the InteractUp Community
              </h2>
              <p className="mt-3 text-base text-ink-body">
                Authentic highlights from InspireTalk leader masterclasses, Battle of Nations
                debates, and offline city meetups—published directly from official community archives.
              </p>
            </div>
            <Link
              href="/community"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:bg-indigo md:self-auto"
            >
              Explore Full Gallery
              <ArrowRight className="h-4 w-4 text-cyan" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-12">
            {featuredStories.map((story, idx) => {
              const spanClass = idx === 0 ? "md:col-span-6 lg:col-span-6" : "md:col-span-6 lg:col-span-3";
              return (
                <article
                  key={story.id}
                  className={`${spanClass} flex flex-col overflow-hidden rounded-2xl border border-ink-dark/10 bg-white shadow-sm`}
                >
                  <div className={`relative w-full overflow-hidden bg-navy ${idx === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes={idx === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-soft-white px-2.5 py-0.5 text-[11px] font-semibold text-violet-deep">
                        {story.tag}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold text-ink-dark">{story.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-body">{story.description}</p>
                    </div>
                    <p className="mt-4 font-mono text-[11px] text-ink-body/70">{story.sourceLabel}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section aria-labelledby="final-cta-heading" className="bg-navy bg-nexus-grid py-20 text-soft-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan">
            Where Potential Meets Opportunity
          </span>
          <h2 id="final-cta-heading" className="text-editorial-h2 mt-5 font-extrabold">
            Your Next Opportunity Starts With One Connection.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-grey">
            Whether you are practicing your first 30-second speech, launching a campus chapter, or
            commissioning pan-India field audits—there is a seat at the table.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.officialChannels.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white shadow-lg transition hover:bg-violet-deep"
            >
              Join the Community
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/partners"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-soft-white transition hover:border-cyan hover:text-cyan"
            >
              Partner With InteractUp
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
