import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://enox.website'),
  title: 'Enox Admin',
  description: 'Enox AI Platform Admin Dashboard',
  openGraph: {
    title: 'Enox Admin',
    description: 'Enox AI Platform Admin Dashboard',
    url: 'https://enox.website',
    images: [
      {
        url: '/enox.png',
        width: 1200,
        height: 630,
        alt: 'Enox Admin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enox Admin',
    description: 'Enox AI Platform Admin Dashboard',
    images: ['/enox.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6941359487695831"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
