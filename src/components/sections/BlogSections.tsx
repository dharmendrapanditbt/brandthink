"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import Reveal from "@/components/ui/Reveal";
import DecryptText from "@/components/ui/DecryptText";
import CaseStudiesCTA from "@/components/sections/CaseStudiesCTA";
import BlogCard, { CategoryChip, type BlogCardPost } from "@/components/sections/BlogCard";
import { getLenisInstance } from "@/lib/lenis";

// Same easing as the Book Call modal and the navbar menus.
const EASE = [0.16, 1, 0.3, 1] as const;

type Category = { label: string; color: string; slug: string };

/* ─────────────────────────── Hero ─────────────────────────── */

export function BlogHero({
  eyebrow,
  heading,
  intro,
}: {
  eyebrow: string;
  heading: { line1: string; highlight: string };
  intro: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = headingRef.current.querySelectorAll(".hero-char");

    gsap.fromTo(
      chars,
      { y: 80, opacity: 0, rotateX: -90 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        stagger: 0.025,
        duration: 0.8,
        ease: "power3.out",
        delay: 1.2,
      }
    );
  }, []);

  // Letters flip in one by one; each word stays unbroken so lines wrap
  // between words.
  const renderChars = (text: string) =>
    text.split(" ").map((word, wordIndex) => (
      <Fragment key={wordIndex}>
        {wordIndex > 0 && " "}
        <span className="inline-block whitespace-nowrap">
          {word.split("").map((char, i) => (
            <span key={i} className="hero-char inline-block">
              {char}
            </span>
          ))}
        </span>
      </Fragment>
    ));

  return (
    <section className="relative overflow-hidden bg-dark-grey pb-16 pt-36 md:pt-44">
      <div aria-hidden="true" className="hero-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-56 h-[620px] w-[620px] rounded-full bg-bt-red/15 blur-[150px]"
      />

      <div className="relative mx-auto px-6 md:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="mb-6 text-xs uppercase tracking-[0.3em] text-bt-red"
        >
          {eyebrow}
        </motion.p>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h1
            ref={headingRef}
            className="bebas text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.88] text-white lg:col-span-7"
            style={{ perspective: "600px" }}
          >
            {renderChars(heading.line1)}
            <span className="block text-bt-red">{renderChars(heading.highlight)}</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            className="max-w-md text-base leading-relaxed text-white/65 sm:text-lg lg:col-span-5 lg:justify-self-end lg:pb-4"
          >
            {intro}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Featured post, topic filter, grid ─────────────── */

function FeaturedPost({ post }: { post: BlogCardPost }) {
  return (
    <article className="glow-border group relative grid overflow-hidden border border-grey-1 bg-grey-2 lg:grid-cols-12">
      <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[460px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          width={1200}
          height={675}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
        />
        <div className="absolute left-5 top-5">
          <CategoryChip label={post.category} color={post.categoryColor} />
        </div>
      </div>

      <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-12">
        <p className="mb-6 flex flex-wrap gap-x-5 gap-y-1 text-xs text-light-grey">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </p>

        <h2 className="bebas mb-5 text-3xl leading-[1.02] text-white sm:text-4xl xl:text-5xl">
          <Link
            href={`/blog/${post.slug}`}
            className="title-sweep after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mb-8 text-base leading-relaxed text-light-grey">{post.excerpt}</p>

        <span
          aria-hidden="true"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-bt-red transition-colors duration-300 group-hover:text-white"
        >
          Read Article
          <ArrowRight
            size={16}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 motion-reduce:transition-none"
          />
        </span>
      </div>
    </article>
  );
}

export function BlogBrowser({
  featured,
  posts,
  categories,
}: {
  featured: BlogCardPost;
  posts: BlogCardPost[];
  categories: Category[];
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("all");
  const topRef = useRef<HTMLDivElement>(null);

  const rest = posts.filter((post) => post.slug !== featured.slug);
  const all = [featured, ...rest];

  // "All" shows the featured post on its own above the grid; a topic shows
  // every post in it, featured one included, in the grid.
  const visible = active === "all" ? rest : all.filter((post) => post.category === active);

  const filters = [
    { label: "All", value: "all", color: null as string | null, count: all.length },
    ...categories.map((category) => ({
      label: category.label,
      value: category.label,
      color: category.color as string | null,
      count: all.filter((post) => post.category === category.label).length,
    })),
  ].filter((filter) => filter.count > 0);

  const choose = (value: string) => {
    setActive(value);

    // When the bar is stuck under the navbar, bring the first results back
    // into view instead of leaving the reader in the middle of the list.
    const top = topRef.current;
    if (!top || top.getBoundingClientRect().top >= 80) return;
    // Both honour the page's 80px scroll-padding (the navbar's height).
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(top);
    } else {
      top.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section className="bg-dark-grey pb-28">
      <div ref={topRef} />

      {/* Topic filter, stuck under the navbar while the list scrolls */}
      <div className="sticky top-20 z-30 border-y border-grey-1 bg-dark-grey/85 backdrop-blur-md">
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="no-scrollbar mx-auto flex gap-2 overflow-x-auto px-6 py-3 md:px-12 lg:px-20"
        >
          {filters.map((filter) => {
            const isActive = active === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => choose(filter.value)}
                className={`relative shrink-0 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bt-red ${
                  isActive ? "text-white" : "text-light-grey hover:text-white"
                }`}
              >
                {/* The active outline slides from one topic to the next */}
                {isActive && (
                  <motion.span
                    layoutId="blog-filter-active"
                    aria-hidden="true"
                    className="absolute inset-0 border border-bt-red bg-bt-red/15"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative inline-flex items-center gap-2.5">
                  {filter.color && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: filter.color }}
                    />
                  )}
                  {filter.label}
                  <span className="text-[10px] tabular-nums text-white/40">{filter.count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto px-6 pt-12 md:px-12 lg:px-20">
        <AnimatePresence initial={false}>
          {active === "all" && (
            <motion.div
              key="featured"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pb-6">
                <FeaturedPost post={featured} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((post, index) => (
              <motion.div
                key={post.slug}
                layout={reduce ? false : "position"}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: reduce ? 0 : 0.25 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  default: { duration: 0.6, ease: EASE, delay: (index % 3) * 0.07 },
                  layout: { duration: 0.5, ease: EASE },
                }}
                className="h-full"
              >
                <BlogCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────── CTA Section ─────────────────────── */

export function BlogCTA({
  cta,
}: {
  cta: { heading: { line1: string; highlight: string }; paragraph: string; buttonLabel: string };
}) {
  return (
    <section className="relative overflow-hidden border-t border-grey-1 bg-off-grey py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-bt-red/20 blur-[140px]"
      />

      <div className="relative mx-auto px-6 text-center md:px-12 lg:px-20">
        <Reveal>
          <h2 className="bebas mb-6 text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
            {cta.heading.line1}
            <DecryptText text={cta.heading.highlight} className="block text-bt-red" />
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mb-10 max-w-xl text-light-grey">{cta.paragraph}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <CaseStudiesCTA label={cta.buttonLabel} />
        </Reveal>
      </div>
    </section>
  );
}
