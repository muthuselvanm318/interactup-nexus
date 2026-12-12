export type VerificationStatus = "verified_claim" | "needs_verification" | "demonstration";

export type EcosystemCategory =
  | "All"
  | "Public Speaking & Soft Skills"
  | "Career & Hard Skills"
  | "Live Execution & Startups"
  | "Community, Wellness & Global";

export interface EcosystemInitiative {
  id: string;
  slug: string;
  name: string;
  shortTag: string;
  category: Exclude<EcosystemCategory, "All">;
  audience: string[];
  cadence: string;
  costLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  outcomes: string[];
  image: string;
  applyUrl: string;
  applyLabel: string;
  internalRoute?: string;
}

export type OpportunityCategory =
  | "All"
  | "Competitions"
  | "Internships"
  | "Live Projects"
  | "Workshops"
  | "Debates"
  | "Networking"
  | "Entrepreneurship";

export interface OpportunityItem {
  id: string;
  title: string;
  category: Exclude<OpportunityCategory, "All">;
  description: string;
  eligibility: string;
  deadline: string;
  expiresAt: string; // ISO date used to guarantee expired opportunities never display as active
  status: "Open" | "Closing Soon" | "Rolling Cohort" | "Demo Preview";
  dataStatus: "Verified Pathway" | "Demonstration Sample";
  location: string;
  applyUrl: string;
  applyLabel: string;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  purpose: string;
  skills: string[];
  process: string[];
  cities: string[];
  relevantOpportunityHref: string;
  relevantOpportunityLabel: string;
}

export interface CommunityStory {
  id: string;
  title: string;
  category: "Leader Talks" | "Debates & Battles" | "Workshops & Meetups" | "Campus & Immersion";
  tag: string;
  description: string;
  image: string;
  sourceLabel: string;
}

export type ProfileRole =
  | "undergraduate"
  | "postgraduate"
  | "professional"
  | "founder"
  | "creative";

export type ImprovementGoal =
  | "public-speaking"
  | "career"
  | "networking"
  | "entrepreneurship"
  | "leadership"
  | "wellness"
  | "practical-skills";

export type CommitmentLevel = "weekly" | "biweekly" | "weekends" | "flexible";

export interface CircleMatchResult {
  initiative: EcosystemInitiative;
  score: number;
  whyItMatches: string[];
  nextStep: string;
}

export type EnquiryCategory =
  | "General Enquiry"
  | "Student Membership"
  | "College Partnership"
  | "Corporate Collaboration"
  | "Live Project"
  | "Startup Collaboration"
  | "Event Participation";
