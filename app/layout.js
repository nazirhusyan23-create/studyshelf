import './globals.css';
import Link from 'next/link';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'Bookshelf | Free school textbooks PDF', template: '%s | Bookshelf' },
  description: 'Download free school textbooks as PDF for every board and class.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <div className="topbar"><span>Free textbooks for every student</span></div>
        <header className="head">
          <Link href="/" className="logo">Bookshelf</Link>
          <form action="/" className="search" role="search">
            <input name="q" placeholder="Search books, e.g. mathematics" aria-label="Search books" />
            <button>Search</button>
          </form>
        </header>
        <nav className="cats" aria-label="Classes">
          <Link href="/">Home</Link>
          {[9, 10, 11, 12].map((g) => <Link key={g} href={`/?grade=${g}`}>Class {g} Books</Link>)}
        </nav>
        <main>{children}</main>
        <footer className="foot">
          <div className="fwrap">
            <div><strong>Bookshelf</strong><p>A free library of school textbooks for students and teachers.</p></div>
            <div><strong>Browse</strong>{[9, 10, 11, 12].map((g) => <Link key={g} href={`/?grade=${g}`}>Class {g}</Link>)}</div>
            <div><strong>Copyright</strong><p>Shared for educational use only. If you own a book here and want it removed, contact us and it will be taken down.</p></div>
          </div>
          <p className="copy">© {new Date().getFullYear()} Bookshelf. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
