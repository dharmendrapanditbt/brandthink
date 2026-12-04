import type { MetadataRoute } from "next";
import caseStudies from "@/content/caseStudies.json";
import blogData from "@/content/blog.json";
import capabilities from "@/content/capabilities.json";
import siteInfo from "@/content/siteInfo.json";
import { serviceSlug } from "@/lib/services";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";

// Only blog posts have a real "last changed" date. Other pages leave
// lastModified out: stamping every page with the build time tells Google
// nothing and makes it trust the sitemap's dates less.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = [blogData.featured, ...blogData.posts];
  const newestPost = new Date(
    Math.max(...posts.map((post) => new Date(`${post.date} UTC`).getTime())),
  );

  const staticRoutes = [
    "",
    "/case-studies",
    "/blog",
    "/services",
    "/technology",
    "/tech-stack",
    "/about",
    "/careers",
    "/contact",
  ].map((path) => ({
    // Trailing slash matches next.config's trailingSlash and the canonical
    // URLs, so crawlers don't hit a redirect for every sitemap entry.
    url: `${SITE_URL}${path}/`,
    // The blog index changes whenever a post is added.
    ...(path === "/blog" ? { lastModified: newestPost } : {}),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = capabilities.items.map((item) => ({
    url: `${SITE_URL}/services/${serviceSlug(item.title)}/`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // City landing pages.
  const locationRoutes = siteInfo.locationPages.map((item) => ({
    url: `${SITE_URL}${item.href}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${SITE_URL}/case-studies/${study.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(`${post.date} UTC`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}
