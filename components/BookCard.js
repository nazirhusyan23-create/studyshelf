import Link from 'next/link';
import { label, bookPath, catName } from '@/lib/supabase';

export default function BookCard({ b }) {
  return (
    <Link href={bookPath(b)} className="bcard" style={{ '--hue': (b.subject.length * 47) % 360 }}>
      {b.cover_url ? <img src={b.cover_url} alt={`${b.title} cover`} loading="lazy" /> : <div className="ph">{label(b.subject)}</div>}
      <div className="bbody">
        <h3>Class {b.grade} {label(b.subject)} Book PDF</h3>
        <span className="tag">{catName(b)}</span>
        <p>{b.publisher}</p>
      </div>
    </Link>
  );
}
