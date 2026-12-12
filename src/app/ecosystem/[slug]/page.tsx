import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { ECOSYSTEM_INITIATIVES, getInitiativeBySlug } from "@/data/ecosystem";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, CheckCircle2, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return ECOSYSTEM_INITIATIVES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) {
    return { title: "Initiative Not Found" };
  }
  return {
    title: `${initiative.name} — Ecosystem`,
    description: initiative.summary,
  };
}

export default async function EcosystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) {
    notFound();
  }

  const isExternalApply = initiative.applyUrl.startsWith("http");
  const related = ECOSYSTEM_INITIATIVES.filter(
    (item) => item.category === initiative.category && item.id !== initiative.id
  ).slice(0, 3);

  return (
    <>
      <section className="bg-navy bg-nexus-grid py-16 text-soft-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Ecosystem", href: "/ecosystem" },
              { label: initiative.name },
            ]}
            theme="dark"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold text-cyan">
                  {initiative.category}
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-soft-white">
                  {initiative.costLabel}
                </span>
              </div>

              <h1 className="text-editorial-hero font-extrabold">{initiative.name}</h1>
              <p className="text-lg leading-relaxed text-muted-grey">{initiative.description}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {isExternalApply ? (
                  <a
                    href={initiative.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white transition hover:bg-violet-deep"
                  >
                    {initiative.applyLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={initiative.applyUrl}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white transition hover:bg-violet-deep"
                  >
                    {initiative.applyLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}

                <Link
                  href="/ecosystem"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-soft-white transition hover:border-cyan"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All Ecosystems
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <Image
                  src={initiative.image}
                  alt={initiative.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-soft-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="rounded-3xl border border-ink-dark/10 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-ink-dark">What Happens Inside This Track</h2>
                <ul className="mt-5 space-y-3.5">
                  {initiative.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-ink-body">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-deep" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-ink-dark/10 bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-extrabold text-ink-dark">Member Outcomes</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {initiative.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="rounded-2xl border border-ink-dark/8 bg-soft-white p-4 text-sm font-medium text-ink-dark"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-ink-dark/10 bg-white p-6 shadow-sm space-y-5">
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-5 w-5 text-violet-deep" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink-body/70">
                      Intended Audience
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {initiative.audience.map((aud) => (
                        <li
                          key={aud}
                          className="rounded-lg bg-soft-white px-2.5 py-1 text-xs font-semibold text-ink-dark"
                        >
                          {aud}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-ink-dark/8 pt-4">
                  <Calendar className="mt-0.5 h-5 w-5 text-violet-deep" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-ink-body/70">
                      Schedule &amp; Cadence
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-ink-dark">{initiative.cadence}</p>
                  </div>
                </div>

                {initiative.internalRoute && (
                  <div className="border-t border-ink-dark/8 pt-4">
                    <Link
                      href={initiative.internalRoute}
                      className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs font-semibold text-soft-white hover:bg-indigo"
                    >
                      Open Related Experience
                      <ArrowRight className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-16 border-t border-ink-dark/10 pt-12">
              <h2 className="text-xl font-extrabold text-ink-dark">
                Related in {initiative.category}
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/ecosystem/${rel.slug}`}
                    className="rounded-2xl border border-ink-dark/10 bg-white p-5 transition hover:border-violet"
                  >
                    <span className="text-xs font-semibold text-violet-deep">{rel.shortTag}</span>
                    <h3 className="mt-1 text-base font-bold text-ink-dark">{rel.name}</h3>
                    <p className="mt-2 text-xs text-ink-body line-clamp-2">{rel.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
