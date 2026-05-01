import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ShilpoKotha by Aarong | Premium Sustainable Creative Lifestyle',
  description: 'ShilpoKotha is a premium sustainable creative lifestyle brand from Bangladesh. Discover aesthetic stationery, journaling culture, eco-conscious products, and modern South Asian creativity.',
  keywords: [
    'ShilpoKotha',
    'Aarong',
    'Sustainable stationery',
    'Eco-friendly products',
    'Journaling culture',
    'Creative lifestyle',
    'Sustainable fashion',
    'Bangladesh',
    'Korean studygram',
    'Aesthetic stationery'
  ],
  authors: [{ name: 'ShilpoKotha' }],
  creator: 'Aarong',
  publisher: 'ShilpoKotha',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shilpokotha.aarong.com',
    siteName: 'ShilpoKotha by Aarong',
    title: 'ShilpoKotha by Aarong | Premium Sustainable Creative Lifestyle',
    description: 'Where creativity, culture, and mindful living come together.',
    images: [
      {
        url: 'https://shilpokotha.aarong.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ShilpoKotha - Create Your Own Kotha',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShilpoKotha by Aarong',
    description: 'Premium Sustainable Creative Lifestyle Brand',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  icons: {
    icon: '/favicon.ico',
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#f97316" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
