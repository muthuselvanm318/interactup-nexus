"use client";

import { Award, Flame, Info, PauseCircle, RotateCcw, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

const LEVELS = [
  { name: "Newcomer", minWins: 0, badge: "Stage Starter", milestone: "First weekend participation" },
  { name: "Explorer", minWins: 2, badge: "Debate Contender", milestone: "2 verified showcase wins" },
  { name: "Achiever", minWins: 4, badge: "Consistent Speaker", milestone: "4 wins — Fluency milestone" },
  { name: "Champion", minWins: 7, badge: "Arena Finalist", milestone: "7 wins — Leadership recognition" },
  { name: "Leader", minWins: 10, badge: "Core Guild Eligible", milestone: "10+ wins — Executive track" },
];

export function StreakSimulatorClient() {
  const [wins, setWins] = useState(0);
  const [paused, setPaused] = useState(false);
  const [feed, setFeed] = useState<string[]>([
    "Simulation initialized at Newcomer level. Record a win or pause to inspect InteractUp's non-punitive streak logic.",
  ]);

  const currentLevelIdx = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (wins >= LEVELS[i].minWins) idx = i;
    }
    return idx;
  }, [wins]);

  const currentLevel = LEVELS[currentLevelIdx];
  const nextLevel = LEVELS[currentLevelIdx + 1] ?? null;
  const progressPct = nextLevel
    ? Math.min(
        100,
        Math.round(
          ((wins - currentLevel.minWins) / (nextLevel.minWins - currentLevel.minWins)) * 100
        )
      )
    : 100;

  const handleWin = () => {
    const nextWins = wins + 1;
    setWins(nextWins);
    setPaused(false);
    setFeed((prev) => [
      `Win #${nextWins} recorded (+1 streak). ${
        paused ? "Streak resumed from saved rank without reset." : "Momentum advancing!"
      }`,
      ...prev.slice(0, 5),
    ]);
  };

  const handlePause = () => {
    setPaused(true);
    setFeed((prev) => [
      `Match loss / break simulated at ${wins} wins (${currentLevel.name}). Rank preserved—your streak pauses instead of resetting to zero.`,
      ...prev.slice(0, 5),
    ]);
  };

  const handleReset = () => {
    setWins(0);
    setPaused(false);
    setFeed(["Simulation reset to Newcomer (0 wins)."]);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-50 p-4 text-xs text-amber-950 sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          <strong>Interactive Demonstration Only:</strong> This simulator models InteractUp&apos;s
          streak and pause-on-loss progression mechanics. Official achievement certificates are
          issued solely through verified InteractUp cohort records—never generated inside this demo.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Simulator Controls & Meter */}
        <div className="rounded-3xl border border-white/15 bg-navy p-6 text-soft-white shadow-xl sm:p-8 lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                Current Rank
              </span>
              <h2 className="mt-1 text-3xl font-extrabold">{currentLevel.name}</h2>
              <p className="text-xs text-muted-grey">{currentLevel.badge}</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-indigo/80 px-5 py-3 text-center">
              <p className="font-mono text-[11px] uppercase text-muted-grey">Win Streak</p>
              <p className="font-display text-3xl font-extrabold text-cyan">{wins}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-grey">
              <span>{currentLevel.name}</span>
              <span>
                {nextLevel
                  ? `${nextLevel.minWins - wins} win(s) to ${nextLevel.name}`
                  : "Top Rank Reached (Demo)"}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet to-cyan transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Interactive Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleWin}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-violet px-5 py-2.5 text-sm font-semibold text-soft-white transition hover:bg-violet-deep"
            >
              <Trophy className="h-4 w-4 text-cyan" aria-hidden="true" />
              Simulate Showcase Win
            </button>
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/20"
            >
              <PauseCircle className="h-4 w-4" aria-hidden="true" />
              Simulate Loss / Pause
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-soft-white hover:border-cyan"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* Simulation Feed */}
          <div className="rounded-2xl border border-white/10 bg-indigo/70 p-4 space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              Simulation Event Log
            </p>
            <ul className="space-y-1.5 text-xs text-muted-grey" aria-live="polite">
              {feed.map((entry, idx) => (
                <li key={`${idx}-${entry.slice(0, 12)}`}>• {entry}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Progression Ladder Badges */}
        <div className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
          <h3 className="text-lg font-extrabold text-ink-dark">Milestone Ladder (Demo)</h3>
          <p className="mt-1 text-xs text-ink-body">
            Unlike punitive streaks, missing a round pauses progression rather than erasing earned ranks.
          </p>

          <ul className="mt-5 space-y-3">
            {LEVELS.map((lvl, idx) => {
              const unlocked = wins >= lvl.minWins;
              const isCurrent = idx === currentLevelIdx;
              return (
                <li
                  key={lvl.name}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${
                    isCurrent
                      ? "border-violet bg-violet/8"
                      : unlocked
                      ? "border-emerald-200 bg-emerald-50/70"
                      : "border-ink-dark/10 bg-soft-white opacity-70"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        unlocked ? "bg-navy text-cyan" : "bg-ink-dark/10 text-ink-body"
                      }`}
                    >
                      {idx === LEVELS.length - 1 ? (
                        <Award className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Flame className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink-dark">{lvl.name}</p>
                      <p className="text-xs text-ink-body">{lvl.milestone}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-violet-deep">
                    {paused && isCurrent ? "Paused" : unlocked ? "Unlocked" : `${lvl.minWins}+ wins`}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
