import type { Metadata } from "next";
import {
  BlogHero,
  BlogBrowser,
  BlogCTA,
} from "@/components/sections/BlogSections";
import { toBlogCardPost } from "@/components/sections/BlogCard";
import content from "@/content/blog.json";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "The marketing landscape keeps moving. Here, we explore the thinking, technology and changing behaviours that are rewriting the rules of modern marketing.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | BrandThink",
    description:
      "The marketing landscape keeps moving. Here, we explore the thinking, technology and changing behaviours that are rewriting the rules of modern marketing.",
    url: "/blog",
    images: ["/og-image.jpg"],
  },
};

export default function BlogPage() {
  // Only the card fields go to the browser, not every post's full text.
  return (
    <>
      <BlogHero eyebrow={content.eyebrow} heading={content.heading} intro={content.intro} />
      <BlogBrowser
        featured={toBlogCardPost(content.featured)}
        posts={content.posts.map(toBlogCardPost)}
        categories={content.categories}
      />
      <BlogCTA cta={content.cta} />
    </>
  );
}
