import { z } from "zod";

export const ENQUIRY_CATEGORIES = [
  "General Enquiry",
  "Student Membership",
  "College Partnership",
  "Corporate Collaboration",
  "Live Project",
  "Startup Collaboration",
  "Event Participation",
] as const;

export const generalContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name (min 2 characters).").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  category: z.enum(ENQUIRY_CATEGORIES),
  subject: z.string().trim().min(3, "Please add a short subject.").max(160),
  message: z.string().trim().min(15, "Please share a few details (at least 15 characters).").max(2500),
  website: z.string().max(0).optional(), // honeypot spam field
});

export const collegePartnershipSchema = z.object({
  institutionName: z.string().trim().min(3, "Enter your institution name.").max(180),
  contactPerson: z.string().trim().min(2, "Enter the contact person's name.").max(120),
  officialEmail: z.string().trim().email("Enter a valid official email address."),
  designation: z.string().trim().min(2, "Enter your designation (e.g., Principal, TPO, Faculty Lead).").max(120),
  location: z.string().trim().min(2, "Enter city and state.").max(120),
  institutionType: z.enum([
    "University",
    "Engineering / Tech Institute",
    "Management / B-School",
    "Law / Medical / Liberal Arts College",
    "Multidisciplinary Autonomous College",
    "Other Institution",
  ]),
  interests: z.array(z.string()).min(1, "Select at least one area of interest."),
  message: z.string().trim().min(15, "Share brief campus goals or cohort size.").max(2500),
  website: z.string().max(0).optional(),
});

export const corporatePartnershipSchema = z.object({
  companyName: z.string().trim().min(2, "Enter your company or brand name.").max(160),
  contactName: z.string().trim().min(2, "Enter your full name.").max(120),
  workEmail: z.string().trim().email("Enter a valid work email address."),
  industry: z.string().trim().min(2, "Enter your industry.").max(120),
  collaborationType: z.enum([
    "Mystery Audits",
    "Fixed Asset / Stock Audits",
    "Pan-India Market Research",
    "Campus Activation & Youth Outreach",
    "Corporate Competition / Case League",
    "Custom Live Project",
  ]),
  projectDescription: z.string().trim().min(15, "Describe your campaign or audit scope.").max(2500),
  expectedRequirements: z.string().trim().min(5, "Note target cities, timelines, or team needs.").max(1000),
  website: z.string().max(0).optional(),
});

export const startupIdeaSchema = z.object({
  founderName: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  startupIdea: z.string().trim().min(4, "Enter a working title or concise concept.").max(200),
  problemSolved: z.string().trim().min(15, "Explain the core problem being solved.").max(2000),
  industry: z.string().trim().min(2, "Enter sector / industry.").max(120),
  skillsRequired: z.string().trim().min(3, "List skills or co-founder roles you are looking for.").max(500),
  collaborationRequirements: z.string().trim().min(5, "Describe how InteractUp builders can collaborate.").max(1000),
  website: z.string().max(0).optional(),
});

export const linkedinPostSchema = z.object({
  achievementType: z.string().trim().min(2).max(120),
  achievement: z.string().trim().min(10, "Describe your achievement in at least 10 characters.").max(600),
  skills: z.string().trim().min(2, "Include 1 or more skills demonstrated.").max(300),
  tone: z.enum(["Executive & Crisp", "Reflective & Humble", "High-Energy Builder", "Analytical Story"]),
  lengthPreference: z.enum(["Concise", "Balanced", "Detailed"]).optional().default("Balanced"),
  focusHook: z.boolean().optional().default(false),
});
