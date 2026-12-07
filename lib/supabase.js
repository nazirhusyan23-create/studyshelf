import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(url, key);

export const ADSENSE_CLIENT = 'ca-pub-2006445566626425';
export const bookPath = (b) => `/books/${b.slug}`;
export const catLink = (c) => `/?cat=${encodeURIComponent(c)}`;
export const mb = (n) => (n ? `${(n / 1048576).toFixed(2)} MB` : '');
