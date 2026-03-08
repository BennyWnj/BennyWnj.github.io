import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bennywnj.github.io'),
  title: 'Bingyao Wang | AI / Search / Full-Stack Engineer',
  description:
    'Technical portfolio of Bingyao Wang, software engineer and technical leader building AI systems, search products, and scalable full-stack platforms.',
  openGraph: {
    title: 'Bingyao Wang | Technical Portfolio',
    description:
      'AI systems, search products, and full-stack engineering with product-focused execution.',
    url: 'https://bennywnj.github.io',
    siteName: 'Bingyao Wang Portfolio',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bingyao Wang | Technical Portfolio',
    description:
      'Software engineer building AI systems, search products, and agentic tools.'
  },
  alternates: {
    canonical: 'https://bennywnj.github.io'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
