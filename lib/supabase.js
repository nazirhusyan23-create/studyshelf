import { createClient } from '@supabase/supabase-js';

// Placeholders let the build finish even if env vars are missing;
// real data only loads once the variables are set in Vercel.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(url, key);

export const label = (s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
export const bookPath = (b) => `/books/${b.board}/${b.grade}/${b.subject}`;

export const catName = (b) => `Class ${b.grade} Text Books (${b.board.toUpperCase()})`;
export const mb = (n) => (n ? `${(n / 1048576).toFixed(2)} MB` : '');
