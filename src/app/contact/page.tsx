import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SITE_CONFIG } from "@/data/site-config";
import { ENQUIRY_CATEGORIES } from "@/lib/validations";
import type { EnquiryCategory } from "@/types/interactup";
import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Reach InteractUp across 7 enquiry pathways: General Enquiry, Student Membership, College Partnership, Corporate Collaboration, Live Project, Startup Collaboration, and Event Participation.",
};

const CATEGORY_SET = new Set<string>(ENQUIRY_CATEGORIES);

async function ContactFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const candidate = sp?.category;
  const initialCategory =
    candidate && CATEGORY_SET.has(candidate)
      ? (candidate as EnquiryCategory)
      : "General Enquiry";
  return <ContactEnquiryForm initialCategory={initialCategory} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Contact" }]} theme="dark" />
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
              Contact &amp; Engagement System
            </span>
            <h1 className="text-editorial-hero font-extrabold">
              Start a Conversation With InteractUp.
            </h1>
            <p className="text-base text-muted-grey sm:text-lg">
              Select your enquiry category for validated server-side routing, or reach our
              verified official community channels directly.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-ink-dark/12 bg-white p-6 shadow-sm sm:p-10 lg:col-span-8">
            <Suspense fallback={<div className="text-sm text-ink-body">Loading enquiry form...</div>}>
              <ContactFormWithParams searchParams={searchParams} />
            </Suspense>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-white/10 bg-navy p-6 text-soft-white space-y-4">
              <h2 className="text-lg font-bold">Verified Direct Channels</h2>
              <p className="text-xs leading-relaxed text-muted-grey">
                These are the official public communication channels published on interactup.in.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={SITE_CONFIG.officialChannels.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-cyan/30 bg-cyan/10 p-3.5 text-xs font-semibold text-cyan transition hover:bg-cyan/20"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Direct ({SITE_CONFIG.officialChannels.phoneDisplay})
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.officialChannels.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 text-xs font-semibold text-soft-white transition hover:border-cyan"
                >
                  <span>Official WhatsApp Community</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.officialChannels.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 text-xs font-semibold text-soft-white transition hover:border-cyan"
                >
                  <span>LinkedIn Company Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.officialChannels.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 p-3.5 text-xs font-semibold text-soft-white transition hover:border-cyan"
                >
                  <span>Instagram (@interactup)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-ink-dark/10 bg-white p-6 space-y-2.5 text-xs text-ink-body">
              <div className="flex items-center gap-2 font-bold text-ink-dark">
                <ShieldCheck className="h-4 w-4 text-violet-deep" aria-hidden="true" />
                Honest Submission Handling
              </div>
              <p>
                All submissions undergo server-side Zod validation and spam protection. If live
                Supabase credentials are absent in a preview environment, the form transparently
                directs you to WhatsApp instead of simulating a fake confirmation.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
