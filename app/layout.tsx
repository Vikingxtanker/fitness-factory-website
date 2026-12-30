import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { gymConfig } from '@/config/gym';

export const metadata: Metadata = {
  title: gymConfig.seo.title,
  description: gymConfig.seo.description,
  generator: "Fitness Factory",
  openGraph: {
    type: 'website',
    title: gymConfig.seo.openGraphTitle ?? gymConfig.seo.title,
    description: gymConfig.seo.openGraphDescription ?? gymConfig.seo.description,
    images: []
  },
  twitter: { card: gymConfig.seo.twitterCard }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMEwcGFU.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
