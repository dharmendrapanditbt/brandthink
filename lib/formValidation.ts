// Rules for the website's forms. The same checks run in the browser (to show a message under each field) and in
// the API routes (so nothing invalid gets in by skipping the page).

export type FieldErrors = Record<string, string>;

/** A form value as trimmed text ("" when missing). */
export function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * What the phone box keeps while someone types or pastes: digits only, with an optional +91 or 0 in front, and at
 * most 10 digits of number. A pasted 91XXXXXXXXXX loses its 91.
 */
export function cleanPhoneInput(raw: string): string {
  let value = raw.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
  if (!value.startsWith("+") && value.length === 12 && value.startsWith("91")) value = value.slice(2);
  const max = value.startsWith("+") ? 13 : value.startsWith("0") ? 11 : 10;
  return value.slice(0, max);
}

/** The 10-digit Indian mobile number in a phone value (+91 or a leading 0 removed), or null if it is not one. */
export function normalizePhone(value: unknown): string | null {
  let phone = text(value).replace(/[\s\-().]/g, "");
  if (phone.startsWith("+91")) phone = phone.slice(3);
  else if (phone.length === 12 && phone.startsWith("91")) phone = phone.slice(2);
  else if (phone.length === 11 && phone.startsWith("0")) phone = phone.slice(1);
  return /^[6-9]\d{9}$/.test(phone) ? phone : null;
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
  if (!text(value)) return required ? "Please enter your phone number." : null;
  return normalizePhone(value) ? null : "Enter a valid 10-digit mobile number.";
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
