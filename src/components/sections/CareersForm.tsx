"use client";

import { useState, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import content from "@/content/careersForm.json";
import HoverFlipText from "@/components/ui/HoverFlipText";
import FieldError, { fieldClass, phoneCodeClass } from "@/components/ui/FieldError";
import PhoneInput from "@/components/ui/PhoneInput";
import {
  focusFirstError,
  text,
  validateCareers,
  type FieldErrors,
} from "@/lib/formValidation";

const { fields, fullWidthFields, resumeLabel, resumeHint, messageLabel, submitLabel } =
  content;

type Status = "idle" | "sending" | "sent" | "error";

function readForm(form: HTMLFormElement) {
  const data = new FormData(form);
  return {
    name: text(data.get("name")),
    email: text(data.get("email")),
    phone: text(data.get("phone")),
    role: text(data.get("role")),
    portfolio: text(data.get("portfolio")),
    resume: text(data.get("resume")),
    message: text(data.get("message")),
  };
}

export default function CareersForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  // Messages update as people type only after they have tried to send once.
  const [tried, setTried] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = readForm(form);
    const found = validateCareers(values);
    setTried(true);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(form);
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Failed");
      router.push("/thank-you/");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={(e) => {
        if (tried) setErrors(validateCareers(readForm(e.currentTarget)));
      }}
      noValidate
      className="border border-grey-1 bg-grey-2 p-8 md:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={
              fullWidthFields.includes(field.name) ? "sm:col-span-2" : ""
            }
          >
            <label
              htmlFor={field.name}
              className="mb-2 block text-xs uppercase tracking-[0.2em] text-light-grey"
            >
              {field.label}
              {field.required && (
                <span className="text-bt-red"> *</span>
              )}
            </label>

            {field.type === "tel" ? (
              <PhoneInput
                id={field.name}
                name={field.name}
                required={field.required}
                invalid={!!errors[field.name]}
                describedBy={errors[field.name] ? `${field.name}-error` : undefined}
                codeClassName={phoneCodeClass(!!errors[field.name])}
                inputClassName={fieldClass(!!errors[field.name])}
              />
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required}
                aria-invalid={!!errors[field.name]}
                aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                className={fieldClass(!!errors[field.name])}
              />
            )}
            <FieldError id={`${field.name}-error`} message={errors[field.name]} />
          </div>
        ))}
      </div>

      <div className="mt-6">
        <label
          htmlFor="resume"
          className="mb-2 block text-xs uppercase tracking-[0.2em] text-light-grey"
        >
          {resumeLabel}
          <span className="text-bt-red"> *</span>
        </label>

        <input
          id="resume"
          name="resume"
          type="url"
          placeholder="https://drive.google.com/..."
          required
          aria-invalid={!!errors.resume}
          aria-describedby={errors.resume ? "resume-error" : undefined}
          className={fieldClass(!!errors.resume)}
        />
        <FieldError id="resume-error" message={errors.resume} />

        <p className="mt-2 text-xs text-light-grey">{resumeHint}</p>
      </div>

      <div className="mt-6">
        <label
          htmlFor="message"
          className="mb-2 block text-xs uppercase tracking-[0.2em] text-light-grey"
        >
          {messageLabel}
        </label>

        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldClass(!!errors.message)} resize-none`}
        />
        <FieldError id="message-error" message={errors.message} />
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-bt-red">
          Something went wrong submitting your application. Please try
          again or email us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-brand mt-8 w-full bg-bt-red text-white disabled:opacity-60 sm:w-auto"
      >
        <HoverFlipText text={status === "sending" ? "Submitting…" : submitLabel} />
      </button>
    </form>
  );
}
