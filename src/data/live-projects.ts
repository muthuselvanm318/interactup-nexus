import type { LiveProjectTrack } from "@/types/interactup";

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: "mystery-audit",
    title: "Mystery Audits",
    badge: "Past & Active Pan-India Track",
    tagline: "Unannounced on-ground customer experience & service-quality evaluations",
    description:
      "Trained student and campus observers conduct structured, incognito branch and retail visits across Indian cities to evaluate service benchmarks, compliance, and customer touchpoints.",
    purpose:
      "Deliver objective, ground-truth customer journey evidence for brands while giving students real-world operational evaluation experience.",
    skills: ["Structured Observation", "Compliance Scoring", "Detail Reporting", "Field Ethics"],
    process: [
      "Briefing & digital audit checklist calibration",
      "Incognito on-ground branch or retail visit",
      "Timestamped evidence & rubric submission",
      "Quality verification & consolidated client readout",
    ],
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 Hubs"],
    relevantOpportunityHref: "/partners#corporate-enquiry",
    relevantOpportunityLabel: "Commission a Mystery Audit",
  },
  {
    id: "fixed-asset-audit",
    title: "Fixed Asset Audits",
    badge: "Pan-India Field Operations",
    tagline: "Physical asset verification, tagging & multi-location reconciliation",
    description:
      "Vetted student cohorts work under standardized audit SOPs to inspect, barcode/tag, photograph, and reconcile physical enterprise assets against fixed-asset registers.",
    purpose:
      "Accelerate multi-city physical verification cycles for distributed organizations while training commerce, management, and engineering students in audit rigor.",
    skills: ["Asset Reconciliation", "Register Accuracy", "SOP Discipline", "Data Hygiene"],
    process: [
      "Location roster & asset register orientation",
      "On-site physical tagging and condition check",
      "Exception logging for missing or damaged assets",
      "Final reconciliation pack signed off by coordinators",
    ],
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Hyderabad", "Chennai", "Regional Hubs"],
    relevantOpportunityHref: "/opportunities?category=Live+Projects",
    relevantOpportunityLabel: "View Audit Cohorts",
  },
  {
    id: "stock-audit",
    title: "Stock Audits",
    badge: "Inventory & Retail Verification",
    tagline: "Warehouse & retail physical inventory counts against ERP records",
    description:
      "On-ground inventory verification across retail outlets and regional warehouses—checking SKU counts, expiry/damage flags, and storage compliance.",
    purpose:
      "Provide scalable, cost-effective physical inventory verification across dispersed hubs while teaching supply-chain and audit execution fundamentals.",
    skills: ["Inventory Counting", "SKU Verification", "Variance Analysis", "Team Coordination"],
    process: [
      "SKU taxonomy & warehouse safety briefing",
      "Zone-by-zone physical count & sample checks",
      "Variance flag review with site supervisor",
      "Structured audit report delivery",
    ],
    cities: ["Pan-India Metro & Tier-2 Hubs"],
    relevantOpportunityHref: "/partners#corporate-enquiry",
    relevantOpportunityLabel: "Partner for Stock Audits",
  },
  {
    id: "market-research",
    title: "Market Research",
    badge: "Youth & Consumer Insights",
    tagline: "Primary field surveys, retail checks & Gen-Z sentiment research",
    description:
      "Multidisciplinary cohorts gather structured primary insights across 45+ campus networks and urban retail corridors through interviews, intercept surveys, and competitive shelf audits.",
    purpose:
      "Give brands authentic, unfiltered access to Indian youth and regional consumer sentiment beyond generic online panels.",
    skills: ["Primary Interviewing", "Survey Design", "Qualitative Synthesis", "Insight Decks"],
    process: [
      "Questionnaire design & demographic sampling plan",
      "Multi-campus & urban intercept data collection",
      "Validation checks & response cleaning",
      "Executive insight presentation & recommendations",
    ],
    cities: ["45+ Campus Networks Pan-India"],
    relevantOpportunityHref: "/partners#corporate-enquiry",
    relevantOpportunityLabel: "Launch Youth Research",
  },
  {
    id: "campus-activations",
    title: "Campus Activations",
    badge: "45+ Campus Reach",
    tagline: "High-energy product launches, sampling & youth awareness drives",
    description:
      "End-to-end campus activation campaigns executed through vetted student leaders—combining experiential booths, interactive challenges, and measurable student participation.",
    purpose:
      "Create memorable, peer-led brand engagement on college campuses rather than passive poster drops.",
    skills: ["Event Execution", "Campus Outreach", "Stakeholder Coordination", "Impact Metrics"],
    process: [
      "Campus clearance & activation format design",
      "Local student ambassador team mobilization",
      "On-campus live event & engagement capture",
      "Post-campaign reach & feedback report",
    ],
    cities: ["Delhi NCR", "Bengaluru", "Pune", "Mumbai", "Jaipur", "Pan-India Campuses"],
    relevantOpportunityHref: "/colleges#college-enquiry",
    relevantOpportunityLabel: "Host a Campus Activation",
  },
  {
    id: "corporate-collaborations",
    title: "Corporate Collaborations",
    badge: "Case Leagues & Talent Pipelines",
    tagline: "Custom national case competitions, hackathons & skill challenges",
    description:
      "Co-branded national challenges, case leagues, and experiential leadership sprints that connect companies directly with high-ownership student builders across disciplines.",
    purpose:
      "Help organizations test real problem statements, spot standout talent in action, and build authentic goodwill among ambitious youth.",
    skills: ["Problem Framing", "Competition Ops", "Jury Management", "Talent Evaluation"],
    process: [
      "Challenge brief & evaluation rubric co-creation",
      "National rollout across InteractUp ecosystem",
      "Mentor check-ins, shortlisting & live finale",
      "Top talent introductions & impact summary",
    ],
    cities: ["Online National + Hybrid Finales"],
    relevantOpportunityHref: "/partners#corporate-enquiry",
    relevantOpportunityLabel: "Co-Design a Challenge",
  },
];
