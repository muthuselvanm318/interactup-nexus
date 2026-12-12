"use client";

import { Check, Copy, RefreshCw, Sparkles } from "lucide-react";
import { useState } from "react";

const ACHIEVEMENT_TYPES = [
  "Completed Weekly Fluency Debate Session",
  "Executed Pan-India Live Audit / Research Track",
  "Presented a 10-Minute Brief at Mind Nutrients",
  "Pitched a Startup Concept in Builders Launchpad",
  "Organized / Attended Campus Leadership Workshop",
];

const TONES = [
  "Executive & Crisp",
  "Reflective & Humble",
  "High-Energy Builder",
  "Analytical Story",
] as const;

interface GeneratedPostResponse {
  ok: boolean;
  mode?: "openai" | "local-template";
  opening?: string;
  body?: string;
  closing?: string;
  hashtags?: string[];
  fullPost?: string;
  error?: string;
}

export function LinkedInBuilderClient() {
  const [achievementType, setAchievementType] = useState(ACHIEVEMENT_TYPES[0]);
  const [achievement, setAchievement] = useState(
    "Delivered a 30-second impromptu speech on youth leadership and received structured feedback on pacing and clarity from peers."
  );
  const [skills, setSkills] = useState("Public Speaking, Structured Thinking, Confidence");
  const [tone, setTone] = useState<(typeof TONES)[number]>("Executive & Crisp");
  const [variationSeed, setVariationSeed] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<GeneratedPostResponse | null>(null);

  const generatePost = async (seedOverride?: number) => {
    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const res = await fetch("/api/linkedin-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          achievementType,
          achievement,
          skills,
          tone,
          variationSeed: seedOverride ?? variationSeed,
        }),
      });
      const data = (await res.json()) as GeneratedPostResponse;
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not generate post. Please check your inputs.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while generating your post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.fullPost) return;
    try {
      await navigator.clipboard.writeText(result.fullPost);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const charCount = result?.fullPost?.length ?? 0;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Input Form */}
      <div className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6 space-y-5">
        <div>
          <h2 className="text-xl font-extrabold text-ink-dark">Configure Your Milestone</h2>
          <p className="mt-1 text-xs text-ink-body">
            Uses server-side OpenAI when configured; falls back seamlessly to our structured
            local copywriter engine without exposing any credentials.
          </p>
        </div>

        <div>
          <label htmlFor="li-type" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Achievement Type
          </label>
          <select
            id="li-type"
            value={achievementType}
            onChange={(e) => setAchievementType(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          >
            {ACHIEVEMENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="li-achievement" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Your Achievement (What Happened?)
          </label>
          <textarea
            id="li-achievement"
            rows={4}
            value={achievement}
            onChange={(e) => setAchievement(e.target.value)}
            placeholder="Describe what you built, presented, audited, or learned..."
            className="mt-1.5 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="li-skills" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Skills Demonstrated (Comma-Separated)
          </label>
          <input
            id="li-skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g., Impromptu Speaking, Mystery Auditing, Stakeholder Research"
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Preferred Tone
          </span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {TONES.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tone === t}
                onClick={() => setTone(t)}
                className={`min-h-[40px] rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  tone === t
                    ? "border-navy bg-navy text-soft-white"
                    : "border-ink-dark/15 bg-soft-white text-ink-body hover:border-violet"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-medium text-rose-800">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => generatePost()}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:bg-violet-deep disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {loading ? "Generating..." : "Generate LinkedIn Post"}
          </button>

          {result?.fullPost && (
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                const next = variationSeed + 1;
                setVariationSeed(next);
                generatePost(next);
              }}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-ink-dark/15 bg-white px-4 py-2.5 text-xs font-semibold text-ink-dark hover:border-violet"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Regenerate
            </button>
          )}
        </div>
      </div>

      {/* Realistic LinkedIn Preview */}
      <div className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-ink-dark/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-cyan">
                IU
              </div>
              <div>
                <p className="text-sm font-bold text-ink-dark">InteractUp Builder</p>
                <p className="text-xs text-ink-body">Student Leader • Public Speaking &amp; Execution</p>
              </div>
            </div>
            {result?.mode && (
              <span className="rounded-full bg-soft-white px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-deep">
                {result.mode === "openai" ? "OpenAI Server API" : "Local Template Engine"}
              </span>
            )}
          </div>

          <div
            aria-live="polite"
            className="min-h-[240px] whitespace-pre-line rounded-2xl bg-soft-white p-5 text-sm leading-relaxed text-ink-dark"
          >
            {result?.fullPost ? (
              result.fullPost
            ) : (
              <span className="text-ink-body/70">
                Click &ldquo;Generate LinkedIn Post&rdquo; to preview your engaging opening,
                achievement breakdown, hashtags, and professional closing here.
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-dark/10 pt-4">
          <span className="font-mono text-xs text-ink-body">
            Character count: <strong className="text-ink-dark">{charCount}</strong> / 3,000
          </span>

          <button
            type="button"
            disabled={!result?.fullPost}
            onClick={handleCopy}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-soft-white transition hover:bg-indigo disabled:opacity-40"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                Copied to Clipboard
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                Copy Post
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
