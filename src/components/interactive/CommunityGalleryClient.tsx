"use client";

import { COMMUNITY_STORIES } from "@/data/community";
import type { CommunityStory } from "@/types/interactup";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const CATEGORIES = [
  "All",
  "Leader Talks",
  "Debates & Battles",
  "Workshops & Meetups",
  "Campus & Immersion",
] as const;

export function CommunityGalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeStory, setActiveStory] = useState<CommunityStory | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return COMMUNITY_STORIES;
    return COMMUNITY_STORIES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeStory && !dialog.open) dialog.showModal();
    else if (!activeStory && dialog.open) dialog.close();
  }, [activeStory]);

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Community gallery categories" className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "border-navy bg-navy text-soft-white"
                  : "border-ink-dark/15 bg-white text-ink-body hover:border-violet hover:text-ink-dark"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((story) => (
          <article
            key={story.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-ink-dark/10 bg-white shadow-sm transition hover:border-violet/45 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
              <Image
                src={story.image}
                alt={story.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => setActiveStory(story)}
                aria-label={`Inspect ${story.title}`}
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy/80 text-soft-white backdrop-blur-sm transition hover:bg-violet"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <span className="inline-flex rounded-full bg-soft-white px-2.5 py-0.5 text-[11px] font-semibold text-violet-deep">
                  {story.tag}
                </span>
                <h2 className="mt-2.5 text-base font-bold text-ink-dark">{story.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-body">{story.description}</p>
              </div>
              <p className="mt-4 border-t border-ink-dark/8 pt-3 font-mono text-[11px] text-ink-body/70">
                {story.sourceLabel}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-modal-title"
        onClose={() => setActiveStory(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveStory(null);
        }}
        className="m-auto w-[min(94vw,48rem)] rounded-3xl border border-white/15 bg-navy p-0 text-soft-white shadow-2xl backdrop:bg-navy/85 backdrop:backdrop-blur-sm"
      >
        {activeStory && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-cyan">{activeStory.tag}</span>
                <h2 id="gallery-modal-title" className="mt-1 text-xl font-bold">
                  {activeStory.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close media preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-muted-grey hover:text-soft-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-indigo">
              <Image
                src={activeStory.image}
                alt={activeStory.title}
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-muted-grey">{activeStory.description}</p>
          </div>
        )}
      </dialog>
    </div>
  );
}
