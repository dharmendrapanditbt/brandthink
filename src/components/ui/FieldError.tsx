// Text is 16px on touch screens because iPhones zoom the page in when a smaller field is tapped.

/** Classes for a main-site form input; its border turns red when the field has an error. */
export function fieldClass(invalid: boolean) {
  return `w-full border ${invalid ? "border-bt-red" : "border-grey-1"} bg-dark-grey px-4 py-3 text-base text-white pointer-fine:text-sm outline-none transition-[border-color,box-shadow] duration-300 focus:border-bt-red focus:shadow-[0_0_0_3px_rgba(232,0,14,0.18)]`;
}

/** Classes for the country code box beside a main-site phone input. */
export function phoneCodeClass(invalid: boolean) {
  return `border border-r-0 ${invalid ? "border-bt-red" : "border-grey-1"} bg-dark-grey px-3 text-base text-white pointer-fine:text-sm transition-colors focus-within:border-bt-red`;
}

/** The message shown under a form field that needs fixing. */
export default function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs text-bt-red">
      {message}
    </p>
  );
}
