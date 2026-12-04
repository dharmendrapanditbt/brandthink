// /llms.txt: a plain-text map of the site for AI tools. Built from the same
// content files as the pages, so new blog posts and case studies appear here
// without editing this file.
import blogData from "@/content/blog.json";
import capabilities from "@/content/capabilities.json";
import caseStudies from "@/content/caseStudies.json";
import siteInfo from "@/content/siteInfo.json";
import { serviceSlug } from "@/lib/services";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";

export function GET() {
  const posts = [blogData.featured, ...blogData.posts];

  const lines = [
    "# BrandThink | Growth Systems for Modern Brands and Businesses",
    `# ${SITE_URL}`,
    "",
    "> BrandThink is a full-stack MarTech and creative technology partner helping modern brands build attention, distribution, and conversion systems using strategy, AI, content, creators, and performance marketing.",
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}/): Overview of BrandThink's growth systems for modern brands`,
    `- [Services](${SITE_URL}/services/): ${capabilities.items.map((item) => item.title).join(", ")}`,
    `- [Case Studies](${SITE_URL}/case-studies/): Real client work — ${caseStudies.map((study) => study.project).join(", ")}`,
    `- [Blog](${SITE_URL}/blog/): ${blogData.intro}`,
    `- [Technology](${SITE_URL}/technology/): Tech stack and MarTech capabilities`,
    `- [About](${SITE_URL}/about/): Company story, team, and values`,
    `- [Careers](${SITE_URL}/careers/): Open roles at BrandThink`,
    `- [Contact](${SITE_URL}/contact/): Get in touch with BrandThink`,
    "",
    "## Services",
    "",
    ...capabilities.items.map(
      (item) => `- [${item.title}](${SITE_URL}/services/${serviceSlug(item.title)}/): ${item.metaDescription}`,
    ),
    "",
    "## Performance Marketing Pages",
    "",
    ...siteInfo.locationPages.map(
      (item) => `- [Performance Marketing Agency in ${item.label}](${SITE_URL}${item.href}/)`,
    ),
    "",
    "## Case Studies",
    "",
    ...caseStudies.map(
      (study) => `- [${study.project}: ${study.title}](${SITE_URL}/case-studies/${study.slug}/): ${study.metaDescription}`,
    ),
    "",
    "## Blog",
    "",
    ...posts.map(
      (post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}/): ${post.metaDescription || post.excerpt}`,
    ),
    "",
    "## Contact",
    "",
    `- Email: ${siteInfo.email}`,
    `- Website: ${SITE_URL}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
