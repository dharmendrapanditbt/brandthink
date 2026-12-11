import type { Metadata } from 'next';
import Script from 'next/script';
import '@/styles/landing.css';
import '@/styles/landing-site.css';

export const metadata: Metadata = {
  title: 'Best Performance Marketing Agency in Bangalore',
  description:
    'Top performance marketing agency in Bangalore delivering measurable ROI through Google Ads, Meta Ads, and data-driven paid media campaigns.',
  robots: {
    index: true,
    follow: true,
    googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  alternates: {
    canonical: 'https://thebrandthink.com/performance-marketing-agency-in-bangalore/',
  },
  openGraph: {
    locale: 'en_US',
    type: 'article',
    title: 'Best Performance Marketing Agency in Bangalore',
    description:
      'Top performance marketing agency in Bangalore delivering measurable ROI through Google Ads, Meta Ads, and data-driven paid media campaigns.',
    url: 'https://thebrandthink.com/performance-marketing-agency-in-bangalore/',
    siteName: 'BrandThink',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.png', shortcut: '/icon.png', apple: '/icon.png' },
};

// The page uses the main site's fonts (Bebas Neue + DM Sans, loaded by the
// root layout), so this layout loads no fonts of its own.

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=AW-11298616134" />
      <Script id="gads-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-11298616134');
      `}</Script>
      <Script id="fb-pixel" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '3498047713779428');
        fbq('init', '1022067106009344');
        fbq('init', '1946109352864410');
        fbq('track', 'PageView');
      `}</Script>
      <noscript><img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=1022067106009344&ev=PageView&noscript=1" /></noscript>
      {children}
    </div>
  );
}
