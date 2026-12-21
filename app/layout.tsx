import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { site } from './site';
import './globals.css';

const sans = localFont({
  src: '../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-sans',
  display: 'swap',
});
const mono = localFont({
  src: [
    {
      path: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
      weight: '400',
    },
    {
      path: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
      weight: '500',
    },
    {
      path: '../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff2',
      weight: '600',
    },
  ],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Michael Justice | Software Engineer & Maker',
    description: 'Full stack engineering, cloud-native applications, and a maker’s mindset.',
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Michael Justice',
    images: [{ url: site.socialImage, width: 1200, height: 630, alt: site.socialImageAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Michael Justice | Software Engineer & Maker',
    images: [{ url: site.socialImage, alt: site.socialImageAlt }],
    description: 'Full stack engineering, cloud-native applications, and a maker’s mindset.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
