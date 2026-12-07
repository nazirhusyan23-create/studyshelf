import './globals.css';
import Link from 'next/link';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-head' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });
const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(site),
  title: { default: 'Bookshelf | Free school textbooks', template: '%s | Bookshelf' },
  description: 'Read or download school textbooks as PDF, free, for every board and class.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <header className="bar">
          <Link href="/" className="logo">Bookshelf</Link>
          <nav><Link href="/">All books</Link></nav>
        </header>
        <main>{children}</main>
        <footer className="foot">
          Books are shared for free educational use. Rights remain with their publishers.
        </footer>
      </body>
    </html>
  );
}
