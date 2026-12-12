"use client";

import { collegePartnershipSchema } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { EnquiryFallbackCard } from "./EnquiryFallbackCard";

type CollegeFormValues = z.infer<typeof collegePartnershipSchema>;

const INTEREST_OPTIONS = [
  "Official Campus Chapter",
  "Leadership & Speaking Competitions",
  "Campus Live Projects",
  "Internship Pathways",
  "Student-Support R&D",
  "International Delegation Exposure",
  "Campus Immersion (e.g., New Delhi Edition)",
];

const INSTITUTION_TYPES = [
  "University",
  "Engineering / Tech Institute",
  "Management / B-School",
  "Law / Medical / Liberal Arts College",
  "Multidisciplinary Autonomous College",
  "Other Institution",
] as const;

export function CollegePartnershipForm() {
  const [serverState, setServerState] = useState<{
    status: "idle" | "success" | "fallback" | "error";
    message?: string;
    summary?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CollegeFormValues>({
    resolver: zodResolver(collegePartnershipSchema),
    defaultValues: {
      institutionName: "",
      contactPerson: "",
      officialEmail: "",
      designation: "",
      location: "",
      institutionType: "University",
      interests: ["Official Campus Chapter"],
      message: "",
      website: "",
    },
  });

  const selectedInterests = useWatch({ control, name: "interests" }) ?? [];

  const toggleInterest = (label: string) => {
    const exists = selectedInterests.includes(label);
    const updated = exists
      ? selectedInterests.filter((item) => item !== label)
      : [...selectedInterests, label];
    setValue("interests", updated, { shouldValidate: true });
  };

  const onSubmit = async (values: CollegeFormValues) => {
    setServerState({ status: "idle" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enquiryType: "college", ...values }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setServerState({ status: "success", message: data.message });
        reset();
      } else if (data.configured === false) {
        setServerState({
          status: "fallback",
          message: data.error,
          summary: `College Partnership Enquiry from ${values.institutionName} (${values.location}) — ${values.contactPerson}, ${values.designation} (${values.officialEmail}). Interests: ${values.interests.join(", ")}. Message: ${values.message}`,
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
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="college-website">Website</label>
        <input id="college-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="college-institution" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Institution Name *
          </label>
          <input
            id="college-institution"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.institutionName)}
            aria-describedby={errors.institutionName ? "college-institution-err" : undefined}
            {...register("institutionName")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.institutionName && (
            <p id="college-institution-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.institutionName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="college-type" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Institution Type *
          </label>
          <select
            id="college-type"
            {...register("institutionType")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          >
            {INSTITUTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="college-person" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Contact Person *
          </label>
          <input
            id="college-person"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.contactPerson)}
            aria-describedby={errors.contactPerson ? "college-person-err" : undefined}
            {...register("contactPerson")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.contactPerson && (
            <p id="college-person-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.contactPerson.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="college-designation" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Designation *
          </label>
          <input
            id="college-designation"
            type="text"
            autoComplete="organization-title"
            placeholder="e.g., Principal, TPO, Dean Student Affairs"
            aria-invalid={Boolean(errors.designation)}
            aria-describedby={errors.designation ? "college-designation-err" : undefined}
            {...register("designation")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.designation && (
            <p id="college-designation-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.designation.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="college-email" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Official Email *
          </label>
          <input
            id="college-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.officialEmail)}
            aria-describedby={errors.officialEmail ? "college-email-err" : undefined}
            {...register("officialEmail")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.officialEmail && (
            <p id="college-email-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.officialEmail.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="college-location" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            City &amp; State *
          </label>
          <input
            id="college-location"
            type="text"
            placeholder="e.g., Pune, Maharashtra"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "college-location-err" : undefined}
            {...register("location")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.location && (
            <p id="college-location-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.location.message}
            </p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-wider text-ink-dark">
          Areas of Interest *
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((item) => {
            const checked = selectedInterests.includes(item);
            return (
              <label
                key={item}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  checked
                    ? "border-navy bg-navy text-soft-white"
                    : "border-ink-dark/15 bg-soft-white text-ink-body hover:border-violet"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleInterest(item)}
                  className="sr-only"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
        {errors.interests && (
          <p className="mt-1 text-xs font-medium text-rose-700">{errors.interests.message}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="college-message" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Campus Goals &amp; Message *
        </label>
        <textarea
          id="college-message"
          rows={4}
          placeholder="Share student cohort details, preferred semester timeline, or chapter questions..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "college-message-err" : undefined}
          {...register("message")}
          className="mt-1.5 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p id="college-message-err" className="mt-1 text-xs font-medium text-rose-700">
            {errors.message.message}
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
          whatsappSummary={serverState.summary || "College Partnership Enquiry"}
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
        {isSubmitting ? "Submitting Enquiry..." : "Submit College Partnership Enquiry"}
      </button>
    </form>
  );
}
