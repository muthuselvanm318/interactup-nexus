"use client";

import { matchUserCircles } from "@/lib/circle-matcher";
import type {
  CommitmentLevel,
  ImprovementGoal,
  ProfileRole,
} from "@/types/interactup";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

const ROLE_OPTIONS: { value: ProfileRole; label: string; hint: string }[] = [
  { value: "undergraduate", label: "Undergraduate Student", hint: "Engineering, Medical, Law, Commerce, Arts or Science" },
  { value: "postgraduate", label: "Postgraduate Student", hint: "MBA, Masters, Specialized Diploma or Research" },
  { value: "professional", label: "Working Professional", hint: "Early or mid-career specialist across domains" },
  { value: "founder", label: "Founder or Entrepreneur", hint: "Building an early-stage product, service or venture" },
  { value: "creative", label: "Creative Individual", hint: "Writer, actor, storyteller, designer or speaker" },
];

const GOAL_OPTIONS: { value: ImprovementGoal; label: string; hint: string }[] = [
  { value: "public-speaking", label: "Public Speaking", hint: "Overcome stage fear, master impromptu JAMs & debates" },
  { value: "career", label: "Career Development", hint: "CV reviews, mock interviews & LinkedIn visibility" },
  { value: "networking", label: "Professional Networking", hint: "Domain circles, offline mixers & genuine peer allies" },
  { value: "entrepreneurship", label: "Entrepreneurship", hint: "Co-founders, MVP check-ins & venture pitching" },
  { value: "leadership", label: "Leadership", hint: "Lead teams, manage projects & campus governance" },
  { value: "wellness", label: "Mental Wellness", hint: "Warm 10–12 peer Connect Circles & belonging" },
  { value: "practical-skills", label: "Practical Skills", hint: "Live field audits, valuations, AI workflows & research" },
];

const COMMITMENT_OPTIONS: { value: CommitmentLevel; label: string; hint: string }[] = [
  { value: "weekly", label: "Weekly", hint: "Consistent weekly coaching batches or founder standups" },
  { value: "biweekly", label: "Biweekly", hint: "Every two weeks—balanced around classes or work" },
  { value: "weekends", label: "Weekends", hint: "Saturday/Sunday debate arenas, theatre & mixers" },
  { value: "flexible", label: "Flexible", hint: "Join async tools, project sprints & open sessions" },
];

