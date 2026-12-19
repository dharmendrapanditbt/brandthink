import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudiesCTA from "@/components/sections/CaseStudiesCTA";
import ServiceAccordion from "@/components/sections/ServiceAccordion";
import {
  OtherServices,
  ServiceHero,
  SubServiceGrid,
} from "@/components/sections/ServiceSections";
import capabilities from "@/content/capabilities.json";
import { serviceSlug } from "@/lib/services";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebrandthink.com";

export function generateStaticParams() {
  return capabilities.items.map((item) => ({ slug: serviceSlug(item.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = capabilities.items.find((item) => serviceSlug(item.title) === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  // The SEO title already ends in "| BrandThink", so skip the layout's
  // "%s | BrandThink" template.
  const title = service.seoTitle;
  const description = service.metaDescription;
  const url = `/services/${slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: service.image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = capabilities.items.find((item) => serviceSlug(item.title) === slug);

  if (!service) {
    notFound();
  }

  const otherServices = capabilities.items
    .filter((item) => item.title !== service.title)
    .map((item) => ({
      title: item.title,
      href: `/services/${serviceSlug(item.title)}`,
      image: item.image,
      description: item.description,
    }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.metaDescription,
        url: `${SITE_URL}/services/${slug}/`,
        image: `${SITE_URL}${service.image}`,
        areaServed: { "@type": "Country", name: "India" },
        provider: { "@type": "ProfessionalService", name: "BrandThink", url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: service.title, item: `${SITE_URL}/services/${slug}/` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ServiceHero
        title={service.title}
        intro={service.intro}
        image={service.image}
        highlights={service.items}
      />

      <section className="bg-off-grey px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red">
              What We Do
            </p>

            <h2 className="bebas text-5xl leading-none text-white sm:text-6xl">
              Sub-Services
            </h2>
          </div>

          <p className="max-w-md text-base leading-relaxed text-light-grey">
            {service.description}
          </p>
        </div>

        <SubServiceGrid items={service.subServices} />
      </section>

      <section className="bg-dark-grey px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-bt-red">
                FAQs
              </p>

              <h2 className="bebas text-5xl leading-none text-white sm:text-6xl">
                Frequently Asked Questions
              </h2>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ServiceAccordion
              items={service.faqs.map((faq) => ({
                title: faq.question,
                description: faq.answer,
              }))}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-grey-1 bg-off-grey px-6 py-24 md:px-12 lg:px-20">
        <h2 className="bebas mb-12 text-4xl leading-none text-white sm:text-5xl">
          Explore Other Services
        </h2>

        <OtherServices services={otherServices} />
      </section>

      <section className="relative overflow-hidden bg-dark-grey py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-bt-red/20 blur-[140px]"
        />

        <div className="relative mx-auto px-6 text-center md:px-12 lg:px-20">
          <h2 className="bebas mb-6 text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
            Ready To Become
            <span className="block text-bt-red">
              The Next Case Study?
            </span>
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-light-grey">
            No pitches. Just a diagnostic of your current growth
            system and a clear path forward.
          </p>

          <CaseStudiesCTA />
        </div>
      </section>
    </>
  );
}
