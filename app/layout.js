import 'katex/dist/katex.min.css';
import './globals.css';
import Link from 'next/link';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';
import Icon from '@/components/Icon';
import { supabase, catLink, ADSENSE_CLIENT } from '@/lib/supabase';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const revalidate = 60;

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'Bookshelf | Free books PDF', template: '%s | Bookshelf' },
  description: 'Download free books as PDF for every class and subject, plus study articles and solved exam papers.',
  alternates: { canonical: '/' },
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
        <div className="topbar"><span><Icon name="zap" size={14} /> Free books, solved exercises and exam papers for every student</span></div>
        <header className="head">
          <Link href="/" className="logo"><span className="mark"><Icon name="book" size={20} /></span>Bookshelf</Link>
          <nav className="hnav" aria-label="Main">
            <Link href="/"><Icon name="home" size={16} /> Home</Link>
            <Link href="/articles"><Icon name="file" size={16} /> Articles</Link>
          </nav>
          <form action="/" className="search" role="search">
            <input name="q" placeholder="Search books" aria-label="Search books" />
            <button aria-label="Search"><Icon name="search" size={18} /></button>
          </form>
        </header>
        <nav className="cats" aria-label="Categories">
          {cats.map((c) => <Link key={c} href={catLink(c)}>{c}</Link>)}
        </nav>
        <main>{children}</main>
        <footer className="foot">
          <div className="fwrap">
            <div>
              <p className="flogo"><span className="mark"><Icon name="book" size={18} /></span>Bookshelf</p>
              <p>A free library of books, solved exercises and exam papers for students and teachers.</p>
            </div>
            <div><strong>Explore</strong><Link href="/">Home</Link><Link href="/articles">Articles and papers</Link>{cats.slice(0, 4).map((c) => <Link key={c} href={catLink(c)}>{c}</Link>)}</div>
            <div><strong>Information</strong><Link href="/about-us">About Us</Link><Link href="/contact-us">Contact Us</Link><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms and Conditions</Link><Link href="/disclaimer">Disclaimer and Copyright</Link></div>
          </div>
          <p className="copy">© {new Date().getFullYear()} Bookshelf. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
