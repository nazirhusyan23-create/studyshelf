import { SITE } from '@/lib/supabase';

export default function robots() {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/download/'] }], sitemap: `${SITE}/sitemap.xml` };
}
