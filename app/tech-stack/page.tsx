import type { Metadata } from "next";
import {
  BarChart3,
  Workflow,
  Users,
  Megaphone,
  Sparkles,
  Palette,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ClosingCTA from "@/components/sections/ClosingCTA";
import PageHero from "@/components/ui/PageHero";
import content from "@/content/techStack.json";

export const metadata: Metadata = {
  title: "Tech Stack",
  description:
    "The tools and platforms BrandThink uses to build growth infrastructure — analytics, automation, creative, and AI tooling.",
  alternates: { canonical: "/tech-stack" },
  openGraph: {
    title: "Tech Stack | BrandThink",
    description:
      "The tools and platforms BrandThink uses to build growth infrastructure — analytics, automation, creative, and AI tooling.",
    url: "/tech-stack",
    images: ["/og-image.jpg"],
  },
};

const ICONS: Record<string, LucideIcon> = {
  BarChart3,
  Workflow,
  Users,
  Megaphone,
  Sparkles,
  Palette,
};

export default function TechStack() {
  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        line1={content.heading.line1}
        highlight={content.heading.highlight}
        intro={<p>{content.description}</p>}
      />

      <section className="bg-dark-grey py-12 md:pb-24 md:pt-16">
        <div className="mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid gap-px bg-grey-1 sm:grid-cols-2 lg:grid-cols-3">
            {content.categories.map((category, index) => {
              const Icon = ICONS[category.icon] ?? Sparkles;

              return (
                // The dark cell stays put while its content fades in, so the
                // grid doesn't show as a solid grey block first.
                <div key={category.title} className="bg-grey-2">
                  <Reveal
                    delay={index * 0.08}
                    className="scan-hover h-full bg-grey-2 transition-colors duration-300 ease-in-out hover:bg-off-grey"
                  >
                    <div className={`h-1 ${category.color}`} />

                    <div className="p-6">
                      <Icon
                        size={28}
                        strokeWidth={1.5}
                        className="mb-4 text-bt-red"
                      />

                      <h3 className="mb-3 text-xl bebas text-white sm:text-2xl">
                        {category.title}
                      </h3>

                      <p className="mb-4 text-sm leading-relaxed text-light-grey">
                        {category.description}
                      </p>

                      <div className="h-px bg-grey-1 mb-4" />

                      <ul className="space-y-2 text-sm text-light-grey">
                        {category.tools.map((tool) => (
                          <li key={tool}>
                            <span className="text-bt-red font-bold">
                              -&nbsp;&nbsp;
                            </span>
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCTA
        line1={content.cta.heading.line1}
        highlight={content.cta.heading.highlight}
        paragraph={content.cta.paragraph}
      />
    </>
  );
}
