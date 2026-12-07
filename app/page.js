import Link from 'next/link';
import BookCard from '@/components/BookCard';
import Ad from '@/components/Ad';
import { supabase, catLink } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home({ searchParams }) {
  const cat = searchParams.cat;
  const q = (searchParams.q || '').replace(/[^\w\s-]/g, '').trim();
  let query = supabase.from('books').select('*').order('created_at', { ascending: false }).limit(200);
  if (cat) query = query.eq('category', cat);
  if (q) query = query.ilike('title', `%${q}%`);
  const { data } = await query;
  const books = data || [];
  const filtered = cat || q;
  const groups = {};
  books.forEach((b) => { (groups[b.category || 'Other'] ||= []).push(b); });
  const names = Object.keys(groups).sort();

  return (
    <>
      {!filtered && (
        <section className="hero">
          <div className="hwrap">
            <h1>Free books for every class</h1>
            <p>Read online or download textbooks, notes and guides as PDF. No sign up needed.</p>
            <form action="/" className="hsearch" role="search">
              <input name="q" placeholder="Search for a book, e.g. mathematics" aria-label="Search books" />
              <button>Search</button>
            </form>
            <div className="chips">{names.slice(0, 8).map((c) => <Link key={c} href={catLink(c)}>{c}</Link>)}</div>
            <p className="stats">{books.length} books · {names.length} categories</p>
          </div>
        </section>
      )}
      <div className="wrap">
        <Ad />
        {filtered ? (
          <>
            <h1 className="h1">{q ? `Results for “${q}”` : cat}</h1>
            <p><Link href="/" className="more">Show all books</Link></p>
            {books.length === 0 && <p className="empty">No books found.</p>}
            <div className="grid">{books.map((b) => <BookCard key={b.id} b={b} />)}</div>
          </>
        ) : (
          <>
            {books.length === 0 && <p className="empty">No books yet.</p>}
            {books.length > 0 && (
              <section className="sec">
                <div className="sechead"><h2>Latest books</h2></div>
                <div className="grid">{books.slice(0, 6).map((b) => <BookCard key={b.id} b={b} />)}</div>
              </section>
            )}
            {names.map((n) => (
              <section className="sec" key={n}>
                <div className="sechead"><h2>{n}</h2><Link href={catLink(n)} className="more">View all</Link></div>
                <div className="grid">{groups[n].slice(0, 6).map((b) => <BookCard key={b.id} b={b} />)}</div>
              </section>
            ))}
          </>
        )}
        <Ad />
      </div>
    </>
  );
}
