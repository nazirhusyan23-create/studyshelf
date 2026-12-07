import Link from 'next/link';
import { notFound } from 'next/navigation';
import Ad from '@/components/Ad';
import JsonLd from '@/components/JsonLd';
import PrintButton from '@/components/PrintButton';
import { renderPaper } from '@/lib/latex';
import { supabase, fdate, SITE, SITE_NAME } from '@/lib/supabase';

export const revalidate = 60;

async function getArticle(slug) {
  const { data } = await supabase.from('articles').select('*').eq('slug', slug).maybeSingle();
  return data;
}

export async function generateMetadata({ params }) {
  const a = await getArticle(params.slug);
  if (!a) return {};
  const description = a.excerpt || a.body.replace(/[\\$#{}]/g, '').slice(0, 155);
  return { title: a.title, description, alternates: { canonical: `/articles/${a.slug}` }, openGraph: { title: a.title, description, type: 'article' } };
}

export default async function ArticlePage({ params }) {
  const a = await getArticle(params.slug);
  if (!a) notFound();
  return (
    <div className="wrap narrow">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.created_at, description: a.excerpt || undefined, mainEntityOfPage: `${SITE}/articles/${a.slug}`, publisher: { '@type': 'Organization', name: SITE_NAME } }} />
      <p className="crumb noprint"><Link href="/">Home</Link> / <Link href="/articles">Articles</Link> / {a.title}</p>
      <article className="panel">
        <h1>{a.title}</h1>
        <p className="muted">{fdate(a.created_at)}{a.category ? ` · ${a.category}` : ''}</p>
        <Ad />
        <div className="paper" dangerouslySetInnerHTML={{ __html: renderPaper(a.body) }} />
        {a.kind === 'paper' && <PrintButton />}
      </article>
      <Ad />
    </div>
  );
}
