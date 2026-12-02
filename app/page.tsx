import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import Problem from "@/components/sections/Problem";
import Technology from "@/components/sections/Technology";
import Methodology from "@/components/sections/Methodology";
import CaseStudies from "@/components/sections/CaseStudies";
import CTA from "@/components/sections/CTA";
import Clients from "@/src/components/sections/Clients";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";

// Asks Google to label search results "BrandThink" instead of the domain.
// Google reads this from the homepage only.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BrandThink",
  alternateName: ["The BrandThink", "thebrandthink"],
  url: `${SITE_URL}/`,
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <HeroSection />
      <Clients />
      {/* <ShowReel /> */}
      <Problem />
      <CaseStudies />
      <Technology />
      <Methodology />
      {/* <AboutTimeline /> */}
      <CTA />
    </main>
  );
}