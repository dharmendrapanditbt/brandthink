"use client";

import { Fragment, type PointerEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Same easing as the Book Call modal and the navbar menus.
const EASE = [0.16, 1, 0.3, 1] as const;

// The page transition's box wall covers a new page for about a second, so
// entrance animations start once it has lifted (same timing as the blog).
const AFTER_WALL = 1.1;

/** Moves a .spotlight card's glow to the pointer. */
function trackPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  card.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/* ─────────────────────────── Hero ─────────────────────────── */

export function ServiceHero({
  title,
  intro,
  image,
  highlights,
}: {
  title: string;
  intro: string;
  image: string;
  highlights: string[];
}) {
  const reduce = useReducedMotion();
  const words = title.split(" ");

  // Fades and lifts an element in, `step` beats after the wall lifts.
  const enter = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay: AFTER_WALL + step * 0.1 },
        };

  return (
    <section className="service-page relative overflow-hidden bg-dark-grey px-6 pb-20 pt-32 md:px-12 md:pt-36 lg:px-20 lg:pb-28">
      <div aria-hidden="true" className="hero-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[620px] w-[620px] rounded-full bg-bt-red/15 blur-[150px]"
      />

      <div className="relative">
        <motion.nav aria-label="Breadcrumb" {...enter(0)}>
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-light-grey">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>Services</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {title}
            </li>
          </ol>
        </motion.nav>

        <div className="mt-12 grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <motion.p
              className="mb-5 text-xs uppercase tracking-[0.3em] text-bt-red"
              {...enter(1)}
            >
              Our Services
            </motion.p>

            {/* Each word rises out of its own mask, one after another. */}
            <h1 className="bebas text-[clamp(3.25rem,7.5vw,7.25rem)] leading-[0.9] text-white">
              {words.map((word, index) => (
                <Fragment key={index}>
                  {index > 0 && " "}
                  <span className="-mb-[0.08em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.9,
                        ease: EASE,
                        delay: AFTER_WALL + 0.15 + index * 0.08,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                </Fragment>
              ))}
            </h1>

            <motion.p
              className="mt-8 max-w-xl text-lg leading-relaxed text-white/70"
              {...enter(4)}
            >
              {intro}
            </motion.p>

            <motion.ul
              className="mt-10 grid gap-x-10 gap-y-4 border-t border-grey-1 pt-8 sm:grid-cols-2"
              {...enter(5)}
            >
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-snug text-white/85">
                  <span aria-hidden="true" className="mt-[0.4em] h-1.5 w-1.5 shrink-0 bg-bt-red" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="relative lg:col-span-5">
            {/* The image wipes up from the bottom while easing out of a zoom. */}
            <motion.div
              className="relative aspect-[1390/1080] overflow-hidden border border-grey-1 bg-grey-2"
              initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.1, ease: EASE, delay: AFTER_WALL + 0.25 }}
            >
              <motion.img
                src={image}
                alt={title}
                width={1390}
                height={1080}
                fetchPriority="high"
                className="h-full w-full object-cover"
                initial={reduce ? false : { scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.6, ease: EASE, delay: AFTER_WALL + 0.25 }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-grey/50 via-transparent to-transparent"
              />
            </motion.div>

            {/* Viewfinder corners */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3"
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: AFTER_WALL + 0.9 }}
            >
              <span className="absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-bt-red" />
              <span className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-bt-red" />
              <span className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-bt-red" />
              <span className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-bt-red" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────── Sub-service grid ───────────────────── */

export function SubServiceGrid({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  const reduce = useReducedMotion();

  return (
    <div className="grid border-l border-t border-grey-1 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <motion.article
          key={item.title}
          onPointerMove={trackPointer}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE, delay: (index % 3) * 0.08 }}
          className="spotlight group relative flex flex-col border-b border-r border-grey-1 bg-dark-grey p-8 transition-colors duration-500 hover:bg-grey-2 lg:p-10"
        >
          {/* Red rule that draws across the top edge on hover */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-bt-red transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
          />

          <span aria-hidden="true" className="num-outline bebas mb-6 text-5xl leading-none lg:mb-10 lg:text-6xl">
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="mb-4 text-xl font-semibold leading-snug text-white sm:text-2xl">
            {item.title}
          </h3>

          <p className="text-[15px] leading-relaxed text-light-grey transition-colors duration-500 group-hover:text-white/75">
            {item.description}
          </p>
        </motion.article>
      ))}
    </div>
  );
}

/* ─────────────────────── Other services ────────────────────── */

export function OtherServices({
  services,
}: {
  services: { title: string; href: string; image: string; description: string }[];
}) {
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {services.map((service, index) => (
        <motion.div
          key={service.href}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE, delay: index * 0.08 }}
        >
          <Link
            href={service.href}
            className="group flex h-full flex-col border border-grey-1 bg-dark-grey transition-[border-color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-bt-red/60 focus-visible:border-bt-red focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.title}
                width={1390}
                height={1080}
                loading="lazy"
                className="h-full w-full object-cover grayscale-[70%] transition-[scale,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 lg:p-8">
              <h3 className="bebas mb-3 flex items-start justify-between gap-4 text-2xl leading-none text-white sm:text-3xl">
                <span>{service.title}</span>
                <ArrowUpRight
                  size={24}
                  aria-hidden="true"
                  className="shrink-0 text-light-grey transition-[translate,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-bt-red motion-reduce:transition-none"
                />
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-light-grey">
                {service.description}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
