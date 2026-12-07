import Link from 'next/link';
import { bookPath, catLink, mb } from '@/lib/supabase';

export default function BookCard({ b }) {
  return (
    <article className="bcard" style={{ '--hue': (b.title.length * 47) % 360 }}>
      <Link href={bookPath(b)} className="cov">
        {b.cover_url ? <img src={b.cover_url} alt={`${b.title} cover`} loading="lazy" /> : <div className="ph">{b.title}</div>}
        <span className="badge">PDF{b.file_size ? ` · ${mb(b.file_size)}` : ''}</span>
      </Link>
      <div className="bbody">
        <h3><Link href={bookPath(b)}>{b.title}</Link></h3>
        {b.category && <Link href={catLink(b.category)} className="tag">{b.category}</Link>}
        {b.publisher && <p>{b.publisher}</p>}
        <Link href={bookPath(b)} className="getbtn">Read or download</Link>
      </div>
    </article>
  );
}
