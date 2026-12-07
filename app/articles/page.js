import Link from 'next/link';
import Ad from '@/components/Ad';
import { supabase, fdate } from '@/lib/supabase';

export const revalidate = 60;
export const metadata = { title: 'Articles, Study Tips and Exam Papers', description: 'Original study articles, exam tips and solved papers for students.', alternates: { canonical: '/articles' } };

export default async function Articles({ searchParams }) {
  let q = supabase.from('articles').select('*').order('created_at', { ascending: false });
  if (searchParams.kind) q = q.eq('kind', searchParams.kind);
  const { data } = await q;
  const list = data || [];
  return (
    <div className="wrap">
      <h1 className="h1">Articles and Papers</h1>
      <p className="filters">
        <Link href="/articles">All</Link><Link href="/articles?kind=article">Articles</Link><Link href="/articles?kind=paper">Exam papers</Link>
      </p>
      <Ad />
      {list.length === 0 && <p className="empty">Nothing here yet.</p>}
      <div className="alist">
        {list.map((a) => (
          <article key={a.id} className="panel">
            <span className="tag">{a.kind === 'paper' ? 'Exam paper' : 'Article'}</span>
            <h2><Link href={`/articles/${a.slug}`}>{a.title}</Link></h2>
            {a.excerpt && <p>{a.excerpt}</p>}
            <p className="muted">{fdate(a.created_at)}{a.category ? ` · ${a.category}` : ''}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
