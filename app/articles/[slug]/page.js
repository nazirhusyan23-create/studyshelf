import Link from 'next/link';
import { notFound } from 'next/navigation';
import Ad from '@/components/Ad';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import PrintButton from '@/components/PrintButton';
import CopyLink from '@/components/CopyLink';
import ReadProgress from '@/components/ReadProgress';
import { renderPaper, withToc } from '@/lib/latex';
import { supabase, fdate, SITE, SITE_NAME } from '@/lib/supabase';

export const revalidate = 60;

async function getArticle(slug) {
  const { data } = await supabase.from('articles').select('*').eq('slug', slug).maybeSingle();
  return data;
}

export async function generateMetadata({ params }) {
  const a = await getArticle(params.slug);
  if (!a) return {};
  const description = (a.excerpt || a.body.replace(/[#*_{}$\\]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 155);
  return { title: a.title, description, alternates: { canonical: `/articles/${a.slug}` }, openGraph: { title: a.title, description, type: 'article', url: `/articles/${a.slug}`, siteName: SITE_NAME }, twitter: { card: 'summary', title: a.title, description } };
}

const iconFor = (a) => (/math/i.test(`${a.category} ${a.title}`) ? 'calc' : a.kind === 'paper' ? 'paper' : 'file');

export default async function ArticlePage({ params }) {
  const a = await getArticle(params.slug);
  if (!a) notFound();
  const { html, toc } = withToc(renderPaper(a.body));
  const mins = Math.max(1, Math.round(a.body.split(/\s+/).length / 180));
  let rq = supabase.from('articles').select('id,slug,title,kind,category,created_at').neq('id', a.id).order('created_at', { ascending: false }).limit(4);
  if (a.category) rq = rq.eq('category', a.category);
  const { data: rel } = await rq;
  const url = `${SITE}/articles/${a.slug}`;
  const wa = encodeURIComponent(`${a.title} ${url}`);

  return (
    <>
      <ReadProgress />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE}/articles` }, { '@type': 'ListItem', position: 3, name: a.title, item: url }] }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.created_at, dateModified: a.updated_at || a.created_at, description: a.excerpt || undefined, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE } }} />
      <header className="ahero noprint">
        <div className="awrap1">
          <p className="crumb2"><Link href="/">Home</Link> / <Link href="/articles">Articles</Link></p>
          <span className="kind"><Icon name={iconFor(a)} size={16} /> {a.kind === 'paper' ? 'Exam paper' : 'Article'}</span>
          <h1>{a.title}</h1>
          <ul className="meta2">
            <li><Icon name="calendar" /> {fdate(a.created_at)}</li>
            <li><Icon name="clock" /> {mins} min read</li>
            {a.category && <li><Icon name="tag" /> {a.category}</li>}
          </ul>
        </div>
      </header>

      <div className="awrap">
        <div className="amain">
          <div className="share noprint">
            <a className="sbtn wa" href={`https://wa.me/?text=${wa}`} target="_blank" rel="noopener"><Icon name="chat" /> WhatsApp</a>
            <CopyLink />
            <PrintButton />
          </div>
          <Ad />
          <article className="panel">
            <h1 className="onlyprint">{a.title}</h1>
            <div className="paper" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
          <div className="share noprint">
            <span className="muted"><Icon name="bulb" /> Found this useful? Share it with a friend.</span>
            <a className="sbtn wa" href={`https://wa.me/?text=${wa}`} target="_blank" rel="noopener"><Icon name="share" /> Share</a>
          </div>
          <Ad />
          {(rel || []).length > 0 && (
            <section className="noprint">
              <h2 className="h1 small"><Icon name="book" size={22} /> More to read</h2>
              <div className="rlist">
                {rel.map((r) => (
                  <Link key={r.id} href={`/articles/${r.slug}`} className="rcard">
                    <span className="ibox"><Icon name={iconFor(r)} size={22} /></span>
                    <span><strong>{r.title}</strong><small>{fdate(r.created_at)}</small></span>
                    <Icon name="arrow" className="go" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
        {toc.length > 1 && (
          <aside className="toc noprint" aria-label="Table of contents">
            <p><Icon name="list" /> In this article</p>
            <ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol>
          </aside>
        )}
      </div>
    </>
  );
}
