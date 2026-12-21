"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Calendar, Check, Clock, Link2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import DecryptText from "@/components/ui/DecryptText";
import HoverFlipText from "@/components/ui/HoverFlipText";
import CaseStudiesCTA from "@/components/sections/CaseStudiesCTA";
import BlogCard, { type BlogCardPost } from "@/components/sections/BlogCard";
import { getLenisInstance } from "@/lib/lenis";

// Same easing as the Book Call modal and the navbar menus.
const EASE = [0.16, 1, 0.3, 1] as const;

// The page transition's box wall covers a new page for about a second, so
// entrance animations start once it has lifted.
const AFTER_WALL = 1.1;

// A heading counts as the current one once its top passes this far below
// the top of the window (just under the navbar).
const ACTIVE_LINE = 140;

interface Author {
  name: string;
  role: string;
  avatar: string;
}

interface Section {
  type: string;
  text?: string;
  title?: string;
  author?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

export interface BlogPostData {
  category: string;
  categoryColor: string;
  readTime: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  excerpt: string;
  date: string;
  slug: string;
  image: string;
  author?: Author;
  sections?: Section[];
}

interface BlogPostClientProps {
  post: BlogPostData;
  relatedPosts: BlogCardPost[];
}

function renderFormattedText(text?: string) {
  if (!text) return null;
  // Splits by **bold** or <strong>...</strong> or <b>...</b> or [link text](/url)
  const parts = text.split(/(\*\*.*?\*\*|<strong>.*?<\/strong>|<b>.*?<\/b>|\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      return (
        <Link
          key={i}
          href={link[2]}
          className="text-bt-red underline decoration-bt-red/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
        >
          {link[1]}
        </Link>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(8, -9)}
        </strong>
      );
    }
    if (part.startsWith("<b>") && part.endsWith("</b>")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(3, -4)}
        </strong>
      );
    }
    return part;
  });
}

