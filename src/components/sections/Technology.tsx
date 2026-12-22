"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import FeatureList from "@/components/ui/FeatureList";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import HoverFlipText from "@/components/ui/HoverFlipText";
import content from "@/content/technology.json";

export default function Technology() {
  return (
    <section
      id="technology"
      className="bg-dark-grey py-16"
    >
      <div className="mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red"
        >
          {content.eyebrow}
        </p>

        <Reveal className="flex flex-col gap-8 mb-10 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="bebas text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase text-white flex-1">
            {content.heading.line1}
            <span className="block text-bt-red">
              {content.heading.highlight}
            </span>
          </h2>
          <div className="flex-1">
            <p className="mb-8 text-base text-light-grey lg:mb-10 lg:text-xs lg:tracking-[0.15em]">
              {content.paragraph}
            </p>

            <Link
              href="/tech-stack"
              className="btn-brand inline-flex bg-bt-red text-white hover:bg-[#ff2a36] transition-all duration-300 ease-in-out"
            >
              <HoverFlipText text={content.buttonLabel} />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="overflow-hidden border border-grey-1 bg-off-grey">
          {/* Top Bar */}
          <div className="flex items-center gap-3 border-b border-grey-1 px-4 py-4 sm:px-6">
            <div className="h-3 w-3 rounded-full bg-bt-red" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />

            <span className="ml-1 text-xs font-medium tracking-[0.1em] sm:ml-3 sm:tracking-[0.2em] text-light-grey">
              {content.dashboard.title}
            </span>
          </div>

          {/* Dashboard Body */}
          <div className="p-4 md:p-8 bg-dark-grey">
            {/* Metrics */}
            <div className="grid gap-4 sm:mb-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
              {content.dashboard.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="scan-hover bg-off-grey p-5 md:p-8 border-l-4 border-bt-red"
                >
                  <p className="mb-3 text-xs tracking-[0.15em] text-light-grey">
                    {metric.label}
                  </p>

                  <h3 className="bebas text-4xl text-white sm:text-5xl">
                    <AnimatedCounter value={metric.value} />
                  </h3>

                  <p className="mt-3 text-sm text-green-500">
                    {metric.delta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 px-6 md:mt-24 md:px-12 lg:px-20">
        <Reveal className="mx-auto text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red">
            {content.orm.eyebrow}
          </p>

          <h2 className="bebas mb-8 text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {content.orm.heading.line1}
            <span className="block text-bt-red">
              {content.orm.heading.highlight}
            </span>
          </h2>

          <p className="mx-auto mb-8 max-w-2xl md:mb-12 text-base text-light-grey sm:text-lg">
            {content.orm.brief}
          </p>
        </Reveal>

        <FeatureList items={content.orm.features} />

        <Reveal>
          <div className="mt-8 text-center md:mt-12">
            <Link
              href="/technology"
              className="btn-brand inline-flex bg-bt-red text-white hover:bg-[#ff2a36] transition-all duration-300 ease-in-out"
            >
              <HoverFlipText text={content.orm.buttonLabel} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}