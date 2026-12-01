import type { Metadata } from "next";
import Script from "next/script";
import siteInfo from "@/content/siteInfo.json";
import MainSiteWrapper from "@/components/ui/MainSiteWrapper";
import { SITE_URL } from "@/lib/site-url";
import './globals.css';

const SITE_DESCRIPTION =
  "BrandThink is a growth marketing agency and performance marketing partner for modern brands. We engineer a compounding growth engine and marketing systems using brand strategy, AI, MarTech, and performance marketing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "BrandThink | Growth Systems for Modern Brands and Businesses",
    template: "%s | BrandThink",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "BrandThink",
    "growth marketing agency",
    "growth engine",
    "growth systems",
    "brand strategy",
    "performance marketing",
    "AI marketing",
    "content strategy",
    "creative technology",
    "marketing agency India",
  ],
  authors: [{ name: "BrandThink" }],
  creator: "BrandThink",
  publisher: "BrandThink",
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "BrandThink",
    title: "BrandThink | Growth Systems for Modern Brands and Businesses",
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "BrandThink" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandThink | Growth Systems for Modern Brands and Businesses",
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BrandThink",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description: SITE_DESCRIPTION,
  email: "hello@thebrandthink.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: `${SITE_URL}/contact/`,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: siteInfo.addressLocality,
    addressCountry: siteInfo.addressCountry,
  },
  areaServed: "Worldwide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <meta name="google-site-verification" content="nI0TddYUZly_iSURipKMF1KNsC6yNlQ9t-LjhVtrDho" />
      </head>
      <body>
        <MainSiteWrapper>{children}</MainSiteWrapper>
        {/* Google tag (gtag.js) — loaded once the page has finished loading so it stays off the critical path */}
        <Script strategy="lazyOnload" src="https://www.googletagmanager.com/gtag/js?id=G-3WDXP0WKFG" />
        <Script id="gtag-init" strategy="lazyOnload">{`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-3WDXP0WKFG');
`}</Script>
      </body>
    </html>
  );
}
