import type { EcosystemInitiative } from "@/types/interactup";
import { SITE_CONFIG } from "./site-config";

export const ECOSYSTEM_INITIATIVES: EcosystemInitiative[] = [
  {
    id: "student-community",
    slug: "student-community",
    name: "Student Community",
    shortTag: "Core Multidisciplinary Hub",
    category: "Community, Wellness & Global",
    audience: ["Undergraduate Students", "Postgraduate Students", "All Academic Streams"],
    cadence: "Continuous + Weekly Showcases",
    costLabel: "100% Free",
    summary:
      "The foundational national student network uniting Engineering, Medical, Law, Management, Commerce, and Arts learners.",
    description:
      "InteractUp's Core Student Community removes academic silos so students from every stream practice communication, enter national competitions, attend mock interviews, and collaborate on campus-to-corporate growth.",
    highlights: [
      "Open to students across Engineering, Medical, Law, Management, Commerce, and Arts",
      "Weekly student-led discussions, peer showcases, and open Q&A sessions",
      "Direct gateway to competitions, campus chapters, and live execution projects",
    ],
    outcomes: [
      "Cross-disciplinary peer network across 45+ campus communities",
      "Early exposure to national leadership committees and volunteering pathways",
    ],
    image: "/images/interactup/initiatives/core-community.jpg",
    applyUrl: SITE_CONFIG.officialChannels.whatsappCommunity,
    applyLabel: "Join Student Community",
    internalRoute: "/students",
  },
  {
    id: "public-speaking-debate",
    slug: "public-speaking-debate",
    name: "Public Speaking & Debate",
    shortTag: "Fluency & Stage Confidence",
    category: "Public Speaking & Soft Skills",
    audience: ["Students", "Beginners Overcoming Stage Fear", "Competitive Debaters"],
    cadence: "Mon / Wed / Fri + Weekends",
    costLabel: "Free Coaching",
    summary:
      "Small-batch fluency coaching, Just-A-Minute (JAM) clashes, Turncoat debates, and Mock Press arenas designed to eliminate stage fear.",
    description:
      "Combining Mrs. Shweta Shukla's structured 4-person coaching batches with weekend active showcases like JAM 2.0 and Battle of Nations, members build vocal projection, structured impromptu thinking, and calm stage presence.",
    highlights: [
      "Certified small-group fluency coaching strictly capped at 4 participants for personalized feedback",
      "Live weekend formats: Turncoat debates, JAM rounds, Mock Press, and Orator's Arena",
      "Instant pacing and filler-word practice via the 30-Second Speaker Booth",
    ],
    outcomes: [
      "Measurable reduction in stage anxiety and filler-word frequency",
      "Competitive readiness for national parliamentary and corporate debates",
    ],
    image: "/images/interactup/initiatives/fluency.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.fluencySessions,
    applyLabel: "Apply for Fluency Batches",
    internalRoute: "/speaker-booth",
  },
  {
    id: "career-development",
    slug: "career-development",
    name: "Career Development",
    shortTag: "Interviews, CVs & AI Skills",
    category: "Career & Hard Skills",
    audience: ["Final-Year Students", "Job Seekers", "Early-Career Professionals"],
    cadence: "Weekly Clinics & Challenges",
    costLabel: "Free Core Access",
    summary:
      "Structured CV diagnostics, mock interview clinics, business casing workshops, and practical AI workflow readiness.",
    description:
      "Built to bridge classroom theory and hiring realities, Career Development brings peer resume audits, structured problem-solving cases, internship alerts, and up-to-date AI workflow briefings.",
    highlights: [
      "One-on-one CV review clinics and HR interview simulations",
      "Case-study problem solving and consulting-style analytical breakdowns",
      "Curated internship, freelancing, and career readiness briefings",
    ],
    outcomes: [
      "Portfolio-ready resumes and stronger interview articulation",
      "Practical command of modern AI productivity and workplace workflows",
    ],
    image: "/images/interactup/initiatives/professionals.jpg",
    applyUrl: "/opportunities?category=Internships",
    applyLabel: "Explore Career Pathways",
    internalRoute: "/opportunities",
  },
  {
    id: "interactup-professionals",
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    shortTag: "Cross-Industry Network",
    category: "Career & Hard Skills",
    audience: ["Working Professionals", "MBA Cohorts", "Career Switchers"],
    cadence: "Monthly City Mixers & Online Circles",
    costLabel: "Free Network",
    summary:
      "Domain-specific circles and offline city meetups (including Bangalore mixers) for working professionals across Tech, Finance, Law, and Management.",
    description:
      "Where LinkedIn connections turn into genuine real-world allies. InteractUp Professionals hosts domain discussions, zero-ego referral exchanges, financial literacy/investment conversations, and offline city chapters.",
    highlights: [
      "Domain-focused peer circles across Engineering, Finance, Consulting, Law, and Healthcare",
      "Offline networking mixers such as the Bangalore Indiranagar Professionals Meetup",
      "Peer saving & investment discussions plus selective freelancing project leads",
    ],
    outcomes: [
      "Authentic cross-industry mentorship and warm career transitions",
      "Trusted city-level professional circles beyond transactional networking",
    ],
    image: "/images/interactup/initiatives/professionals.jpg",
    applyUrl: SITE_CONFIG.officialChannels.whatsappCommunity,
    applyLabel: "Join Professionals Circle",
    internalRoute: "/community",
  },
  {
    id: "live-projects",
    slug: "live-projects",
    name: "Live Projects",
    shortTag: "Pan-India Field Execution",
    category: "Live Execution & Startups",
    audience: ["Multidisciplinary Students", "Campus Leaders", "Corporate Partners"],
    cadence: "Project-Based Cohorts",
    costLabel: "Execution Track",
    summary:
      "Real corporate assignments executed across Indian cities—mystery audits, fixed asset verification, stock audits, and primary market research.",
    description:
      "Moving beyond textbook simulations, vetted InteractUp cohorts execute structured multi-city field audits, retail checks, campus activations, and youth research programs for organizations.",
    highlights: [
      "Mystery Audits, Fixed Asset Audits, and Warehouse Stock Audits",
      "Pan-India field market research and youth consumer insight sprints",
      "Structured campus activations and corporate challenge execution",
    ],
    outcomes: [
      "Verified real-world operational experience on student portfolios",
      "Reliable multi-city field coverage for partner enterprises",
    ],
    image: "/images/interactup/initiatives/live-projects.jpg",
    applyUrl: "/partners",
    applyLabel: "Explore Live Projects",
    internalRoute: "/partners",
  },
  {
    id: "mind-nutrients",
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    shortTag: "Invite-Only Hard-Skills Guild",
    category: "Career & Hard Skills",
    audience: ["High-Ownership Learners", "Analysts", "Aspiring Strategists"],
    cadence: "Weekly 1-Hour Peer Masterminds",
    costLabel: "Invite-Only (Free)",
    summary:
      "Close-knit cohorts of 6–7 builders teaching each other complex hard skills—financial valuations, AI systems, policy, and business strategy—in crisp 10-minute briefs.",
    description:
      "Instead of passive lectures, Mind Nutrients applies the Feynman principle: every participant independently researches an advanced topic each week and teaches it under a strict 10-minute clock.",
    highlights: [
      "Learn 6 complex frameworks in 60 minutes every week through peer teaching",
      "Topics span financial valuation, AI tools, market strategy, law, and tech systems",
      "Strict invite-only curation preserves high preparation standards",
    ],
    outcomes: [
      "Rapid synthesis and executive presentation speed under pressure",
      "Deep intellectual friendships with zero ego or hierarchy",
    ],
    image: "/images/interactup/initiatives/mind-nutrients.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.mindNutrients,
    applyLabel: "Apply for Invite Allocation",
  },
  {
    id: "inspire-talk",
    slug: "inspire-talk",
    name: "InspireTalk",
    shortTag: "Executive Speaker Series",
    category: "Career & Hard Skills",
    audience: ["Students", "Professionals", "Aspiring Leaders"],
    cadence: "Curated Live Sessions",
    costLabel: "Open Access",
    summary:
      "Candid leadership masterclasses featuring VPs, tech leads, HR heads, and consulting leaders sharing unfiltered career and execution playbooks.",
    description:
      "InspireTalk brings seasoned industry leaders directly into interactive dialogue with InteractUp members—covering consulting case rigor, product scaling, recruitment psychology, and leadership mindset.",
    highlights: [
      "Past speaker sessions featured leaders from Bain & Company, Paytm, Volvo India, and CA/CFA circles",
      "Interactive AMA format prioritizing practical operational takeaways over generic motivation",
      "Live Q&A access for student and professional cohorts",
    ],
    outcomes: [
      "Direct exposure to executive decision-making frameworks",
      "Clearer benchmarks for corporate and entrepreneurial readiness",
    ],
    image: "/images/interactup/initiatives/inspire-talk.jpg",
    applyUrl: "/community",
    applyLabel: "View Past Leader Talks",
    internalRoute: "/community",
  },
  {
    id: "theatre-collective",
    slug: "theatre-collective",
    name: "Theatre Collective",
    shortTag: "Stage Expression & Storytelling",
    category: "Public Speaking & Soft Skills",
    audience: ["Actors", "Writers", "Storytellers", "Beginners"],
    cadence: "Weekend Practice",
    costLabel: "100% Free",
    summary:
      "Expressive stage acting, script-reading, improv storytelling, and emotional vocal projection—welcoming total beginners.",
    description:
      "Also known as the Weirdo Theatre Collective on InteractUp, this creative arm helps writers, performers, and shy speakers unlock expressive body language, timing, and narrative presence.",
    highlights: [
      "Live virtual script-reading rounds and character improvisation",
      "Voice modulation, pause control, and physical stage presence drills",
      "Original community writing and creative showcase opportunities",
    ],
    outcomes: [
      "Natural charisma and emotional range in any speaking room",
      "Supportive creative circle for original scripts and performance",
    ],
    image: "/images/interactup/initiatives/theatre-group.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.theatreCollective,
    applyLabel: "Join Theatre Collective",
  },
  {
    id: "linkedin-personal-branding",
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    shortTag: "Visibility & Portfolio Growth",
    category: "Career & Hard Skills",
    audience: ["Students", "Creators", "Professionals", "Founders"],
    cadence: "Lifetime Mastermind Access",
    costLabel: "Paid Track (₹2,500) + Free AI Tool",
    summary:
      "Structured LinkedIn profile audits, organic reach strategies, content frameworks, and mutual-support mastermind circles.",
    description:
      "Built for members ready to document their growth credibly online. Includes profile architecture reviews, weekly writing prompts, and our interactive AI LinkedIn Portfolio Builder for instant post drafting.",
    highlights: [
      "Detailed LinkedIn profile header, headline, and featured-section audits",
      "Ego-free mutual amplification and structured content storytelling",
      "Includes free access to the interactive LinkedIn Portfolio Builder tool on this platform",
    ],
    outcomes: [
      "Consistent professional visibility with recruiters, founders, and peers",
      "Clear narrative positioning around real projects and skills",
    ],
    image: "/images/interactup/initiatives/linkedin-branding.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.linkedinMastermind,
    applyLabel: "Explore Branding Program",
    internalRoute: "/linkedin-builder",
  },
  {
    id: "blueprint-syndicate",
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    shortTag: "Venture & Project Architecture",
    category: "Live Execution & Startups",
    audience: ["Student Builders", "Product Thinkers", "Operations Leads"],
    cadence: "Execution Sprints",
    costLabel: "Free Partner Program",
    summary:
      "Collaborative innovation syndicate where builders design business models, structure new community ventures, and lead execution end-to-end.",
    description:
      "Blueprint Syndicate turns strategic thinkers into operational partners. Members co-design initiatives, validate market hypotheses, build launch playbooks, and take ownership of real outcomes.",
    highlights: [
      "Hands-on ownership across project design, operations, and growth marketing",
      "Structured business-model prototyping and live community testing",
      "Direct pathway to core leadership responsibilities",
    ],
    outcomes: [
      "Tangible zero-to-one launch experience before graduation",
      "Executive leadership portfolio backed by real operational delivery",
    ],
    image: "/images/interactup/initiatives/blueprint-syndicate.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.blueprintSyndicate,
    applyLabel: "Apply to Blueprint Syndicate",
    internalRoute: "/innovation",
  },
  {
    id: "startup-group",
    slug: "startup-group",
    name: "Startup Group",
    shortTag: "Founder Launchpad & Pitching",
    category: "Live Execution & Startups",
    audience: ["Early-Stage Founders", "Aspiring Entrepreneurs", "Tech & Ops Co-Founders"],
    cadence: "Weekly Founder Check-Ins",
    costLabel: "100% Free",
    summary:
      "Weekly accountability check-ins, MVP testing grounds, co-founder discovery, and venture pitching readiness for student and young founders.",
    description:
      "No empty business-card swapping—the Startup Group focuses on shipping MVPs, debugging go-to-market bottlenecks, matching complementary co-founders, and preparing decks for pitch arenas and funding expos.",
    highlights: [
      "Weekly founder standups to unblock product and distribution challenges",
      "Cross-stream co-founder discovery across tech, design, law, finance, and growth",
      "Safe weekend pitch showcases and venture summit exposure",
    ],
    outcomes: [
      "Faster MVP validation with real community feedback",
      "Stronger investor-ready narrative and co-founder alignment",
    ],
    image: "/images/interactup/initiatives/startup-group.jpg",
    applyUrl: "/innovation",
    applyLabel: "Enter Startup Lab",
    internalRoute: "/innovation",
  },
  {
    id: "connect-circle",
    slug: "connect-circle",
    name: "Connect Circle",
    shortTag: "Mental Wellness & True Friendships",
    category: "Community, Wellness & Global",
    audience: ["Students", "Remote Professionals", "Anyone Seeking Authentic Peers"],
    cadence: "Bi-Weekly Circles + Meetups",
    costLabel: "100% Free",
    summary:
      "Curated 10–12 person peer circles where strangers become genuine friends—supporting mental wellness, belonging, and stress relief.",
    description:
      "Ambition can feel isolating. Connect Circle creates warm, judgment-free virtual and offline spaces where members share life bottlenecks, celebrate small wins, and build lasting human bonds.",
    highlights: [
      "Small curated cohorts of 10–12 peers for meaningful conversation",
      "Judgment-free mental wellness check-ins and supportive accountability",
      "Offline city chapter hangouts and zero-agenda community mixers",
    ],
    outcomes: [
      "Reduced isolation and stronger emotional resilience",
      "Lifelong friendships across campuses and cities",
    ],
    image: "/images/interactup/initiatives/connect-circle.jpg",
    applyUrl: SITE_CONFIG.verifiedForms.connectCircle,
    applyLabel: "Register for Connect Circle",
  },
  {
    id: "interactup-international",
    slug: "interactup-international",
    name: "InteractUp International",
    shortTag: "Global Youth Summits",
    category: "Community, Wellness & Global",
    audience: ["Campus Delegates", "Global Youth Leaders", "Cross-Border Collaborators"],
    cadence: "Monthly Global Meets",
    costLabel: "Open + Campus Delegations",
    summary:
      "Monthly international youth conferences uniting delegates across countries for cross-border dialogue, global summits, and international exposure.",
    description:
      "InteractUp International extends community dialogue beyond national borders—convening global youth cohorts online every month and opening international delegation pathways for official campus chapters.",
    highlights: [
      "Monthly cross-time-zone speaking and global leadership roundtables",
      "International delegation opportunities for partner college students",
      "Global testing ground for cross-cultural ideas and youth initiatives",
    ],
    outcomes: [
      "Global perspective, cross-cultural fluency, and international peer contacts",
      "Delegation experience on a global stage",
    ],
    image: "/images/interactup/initiatives/interactup-international.jpg",
    applyUrl: SITE_CONFIG.officialChannels.whatsappCommunity,
    applyLabel: "Join Global Meets",
  },
  {
    id: "interactup-social",
    slug: "interactup-social",
    name: "InteractUp Social",
    shortTag: "Grassroots Civic Impact",
    category: "Community, Wellness & Global",
    audience: ["Student Volunteers", "Campus Chapters", "Civic Changemakers"],
    cadence: "Monthly Impact Drives",
    costLabel: "100% Free",
    summary:
      "Grassroots community service, school education outreach, donation drives, and youth civic welfare initiatives.",
    description:
      "Leadership means nothing without empathy. InteractUp Social channels student energy into tangible community care across schools and local neighborhoods while developing ground-level organizing skills.",
    highlights: [
      "School mentorship, educational resource drives, and local civic campaigns",
      "Mental health awareness and community support workshops",
      "Volunteer coordination opportunities with campus chapters",
    ],
    outcomes: [
      "Measurable local impact paired with empathetic leadership",
      "Hands-on civic project coordination experience",
    ],
    image: "/images/interactup/initiatives/interactup-social.jpg",
    applyUrl: "/contact?category=Student+Membership",
    applyLabel: "Volunteer With Social",
    internalRoute: "/contact",
  },
];

export function getInitiativeBySlug(slug: string): EcosystemInitiative | undefined {
  return ECOSYSTEM_INITIATIVES.find((item) => item.slug === slug);
}
