import { notFound } from 'next/navigation';
import { supabase, label } from '@/lib/supabase';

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
  const description = b.description?.slice(0, 160) || `Read or download the Class ${b.grade} ${label(b.subject)} book (PDF) for free.`;
  return { title, description, openGraph: { title, description, images: b.cover_url ? [b.cover_url] : [] } };
}

export default async function BookPage({ params }) {
  const b = await getBook(params);
  if (!b) notFound();
  const name = `${b.board}-class-${b.grade}-${b.subject}.pdf`;

  return (
    <div className="wrap book">
      <p className="crumb">{b.board.toUpperCase()} / Class {b.grade} / {label(b.subject)}</p>
      <div className="top">
        {b.cover_url && <img className="cover" src={b.cover_url} alt={`${b.title} cover`} />}
        <div>
          <h1>Class {b.grade} {label(b.subject)} Book PDF</h1>
          <p className="meta">{[b.publisher, b.session].filter(Boolean).join(' · ')}</p>
          {b.description && <p className="desc">{b.description}</p>}
          <a className="btn" href={`${b.pdf_url}?download=${name}`}>Download PDF</a>
        </div>
      </div>
      <iframe className="viewer" src={b.pdf_url} title={b.title} />
      {b.chapters?.length > 0 && (
        <section>
          <h2>Chapters</h2>
          <ol className="chapters">{b.chapters.map((c, i) => <li key={i}>{c}</li>)}</ol>
        </section>
      )}
    </div>
  );
}
