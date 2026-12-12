import { StartupIdeaForm } from "@/components/forms/StartupIdeaForm";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Compass, Lightbulb, Presentation, Rocket, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup & Innovation Lab",
  description:
    "Explore InteractUp's Startup Launchpad, Blueprint Syndicate, co-founder discovery, idea prototyping, pitching opportunities, and private startup idea submission.",
};

const LAB_PILLARS = [
  {
    title: "Startup Launchpad",
    description:
      "Weekly peer check-in guidelines focused on unblocking execution hurdles and shipping simple functional MVPs.",
    icon: Rocket,
  },
  {
    title: "Co-Founder Discovery",
    description:
      "Connect with builders across engineering, medicine, law, design, and finance who complement your operating strengths.",
    icon: Users,
  },
  {
    title: "Idea & Blueprint Development",
    description:
      "Through Blueprint Syndicate, test business models, validate customer assumptions, and refine operational workflows.",
    icon: Compass,
  },
  {
    title: "Pitching & Mentorship",
    description:
      "Share early decks inside supportive weekend showcases and prepare for venture summits and innovation challenges.",
    icon: Presentation,
  },
];

export default function InnovationPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Startup & Innovation Lab" }]} theme="dark" />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              Builders Launchpad × Blueprint Syndicate
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Turn Early Ideas Into Real Execution.
            </h1>
            <p className="text-base leading-relaxed text-muted-grey sm:text-lg">
              Zero transactional card-swapping. Just weekly builder check-ins, cross-disciplinary
              co-founder discovery, MVP testing, and confidential early-stage concept intake.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="rounded-2xl border border-ink-dark/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-ink-dark">{pillar.title}</h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-body">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="submit-idea" className="border-t border-ink-dark/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Private Concept Intake
            </span>
            <h2 className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
              Submit Your Startup Idea Privately
            </h2>
            <p className="mt-2 text-sm text-ink-body">
              Share your problem statement, required skills, and collaboration goals for private
              Startup Lab and co-founder review.
            </p>
          </div>

          <div className="rounded-3xl border border-ink-dark/12 bg-soft-white p-6 sm:p-10">
            <StartupIdeaForm />
          </div>
        </div>
      </section>
    </>
  );
}
