"use client";

import { SITE_CONFIG } from "@/data/site-config";
import { useInView, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!inView || prefersReduced) {
      return;
    }

    let frame = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, prefersReduced, target]);

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold tracking-tight text-soft-white sm:text-4xl">
      {displayValue.toLocaleString("en-IN")}
      <span className="text-cyan">{suffix}</span>
    </span>
  );
}

export function ImpactCounters() {
  return (
    <section aria-labelledby="impact-heading" className="border-y border-white/10 bg-indigo py-14 text-soft-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan">
              Ecosystem Footprint
            </p>
            <h2 id="impact-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
              Reported Reach &amp; Program Scale
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy/60 px-3 py-1.5 text-xs text-muted-grey">
            <Info className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
            Membership &amp; campus figures reflect existing interactup.in claims pending formal audit
          </p>
        </div>

        <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.impactClaims.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-navy/70 p-6"
            >
              <div>
                <dt className="text-sm font-semibold text-soft-white/90">{stat.label}</dt>
                <dd className="mt-2">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mt-2 text-xs leading-relaxed text-muted-grey">{stat.detail}</p>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-muted-grey">
                {stat.requiresVerification ? "Claim on interactup.in • Verify pre-launch" : stat.verificationStatus}
              </p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
