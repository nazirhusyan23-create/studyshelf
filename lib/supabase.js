import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(url, key);

export const SITE_NAME = 'StudyShelf';
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://studyshelf-lilac.vercel.app').replace(/\/$/, '');
export const ADSENSE_CLIENT = 'ca-pub-2006445566626425';
export const bookPath = (b) => `/books/${b.slug || b.id}`;
export const catLink = (c) => `/?cat=${encodeURIComponent(c)}`;
export const mb = (n) => (n ? `${(n / 1048576).toFixed(2)} MB` : '');
export const fdate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Returns a page address that is not used yet (adds -2, -3, ... when the title already exists).
export async function uniqueSlug(table, base) {
  const { data } = await supabase.from(table).select('slug').like('slug', `${base}%`);
  const taken = new Set((data || []).map((r) => r.slug));
  if (!taken.has(base)) return base;
  let i = 2;
  while (taken.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}
