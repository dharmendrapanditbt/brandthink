import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient, { BlogPostData } from "@/components/sections/BlogPostClient";
import { toBlogCardPost } from "@/components/sections/BlogCard";
import blogData from "@/content/blog.json";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";
const BLOG_AUTHOR = blogData.author;

type Section = NonNullable<BlogPostData["sections"]>[number];

/** Drops the **bold** and [text](/url) markers used in blog text. */
function plainText(text = "") {
  return text
    .replace(/\*\*|<\/?(strong|b)>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** Questions and answers from the post's "Frequently Asked Questions" part.
 * Each heading or subheading there that ends in "?" is a question (newer
 * posts use subheadings, older ones headings), and the text up to the next
 * one is its answer. The first heading that is not a question ends it. */
function faqFromSections(sections: Section[] = []) {
  const start = sections.findIndex(
    (s) => s.type === "heading" && /frequently asked questions|\bfaqs?\b/i.test(s.text ?? ""),
  );
  if (start === -1) return [];

  const faq: { question: string; answer: string }[] = [];
  for (const s of sections.slice(start + 1)) {
    const isTitle = s.type === "heading" || s.type === "subheading";
    if (isTitle && plainText(s.text).trim().endsWith("?")) {
      faq.push({ question: plainText(s.text).trim().replace(/^\d+\.\s*/, ""), answer: "" });
    } else if (s.type === "heading") {
      break;
    } else if (faq.length > 0) {
      const text = s.type === "list" ? (s.items ?? []).join(" ") : s.text;
      const last = faq[faq.length - 1];
      last.answer = `${last.answer} ${plainText(text)}`.trim();
    }
  }
  return faq.filter((item) => item.answer);
}

function getAllPosts(): BlogPostData[] {
  const map = new Map<string, BlogPostData>();
  if (blogData.featured) {
    map.set(blogData.featured.slug, blogData.featured as BlogPostData);
  }
  ((blogData.posts || []) as BlogPostData[]).forEach((post) => {
    if (!map.has(post.slug)) {
      map.set(post.slug, post);
    }
  });
  return Array.from(map.values());
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug).replace(/\/$/, "");
  const post = getAllPosts().find((p) => p.slug === slug || p.slug === rawSlug);

  if (!post) {
    return {
      title: { absolute: "Post Not Found | BrandThink" },
    };
  }

  // The title already ends in "| BrandThink", so skip the layout's
  // "%s | BrandThink" template.
  const title = post.metaTitle ? `${post.metaTitle} | BrandThink` : `${post.title} | BrandThink Blog`;
  const description = post.metaDescription || post.excerpt;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title,
      description,
      url: `/blog/${post.slug}`,
      type: "article",
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const rawSlug = resolvedParams?.slug || "";
  const slug = decodeURIComponent(rawSlug).replace(/\/$/, "");
  const allPosts = getAllPosts();
  const post = allPosts.find((p) => p.slug === slug || p.slug === rawSlug);

  if (!post) {
    notFound();
  }

  // Posts on the same topic first, then the newest of the rest. Only the
  // card fields are sent to the browser.
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const relatedPosts = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ]
    .slice(0, 3)
    .map(toBlogCardPost);

  const postUrl = `${SITE_URL}/blog/${post.slug}/`;
  const faq = faqFromSections(post.sections);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.metaTitle || post.title,
      "description": post.metaDescription || post.excerpt,
      "image": `${SITE_URL}${post.image}`,
      // Google wants an ISO date; post.date is stored as e.g. "4 Dec 2026".
      "datePublished": new Date(`${post.date} UTC`).toISOString().slice(0, 10),
      "mainEntityOfPage": postUrl,
      "author": {
        "@type": "Organization",
        "name": BLOG_AUTHOR,
        "url": `${SITE_URL}/about/`,
      },
      "publisher": {
        "@type": "Organization",
        "name": "BrandThink",
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/brandthink-logo.webp`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": `${SITE_URL}/blog/` },
        { "@type": "ListItem", "position": 3, "name": post.title, "item": postUrl },
      ],
    },
    ...(faq.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faq.map(({ question, answer }) => ({
              "@type": "Question",
              "name": question,
              "acceptedAnswer": { "@type": "Answer", "text": answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogPostClient post={post} relatedPosts={relatedPosts} />
    </>
  );
}
