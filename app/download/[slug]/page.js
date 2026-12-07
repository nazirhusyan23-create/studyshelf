import Link from 'next/link';
import { notFound } from 'next/navigation';
import Ad from '@/components/Ad';
import DownloadWait from '@/components/DownloadWait';
import { supabase, mb } from '@/lib/supabase';

export const revalidate = 60;
export const metadata = { robots: { index: false } };

export default async function Download({ params }) {
  const col = /^[0-9a-f-]{36}$/.test(params.slug) ? 'id' : 'slug';
  const { data: b } = await supabase.from('books').select('*').eq(col, params.slug).maybeSingle();
  if (!b) notFound();
  return (
    <div className="wrap narrow center">
      <Ad />
      <h1 className="h1">{b.title}</h1>
      <p className="muted">PDF{b.file_size ? ` · ${mb(b.file_size)}` : ''}</p>
      <DownloadWait href={`${b.pdf_url}?download=${b.slug || b.id}.pdf`} />
      <p><Link href={`/books/${b.slug || b.id}`} className="more">Back to the book page</Link></p>
      <Ad />
    </div>
  );
}
