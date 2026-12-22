import type { Metadata } from "next";
import CareersForm from "@/components/sections/CareersForm";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import content from "@/content/careers.json";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join BrandThink. We're hiring strategists, creatives, and growth marketers who want to build systems that turn attention into revenue.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | BrandThink",
    description:
      "Join BrandThink. We're hiring strategists, creatives, and growth marketers who want to build systems that turn attention into revenue.",
    url: "/careers",
    images: ["/og-image.jpg"],
  },
};

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow={content.eyebrow}
        line1={content.heading.line1}
        highlight={content.heading.highlight}
        intro={<p>{content.description}</p>}
      />

    <section className="bg-dark-grey pb-20 pt-12 md:pb-32 md:pt-16">
      <div className="mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <CareersForm />
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col gap-8">
            <div className="border border-grey-1 bg-grey-2 p-6 transition-colors duration-500 hover:border-bt-red/60 md:p-8">
              <p className="mb-6 text-xs uppercase tracking-[0.2em] text-bt-red">
                How We Hire
              </p>

              <div className="space-y-6">
                {content.hiringProcess.map((step) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="bebas shrink-0 text-2xl text-bt-red opacity-40 sm:text-3xl">
                      {step.number}
                    </div>

                    <div>
                      <h3 className="mb-1 text-sm font-semibold text-white">
                        {step.title}
                      </h3>

                      <p className="text-xs leading-relaxed text-light-grey">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-grey-1 bg-grey-2 p-6 transition-colors duration-500 hover:border-bt-red/60 md:p-8">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-bt-red">
                {content.questionsLabel}
              </p>

              <a
                href={`mailto:${content.questionsEmail}`}
                className="text-light-grey transition-colors hover:text-white"
              >
                → {content.questionsEmail}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
    </>
  );
}
