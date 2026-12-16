"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  COUNTRIES,
  DEFAULT_COUNTRY,
  POPULAR,
  countryByIso,
  countryForDial,
  matchDial,
} from "@/lib/countryCodes";

type Props = {
  /** id of the number box (its label points here). */
  id: string;
  /** Name the form reads: the full number, e.g. "+91 9876543210". */
  name: string;
  invalid?: boolean;
  describedBy?: string;
  required?: boolean;
  disabled?: boolean;
  wrapperClassName?: string;
  codeClassName?: string;
  inputClassName?: string;
};

// The picker itself is the browser's own list (easy on phones), laid invisibly over the small "+91 ▾" box.
const overlay = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  opacity: 0,
  cursor: "pointer",
  colorScheme: "dark",
  backgroundColor: "#111",
  color: "#fff",
} as const;

/**
 * A phone field with a country code picker (India by default). The number box keeps digits only: at most 10 for
 * India, 15 elsewhere. Typing or pasting a number that starts with "+code" switches the picker to that country.
 */
export default function PhoneInput({
  id,
  name,
  invalid = false,
  describedBy,
  required,
  disabled,
  wrapperClassName,
  codeClassName,
  inputClassName,
}: Props) {
  const [iso, setIso] = useState(DEFAULT_COUNTRY);
  const pickerRef = useRef<HTMLSelectElement>(null);
  const numberRef = useRef<HTMLInputElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);

  // Updates the value the form sends straight away, before the form's own change handler reads it.
  function send(number: string, countryIso: string) {
    hiddenRef.current!.value = number ? `+${countryByIso(countryIso).dial} ${number}` : "";
  }

  function onNumberChange(e: ChangeEvent<HTMLInputElement>) {
    const box = e.currentTarget;
    let countryIso = pickerRef.current!.value;
    let digits = box.value.replace(/\D/g, "");

    if (box.value.trim().startsWith("+")) {
      const dial = matchDial(digits);
      if (!dial && digits.length < 3) {
        box.value = `+${digits}`; // still typing the country code
        send(box.value, countryIso);
        return;
      }
      if (dial) {
        countryIso = countryForDial(dial, countryIso).iso;
        pickerRef.current!.value = countryIso;
        setIso(countryIso);
        digits = digits.slice(dial.length);
      }
    } else if (countryByIso(countryIso).dial === "91" && digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2); // pasted 91XXXXXXXXXX
    }

    const max = countryByIso(countryIso).dial === "91" ? (digits.startsWith("0") ? 11 : 10) : 15;
    box.value = digits.slice(0, max);
    send(box.value, countryIso);
  }

  function onCountryChange(e: ChangeEvent<HTMLSelectElement>) {
    setIso(e.currentTarget.value);
    send(numberRef.current!.value, e.currentTarget.value);
  }

  const option = (c: { iso: string; name: string; dial: string }, key: string) => (
    <option key={key} value={c.iso}>
      {c.name} (+{c.dial})
    </option>
  );

  return (
    <div className={wrapperClassName} style={{ display: "flex" }}>
      <div className={codeClassName} style={{ position: "relative", flex: "none", display: "flex", alignItems: "center", gap: 6 }}>
        <span aria-hidden="true">+{countryByIso(iso).dial}</span>
        <svg aria-hidden="true" width="10" height="7" viewBox="0 0 12 8" fill="none">
          <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <select
          ref={pickerRef}
          aria-label="Country code"
          defaultValue={DEFAULT_COUNTRY}
          onChange={onCountryChange}
          disabled={disabled}
          style={overlay}
        >
          <optgroup label="Popular">{POPULAR.map((c) => option(c, `p-${c.iso}`))}</optgroup>
          <optgroup label="All countries">{COUNTRIES.map((c) => option(c, c.iso))}</optgroup>
        </select>
      </div>
      <input
        ref={numberRef}
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required={required}
        disabled={disabled}
        onChange={onNumberChange}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={inputClassName}
        style={{ flex: 1, minWidth: 0 }}
      />
      {/* No value/defaultValue here: React would reset a hidden field's value every time the form redraws. */}
      <input ref={hiddenRef} type="hidden" name={name} />
    </div>
  );
}
