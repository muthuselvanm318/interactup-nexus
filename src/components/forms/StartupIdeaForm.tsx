"use client";

import { startupIdeaSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Lock, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { EnquiryFallbackCard } from "./EnquiryFallbackCard";

type StartupFormValues = z.infer<typeof startupIdeaSchema>;

export function StartupIdeaForm() {
  const [serverState, setServerState] = useState<{
    status: "idle" | "success" | "fallback" | "error";
    message?: string;
    summary?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StartupFormValues>({
    resolver: zodResolver(startupIdeaSchema),
    defaultValues: {
      founderName: "",
      email: "",
      startupIdea: "",
      problemSolved: "",
      industry: "",
      skillsRequired: "",
      collaborationRequirements: "",
      website: "",
    },
  });

  const onSubmit = async (values: StartupFormValues) => {
    setServerState({ status: "idle" });
    try {
      const res = await fetch("/api/startup-ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setServerState({ status: "success", message: data.message });
        reset();
      } else if (data.configured === false) {
        setServerState({
          status: "fallback",
          message: data.error,
          summary: `Private Startup Lab Intro from ${values.founderName} (${values.email}) — Sector: ${values.industry}. Looking for: ${values.skillsRequired}. (Reach out directly before sharing sensitive pitch details.)`,
        });
      } else {
        setServerState({
          status: "error",
          message: data.error || "Please review the fields and try again.",
        });
      }
    } catch {
      setServerState({
        status: "error",
        message: "Network error while submitting your concept.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="flex items-start gap-3 rounded-2xl border border-cyan/30 bg-navy p-4 text-xs text-soft-white">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
        <p className="text-muted-grey">
          <strong className="text-soft-white">Confidentiality Notice:</strong> Submitted startup
          ideas are stored strictly in a private database table (RLS-protected) for internal
          Startup Lab &amp; Blueprint Syndicate matching. They are{" "}
          <strong className="text-soft-white">never</strong> published or displayed publicly.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="startup-website">Website</label>
        <input id="startup-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="startup-name" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Your Name *
          </label>
          <input
            id="startup-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.founderName)}
            {...register("founderName")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.founderName && (
            <p className="mt-1 text-xs font-medium text-rose-700">{errors.founderName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="startup-email" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Email *
          </label>
          <input
            id="startup-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-rose-700">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="startup-idea" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Startup Idea / Concept Title *
          </label>
          <input
            id="startup-idea"
            type="text"
            aria-invalid={Boolean(errors.startupIdea)}
            {...register("startupIdea")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.startupIdea && (
            <p className="mt-1 text-xs font-medium text-rose-700">{errors.startupIdea.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="startup-industry" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Industry / Sector *
          </label>
          <input
            id="startup-industry"
            type="text"
            placeholder="e.g., HealthTech, Climate, B2B SaaS, D2C"
            aria-invalid={Boolean(errors.industry)}
            {...register("industry")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.industry && (
            <p className="mt-1 text-xs font-medium text-rose-700">{errors.industry.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="startup-problem" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Problem Being Solved *
        </label>
        <textarea
          id="startup-problem"
          rows={3}
          aria-invalid={Boolean(errors.problemSolved)}
          {...register("problemSolved")}
          className="mt-1.5 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        />
        {errors.problemSolved && (
          <p className="mt-1 text-xs font-medium text-rose-700">{errors.problemSolved.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="startup-skills" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Skills Required *
          </label>
          <input
            id="startup-skills"
            type="text"
            placeholder="e.g., Full-stack dev, GTM growth, legal compliance"
            aria-invalid={Boolean(errors.skillsRequired)}
            {...register("skillsRequired")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.skillsRequired && (
            <p className="mt-1 text-xs font-medium text-rose-700">{errors.skillsRequired.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="startup-collab" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Collaboration Requirements *
          </label>
          <input
            id="startup-collab"
            type="text"
            placeholder="e.g., Co-founder match, MVP feedback, pitch prep"
            aria-invalid={Boolean(errors.collaborationRequirements)}
            {...register("collaborationRequirements")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.collaborationRequirements && (
            <p className="mt-1 text-xs font-medium text-rose-700">
              {errors.collaborationRequirements.message}
            </p>
          )}
        </div>
      </div>

      {serverState.status === "success" && (
        <div role="status" className="flex items-start gap-2.5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <p>{serverState.message}</p>
        </div>
      )}

      {serverState.status === "fallback" && serverState.message && (
        <EnquiryFallbackCard
          error={serverState.message}
          whatsappSummary={serverState.summary || "Startup Lab Collaboration"}
        />
      )}

      {serverState.status === "error" && (
        <p role="alert" className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-medium text-rose-800">
          {serverState.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet px-6 py-3 text-sm font-semibold text-soft-white transition hover:bg-violet-deep disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {isSubmitting ? "Submitting Privately..." : "Submit Idea Privately"}
      </button>
    </form>
  );
}
