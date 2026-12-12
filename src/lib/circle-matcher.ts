import { ECOSYSTEM_INITIATIVES } from "@/data/ecosystem";
import type {
  CircleMatchResult,
  CommitmentLevel,
  ImprovementGoal,
  ProfileRole,
} from "@/types/interactup";

interface MatchRule {
  initiativeId: string;
  roles: Partial<Record<ProfileRole, number>>;
  goals: Partial<Record<ImprovementGoal, number>>;
  commitments: Partial<Record<CommitmentLevel, number>>;
  reasonTemplates: {
    role?: string;
    goal?: string;
    commitment?: string;
  };
  nextStep: string;
}

const MATCH_RULES: MatchRule[] = [
  {
    initiativeId: "public-speaking-debate",
    roles: { undergraduate: 3, postgraduate: 3, professional: 2, founder: 2, creative: 3 },
    goals: { "public-speaking": 6, leadership: 3, career: 2 },
    commitments: { weekly: 3, weekends: 3, biweekly: 2, flexible: 2 },
    reasonTemplates: {
      goal: "Directly targets stage anxiety with capped 4-person fluency batches and weekend JAM/debate rounds.",
      commitment: "Mon/Wed/Fri slots plus weekend showcases adapt smoothly to your schedule.",
    },
    nextStep: "Practice 30 seconds in the Speaker Booth, then apply for a 4-person fluency batch.",
  },
  {
    initiativeId: "mind-nutrients",
    roles: { undergraduate: 3, postgraduate: 4, professional: 3, founder: 3 },
    goals: { "practical-skills": 6, career: 4, leadership: 3, entrepreneurship: 2 },
    commitments: { weekly: 4, biweekly: 2 },
    reasonTemplates: {
      goal: "Accelerates hard-skill mastery (valuations, AI tools, strategy) through 10-minute peer teaching.",
      commitment: "Its structured 1-hour weekly cadence rewards consistent learners.",
    },
    nextStep: "Apply for an invite allocation and prepare one 10-minute topic brief.",
  },
  {
    initiativeId: "startup-group",
    roles: { founder: 6, undergraduate: 3, postgraduate: 3, professional: 2 },
    goals: { entrepreneurship: 6, "practical-skills": 3, leadership: 2 },
    commitments: { weekly: 4, biweekly: 3, flexible: 2 },
    reasonTemplates: {
      goal: "Connects you with co-founders, weekly MVP check-ins, and weekend venture pitch feedback.",
      role: "Tailored directly for early-stage founders and builders shipping real products.",
    },
    nextStep: "Submit your idea privately in the Startup & Innovation Lab or join weekly founder check-ins.",
  },
  {
    initiativeId: "blueprint-syndicate",
    roles: { undergraduate: 4, postgraduate: 4, founder: 4, professional: 2 },
    goals: { leadership: 5, entrepreneurship: 5, "practical-skills": 4 },
    commitments: { weekly: 3, biweekly: 3, flexible: 2 },
    reasonTemplates: {
      goal: "Lets you co-design real operational projects, lead teams, and test business blueprints live.",
    },
    nextStep: "Review active Blueprint Syndicate tracks and apply to co-lead a project sprint.",
  },
  {
    initiativeId: "connect-circle",
    roles: { undergraduate: 3, postgraduate: 3, professional: 3, founder: 2, creative: 3 },
    goals: { wellness: 6, networking: 4 },
    commitments: { biweekly: 4, weekends: 3, flexible: 3, weekly: 2 },
    reasonTemplates: {
      goal: "Warm 10–12 peer cohorts designed specifically for belonging, mental wellness, and genuine friendships.",
      commitment: "Bi-weekly catch-ups and city meetups fit comfortably without schedule pressure.",
    },
    nextStep: "Register for the next curated 10–12 person Connect Circle cohort.",
  },
  {
    initiativeId: "interactup-professionals",
    roles: { professional: 6, postgraduate: 3, founder: 3 },
    goals: { networking: 6, career: 4, leadership: 3 },
    commitments: { biweekly: 3, weekends: 3, flexible: 3 },
    reasonTemplates: {
      role: "Built for working professionals and advanced cohorts seeking domain circles and city mixers.",
      goal: "Supports authentic cross-industry referrals, career transitions, and offline meetups.",
    },
    nextStep: "Join the InteractUp Professionals circle and check upcoming city chapter meetups.",
  },
  {
    initiativeId: "linkedin-personal-branding",
    roles: { professional: 4, founder: 4, postgraduate: 3, undergraduate: 3, creative: 3 },
    goals: { career: 5, networking: 5, entrepreneurship: 3 },
    commitments: { flexible: 4, biweekly: 3, weekly: 2 },
    reasonTemplates: {
      goal: "Turns your daily wins and speaking streaks into structured LinkedIn visibility and profile credibility.",
    },
    nextStep: "Draft your first achievement post in the AI LinkedIn Portfolio Builder.",
  },
  {
    initiativeId: "live-projects",
    roles: { undergraduate: 4, postgraduate: 4, professional: 2 },
    goals: { "practical-skills": 6, career: 5, leadership: 3 },
    commitments: { flexible: 3, weekends: 3, biweekly: 3 },
    reasonTemplates: {
      goal: "Delivers hands-on field experience in Mystery Audits, Stock Audits, and Pan-India Market Research.",
    },
    nextStep: "Explore the Live Projects tracks and express interest in upcoming city cohorts.",
  },
  {
    initiativeId: "theatre-collective",
    roles: { creative: 6, undergraduate: 3, postgraduate: 2 },
    goals: { "public-speaking": 5, wellness: 3, leadership: 2 },
    commitments: { weekends: 4, flexible: 3 },
    reasonTemplates: {
      role: "Designed for writers, actors, and expressive voices—while welcoming complete beginners.",
      goal: "Builds vocal projection, stage presence, and emotional storytelling.",
    },
    nextStep: "Join the weekend script-reading and improv storytelling collective.",
  },
  {
    initiativeId: "student-community",
    roles: { undergraduate: 5, postgraduate: 4 },
    goals: { networking: 3, career: 3, "public-speaking": 3, leadership: 3 },
    commitments: { weekends: 3, flexible: 3, weekly: 3, biweekly: 3 },
    reasonTemplates: {
      role: "Connects you with 6,000+ student peers across Engineering, Medical, Law, Management, Commerce & Arts.",
    },
    nextStep: "Join the official WhatsApp community hub to unlock weekly announcements.",
  },
  {
    initiativeId: "inspire-talk",
    roles: { undergraduate: 3, postgraduate: 3, professional: 3, founder: 3 },
    goals: { career: 3, leadership: 4, entrepreneurship: 3 },
    commitments: { flexible: 4, biweekly: 3 },
    reasonTemplates: {
      commitment: "Low-friction executive masterclasses that fit cleanly into a flexible schedule.",
    },
    nextStep: "Browse past executive InspireTalk sessions in the Community Gallery.",
  },
  {
    initiativeId: "interactup-international",
    roles: { undergraduate: 3, postgraduate: 4, professional: 3, founder: 3 },
    goals: { leadership: 4, networking: 4, "public-speaking": 3 },
    commitments: { biweekly: 3, flexible: 3, weekends: 3 },
    reasonTemplates: {
      goal: "Opens cross-border monthly summits and international youth dialogue cohorts.",
    },
    nextStep: "Watch monthly global meet announcements or explore Campus Chapter delegation tracks.",
  },
];

