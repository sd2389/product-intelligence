import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Product Intelligence Platform',
  description: 'A comprehensive product management intelligence platform that combines analytics, customer feedback, and roadmap planning to help you make informed product decisions.',
  keywords: ['product management', 'analytics', 'customer feedback', 'roadmap', 'data-driven decisions'],
  authors: [{ name: 'Smit Desai' }],
  creator: 'Smit Desai',
  publisher: 'Product Intelligence Platform',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://product-intelligence.vercel.app',
    title: 'Product Intelligence Platform',
    description: 'A comprehensive product management intelligence platform that combines analytics, customer feedback, and roadmap planning.',
    siteName: 'Product Intelligence Platform',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product Intelligence Platform',
    description: 'A comprehensive product management intelligence platform that combines analytics, customer feedback, and roadmap planning.',
    creator: '@smssmit',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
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
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}