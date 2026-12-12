"use client";

import { ENQUIRY_CATEGORIES, generalContactSchema } from "@/lib/validations";
import type { EnquiryCategory } from "@/types/interactup";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { EnquiryFallbackCard } from "./EnquiryFallbackCard";

type ContactValues = z.infer<typeof generalContactSchema>;

export function ContactEnquiryForm({
  initialCategory = "General Enquiry",
}: {
  initialCategory?: EnquiryCategory;
}) {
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
  } = useForm<ContactValues>({
    resolver: zodResolver(generalContactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      category: initialCategory,
      subject: "",
      message: "",
      website: "",
    },
  });

  const activeCategory = useWatch({ control, name: "category" });

  const onSubmit = async (values: ContactValues) => {
    setServerState({ status: "idle" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enquiryType: "general", ...values }),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setServerState({ status: "success", message: data.message });
        reset({ ...values, fullName: "", email: "", phone: "", subject: "", message: "" });
      } else if (data.configured === false) {
        setServerState({
          status: "fallback",
          message: data.error,
          summary: `[${values.category}] ${values.subject} — From ${values.fullName} (${values.email}${values.phone ? `, ${values.phone}` : ""}): ${values.message}`,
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
        message: "Network error while sending your message. Please try again.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {/* Category Pills */}
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-wider text-ink-dark">
          Enquiry Category *
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {ENQUIRY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setValue("category", cat, { shouldValidate: true })}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-navy bg-navy text-soft-white"
                    : "border-ink-dark/15 bg-soft-white text-ink-body hover:border-violet"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "contact-name-err" : undefined}
            {...register("fullName")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p id="contact-name-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-err" : undefined}
            {...register("email")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            {...register("phone")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-err" : undefined}
            {...register("subject")}
            className="mt-1.5 h-11 w-full rounded-xl border border-ink-dark/15 bg-soft-white px-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
          />
          {errors.subject && (
            <p id="contact-subject-err" className="mt-1 text-xs font-medium text-rose-700">
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-ink-dark">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-err" : undefined}
          {...register("message")}
          className="mt-1.5 w-full rounded-xl border border-ink-dark/15 bg-soft-white p-3.5 text-sm text-ink-dark focus:border-violet focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-err" className="mt-1 text-xs font-medium text-rose-700">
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
          whatsappSummary={serverState.summary || "InteractUp Enquiry"}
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
        {isSubmitting ? "Sending Message..." : "Send Enquiry"}
      </button>
    </form>
  );
}
