import { notFound } from 'next/navigation';
import { PAGES } from '@/lib/pages';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));

export function generateMetadata({ params }) {
  const p = PAGES[params.page];
  return p ? { title: p.title, description: p.description || `Learn about StudyShelf, our educational resources and website policies.`, alternates: { canonical: `/${params.page}` } } : {};
}

export default function StaticPage({ params }) {
  const p = PAGES[params.page];
  if (!p) notFound();
  return (
    <div className="wrap narrow">
      <article className="panel prose">
        <h1>{p.title}</h1>
        {p.body.filter(Boolean).map((t, i) => {
          const lines = t.split('\n');
          return lines[0].startsWith('## ')
            ? <section key={i}><h2>{lines[0].slice(3)}</h2>{lines.slice(1).filter(Boolean).map((line, j) => <p key={j}>{line}</p>)}</section>
            : <p key={i}>{t}</p>;
        })}
      </article>
    </div>
  );
}
