import Link from 'next/link';
import BookCard from '@/components/BookCard';
import { supabase } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home({ searchParams }) {
  const grade = searchParams.grade;
  const q = (searchParams.q || '').replace(/[^\w\s-]/g, '').trim();
  let query = supabase.from('books').select('*').order('created_at', { ascending: false });
  if (grade) query = query.eq('grade', grade);
  if (q) query = query.or(`title.ilike.%${q}%,subject.ilike.%${q}%`);
  const { data } = await query;
  const books = data || [];
  const heading = q ? `Results for “${q}”` : grade ? `Class ${grade} Text Books` : 'Latest Books';

  return (
    <div className="wrap">
      <h1 className="h1">{heading}</h1>
      {(grade || q) && <p><Link href="/" className="more">Show all books</Link></p>}
      {books.length === 0 && <p className="empty">No books found.</p>}
      <div className="grid">{books.map((b) => <BookCard key={b.id} b={b} />)}</div>
    </div>
  );
}
