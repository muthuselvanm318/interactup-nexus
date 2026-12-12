"use client";

import { ArrowUpRight, Briefcase, Globe, HeartHandshake, Lightbulb, Mic, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface NetworkNode {
  id: string;
  label: string;
  sublabel: string;
  description: string;
  href: string;
  cta: string;
  x: number;
  y: number;
  icon: typeof Mic;
  status: string;
}

const NODES: NetworkNode[] = [
  {
    id: "speaking",
    label: "Speaker Booth & Fluency",
    sublabel: "4-Person Batches • Debates",
    description:
      "Conquer stage fear with 30-second impromptu drills, Turncoat debates, and Mrs. Shweta Shukla's capped 4-person coaching batches.",
    href: "/speaker-booth",
    cta: "Launch 30s Speaker Booth",
    x: 18,
    y: 20,
    icon: Mic,
    status: "Open • Mon/Wed/Fri",
  },
  {
    id: "audits",
    label: "Pan-India Live Projects",
    sublabel: "Audits • Market Research",
    description:
      "Execute real corporate mystery audits, stock audits, fixed asset checks, and youth field research across Indian cities.",
    href: "/partners",
    cta: "Explore Live Projects",
    x: 80,
    y: 20,
    icon: Briefcase,
    status: "Multi-City Tracks",
  },
  {
    id: "startups",
    label: "Startup & Blueprint Lab",
    sublabel: "Co-Founders • MVP Sprints",
    description:
      "Test ideas in weekly founder check-ins, discover complementary co-founders, and prototype initiatives via Blueprint Syndicate.",
    href: "/innovation",
    cta: "Enter Startup Lab",
    x: 80,
    y: 72,
    icon: Lightbulb,
    status: "Weekly Founder Check-Ins",
  },
  {
    id: "circle",
    label: "Connect Circle",
    sublabel: "10–12 Peer Wellness Cohorts",
    description:
      "Judgment-free circles where students and young professionals build authentic friendships and mental resilience.",
    href: "/find-your-circle",
    cta: "Find Your Circle",
    x: 18,
    y: 74,
    icon: HeartHandshake,
    status: "100% Free • Bi-Weekly",
  },
  {
    id: "global",
    label: "InteractUp International",
    sublabel: "Monthly Global Meets",
    description:
      "Cross-border youth dialogues, campus chapter delegations, and international exposure cohorts.",
    href: "/ecosystem/interactup-international",
    cta: "Explore Global Track",
    x: 50,
    y: 87,
    icon: Globe,
    status: "Monthly Summits",
  },
];

export function HeroNetwork() {
  const [activeId, setActiveId] = useState<string>("speaking");
  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="relative flex flex-col gap-4">
      {/* Interactive Constellation Stage */}
      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-white/15 bg-indigo/75 p-4 shadow-2xl">
        {/* SVG Connection Lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="nexus-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7957FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#39D5FF" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {NODES.map((node) => {
            const isActive = node.id === activeId;
            return (
              <line
                key={node.id}
                x1="50"
                y1="48"
                x2={node.x}
                y2={node.y}
                stroke={isActive ? "#39D5FF" : "url(#nexus-line)"}
                strokeWidth={isActive ? "0.6" : "0.3"}
                strokeDasharray={isActive ? "none" : "1.2 1.2"}
                opacity={isActive ? 0.95 : 0.45}
              />
            );
          })}
          <circle
            cx="50"
            cy="48"
            r="34"
            fill="none"
            stroke="rgba(164, 171, 192, 0.14)"
            strokeWidth="0.25"
          />
        </svg>

        {/* Human-Centered Core Visual */}
        <div className="absolute left-1/2 top-[48%] z-10 w-[44%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative overflow-hidden rounded-2xl border border-cyan/40 bg-navy p-1 shadow-xl">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src="/images/interactup/initiatives/fluency.jpg"
                alt="InteractUp student community members collaborating in an interactive speaking session"
                fill
                sizes="(max-width: 768px) 45vw, 240px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-soft-white">
                  Human-First Hub
                </span>
                <span className="rounded-full bg-cyan/20 px-2 py-0.5 font-mono text-[10px] text-cyan">
                  14 Tracks
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Node Triggers */}
        {NODES.map((node) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={isActive}
              aria-label={node.label}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-2.5 py-1.5 text-left transition duration-150 sm:px-3 ${
                isActive
                  ? "border-cyan bg-navy text-soft-white shadow-lg shadow-cyan/25 scale-[1.03]"
                  : "border-white/30 bg-navy/95 text-soft-white hover:border-cyan/70 hover:scale-[1.02]"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                  isActive ? "bg-cyan text-navy" : "bg-violet/30 text-cyan"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="hidden sm:block whitespace-nowrap text-xs font-semibold">
                {node.label}
              </span>
            </button>
          );
        })}

        {/* Floating Opportunity Indicator */}
        <div className="pointer-events-none absolute left-4 top-3.5 hidden sm:flex items-center gap-1.5 rounded-full border border-white/10 bg-navy/80 px-2.5 py-1 text-[11px] text-muted-grey">
          <Sparkles className="h-3 w-3 text-cyan" aria-hidden="true" />
          <span>Click any node to inspect pathway</span>
        </div>
      </div>

      {/* Selected Node Live Inspector */}
      <div
        aria-live="polite"
        className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-indigo/80 p-4 sm:flex-row sm:items-center"
      >
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-cyan">
              {activeNode.status}
            </span>
            <span className="text-xs text-muted-grey">• {activeNode.sublabel}</span>
          </div>
          <h2 className="text-base font-bold text-soft-white">{activeNode.label}</h2>
          <p className="text-xs leading-relaxed text-muted-grey">{activeNode.description}</p>
        </div>

        <Link
          href={activeNode.href}
          className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet px-4 py-2 text-xs font-semibold text-soft-white transition hover:bg-violet-deep"
        >
          {activeNode.cta}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
