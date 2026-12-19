"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

// Same easing as the Book Call modal, so the motion matches the rest of the site.
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

type AccordionItem = { title: string; description: string };

/**
 * One-open-at-a-time accordion (used for a service's FAQs). Collapsed rows
 * are only squeezed to zero height, so every answer stays in the HTML for
 * search engines.
 */
export default function ServiceAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-grey-1">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.title} className="group relative border-b border-grey-1">
            {/* The divider sweeps in from the left on hover and stays while
                the row is open, like the navbar's link underline. */}
            <span
              aria-hidden="true"
              className={`absolute -bottom-px left-0 h-px w-full origin-left bg-bt-red transition-transform duration-700 ${EASE} motion-reduce:transition-none ${
                isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}
            />

            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bt-red"
              >
                <span
                  className={`text-lg font-medium leading-snug transition-[color,translate] duration-500 ${EASE} motion-reduce:transition-none sm:text-xl ${
                    isOpen ? "text-white" : "text-white/80 group-hover:translate-x-2 group-hover:text-white"
                  }`}
                >
                  {item.title}
                </span>

                {/* Plus that turns into a cross while its answer is open */}
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 shrink-0 place-items-center border transition-[background-color,border-color] duration-500 ${EASE} motion-reduce:transition-none ${
                    isOpen
                      ? "border-bt-red bg-bt-red text-white"
                      : "border-grey-1 text-white group-hover:border-bt-red"
                  }`}
                >
                  <Plus
                    size={18}
                    className={`transition-[rotate] duration-500 ${EASE} motion-reduce:transition-none ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>

            {/* Animating grid rows 0fr <-> 1fr gives a smooth height
                transition to the content's natural height. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ${EASE} motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-3xl pb-8 text-base sm:pr-16 leading-relaxed text-light-grey transition-transform duration-500 ${EASE} motion-reduce:transition-none ${
                    isOpen ? "translate-y-0" : "-translate-y-3"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
