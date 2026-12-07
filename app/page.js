import Link from 'next/link';
import BookCard from '@/components/BookCard';
import Ad from '@/components/Ad';
import { supabase } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home({ searchParams }) {
  const cat = searchParams.cat;
  const q = (searchParams.q || '').replace(/[^\w\s-]/g, '').trim();
  let query = supabase.from('books').select('*').order('created_at', { ascending: false });
  if (cat) query = query.eq('category', cat);
  if (q) query = query.ilike('title', `%${q}%`);
  const { data } = await query;
  const books = data || [];

  return (
    <div className="wrap">
      <Ad />
      <h1 className="h1">{q ? `Results for “${q}”` : cat || 'Latest Books'}</h1>
      {(cat || q) && <p><Link href="/" className="more">Show all books</Link></p>}
      {books.length === 0 && <p className="empty">No books found.</p>}
      <div className="grid">{books.map((b) => <BookCard key={b.id} b={b} />)}</div>
      <Ad />
    </div>
  );
}
