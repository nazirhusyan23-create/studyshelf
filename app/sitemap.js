import { supabase, SITE } from '@/lib/supabase';
import { PAGES } from '@/lib/pages';

export default async function sitemap() {
  const { data: books } = await supabase.from('books').select('slug,id,created_at');
  const { data: arts } = await supabase.from('articles').select('slug,created_at');
  return [
    { url: SITE, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE}/articles`, changeFrequency: 'daily', priority: 0.8 },
    ...(books || []).map((b) => ({ url: `${SITE}/books/${b.slug || b.id}`, lastModified: b.created_at, priority: 0.9 })),
    ...(arts || []).map((a) => ({ url: `${SITE}/articles/${a.slug}`, lastModified: a.created_at, priority: 0.7 })),
    ...Object.keys(PAGES).map((p) => ({ url: `${SITE}/${p}`, priority: 0.3 })),
  ];
}
