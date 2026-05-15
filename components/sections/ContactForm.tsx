"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactInput,
  contactIntents,
  intentLabels,
} from "@/lib/contact-schema";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const inputClass =
  "block w-full border border-line bg-paper px-4 py-3 font-body text-[15px] text-ink placeholder:text-mute focus:border-ink focus:outline-none focus:ring-1 focus:ring-ink";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      organisation: "",
      phone: "",
      intent: "other",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const body = (await res.json()) as { ok: boolean; error?: string };
      if (res.ok && body.ok) {
        setStatus({ kind: "success" });
        reset();
      } else {
        setStatus({
          kind: "error",
          message:
            body.error ??
            "Something went wrong. Please email or call directly.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message:
          "Couldn't reach the server. Please email or call directly — both listed on this page.",
      });
    }
  });

  if (status.kind === "success") {
    return (
      <div className="border border-line bg-paper-warm p-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
          Message received
        </p>
        <h3 className="mt-4 font-display text-[32px] font-light leading-tight text-ink">
          Thank you. We&rsquo;ll be in touch.
        </h3>
        <p className="mx-auto mt-4 max-w-md font-body text-[15px] leading-relaxed text-ink-soft">
          Both Rashmi and Shalini Ranjan receive every message. You can expect
          a response within five working days; press and CSR inquiries are
          typically faster.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-ink underline decoration-from-font underline-offset-4 hover:text-terracotta"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      {/* Honeypot — visually hidden, kept tabindex=-1 */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website (leave blank)</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <FormRow>
        <Field
          id="name"
          label="Your name"
          required
          error={errors.name?.message}
        >
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            placeholder="e.g., Priya Ranjan"
            {...register("name")}
          />
        </Field>

        <Field id="email" label="Email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            placeholder="you@institution.in"
            {...register("email")}
          />
        </Field>
      </FormRow>

      <FormRow>
        <Field
          id="organisation"
          label="Organisation (optional)"
          error={errors.organisation?.message}
        >
          <input
            id="organisation"
            type="text"
            autoComplete="organization"
            className={inputClass}
            placeholder="School · College · Company · NGO"
            {...register("organisation")}
          />
        </Field>

        <Field
          id="phone"
          label="Phone (optional)"
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            placeholder="+91 …"
            {...register("phone")}
          />
        </Field>
      </FormRow>

      <Field
        id="intent"
        label="What is this about?"
        required
        error={errors.intent?.message}
      >
        <select id="intent" className={inputClass} {...register("intent")}>
          {contactIntents.map((i) => (
            <option key={i} value={i}>
              {intentLabels[i]}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="message"
        label="Your message"
        required
        error={errors.message?.message}
        hint="A few sentences on context, timeline, and what you'd like to happen."
      >
        <textarea
          id="message"
          rows={6}
          className={cn(inputClass, "resize-y")}
          placeholder="What you have in mind, what your timeline looks like, and any constraints we should know about."
          {...register("message")}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? "Sending…" : "Send message"}
        </Button>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          We reply within 5 working days.
        </p>
      </div>

      {status.kind === "error" && (
        <div
          role="alert"
          aria-live="polite"
          className="border border-maroon/30 bg-maroon/5 p-5 font-body text-[14px] leading-relaxed text-maroon"
        >
          {status.message}
        </div>
      )}
    </form>
  );
}

function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 sm:grid-cols-2">{children}</div>;
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-terracotta">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-2 font-body text-[13px] text-mute">{hint}</p>
      )}
      {error && (
        <p
          role="alert"
          aria-live="polite"
          className="mt-2 font-body text-[13px] text-maroon"
        >
          {error}
        </p>
      )}
    </div>
  );
}
