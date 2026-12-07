import Link from 'next/link';
import { supabase, label, bookPath } from '@/lib/supabase';

export const revalidate = 60;

export default async function Home({ searchParams }) {
  const { grade, board } = searchParams;
  let q = supabase.from('books').select('*').order('grade').order('subject');
  if (grade) q = q.eq('grade', grade);
  if (board) q = q.eq('board', board);
  const { data } = await q;
  const books = data || [];
  const { data: allRows } = await supabase.from('books').select('board,grade');
  const all = allRows || [];
  const grades = [...new Set(all.map((b) => b.grade))].sort((a, b) => a - b);
  const boards = [...new Set(all.map((b) => b.board))];
  const href = (g, b) => `/?${new URLSearchParams({ ...(g && { grade: g }), ...(b && { board: b }) })}`;

  return (
    <div className="wrap">
      <h1 className="hero">Your textbooks, free to read and download.</h1>
      <div className="filters">
        <Link href={href(null, board)} className={!grade ? 'on' : ''}>All classes</Link>
        {grades.map((g) => (
          <Link key={g} href={href(g, board)} className={grade === g ? 'on' : ''}>Class {g}</Link>
        ))}
        {boards.length > 1 && boards.map((b) => (
          <Link key={b} href={href(grade, b)} className={board === b ? 'on' : ''}>{b.toUpperCase()}</Link>
        ))}
      </div>
      {books.length === 0 && <p className="empty">No books yet. Sign in at /admin to upload the first one.</p>}
      <div className="grid">
        {books.map((b) => (
          <Link key={b.id} href={bookPath(b)} className="card" style={{ '--hue': (b.subject.length * 47) % 360 }}>
            {b.cover_url ? <img src={b.cover_url} alt={`${b.title} cover`} loading="lazy" /> : <div className="ph">{label(b.subject)}</div>}
            <h3>{label(b.subject)}</h3>
            <p>Class {b.grade} &middot; {b.board.toUpperCase()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
