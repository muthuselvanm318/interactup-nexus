import type { OpportunityItem } from "@/types/interactup";
import { SITE_CONFIG } from "./site-config";

export const OPPORTUNITIES_LIST: OpportunityItem[] = [
  {
    id: "fluency-batch-cohort",
    title: "Mrs. Shweta Shukla's 4-Person Fluency Coaching Batch",
    category: "Workshops",
    description:
      "Intensive small-group coaching strictly capped at 4 participants to eliminate stage fear through impromptu speaking, vocal projection, and live diagnostic feedback.",
    eligibility: "Open to students and early-career speakers across all disciplines",
    deadline: "Rolling Monday / Wednesday / Friday Slots",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Open",
    dataStatus: "Verified Pathway",
    location: "Online (Live Cohort)",
    applyUrl: SITE_CONFIG.verifiedForms.fluencySessions,
    applyLabel: "Apply via Official Form",
  },
  {
    id: "battle-of-nations-debate",
    title: "Weekend Debate & Battle of Nations Speaking Arena",
    category: "Debates",
    description:
      "Multi-role debate simulation combining Chairperson moderation, Defending Orator speeches, and 1-minute Rebuttal Crossfire rounds.",
    eligibility: "Open to all InteractUp community members",
    deadline: "Weekly Weekend Rounds",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Rolling Cohort",
    dataStatus: "Verified Pathway",
    location: "Online (Weekend Live Arena)",
    applyUrl: SITE_CONFIG.officialChannels.whatsappCommunity,
    applyLabel: "Join Weekend Arena",
  },
  {
    id: "mind-nutrients-invite",
    title: "Mind Nutrients — Peer Hard-Skills Teaching Circle",
    category: "Workshops",
    description:
      "Invite-only 6–7 member weekly mastery circle where participants research financial valuation, AI workflows, law, and strategy and teach peers in 10-minute briefs.",
    eligibility: "High-ownership students & analysts across all streams",
    deadline: "Rolling Invite Allocations",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Open",
    dataStatus: "Verified Pathway",
    location: "Online (Invite-Only Batch)",
    applyUrl: SITE_CONFIG.verifiedForms.mindNutrients,
    applyLabel: "Apply for Invite",
  },
  {
    id: "blueprint-syndicate-partners",
    title: "Blueprint Syndicate — Core Operations & Venture Builders",
    category: "Entrepreneurship",
    description:
      "Collaborate directly with core builders to prototype new business models, design growth experiments, and launch operational initiatives.",
    eligibility: "Students & young builders interested in product, ops, or growth",
    deadline: "Rolling Partner Intake",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Open",
    dataStatus: "Verified Pathway",
    location: "Hybrid / Remote",
    applyUrl: SITE_CONFIG.verifiedForms.blueprintSyndicate,
    applyLabel: "Apply to Syndicate",
  },
  {
    id: "connect-circle-mixers",
    title: "Connect Circle & City Chapter Networking Mixers",
    category: "Networking",
    description:
      "Judgment-free 10–12 person virtual wellness circles and city-level offline mixers (including Bangalore meetups) where peers build real friendships.",
    eligibility: "Students & working professionals seeking genuine peer support",
    deadline: "Bi-Weekly Cohorts",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Open",
    dataStatus: "Verified Pathway",
    location: "Online + City Chapters",
    applyUrl: SITE_CONFIG.verifiedForms.connectCircle,
    applyLabel: "Register for Connect Circle",
  },
  {
    id: "nexus-national-hackathon-showcase",
    title: "InteractUp NEXUS Digital Experience Challenge",
    category: "Competitions",
    description:
      "Sample national competition listing demonstrating how InteractUp showcases multi-round design, engineering, and strategy challenges with verified rubrics.",
    eligibility: "Undergraduate & postgraduate builders across India",
    deadline: "Sample Listing — Verify Next Cycle on Official Channels",
    expiresAt: "2027-06-30T23:59:59Z",
    status: "Demo Preview",
    dataStatus: "Demonstration Sample",
    location: "National (Online + Finale)",
    applyUrl: "/contact?category=Event+Participation",
    applyLabel: "Enquire About Active Contests",
  },
  {
    id: "pan-india-mystery-audit-cohort",
    title: "Pan-India Retail Mystery Audit & Field Operations Cohort",
    category: "Live Projects",
    description:
      "Representative live-project cohort briefing where trained student observers evaluate branch service quality and submit structured compliance reports.",
    eligibility: "Students across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata & Tier-2 hubs",
    deadline: "Project-Cycle Intake (Demonstration Schedule)",
    expiresAt: "2027-09-30T23:59:59Z",
    status: "Demo Preview",
    dataStatus: "Demonstration Sample",
    location: "Pan-India Multi-City",
    applyUrl: "/contact?category=Live+Project",
    applyLabel: "Express Live Project Interest",
  },
  {
    id: "campus-growth-internship-track",
    title: "Community Operations & Campus Strategy Internship Pathway",
    category: "Internships",
    description:
      "Sample internship track showing structured campus outreach, partner coordination, and analytics deliverables for multidisciplinary student leaders.",
    eligibility: "2nd–4th year undergraduates & MBA students",
    deadline: "Quarterly Cohort (Demonstration Sample)",
    expiresAt: "2027-08-15T23:59:59Z",
    status: "Demo Preview",
    dataStatus: "Demonstration Sample",
    location: "Remote / Campus Hybrid",
    applyUrl: "/contact?category=Student+Membership",
    applyLabel: "Request Active Internship Alerts",
  },
  {
    id: "theatre-collective-script-lab",
    title: "Theatre Collective — Script-Reading & Stage Voice Lab",
    category: "Workshops",
    description:
      "Weekend creative sessions for writers, aspiring actors, and communicators practicing vocal modulation, storytelling, and improv.",
    eligibility: "Beginners & experienced performers welcome",
    deadline: "Weekly Weekend Practice",
    expiresAt: "2027-12-31T23:59:59Z",
    status: "Open",
    dataStatus: "Verified Pathway",
    location: "Online",
    applyUrl: SITE_CONFIG.verifiedForms.theatreCollective,
    applyLabel: "Join Theatre Lab",
  },
];

export const REFERENCE_BUILD_MS = Date.parse("2026-12-12T00:00:00Z");

export function getActiveOpportunities(referenceMs: number = REFERENCE_BUILD_MS): OpportunityItem[] {
  return OPPORTUNITIES_LIST.filter((item) => Date.parse(item.expiresAt) >= referenceMs);
}
