import { SITE_CONFIG } from "@/data/site-config";
import { AlertCircle, ArrowUpRight, MessageCircle } from "lucide-react";

export function EnquiryFallbackCard({
  error,
  whatsappSummary,
}: {
  error: string;
  whatsappSummary: string;
}) {
  const prefilledWhatsApp = `${SITE_CONFIG.officialChannels.whatsappDirect}?text=${encodeURIComponent(
    whatsappSummary
  )}`;

  return (
    <div
      role="alert"
      className="rounded-2xl border border-amber-400/50 bg-amber-50 p-5 text-amber-950 space-y-3"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div className="space-y-1 text-xs sm:text-sm">
          <p className="font-bold">Direct Database Storage Is Not Connected Here</p>
          <p className="text-amber-900">{error}</p>
          <p className="text-amber-900">
            Your submission was <strong>not</strong> silently discarded or faked. Please connect
            directly through InteractUp&apos;s verified official channels below:
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 pl-8">
        <a
          href={prefilledWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-navy px-4 py-2 text-xs font-semibold text-soft-white hover:bg-indigo"
        >
          <MessageCircle className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
          Send via Official WhatsApp ({SITE_CONFIG.officialChannels.phoneDisplay})
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href={SITE_CONFIG.officialChannels.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-amber-800/30 bg-white px-3.5 py-2 text-xs font-semibold text-ink-dark hover:border-navy"
        >
          Official LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
