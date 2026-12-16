// Rules for the website's forms. The same checks run in the browser (to show a message under each field) and in
// the API routes (so nothing invalid gets in by skipping the page).

import { matchDial } from "./countryCodes";

export type FieldErrors = Record<string, string>;

/** A form value as trimmed text ("" when missing). */
export function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * A phone value as it is saved: "+91 9876543210" or "+971 501234567", or null if it is not a valid number.
 * The forms send "+<code> <number>". A value without a code is read as an Indian number (as the forms sent before
 * the country picker). Indian numbers must be 10-digit mobiles starting 6–9; other countries 6–14 digits.
 */
export function normalizePhone(value: unknown): string | null {
  const raw = text(value);
  if (!raw) return null;
  if (raw.startsWith("+")) {
    const digits = raw.slice(1).replace(/[\s\-().]/g, "");
    if (!/^\d+$/.test(digits)) return null;
    const dial = matchDial(digits);
    if (!dial) return null;
    let number = digits.slice(dial.length);
    if (dial !== "39") number = number.replace(/^0/, ""); // a leading 0 is dropped when calling from abroad (not in Italy)
    if (dial === "91") return /^[6-9]\d{9}$/.test(number) ? `+91 ${number}` : null;
    return /^\d{6,14}$/.test(number) && dial.length + number.length <= 15 ? `+${dial} ${number}` : null;
  }
  let phone = raw.replace(/[\s\-().]/g, "");
  if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
  else if (phone.length === 11 && phone.startsWith("0")) phone = phone.slice(1);
  return /^[6-9]\d{9}$/.test(phone) ? `+91 ${phone}` : null;
}

function checkName(value: unknown): string | null {
  const name = text(value);
  if (!name) return "Please enter your name.";
  if (name.length < 2) return "Name must be at least 2 characters.";
  if (name.length > 80) return "Name can be at most 80 characters.";
  if (!/^\p{L}[\p{L}\p{M} .'-]*$/u.test(name)) return "Name can only contain letters and spaces.";
  return null;
}

function checkEmail(value: unknown): string | null {
  const email = text(value);
  if (!email) return "Please enter your email address.";
  if (email.length > 100 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) {
    return "Enter a valid email address, like name@company.com.";
  }
  return null;
}

function checkPhone(value: unknown, required: boolean): string | null {
  const phone = text(value);
  if (!phone) return required ? "Please enter your phone number." : null;
  if (normalizePhone(phone)) return null;
  return phone.startsWith("+") && !phone.startsWith("+91")
    ? "Enter a valid phone number for the country chosen."
    : "Enter a valid 10-digit mobile number.";
}

function checkCompany(value: unknown, required: boolean): string | null {
  const company = text(value);
  if (!company) return required ? "Please enter your company name." : null;
  if (company.length < 2) return "Company name must be at least 2 characters.";
  if (company.length > 100) return "Company name can be at most 100 characters.";
  return null;
}

function checkMessage(value: unknown, required: boolean): string | null {
  const message = text(value);
  if (!message) return required ? "Please write a few words about what you need." : null;
  if (required && message.length < 10) return "Please write at least 10 characters.";
  if (message.length > 3000) return "Please keep it under 3,000 characters.";
  return null;
}

function checkLink(value: unknown, required: boolean, missing: string): string | null {
  const link = text(value);
  if (!link) return required ? missing : null;
  try {
    const url = new URL(link);
    if ((url.protocol === "https:" || url.protocol === "http:") && url.hostname.includes(".") && link.length <= 500) {
      return null;
    }
  } catch {
    // not a link; falls through to the message below
  }
  return "Enter a full link, starting with https://";
}

function checkChoice(value: unknown, missing: string): string | null {
  const choice = text(value);
  if (!choice) return missing;
  return choice.length > 100 ? "Please choose one of the options." : null;
}

function collect(checks: Record<string, string | null>): FieldErrors {
  const errors: FieldErrors = {};
  for (const [field, error] of Object.entries(checks)) if (error) errors[field] = error;
  return errors;
}

type Values = Record<string, unknown>;

/** Book a Strategy Call popup. */
export function validateStrategyCall(v: Values): FieldErrors {
  return collect({
    name: checkName(v.name),
    email: checkEmail(v.email),
    phone: checkPhone(v.phone, true),
    company: checkCompany(v.company, false),
    preferredTime: text(v.preferredTime).length > 100 ? "Please choose one of the time slots." : null,
  });
}

/** Contact page. */
export function validateContact(v: Values): FieldErrors {
  return collect({
    name: checkName(v.name),
    email: checkEmail(v.email),
    phone: checkPhone(v.phone, true),
    company: checkCompany(v.company, false),
    message: checkMessage(v.message, true),
  });
}

/** The city ad landing pages. */
export function validateLandingLead(v: Values): FieldErrors {
  return collect({
    name: checkName(v.name),
    email: checkEmail(v.email),
    phone: checkPhone(v.phone, true),
    budget: checkChoice(v.budget, "Please choose your monthly budget."),
    company: checkCompany(v.company, true),
    message: checkMessage(v.message, true),
  });
}

/** Careers page. */
export function validateCareers(v: Values): FieldErrors {
  return collect({
    name: checkName(v.name),
    email: checkEmail(v.email),
    phone: checkPhone(v.phone, false),
    role: text(v.role).length < 2 || text(v.role).length > 100 ? "Please enter the role you're applying for." : null,
    portfolio: checkLink(v.portfolio, false, ""),
    resume: checkLink(v.resume, true, "Please add a link to your resume."),
    message: checkMessage(v.message, false),
  });
}

/** Puts the cursor in the first field the browser shows as invalid (after React has drawn the messages). */
export function focusFirstError(form: HTMLFormElement) {
  requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}
