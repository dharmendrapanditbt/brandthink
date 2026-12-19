import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

/** The fields a blog card needs: no post body, so pages stay light. */
export interface BlogCardPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  categoryColor: string;
  date: string;
  readTime: string;
}

export function toBlogCardPost(post: BlogCardPost): BlogCardPost {
  const { slug, title, excerpt, image, category, categoryColor, date, readTime } = post;
  return { slug, title, excerpt, image, category, categoryColor, date, readTime };
}

/** Topic label with its colour dot, laid over a post image. */
export function CategoryChip({ label, color }: { label: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-2 border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

/**
 * A post card. The title link stretches over the whole card, so the card is
 * one click target and one tab stop.
 */
export default function BlogCard({ post }: { post: BlogCardPost }) {
  return (
    <article
      style={{ "--cat": post.categoryColor } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden border border-grey-1 bg-grey-2 transition-[translate,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[color-mix(in_srgb,var(--cat)_55%,transparent)] hover:shadow-[0_28px_60px_-28px_color-mix(in_srgb,var(--cat)_45%,transparent)] has-[a:focus-visible]:border-[var(--cat)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-off-grey">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.image}
          alt={post.title}
          width={1200}
          height={675}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-grey-2/80 via-transparent to-transparent"
        />
        <div className="absolute left-4 top-4">
          <CategoryChip label={post.category} color={post.categoryColor} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-light-grey">
          <span>{post.date}</span>
          <span>{post.readTime}</span>
        </p>

        <h3 className="bebas mb-3 text-2xl leading-[1.08] text-white">
          <Link
            href={`/blog/${post.slug}`}
            className="title-sweep after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mb-7 line-clamp-3 text-sm leading-relaxed text-light-grey">
          {post.excerpt}
        </p>

        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 group-hover:text-bt-red"
        >
          Read Article
          <ArrowRight
            size={14}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 motion-reduce:transition-none"
          />
        </span>
      </div>
    </article>
  );
}
