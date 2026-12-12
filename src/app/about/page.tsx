import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SITE_CONFIG } from "@/data/site-config";
import { ArrowRight, CheckCircle2, Clock, Compass, Globe, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About InteractUp",
  description:
    "Explore InteractUp's story, mission, vision, core beliefs, community structure, and transparency notes distinguishing confirmed facts from details awaiting official approval.",
};

const BELIEFS = [
  {
    title: "You don't have to be great to start",
    description:
      "Confidence is built by stepping up to a supportive microphone—not by waiting until fear disappears.",
  },
  {
    title: "Cross-disciplinary peers accelerate growth",
    description:
      "When Engineering, Medical, Law, Management, Commerce, and Arts learners collaborate, blind spots shrink fast.",
  },
  {
    title: "Real execution beats passive theory",
    description:
      "Audits, live projects, debates, and 10-minute peer teaching force clarity that textbooks alone cannot deliver.",
  },
  {
    title: "Human warmth belongs alongside ambition",
    description:
      "Ambition without belonging leads to burnout. Connect Circles ensure builders find genuine friends, not transactional contacts.",
  },
];

const DIFFERENTIATORS = [
  {
    label: "01",
    title: "100% Free Core Speaking & Community Entry",
    detail:
      "Students can join debates, Connect Circles, weekend showcases, and Mrs. Shweta Shukla's 4-person fluency coaching without paywalls.",
  },
  {
    label: "02",
    title: "14 Integrated Sub-Ecosystems Under One Identity",
    detail:
      "Soft skills (Fluency, Theatre), hard skills (Mind Nutrients, Careers), live execution (Audits, Blueprint Syndicate), and global summits live together.",
  },
  {
    label: "03",
    title: "Pan-India Field Execution + Global Dialogue",
    detail:
      "Bridging grassroots campus chapters and multi-city corporate field audits with monthly InteractUp International meets.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "About InteractUp" }]} theme="dark" />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
                Our Story &amp; Positioning
              </span>
              <h1 className="text-editorial-hero font-extrabold">
                Built so every ambitious student has a room to speak, build, and belong.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-grey sm:text-lg">
                InteractUp began with a straightforward insight: talent is evenly distributed across
                Indian campuses, but safe platforms to conquer stage fear, practice leadership, and
                ship real-world work are not.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-indigo p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-soft-white p-2">
                    <Image
                      src="/images/interactup/logo.png"
                      alt="InteractUp official emblem"
                      width={52}
                      height={52}
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-soft-white">InteractUp Ecosystem</p>
                    <p className="text-xs text-cyan">Where Potential Meets Opportunity</p>
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-xs">
                  <div>
                    <dt className="text-muted-grey">Reported Members*</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-soft-white">6,000+</dd>
                  </div>
                  <div>
                    <dt className="text-muted-grey">Reported Campuses*</dt>
                    <dd className="mt-1 font-display text-xl font-bold text-soft-white">45+</dd>
                  </div>
                </dl>
                <p className="mt-4 font-mono text-[11px] text-muted-grey">
                  *Figures sourced from existing interactup.in public copy; marked for organizational
                  verification prior to final launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-ink-dark/10 bg-white p-8 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cyan">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-ink-dark">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-body">
                To empower students, young professionals, and emerging founders across every
                academic and career discipline to conquer stage fear, develop practical leadership
                and analytical skills, execute live industry projects, and build authentic lifelong
                networks.
              </p>
            </article>

            <article className="rounded-3xl border border-ink-dark/10 bg-white p-8 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet text-soft-white">
                <Globe className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-extrabold text-ink-dark">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-body">
                To establish a credible, inclusive youth-development ecosystem connecting Indian
                campuses, global delegates, and forward-thinking enterprises—turning potential into
                measurable real-world capability.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="bg-white py-16 sm:py-20 border-y border-ink-dark/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Cultural Principles
            </p>
            <h2 className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">What We Believe</h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {BELIEFS.map((belief) => (
              <div key={belief.title} className="rounded-2xl border border-ink-dark/10 bg-soft-white p-6">
                <h3 className="text-lg font-bold text-ink-dark">{belief.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-body">{belief.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes InteractUp Different */}
      <section className="bg-indigo py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-editorial-h2 font-extrabold">What Makes InteractUp Different</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/12 bg-navy/75 p-6">
                <span className="font-mono text-sm font-bold text-cyan">{item.label}</span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-grey">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact, Community & Leadership Transparency */}
      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-3xl border border-ink-dark/10 bg-white p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-deep">
                <Users className="h-4 w-4" aria-hidden="true" />
                Our Community &amp; Impact
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-ink-dark">
                Multidisciplinary, Peer-Led, Action-Oriented
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">
                InteractUp serves undergraduate and postgraduate learners across Engineering,
                Medicine, Law, Management, Commerce, and Arts, alongside early-career professionals
                and student founders. Activities span small-group fluency coaching, Mock Press &amp;
                Turncoat debates, Mind Nutrients 10-minute teaching circles, offline city meetups,
                and pan-India field audits.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/ecosystem"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-soft-white"
                >
                  Browse 14 Ecosystems
                  <ArrowRight className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                </Link>
                <Link
                  href="/community"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-ink-dark/15 px-4 py-2 text-xs font-semibold text-ink-dark"
                >
                  View Community Gallery
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-ink-dark/10 bg-white p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-deep">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Our Leadership &amp; Verification Registry
              </div>
              <h2 className="mt-3 text-2xl font-extrabold text-ink-dark">
                Confirmed Facts vs. Content Awaiting Approval
              </h2>
              <p className="mt-2 text-sm text-ink-body">
                In line with transparent editorial governance, this redesign distinguishes verified
                public information from institutional records pending official sign-off:
              </p>

              <ul className="mt-5 space-y-3 text-xs">
                <li className="flex items-start gap-2.5 rounded-xl bg-soft-white p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <strong className="text-ink-dark">Confirmed:</strong> Official brand identity,
                    14 active program tracks, WhatsApp/LinkedIn/Instagram channels, Mrs. Shweta
                    Shukla&apos;s fluency coaching, and published InspireTalk posters on{" "}
                    {SITE_CONFIG.officialChannels.existingWebsite}.
                  </div>
                </li>
                <li className="flex items-start gap-2.5 rounded-xl bg-soft-white p-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                  <div>
                    <strong className="text-ink-dark">Awaiting Verification:</strong> Independent
                    audit of cumulative member count (6,000+), active campus roster (45+), National
                    Core Committee tenure roster (marked &ldquo;Under Curation&rdquo; on the
                    existing website), and individual partner testimonials.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
