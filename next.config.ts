import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Old URLs from the previous website that Google still knows about, sent
  // permanently to the matching new page. Sources end in "/" because
  // trailingSlash adds it before these redirects run.
  async redirects() {
    return [
      {
        source: "/services/films-and-photography-2/",
        destination: "/services/product-photography-videography/",
        permanent: true,
      },
      {
        source: "/services/tech-solution/",
        destination: "/services/martech-solutions/",
        permanent: true,
      },
      {
        source: "/services/brand-pr/",
        destination: "/services/brand-solutions/",
        permanent: true,
      },
      {
        source: "/service/content-marketing/",
        destination: "/services/brand-solutions/",
        permanent: true,
      },
      { source: "/about-us/", destination: "/about/", permanent: true },
      { source: "/contact-us/", destination: "/contact/", permanent: true },
      { source: "/our-careers/", destination: "/careers/", permanent: true },
      { source: "/home/", destination: "/", permanent: true },
      { source: "/blogs/", destination: "/blog/", permanent: true },
      { source: "/our-portfolio/", destination: "/case-studies/", permanent: true },
      { source: "/project_cat/our-projects/", destination: "/case-studies/", permanent: true },
      // The services overview page was removed; each service keeps its own page.
      { source: "/services/", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
