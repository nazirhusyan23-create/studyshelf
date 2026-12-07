import Link from 'next/link';
import { bookPath, catLink } from '@/lib/supabase';

export default function BookCard({ b }) {
  return (
    <div className="bcard" style={{ '--hue': (b.title.length * 47) % 360 }}>
      <Link href={bookPath(b)}>
        {b.cover_url ? <img src={b.cover_url} alt={`${b.title} cover`} loading="lazy" /> : <div className="ph">{b.title}</div>}
      </Link>
      <div className="bbody">
        <h3><Link href={bookPath(b)}>{b.title}</Link></h3>
        {b.category && <Link href={catLink(b.category)} className="tag">{b.category}</Link>}
        {b.publisher && <p>{b.publisher}</p>}
      </div>
    </div>
  );
}
