"use client";

import Link from "next/link";
import { useBookCallModal } from "@/components/ui/BookCallModal";
import Reveal from "@/components/ui/Reveal";
import content from "@/content/footer.json";
import siteInfo from "@/content/siteInfo.json";

const { tagline, copyright, columnLabels } = content;
const { logo, contactDetails, socials } = siteInfo;
const footerLinks = {
  services: content.services,
  company: content.company,
  // "Book a Strategy Call" and "Contact Us" bookend the shared social links
  // so every place on the site links to the same social accounts.
  connect: [
    content.connect[0],
    ...socials,
    content.connect[1],
  ],
};

export default function Footer() {
  const { open: openBookCallModal } = useBookCallModal();

  return (
    <footer className="border-t-2 border-bt-red bg-dark-grey">
      <div className="mx-auto px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <Reveal className="max-sm:col-span-2">
            <h2
              className="bebas mb-4 text-2xl uppercase text-bt-red sm:text-3xl"
            >
              {logo}
            </h2>

            <p className="mb-8 max-w-sm text-light-grey">
              {tagline}
            </p>

            <ul className="space-y-2">
              {contactDetails.map((item) =>
                item.href ? (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="link-nudge text-light-grey hover:text-white"
                    >
                      → {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label} className="text-light-grey">
                    → {item.label}
                  </li>
                )
              )}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-bt-red">
              {columnLabels.services}
            </p>

            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-nudge text-light-grey hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-bt-red">
              {columnLabels.company}
            </p>

            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="link-nudge text-light-grey hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24} className="max-sm:col-span-2">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-bt-red">
              {columnLabels.connect}
            </p>

            <ul className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6 max-sm:gap-y-3 sm:space-y-3">
              {footerLinks.connect.map((item) =>
                item.href ? (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="link-nudge text-light-grey hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={openBookCallModal}
                      className="link-nudge text-light-grey hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                )
              )}
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="relative w-full overflow-hidden border-t border-grey-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/footer_Idea_6.gif" alt={logo} width={2560} height={500} loading="lazy" className="block w-full" />
      </div>

      <div className="mx-auto flex flex-col items-center justify-between gap-4 border-t border-grey-1 px-6 py-8 sm:flex-row md:px-12 lg:px-20">
        <p className="text-sm text-light-grey">
          {`© ${new Date().getFullYear()} BrandThink. All Rights Reserved.`}
        </p>

        <div className="flex flex-wrap justify-center gap-x-6 text-xs uppercase tracking-[0.2em] text-light-grey">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="py-2 transition-colors hover:text-white"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
