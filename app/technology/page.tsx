import type { Metadata } from "next";
import ClosingCTA from "@/components/sections/ClosingCTA";
import PageHero from "@/components/ui/PageHero";
import TechnologyShowcase from "@/components/sections/TechnologyShowcase";
import MouseTrackingRadar from "@/components/ui/MouseTrackingRadar";
import content from "@/content/technologyPage.json";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Proprietary AI & MarTech solutions for D2C brands. Optimise advertising, improve customer acquisition, maximise conversions and scale revenue with BrandThink.",
  alternates: { canonical: "/technology" },
  openGraph: {
    title: "Technology | BrandThink",
    description:
      "Proprietary AI & MarTech solutions for D2C brands. Optimise advertising, improve customer acquisition, maximise conversions and scale revenue with BrandThink.",
    url: "/technology",
    images: ["/og-image.jpg"],
  },
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        line1={content.heading.line1}
        highlight={content.heading.highlight}
        subheading={content.subheading}
        intro={<p>{content.intro}</p>}
        aside={
          <MouseTrackingRadar className="h-56 w-56 text-bt-red xl:h-72 xl:w-72" />
        }
      />

      <TechnologyShowcase />

      <ClosingCTA
        eyebrow={content.cta.eyebrow}
        line1={content.cta.heading.line1}
        highlight={content.cta.heading.highlight}
        subheading={content.cta.subheading}
        paragraph={content.cta.paragraph}
        label={content.cta.buttonLabel}
      />
    </>
  );
}
