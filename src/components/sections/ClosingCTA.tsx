import CaseStudiesCTA from "@/components/sections/CaseStudiesCTA";
import DecryptText from "@/components/ui/DecryptText";
import Reveal from "@/components/ui/Reveal";

/** The "book a call" section that closes the inner pages. */
export default function ClosingCTA({
  eyebrow,
  line1,
  highlight,
  subheading,
  paragraph,
  label,
}: {
  eyebrow?: string;
  line1: string;
  highlight: string;
  subheading?: string;
  paragraph: string;
  label?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-grey-1 bg-off-grey py-16 md:py-24">
      <div
        aria-hidden="true"
        className="breathing-glow pointer-events-none absolute left-1/2 top-full h-[420px] w-[620px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-bt-red/20 blur-[120px]"
      />

      <div className="relative mx-auto px-6 text-center md:px-12 lg:px-20">
        <Reveal>
          {eyebrow && (
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red">
              {eyebrow}
            </p>
          )}

          <h2 className="bebas mb-6 text-4xl uppercase leading-[0.95] text-white max-sm:text-balance sm:text-5xl md:text-6xl">
            {line1}
            <DecryptText text={highlight} className="block text-bt-red" />
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          {subheading && (
            <p className="mx-auto mb-4 max-w-xl text-lg font-semibold text-white">
              {subheading}
            </p>
          )}

          <p className="mx-auto mb-10 max-w-xl text-light-grey">{paragraph}</p>
        </Reveal>

        <Reveal delay={0.2}>
          <CaseStudiesCTA label={label} />
        </Reveal>
      </div>
    </section>
  );
}
