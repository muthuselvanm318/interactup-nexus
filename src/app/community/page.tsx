import { CommunityGalleryClient } from "@/components/interactive/CommunityGalleryClient";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { SITE_CONFIG } from "@/data/site-config";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Community & Experiences",
  description:
    "Explore authentic workshops, debate tournaments, InspireTalk sessions, offline city meetups, and verified social channels from the InteractUp community.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Community & Experiences" }]} theme="dark" />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-xs font-medium text-cyan">
                Official Community Archive
              </span>
              <h1 className="text-editorial-hero font-extrabold">
                Sessions, Debates &amp; Real City Meetups.
              </h1>
              <p className="text-base text-muted-grey sm:text-lg">
                Browse verified community posters and session highlights across InspireTalk,
                Battle of Nations, Turncoat rounds, CV clinics, and Bangalore mixers.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.officialChannels.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-soft-white hover:border-cyan"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.officialChannels.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-soft-white hover:border-cyan"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.officialChannels.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-violet px-4 py-2 text-xs font-semibold text-soft-white hover:bg-violet-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Join WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CommunityGalleryClient />
        </div>
      </section>
    </>
  );
}