export function matchUserCircles(
  role: ProfileRole,
  goal: ImprovementGoal,
  commitment: CommitmentLevel
): CircleMatchResult[] {
  const scored: CircleMatchResult[] = [];

  for (const rule of MATCH_RULES) {
    const initiative = ECOSYSTEM_INITIATIVES.find((item) => item.id === rule.initiativeId);
    if (!initiative) continue;

    const roleScore = rule.roles[role] ?? 1;
    const goalScore = rule.goals[goal] ?? 1;
    const commitmentScore = rule.commitments[commitment] ?? 1;
    const total = roleScore + goalScore + commitmentScore;

    const whyItMatches: string[] = [];
    if (rule.reasonTemplates.role && roleScore >= 4) {
      whyItMatches.push(rule.reasonTemplates.role);
    }
    if (rule.reasonTemplates.goal && goalScore >= 4) {
      whyItMatches.push(rule.reasonTemplates.goal);
    }
    if (rule.reasonTemplates.commitment && commitmentScore >= 3) {
      whyItMatches.push(rule.reasonTemplates.commitment);
    }
    if (whyItMatches.length === 0) {
      whyItMatches.push(
        `Complements your ${goal.replace("-", " ")} focus with ${initiative.cadence.toLowerCase()} engagement.`
      );
    }

    scored.push({
      initiative,
      score: total,
      whyItMatches,
      nextStep: rule.nextStep,
    });
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}
