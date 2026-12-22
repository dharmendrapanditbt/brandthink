import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import caseStudies from "@/content/caseStudies.json";
import ClosingCTA from "@/components/sections/ClosingCTA";
import PageHero from "@/components/ui/PageHero";
import CaseStudyVisual from "@/components/sections/CaseStudyVisual";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real growth systems, real outcomes. See how BrandThink helped brands fix rising CAC, weak pipelines, and stalled growth.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies | BrandThink",
    description:
      "Real growth systems, real outcomes. See how BrandThink helped brands fix rising CAC, weak pipelines, and stalled growth.",
    url: "/case-studies",
    images: ["/og-image.jpg"],
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies — Proof of System"
        line1="Outcomes,"
        highlight="Not Outputs."
        align="center"
        intro={
          <p>
            Every engagement starts with a broken system, not a content gap.
            Here&apos;s what happens when we fix the system instead.
          </p>
        }
      />

      <section className="bg-dark-grey py-12 md:py-16">
        <div className="mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={(index % 3) * 0.08}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="glow-border scan-hover flex h-full flex-col border border-grey-1 bg-grey-2 transition-colors hover:border-grey-1 hover:bg-off-grey"
                style={
                  {
                    "--border-delay": `-${(Math.random() * 7).toFixed(2)}s`,
                  } as CSSProperties
                }
              >
                <CaseStudyVisual
                  icon={study.icon}
                  color={study.color}
                  image={study.image}
                  alt={study.title}
                  clientName={study.project.replace(/^Project /, "")}
                />

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p
                    className="mb-3 text-xs uppercase tracking-[0.2em]"
                    style={{ color: study.color }}
                  >
                    {study.project} — {study.industry}
                  </p>

                  <h2 className="bebas mb-4 text-2xl uppercase text-white sm:text-3xl">
                    {study.title}
                  </h2>

                  <p className="mb-6 text-sm leading-relaxed text-light-grey">
                    {study.solution}
                  </p>

                  <div className="mt-auto border-t border-grey-1 pt-6">
                    <div className="grid grid-cols-3 gap-3 md:flex md:flex-wrap md:gap-6">
                      {study.stats.map((stat) => (
                        <div key={stat.label}>
                          <div
                            className="bebas text-xl sm:text-2xl"
                            style={{ color: study.color }}
                          >
                            <AnimatedCounter value={stat.value} />
                          </div>

                          <div className="text-[11px] text-light-grey">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA
        line1="Ready To Become"
        highlight="The Next Case Study?"
        paragraph="No pitches. Just a diagnostic of your current growth system and a clear path forward."
      />
    </>
  );
}
