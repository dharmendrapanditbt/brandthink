import type { Metadata } from "next";
import CaseStudiesCTA from "@/components/sections/CaseStudiesCTA";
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
      <section className="bg-dark-grey pb-12 pt-40">
        <div className="mx-auto grid items-center gap-12 px-6 md:px-12 lg:grid-cols-2 lg:px-20">
          <div>
            <p
              className="mb-4 text-sm uppercase tracking-[0.3em] text-bt-red"
            >
              {content.eyebrow}
            </p>

            <h1 className="bebas mb-8 max-w-3xl text-4xl uppercase text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {content.heading.line1}
              <span className="block text-bt-red">
                {content.heading.highlight}
              </span>
            </h1>

            <p className="mb-4 max-w-2xl text-lg font-semibold text-white sm:text-xl">
              {content.subheading}
            </p>

            <p className="max-w-2xl text-base text-light-grey sm:text-lg">
              {content.intro}
            </p>
          </div>

          <div className="hidden justify-center lg:flex">
            <MouseTrackingRadar className="h-56 w-56 text-bt-red xl:h-72 xl:w-72" />
          </div>
        </div>
      </section>

      <TechnologyShowcase />

      <section className="bg-off-grey py-24">
        <div className="mx-auto px-6 text-center md:px-12 lg:px-20">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red">
            {content.cta.eyebrow}
          </p>

          <h2 className="bebas mb-6 text-3xl uppercase text-white sm:text-4xl md:text-5xl">
            {content.cta.heading.line1}
            <span className="block text-bt-red">
              {content.cta.heading.highlight}
            </span>
          </h2>

          <p className="mx-auto mb-4 max-w-xl text-lg font-semibold text-white">
            {content.cta.subheading}
          </p>

          <p className="mx-auto mb-10 max-w-xl text-light-grey">
            {content.cta.paragraph}
          </p>

          <CaseStudiesCTA label={content.cta.buttonLabel} />
        </div>
      </section>
    </>
  );
}
