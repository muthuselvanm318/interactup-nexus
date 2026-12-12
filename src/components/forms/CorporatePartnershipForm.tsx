"use client";

import { corporatePartnershipSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { EnquiryFallbackCard } from "./EnquiryFallbackCard";

type CorporateFormValues = z.infer<typeof corporatePartnershipSchema>;

const COLLAB_TYPES = [
  "Mystery Audits",
  "Fixed Asset / Stock Audits",
  "Pan-India Market Research",
  "Campus Activation & Youth Outreach",
  "Corporate Competition / Case League",
  "Custom Live Project",
] as const;

export function CorporatePartnershipForm() {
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
  } = useForm<CorporateFormValues>({
    resolver: zodResolver(corporatePartnershipSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      workEmail: "",
      industry: "",
      collaborationType: "Mystery Audits",
      projectDescription: "",
      expectedRequirements: "",
      website: "",
    },
  });

  const onSubmit = async (values: CorporateFormValues) => {
    setServerState({ status: "idle" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enquiryType: "corporate", ...values }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setServerState({ status: "success", message: data.message });
        reset();
      } else if (data.configured === false) {
        setServerState({
          status: "fallback",
          message: data.error,
          summary: `Corporate Collaboration Enquiry from ${values.companyName} (${values.industry}) — ${values.contactName} (${values.workEmail}). Track: ${values.collaborationType}. Requirements: ${values.expectedRequirements}. Scope: ${values.projectDescription}`,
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
        message: "Network error while submitting enquiry. Please check your connection.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="corp-website">Website</label>
        <input id="corp-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="corp-company" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Company / Organization Name *
          </label>
          <input
            id="corp-company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? "corp-company-err" : undefined}
            {...register("companyName")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.companyName && (
            <p id="corp-company-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="corp-contact" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Contact Name *
          </label>
          <input
            id="corp-contact"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? "corp-contact-err" : undefined}
            {...register("contactName")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.contactName && (
            <p id="corp-contact-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.contactName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="corp-email" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Work Email *
          </label>
          <input
            id="corp-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? "corp-email-err" : undefined}
            {...register("workEmail")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.workEmail && (
            <p id="corp-email-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.workEmail.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="corp-industry" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Industry *
          </label>
          <input
            id="corp-industry"
            type="text"
            placeholder="e.g., Retail, FinTech, FMCG, EdTech"
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "corp-industry-err" : undefined}
            {...register("industry")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.industry && (
            <p id="corp-industry-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.industry.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="corp-type" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Collaboration Type *
        </label>
        <select
          id="corp-type"
          {...register("collaborationType")}
          className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        >
          {COLLAB_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="corp-desc" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Project Description *
        </label>
        <textarea
          id="corp-desc"
          rows={4}
          placeholder="Outline objectives, audit/research format, or competition goals..."
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? "corp-desc-err" : undefined}
          {...register("projectDescription")}
          className="mt-1.5 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        />
        {errors.projectDescription && (
          <p id="corp-desc-err" className="mt-1 text-xs font-medium text-rose-700">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="corp-req" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Expected Requirements (Cities, Volume, Timeline) *
        </label>
        <input
          id="corp-req"
          type="text"
          placeholder="e.g., 25 outlets across Mumbai & Bengaluru within 3 weeks"
          aria-invalid={Boolean(errors.expectedRequirements)}
          aria-describedby={errors.expectedRequirements ? "corp-req-err" : undefined}
          {...register("expectedRequirements")}
          className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        />
        {errors.expectedRequirements && (
          <p id="corp-req-err" className="mt-1 text-xs font-medium text-rose-700">
            {errors.expectedRequirements.message}
          </p>
        )}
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
          whatsappSummary={serverState.summary || "Corporate Collaboration Enquiry"}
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
        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-soft-white transition hover:bg-indigo disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-cyan" aria-hidden="true" />
        {isSubmitting ? "Submitting Brief..." : "Submit Corporate Collaboration Brief"}
      </button>
    </form>
  );
}
