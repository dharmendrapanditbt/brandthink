import type { Metadata } from "next";
import ClosingCTA from "@/components/sections/ClosingCTA";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import TeamDice from "@/components/sections/TeamDice";
import aboutContent from "@/content/about-page.json";
import content from "@/content/team.json";

export const metadata: Metadata = {
  title: "About",
  description:
    "BrandThink is a growth infrastructure partner for ambitious brands — meet the team behind the work.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | BrandThink",
    description:
      "BrandThink is a growth infrastructure partner for ambitious brands — meet the team behind the work.",
    url: "/about",
    images: ["/og-image.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutContent.eyebrow}
        line1={aboutContent.heading.line1}
        highlight={aboutContent.heading.highlight}
        align="center"
        intro={
          <p>{aboutContent.paragraphs[0]}</p>
        }
      />

      <section className="bg-dark-grey py-12 md:py-16">
        <div className="mx-auto px-6 text-center md:px-12 lg:px-20">
          <div className="mx-auto max-w-2xl space-y-5 text-base leading-relaxed text-light-grey sm:text-lg">
            {aboutContent.paragraphs.slice(1).map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
            <Reveal>
              <p className="font-bold text-white">{aboutContent.closing}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-dark-grey py-12 md:py-16">
        <Reveal className="mx-auto flex flex-col items-center px-6 text-center md:px-12 lg:px-20">
          <p
            className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red"
          >
            {content.eyebrow}
          </p>

          <h2 className="bebas mb-8 max-w-3xl text-4xl uppercase text-white sm:text-5xl md:text-6xl">
            {content.heading.line1}{" "}
            <span className="text-bt-red">{content.heading.highlight}</span>
          </h2>

          <p className="max-w-2xl text-base text-light-grey sm:text-lg">
            {content.intro}
          </p>
        </Reveal>
      </section>

      <TeamDice members={content.members} />

      <ClosingCTA
        line1={content.cta.heading.line1}
        highlight={content.cta.heading.highlight}
        paragraph={content.cta.paragraph}
      />
    </>
  );
}
