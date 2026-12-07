import Link from 'next/link';
import { notFound } from 'next/navigation';
import BookCard from '@/components/BookCard';
import { supabase, label, catName, mb } from '@/lib/supabase';

export const revalidate = 60;

async function getBook({ board, grade, subject }) {
  const { data } = await supabase.from('books').select('*')
    .eq('board', board).eq('grade', grade).eq('subject', subject).maybeSingle();
  return data;
}

export async function generateMetadata({ params }) {
  const b = await getBook(params);
  if (!b) return {};
  const title = `Class ${b.grade} ${label(b.subject)} Book PDF | ${b.board.toUpperCase()}`;
  const description = b.description?.slice(0, 160) || `Download the Class ${b.grade} ${label(b.subject)} book in PDF for free.`;
  return { title, description, keywords: b.tags, openGraph: { title, description, images: b.cover_url ? [b.cover_url] : [] } };
}

export default async function BookPage({ params }) {
  const b = await getBook(params);
  if (!b) notFound();
  const { data: rel } = await supabase.from('books').select('*').eq('grade', b.grade).neq('id', b.id).limit(6);
  const related = rel || [];
  const title = `Class ${b.grade} ${label(b.subject)} Book PDF`;
  const file = `${b.board}-class-${b.grade}-${b.subject}.pdf`;
  const site = process.env.NEXT_PUBLIC_SITE_URL || '';
  const share = encodeURIComponent(`${title} ${site}/books/${b.board}/${b.grade}/${b.subject}`);

  return (
    <div className="wrap">
      <p className="crumb"><Link href="/">Home</Link> / <Link href={`/?grade=${b.grade}`}>Class {b.grade} Books</Link> / {title}</p>

      <section className="panel info">
        {b.cover_url ? <img className="thumb" src={b.cover_url} alt={`${title} cover`} /> : <div className="thumb ph">{label(b.subject)}</div>}
        <div>
          <p className="badges"><span className="pill">PDF{b.file_size ? ` (${mb(b.file_size)})` : ''}</span><span className="pill ok">Public</span></p>
          <h1>{title}</h1>
          <dl className="facts">
            <dt>Category</dt><dd><Link href={`/?grade=${b.grade}`}>{catName(b)}</Link></dd>
            <dt>Author</dt><dd>{b.publisher}</dd>
            {b.session && <><dt>Session</dt><dd>{b.session}</dd></>}
            <dt>Posted on</dt><dd>{new Date(b.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</dd>
          </dl>
          <div className="actions">
            <a className="btn" href={`${b.pdf_url}?download=${file}`}>Download PDF</a>
            <a className="btn alt" href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener">Share on WhatsApp</a>
          </div>
        </div>
      </section>

      <iframe className="viewer" src={b.pdf_url} title={title} />

      <section className="panel">
        <h2>Overview</h2>
        <p>{b.description || `Download the ${title} for free.`}</p>
        <a className="btn" href={`${b.pdf_url}?download=${file}`}>Download PDF{b.file_size ? ` (${mb(b.file_size)})` : ''}</a>
        {b.chapters?.length > 0 && <><h2 className="gap">Chapters</h2><ol className="chapters">{b.chapters.map((c, i) => <li key={i}>{c}</li>)}</ol></>}
        {b.tags && <><h2 className="gap">Tags</h2><p className="muted">{b.tags}</p></>}
        <h2 className="gap">Copyright policy</h2>
        <p className="muted">This website is for educational purposes only and does not intend to infringe any copyright. If you own the copyright of this content and want it removed, please contact us and it will be removed promptly.</p>
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="h1 small">Related Books</h2>
          <div className="grid">{related.map((r) => <BookCard key={r.id} b={r} />)}</div>
        </section>
      )}
    </div>
  );
}
