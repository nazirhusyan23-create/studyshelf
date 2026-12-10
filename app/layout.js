import 'katex/dist/katex.min.css';
import './globals.css';
import Link from 'next/link';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';
import Icon from '@/components/Icon';
import { supabase, catLink, ADSENSE_CLIENT, SITE } from '@/lib/supabase';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });
const site = SITE;

export const revalidate = 60;

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'StudyShelf | Study Resources, Textbooks & Solved Exercises', template: '%s | StudyShelf' },
  description: 'Explore study resources, textbook information, original mathematics solutions and exam preparation guides for students. Read useful learning material on StudyShelf.',
  applicationName: 'StudyShelf',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  category: 'education',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'StudyShelf', title: 'StudyShelf | Study Resources, Textbooks & Solved Exercises', description: 'Study resources, textbook information, original solutions and exam preparation guides for students.', url: '/', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title: 'StudyShelf | Study Resources & Solved Exercises', description: 'Study resources, original solutions and exam preparation guides for students.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  other: { 'google-adsense-account': ADSENSE_CLIENT },
};

export default async function RootLayout({ children }) {
  const { data } = await supabase.from('books').select('category');
  const cats = [...new Set((data || []).map((b) => b.category).filter(Boolean))].sort();
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <head>
        <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'StudyShelf', url: site }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'StudyShelf', url: site, potentialAction: { '@type': 'SearchAction', target: `${site}/?q={search_term_string}`, 'query-input': 'required name=search_term_string' } }) }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="topbar"><span><Icon name="zap" size={14} /> Free books, solved exercises and exam papers for every student</span></div>
        <header className="head">
          <Link href="/" className="logo" aria-label="StudyShelf home"><span className="mark"><Icon name="book" size={20} /></span>StudyShelf</Link>
          <nav className="hnav" aria-label="Main">
            <Link href="/"><Icon name="home" size={16} /> Home</Link>
            <Link href="/#books"><Icon name="book" size={16} /> Books</Link>
            <Link href="/articles"><Icon name="file" size={16} /> Articles</Link>
            <Link href="/about-us">About</Link>
          </nav>
          <form action="/" className="search" role="search">
            <input name="q" placeholder="Search books" aria-label="Search books" />
            <button aria-label="Search"><Icon name="search" size={18} /></button>
          </form>
        </header>
        <nav className="cats" aria-label="Categories">
          {cats.map((c) => <Link key={c} href={catLink(c)}>{c}</Link>)}
        </nav>
        <main id="main-content">{children}</main>
        <footer className="foot">
          <div className="fwrap">
            <div>
              <p className="flogo"><span className="mark"><Icon name="book" size={18} /></span>StudyShelf</p>
              <p>Study resources, textbook information, original solved exercises and exam preparation guides for students.</p>
            </div>
            <div><strong>Explore</strong><Link href="/">Home</Link><Link href="/articles">Articles and papers</Link>{cats.slice(0, 4).map((c) => <Link key={c} href={catLink(c)}>{c}</Link>)}</div>
            <div><strong>Information</strong><Link href="/about-us">About Us</Link><Link href="/contact-us">Contact Us</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms and Conditions</Link><Link href="/disclaimer">Disclaimer and Copyright</Link></div>
          </div>
          <p className="copy">© {new Date().getFullYear()} StudyShelf. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
