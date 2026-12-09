import Link from 'next/link';
import { notFound } from 'next/navigation';
import BookCard from '@/components/BookCard';
import Ad from '@/components/Ad';
import JsonLd from '@/components/JsonLd';
import { supabase, catLink, mb, SITE, SITE_NAME } from '@/lib/supabase';

export const revalidate = 60;

async function getBook(slug) {
  const col = /^[0-9a-f-]{36}$/.test(slug) ? 'id' : 'slug';
  const { data } = await supabase.from('books').select('*').eq(col, slug).maybeSingle();
  return data;
}

export async function generateMetadata({ params }) {
  const b = await getBook(params.slug);
  if (!b) return {};
  const title = `${b.title} PDF`;
  const description = b.description?.slice(0, 160) || `Download ${b.title} in PDF for free.`;
  return { title, description, keywords: b.tags ? String(b.tags).split(',').map((x) => x.trim()).filter(Boolean) : undefined, alternates: { canonical: `/books/${b.slug || b.id}` }, openGraph: { type: 'book', title, description, url: `/books/${b.slug || b.id}`, siteName: SITE_NAME, images: b.cover_url ? [{ url: b.cover_url, alt: `${b.title} cover` }] : [] }, twitter: { card: 'summary_large_image', title, description, images: b.cover_url ? [b.cover_url] : [] } };
}

export default async function BookPage({ params }) {
  const b = await getBook(params.slug);
  if (!b) notFound();
  let rq = supabase.from('books').select('*').neq('id', b.id).limit(6);
  if (b.category) rq = rq.eq('category', b.category);
  const { data: rel } = await rq;
  const related = rel || [];
  const dl = `/download/${b.slug || b.id}`;
  const share = encodeURIComponent(`${b.title} ${SITE}/books/${b.slug || b.id}`);

  return (
    <div className="wrap">
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, ...(b.category ? [{ '@type': 'ListItem', position: 2, name: b.category, item: `${SITE}${catLink(b.category)}` }] : []), { '@type': 'ListItem', position: b.category ? 3 : 2, name: b.title, item: `${SITE}/books/${b.slug || b.id}` }] }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Book', name: b.title, description: b.description || undefined, image: b.cover_url || undefined, datePublished: b.created_at, inLanguage: 'en', url: `${SITE}/books/${b.slug || b.id}`, publisher: b.publisher ? { '@type': 'Organization', name: b.publisher } : { '@type': 'Organization', name: SITE_NAME, url: SITE } }} />
      <p className="crumb"><Link href="/">Home</Link> / {b.category && <><Link href={catLink(b.category)}>{b.category}</Link> / </>}{b.title}</p>
      <Ad />
      <section className="panel info">
        {b.cover_url ? <img className="thumb" src={b.cover_url} alt={`${b.title} cover`} /> : <div className="thumb ph">{b.title}</div>}
        <div>
          <p className="badges"><span className="pill">PDF{b.file_size ? ` (${mb(b.file_size)})` : ''}</span><span className="pill ok">Public</span></p>
          <h1>{b.title}</h1>
          <dl className="facts">
            {b.category && <><dt>Category</dt><dd><Link href={catLink(b.category)}>{b.category}</Link></dd></>}
            {b.publisher && <><dt>Publisher</dt><dd>{b.publisher}</dd></>}
            {b.session && <><dt>Session</dt><dd>{b.session}</dd></>}
            <dt>Posted on</dt><dd>{new Date(b.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</dd>
          </dl>
          <div className="actions">
            <Link className="btn" href={dl}>Download PDF</Link>
            <a className="btn alt" href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener">Share on WhatsApp</a>
          </div>
        </div>
      </section>
      <iframe className="viewer" src={b.pdf_url} title={b.title} />
      <Ad />
      <section className="panel">
        <h2>Overview</h2>
        <p>{b.description || `Download ${b.title} for free.`}</p>
        <Link className="btn" href={dl}>Download PDF{b.file_size ? ` (${mb(b.file_size)})` : ''}</Link>
        {b.chapters?.length > 0 && <><h2 className="gap">Chapters</h2><ol className="chapters">{b.chapters.map((c, i) => <li key={i}>{c}</li>)}</ol></>}
        {b.tags && <><h2 className="gap">Tags</h2><p className="muted">{b.tags}</p></>}
        <h2 className="gap">Copyright policy</h2>
        <p className="muted">Third-party books and documents remain the property of their respective rights holders. StudyShelf only intends to host material it is authorised to distribute. If you believe this page contains material used without permission, please contact the website owner using the Contact Us page.</p>
      </section>
      <div className="sticky"><Link className="btn" href={dl}>Download PDF{b.file_size ? ` (${mb(b.file_size)})` : ''}</Link></div>
      {related.length > 0 && (
        <section><h2 className="h1 small">Related Books</h2><div className="grid">{related.map((r) => <BookCard key={r.id} b={r} />)}</div></section>
      )}
    </div>
  );
}
