import { supabase, bookPath } from '@/lib/supabase';

export default async function sitemap() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const { data: rows } = await supabase.from('books').select('board,grade,subject,created_at');
  const data = rows || [];
  return [{ url: site }, ...data.map((b) => ({ url: site + bookPath(b), lastModified: b.created_at }))];
}
