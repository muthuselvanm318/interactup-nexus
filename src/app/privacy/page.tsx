import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How InteractUp handles enquiry submissions, private startup concepts, and browser-only Speaker Booth audio.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-soft-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} theme="light" />
        <h1 className="text-3xl font-extrabold text-ink-dark sm:text-4xl">Privacy Policy</h1>
        <p className="text-sm text-ink-body">Last updated: December 2026</p>

        <div className="space-y-6 rounded-3xl border border-ink-dark/10 bg-white p-6 text-sm leading-relaxed text-ink-body sm:p-8">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">1. 30-Second Speaker Booth Audio</h2>
            <p>
              Microphone audio recorded inside the 30-Second Speaker Booth stays strictly inside
              your browser session using local Web Audio and MediaRecorder APIs. Recordings are
              never uploaded, persisted, or shared with external servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">2. Contact &amp; Partnership Enquiries</h2>
            <p>
              When Supabase storage is configured, details submitted through Contact, College
              Partnership, and Corporate Collaboration forms are stored securely in a private
              Row-Level-Security (RLS) protected database table solely for coordination follow-up.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">3. Startup &amp; Innovation Lab Ideas</h2>
            <p>
              Startup concepts submitted through the Innovation Lab form are kept confidential for
              internal mentorship and co-founder matching and are never exposed publicly.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-ink-dark">4. AI LinkedIn Portfolio Builder</h2>
            <p>
              When OpenAI integration is active on the server, your prompt inputs are transmitted
              server-side to generate draft text without exposing credentials to the browser. No
              long-term user accounts are required.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