/** Heading text without the **bold** and [text](/url) markers. */
function plainText(text = "") {
  return text
    .replace(/\*\*|<\/?(strong|b)>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** Anchor ids for the post's headings, keyed by section index. */
function headingIds(sections: Section[]) {
  const ids = new Map<number, string>();
  const used = new Set<string>();
  sections.forEach((section, index) => {
    if (section.type !== "heading") return;
    const base =
      plainText(section.text)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 60) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    ids.set(index, id);
  });
  return ids;
}

export default function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [copied, setCopied] = useState(false);

  const sections = useMemo(() => post.sections ?? [], [post.sections]);
  const ids = useMemo(() => headingIds(sections), [sections]);
  const toc = useMemo(
    () =>
      sections.flatMap((section, index) =>
        ids.has(index) ? [{ id: ids.get(index)!, text: plainText(section.text) }] : [],
      ),
    [sections, ids],
  );
  const showToc = toc.length >= 3;
  const [activeId, setActiveId] = useState<string | null>(null);

  // Sticky Book a Call bar: shown once the header image has scrolled away,
  // hidden again once the end-of-article CTA comes into view.
  const imageRef = useRef<HTMLDivElement>(null);
  const endCtaRef = useRef<HTMLDivElement>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const headingEls = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      if (imageRef.current && endCtaRef.current) {
        const pastImage = imageRef.current.getBoundingClientRect().bottom < 0;
        const beforeEndCta =
          endCtaRef.current.getBoundingClientRect().top > window.innerHeight;
        setShowStickyCta(pastImage && beforeEndCta);
      }

      // The current section is the last heading that has scrolled past
      // the line under the navbar.
      let current: string | null = null;
      for (const el of headingEls) {
        if (el.getBoundingClientRect().top > ACTIVE_LINE) break;
        current = el.id;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [toc]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const goToHeading = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    // Both honour the heading's scroll-margin plus the page's scroll-padding,
    // which together land it just under the navbar.
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  };

  // Fades and lifts a header element in, `step` beats after the wall lifts.
  const enter = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay: AFTER_WALL + step * 0.1 },
        };

  return (
    <article className="min-h-screen bg-dark-grey text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-bt-red"
        style={{ scaleX }}
      />

      {/* Header Section */}
      <header className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-56 h-[560px] w-[560px] rounded-full bg-bt-red/12 blur-[150px]"
        />

        <div className="relative mx-auto max-w-6xl px-6 pb-12 pt-36 md:px-10 md:pt-40">
          {/* Breadcrumb */}
          <motion.nav aria-label="Breadcrumb" {...enter(0)}>
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-light-grey">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-white">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="inline-flex items-center gap-2" style={{ color: post.categoryColor }}>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: post.categoryColor }}
                />
                {post.category}
              </li>
            </ol>
          </motion.nav>

          {/* Title */}
          <motion.h1
            className="bebas mt-8 max-w-5xl text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] text-white"
            {...enter(1)}
          >
            {post.title}
          </motion.h1>

          {/* Summary */}
          <motion.p
            className="mt-6 max-w-3xl text-lg leading-relaxed text-white/65 sm:text-xl"
            {...enter(2)}
          >
            {post.excerpt}
          </motion.p>

          {/* Company, date, read time and share */}
          <motion.div
            className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-grey-1 pt-6"
            {...enter(3)}
          >
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-grey-1 bg-grey-2">
                <span className="bebas text-2xl leading-none text-bt-red">B</span>
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-white">BrandThink</p>
                <p className="text-xs text-light-grey">Growth Field Notes</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-light-grey">
              <span className="inline-flex items-center gap-2">
                <Calendar size={14} aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} aria-hidden="true" />
                {post.readTime}
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="group inline-flex items-center gap-2 border border-grey-1 px-4 py-2 uppercase tracking-wider text-white transition-colors duration-300 hover:border-bt-red hover:bg-bt-red/10"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "copied" : "share"}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" className="text-bt-red" />
                    ) : (
                      <Link2 size={14} aria-hidden="true" />
                    )}
                    {copied ? "Link Copied!" : "Share Post"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Featured Header Image: wipes up from the bottom out of a slight zoom */}
      <div ref={imageRef} className="mx-auto mb-16 max-w-6xl px-6 md:mb-20 md:px-10">
        <motion.div
          className="glow-border relative aspect-[16/9] overflow-hidden border border-grey-1 bg-grey-2"
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.1, ease: EASE, delay: AFTER_WALL + 0.35 }}
        >
          <motion.img
            src={post.image}
            alt={post.title}
            width={1200}
            height={675}
            fetchPriority="high"
            className="h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: AFTER_WALL + 0.35 }}
          />
        </motion.div>
      </div>

      {/* Article body, with the contents list beside it on large screens */}
      <div
        className={`mx-auto max-w-6xl px-6 pb-20 md:px-10 ${
          showToc ? "lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-14 xl:gap-20" : ""
        }`}
      >
        {showToc && (
          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              data-lenis-prevent
              className="custom-scrollbar sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto pr-2"
            >
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-light-grey">
                On this page
              </p>
              <ol className="relative border-l border-grey-1">
                {toc.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id} className="relative">
                      {/* Red marker that slides to the section being read */}
                      {isActive && (
                        <motion.span
                          layoutId="toc-active"
                          aria-hidden="true"
                          className="absolute -left-px inset-y-0 w-0.5 bg-bt-red"
                          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => goToHeading(event, item.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`block py-2 pl-4 text-[13px] leading-snug transition-colors duration-300 ${
                          isActive ? "text-white" : "text-light-grey hover:text-white"
                        }`}
                      >
                        {item.text}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>
        )}

        <main className={showToc ? "min-w-0" : "mx-auto max-w-3xl"}>
          <div className="max-w-[720px] space-y-6 text-[17px] leading-[1.85] text-white/70 sm:text-lg">
            {sections.length > 0 ? (
              sections.map((section, idx) => {
                if (section.type === "heading") {
                  return (
                    <h2
                      key={idx}
                      id={ids.get(idx)}
                      className="bebas !mt-16 scroll-mt-8 text-3xl leading-[1.05] text-white before:mb-5 before:block before:h-0.5 before:w-10 before:bg-bt-red first:!mt-0 sm:text-4xl"
                    >
                      {section.text}
                    </h2>
                  );
                }
                if (section.type === "subheading") {
                  return (
                    <h3
                      key={idx}
                      className="!mt-10 text-xl font-semibold leading-snug text-white sm:text-[22px]"
                    >
                      {renderFormattedText(section.text)}
                    </h3>
                  );
                }
                if (section.type === "quote") {
                  return (
                    <blockquote
                      key={idx}
                      className="relative !my-10 border-l-2 border-bt-red bg-gradient-to-r from-bt-red/10 to-transparent py-7 pl-8 pr-6 text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="bebas pointer-events-none absolute -top-4 right-4 text-8xl leading-none text-bt-red/25"
                      >
                        &ldquo;
                      </span>
                      <p className="mb-3 text-xl italic leading-relaxed sm:text-2xl">&ldquo;{section.text}&rdquo;</p>
                      {section.author && (
                        <cite className="text-xs not-italic uppercase tracking-widest text-bt-red">
                          — {section.author}
                        </cite>
                      )}
                    </blockquote>
                  );
                }
                if (section.type === "callout") {
                  return (
                    <div
                      key={idx}
                      className="relative !my-10 border border-grey-1 bg-off-grey p-6 before:absolute before:inset-x-0 before:-top-px before:h-0.5 before:bg-bt-red sm:p-8"
                    >
                      {section.title && (
                        <h4 className="bebas mb-2 text-xl uppercase tracking-wider text-bt-red">
                          {section.title}
                        </h4>
                      )}
                      <p className="text-base text-white">{section.text}</p>
                    </div>
                  );
                }
                if (section.type === "list" && section.items) {
                  return (
                    <ul key={idx} className="list-none space-y-3 pl-0">
                      {section.items.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="relative pl-7 before:absolute before:left-0 before:top-[0.72em] before:h-1.5 before:w-1.5 before:bg-bt-red"
                        >
                          {renderFormattedText(item)}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (section.type === "table" && section.rows) {
                  return (
                    <div
                      key={idx}
                      className="custom-scrollbar !my-10 overflow-x-auto border border-grey-1 bg-grey-2"
                    >
                      <table className="w-full text-left text-sm leading-relaxed text-white/70">
                        {section.headers && (
                          <thead className="border-b border-grey-1 bg-off-grey text-xs uppercase tracking-wider text-white">
                            <tr>
                              {section.headers.map((h, hIdx) => (
                                <th key={hIdx} className="px-5 py-4 font-semibold">{h}</th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody className="divide-y divide-grey-1">
                          {section.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="align-top transition-colors even:bg-white/[0.02] hover:bg-white/[0.045]">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-5 py-4">{renderFormattedText(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
                // Default paragraph
                return <p key={idx}>{renderFormattedText(section.text)}</p>;
              })
            ) : (
              <p>{renderFormattedText(post.excerpt)}</p>
            )}
          </div>

          {/* CTA right after the article text: opens the Book a Call popup */}
          <div ref={endCtaRef} className="mt-14">
            <CaseStudiesCTA />
          </div>

          {/* Footer Navigation within Article */}
          <div className="mt-16 flex max-w-[720px] flex-wrap items-center justify-between gap-4 border-t border-grey-1 pt-8">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-bt-red transition-colors hover:text-white"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none">
                ←
              </span>
              <HoverFlipText text="Back to All Articles" />
            </Link>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 py-2 text-xs uppercase tracking-wider text-light-grey transition-colors hover:text-white"
            >
              {copied ? <Check size={14} aria-hidden="true" className="text-bt-red" /> : <Link2 size={14} aria-hidden="true" />}
              {copied ? "Copied to Clipboard!" : "Copy Post URL"}
            </button>
          </div>
        </main>
      </div>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-grey-1 bg-off-grey px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="bebas mb-12 text-4xl leading-none text-white sm:text-5xl">
                Related Insights
              </h2>
            </Reveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relPost, index) => (
                <Reveal key={relPost.slug} delay={index * 0.08} className="h-full">
                  <BlogCard post={relPost} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-dark-grey px-6 py-28 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-bt-red/20 blur-[140px]"
        />

        <div className="relative">
          <Reveal>
            <h2 className="bebas mb-6 text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
              Ready To Make{" "}
              <DecryptText
                text="Your Stack Work Together?"
                className="block text-bt-red"
              />
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mb-10 max-w-xl text-sm leading-relaxed text-light-grey sm:text-base">
              Bring us the complexity. We&apos;ll help turn disconnected platforms, data and workflows into a MarTech system built around your business.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <CaseStudiesCTA label="Book Your Strategy Call →" />
          </Reveal>
        </div>
      </section>

      {/* Sticky Book a Call bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-grey-1 bg-dark-grey/90 px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur transition-[translate,visibility] duration-300 motion-reduce:transition-none ${
          showStickyCta ? "visible translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <CaseStudiesCTA />
      </div>
    </article>
  );
}
