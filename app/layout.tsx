import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://muhammadreda.com'),
  title: {
    default: 'Muhammad Reda | Marketing Specialist & Growth Strategist',
    template: '%s | Muhammad Reda',
  },
  description: 'Helping brands grow through strategic marketing, content creation, and performance-driven campaigns. Expert in marketing strategy, social media management, and brand positioning.',
  keywords: ['Marketing Specialist', 'Growth Strategist', 'Content Marketing', 'Social Media Management', 'Brand Positioning', 'Performance Marketing', 'Marketing Consultant'],
  authors: [{ name: 'Muhammad Reda' }],
  creator: 'Muhammad Reda',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://muhammadreda.com',
    title: 'Muhammad Reda | Marketing Specialist & Growth Strategist',
    description: 'Helping brands grow through strategic marketing, content creation, and performance-driven campaigns.',
    siteName: 'Muhammad Reda Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Muhammad Reda - Marketing Specialist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Reda | Marketing Specialist & Growth Strategist',
    description: 'Helping brands grow through strategic marketing, content creation, and performance-driven campaigns.',
    creator: '@muhammadreda',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
