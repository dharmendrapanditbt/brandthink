"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AFTER_WALL, EASE } from "@/lib/motion";

/** Fades and lifts its content in, `step` beats after the page transition lifts. */
export function Enter({
  step = 0,
  className,
  children,
}: {
  step?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: AFTER_WALL + step * 0.1 }}
    >
      {children}
    </motion.div>
  );
}

/** Each word rises out of its own mask, one after another. */
export function RisingWords({ text, from = 0 }: { text: string; from?: number }) {
  const reduce = useReducedMotion();
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
        <motion.span
          className="inline-block"
          initial={reduce ? false : { y: "110%" }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.9,
            ease: EASE,
            delay: AFTER_WALL + 0.1 + (from + index) * 0.07,
          }}
        >
          {word}
        </motion.span>
      </span>
    </Fragment>
  ));
}

/** The hairline grid and red glow behind every page hero. */
export function HeroBackdrop() {
  return (
    <>
      <div aria-hidden="true" className="hero-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-56 h-[620px] w-[620px] rounded-full bg-bt-red/15 blur-[150px]"
      />
    </>
  );
}

/** The opening section shared by the inner pages. */
export default function PageHero({
  eyebrow,
  line1,
  highlight,
  subheading,
  intro,
  align = "left",
  aside,
}: {
  eyebrow: string;
  line1: string;
  highlight: string;
  subheading?: string;
  intro?: ReactNode;
  align?: "left" | "center";
  aside?: ReactNode;
}) {
  const centered = align === "center";

  return (
    <section className="relative overflow-hidden bg-dark-grey pb-14 pt-32 md:pb-20 md:pt-44">
      <HeroBackdrop />

      <div
        className={`relative mx-auto px-6 md:px-12 lg:px-20 ${
          aside ? "grid items-center gap-12 lg:grid-cols-[1.7fr_1fr]" : ""
        } ${centered ? "text-center" : ""}`}
      >
        <div>
          <Enter>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-bt-red">
              {eyebrow}
            </p>
          </Enter>

          <h1 className="bebas text-[clamp(2.75rem,7.5vw,5.75rem)] leading-[0.92] text-white max-sm:text-balance">
            <RisingWords text={line1} />{" "}
            <span className="block text-bt-red">
              <RisingWords text={highlight} from={line1.split(" ").length} />
            </span>
          </h1>

          {subheading && (
            <Enter step={4} className="mt-7">
              <p className="max-w-2xl text-lg font-semibold text-white sm:text-xl">
                {subheading}
              </p>
            </Enter>
          )}

          {intro && (
            <Enter
              step={5}
              className={`max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg ${
                subheading ? "mt-4" : "mt-7"
              } ${centered ? "mx-auto" : ""}`}
            >
              {intro}
            </Enter>
          )}
        </div>

        {aside && (
          <Enter step={6} className="hidden justify-center lg:flex">
            {aside}
          </Enter>
        )}
      </div>
    </section>
  );
}
