"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/** Two-column list of bordered feature boxes that slide in one after another. */
export default function FeatureList({ items }: { items: string[] }) {
  const reduce = useReducedMotion();

  return (
    <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-4">
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={reduce ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE, delay: (index % 2) * 0.08 }}
          className="scan-hover group flex items-start gap-3 border border-grey-1 bg-grey-2 p-3.5 text-sm text-light-grey transition-colors duration-300 hover:border-bt-red/60 hover:text-white sm:p-4"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 text-bt-red transition-[translate] duration-300 group-hover:translate-x-1"
          >
            ▹
          </span>
          <span>{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}