export function FindYourCircleClient() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [role, setRole] = useState<ProfileRole | null>(null);
  const [goal, setGoal] = useState<ImprovementGoal | null>(null);
  const [commitment, setCommitment] = useState<CommitmentLevel | null>(null);

  const matches = useMemo(() => {
    if (!role || !goal || !commitment) return [];
    return matchUserCircles(role, goal, commitment);
  }, [role, goal, commitment]);

  const restart = () => {
    setRole(null);
    setGoal(null);
    setCommitment(null);
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Progress Bar */}
      <div className="mb-8 rounded-2xl border border-ink-dark/10 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold text-ink-body">
          <span>
            {step <= 3 ? `Step ${step} of 3` : "Your Personalized Ecosystem Matches"}
          </span>
          <span className="font-mono text-violet-deep">No registration required</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-soft-white">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet to-cyan transition-all duration-300"
            style={{ width: `${step === 1 ? 33 : step === 2 ? 66 : 100}%` }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="rounded-3xl border border-ink-dark/10 bg-white p-6 shadow-sm sm:p-10">
          <h2 className="text-2xl font-extrabold text-ink-dark">
            1. What best describes you?
          </h2>
          <p className="mt-2 text-sm text-ink-body">
            We weight your current stage so recommendations fit your peer cohort.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {ROLE_OPTIONS.map((opt) => {
              const selected = role === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setRole(opt.value);
                    setStep(2);
                  }}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-violet bg-violet/8 ring-2 ring-violet/30"
                      : "border-ink-dark/12 bg-soft-white hover:border-violet/60 hover:bg-white"
                  }`}
                >
                  <span className="text-base font-bold text-ink-dark">{opt.label}</span>
                  <span className="mt-1 text-xs text-ink-body">{opt.hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="rounded-3xl border border-ink-dark/10 bg-white p-6 shadow-sm sm:p-10">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-body hover:text-ink-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Profile
          </button>

          <h2 className="text-2xl font-extrabold text-ink-dark">
            2. What do you want to improve?
          </h2>
          <p className="mt-2 text-sm text-ink-body">
            Choose your highest-priority capability right now.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {GOAL_OPTIONS.map((opt) => {
              const selected = goal === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setGoal(opt.value);
                    setStep(3);
                  }}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-violet bg-violet/8 ring-2 ring-violet/30"
                      : "border-ink-dark/12 bg-soft-white hover:border-violet/60 hover:bg-white"
                  }`}
                >
                  <span className="text-base font-bold text-ink-dark">{opt.label}</span>
                  <span className="mt-1 text-xs text-ink-body">{opt.hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="rounded-3xl border border-ink-dark/10 bg-white p-6 shadow-sm sm:p-10">
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-body hover:text-ink-dark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Priority
          </button>

          <h2 className="text-2xl font-extrabold text-ink-dark">
            3. How much time can you commit?
          </h2>
          <p className="mt-2 text-sm text-ink-body">
            Our deterministic matcher balances session cadence with your availability.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {COMMITMENT_OPTIONS.map((opt) => {
              const selected = commitment === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setCommitment(opt.value);
                    setStep(4);
                  }}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    selected
                      ? "border-violet bg-violet/8 ring-2 ring-violet/30"
                      : "border-ink-dark/12 bg-soft-white hover:border-violet/60 hover:bg-white"
                  }`}
                >
                  <span className="text-base font-bold text-ink-dark">{opt.label}</span>
                  <span className="mt-1 text-xs text-ink-body">{opt.hint}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 4: Results */}
      {step === 4 && (
        <div className="space-y-6" aria-live="polite">
          <div className="flex flex-col gap-4 rounded-3xl bg-navy p-6 text-soft-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Transparent Rule-Based Recommendations
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold">Your Top 3 InteractUp Circles</h2>
              <p className="mt-1 text-xs text-muted-grey">
                Scored deterministically from your profile ({role}), priority ({goal}), and
                schedule ({commitment}).
              </p>
            </div>
            <button
              type="button"
              onClick={restart}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-soft-white hover:border-cyan"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Restart Questionnaire
            </button>
          </div>

          <div className="space-y-5">
            {matches.map((match, idx) => {
              const isExternal = match.initiative.applyUrl.startsWith("http");
              return (
                <article
                  key={match.initiative.id}
                  className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-cyan">
                        Match #{idx + 1}
                      </span>
                      <span className="rounded-full bg-soft-white px-3 py-1 text-xs font-semibold text-violet-deep">
                        {match.initiative.costLabel}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-ink-body">
                      Fit Score: <strong className="text-ink-dark">{match.score}/15</strong>
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold text-ink-dark">
                    {match.initiative.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-body">
                    {match.initiative.description}
                  </p>

                  <div className="mt-5 grid gap-5 rounded-2xl bg-soft-white p-5 md:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-violet-deep">
                        Why It Matches
                      </h4>
                      <ul className="mt-2 space-y-2 text-xs text-ink-body">
                        {match.whyItMatches.map((reason) => (
                          <li key={reason} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-deep" aria-hidden="true" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-violet-deep">
                        Key Benefits &amp; Next Step
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-ink-body">
                        {match.initiative.highlights.slice(0, 2).map((hl) => (
                          <li key={hl}>• {hl}</li>
                        ))}
                      </ul>
                      <p className="mt-3 text-xs font-semibold text-ink-dark">
                        Next step: {match.nextStep}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {isExternal ? (
                      <a
                        href={match.initiative.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-xs font-semibold text-soft-white hover:bg-violet-deep"
                      >
                        {match.initiative.applyLabel}
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={match.initiative.applyUrl}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-xs font-semibold text-soft-white hover:bg-violet-deep"
                      >
                        {match.initiative.applyLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}

                    <Link
                      href={`/ecosystem/${match.initiative.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-ink-dark/15 px-4 py-2.5 text-xs font-semibold text-ink-dark hover:border-violet"
                    >
                      Read Full Track Details
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
