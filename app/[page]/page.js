import { notFound } from 'next/navigation';
import { PAGES } from '@/lib/pages';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));

export function generateMetadata({ params }) {
  const p = PAGES[params.page];
  return p ? { title: p.title, alternates: { canonical: `/${params.page}` } } : {};
}

export default function StaticPage({ params }) {
  const p = PAGES[params.page];
  if (!p) notFound();
  return (
    <div className="wrap narrow">
      <article className="panel prose">
        <h1>{p.title}</h1>
        {p.body.filter(Boolean).map((t, i) =>
          t.startsWith('## ') ? <h2 key={i}>{t.slice(3).split('\n')[0]}</h2> : <p key={i}>{t}</p>)}
      </article>
    </div>
  );
}
