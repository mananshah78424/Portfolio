import { Bricolage_Grotesque, Caveat, Geist_Mono } from 'next/font/google';
import { links, site } from '@/data/site';
import './globals.css';

// Paragraphs (summaries, highlights). The optical-size axis keeps small text crisp.
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  axes: ['opsz'],
});

// The site's original voice: headings, names, subtitles, dates, tags.
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Handwritten accent: the "tinkering with" line and photo captions.
const caveat = Caveat({
  variable: '--font-caveat',
  subsets: ['latin'],
});

const title = `${site.name} Portfolio`;

export const metadata = {
  title,
  description: site.description,
  authors: [{ name: site.name, url: links.github }],
  openGraph: {
    type: 'website',
    title,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.description,
  },
};

export const viewport = {
  themeColor: '#171717',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geistMono.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
