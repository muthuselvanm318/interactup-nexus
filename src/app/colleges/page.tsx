import { CollegePartnershipForm } from "@/components/forms/CollegePartnershipForm";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { BookOpen, Briefcase, Building2, Compass, Globe, GraduationCap, Sparkles, Trophy } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College & University Partnerships",
  description:
    "Partner with InteractUp for official campus chapters, student-support R&D, competitions, campus live projects, internships, international delegation exposure, and New Delhi immersion programs.",
};

const CAMPUS_BENEFITS = [
  {
    title: "Official Campus Chapters",
    description:
      "Establish a recognized InteractUp chapter empowering student coordinators across every academic department.",
    icon: Building2,
  },
  {
    title: "Student Leadership & Development",
    description:
      "Structured communication, stage presence, peer teaching (Mind Nutrients), and leadership coaching.",
    icon: GraduationCap,
  },
  {
    title: "Campus Competitions",
    description:
      "Host debate arenas, Mock Press challenges, JAM tournaments, and case leagues tailored to your campus.",
    icon: Trophy,
  },
  {
    title: "Campus Live Projects",
    description:
      "Bring multi-city industry field assignments, research sprints, and brand evaluations directly to students.",
    icon: Briefcase,
  },
  {
    title: "Internship Pathways",
    description:
      "Curated career readiness, CV diagnostics, and internship visibility across Engineering, Law, Medical, Management, Commerce & Arts.",
    icon: Compass,
  },
  {
    title: "Research & Development (R&D)",
    description:
      "Collaborate on new student-support skill workflows and deploy tested pedagogical techniques on campus.",
    icon: BookOpen,
  },
  {
    title: "International Delegation Exposure",
    description:
      "Selected campus chapter members access InteractUp International monthly summits and cross-border dialogues.",
    icon: Globe,
  },
  {
    title: "Campus Immersion (New Delhi Edition)",
    description:
      "Multi-day experiential cohorts blending real-market challenges, AdMack, Business Pitch, leadership debriefs, and cultural immersion.",
    icon: Sparkles,
  },
];

export default function CollegesPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "For Colleges" }]} theme="dark" />
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              For Principals, Deans, TPOs &amp; Faculty Coordinators
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Launch an Official InteractUp Campus Chapter.
            </h1>
            <p className="text-base leading-relaxed text-muted-grey sm:text-lg">
              Designed for university management, training &amp; placement offices, and student
              affairs teams seeking measurable student confidence, applied industry projects, and
              national visibility.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Institutional Value Architecture
            </p>
            <h2 className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
              What Partner Campuses Unlock
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-ink-dark/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-dark">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-body">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* College Enquiry Form */}
      <section id="college-enquiry" className="border-t border-ink-dark/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-deep">
              Institutional Collaboration Request
            </span>
            <h2 className="text-editorial-h2 mt-2 font-extrabold text-ink-dark">
              Connect Your Campus With InteractUp
            </h2>
            <p className="mt-2 text-sm text-ink-body">
              Share your institution details and focus areas. Our team responds with chapter
              guidelines, immersion proposals, or live-project collaboration schedules.
            </p>
          </div>

          <div className="rounded-3xl border border-ink-dark/12 bg-soft-white p-6 sm:p-10">
            <CollegePartnershipForm />
          </div>
        </div>
      </section>
    </>
  );
}
