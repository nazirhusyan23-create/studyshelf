import Link from 'next/link';
import Ad from '@/components/Ad';
import Icon from '@/components/Icon';
import { supabase, fdate } from '@/lib/supabase';

export const revalidate = 60;
export async function generateMetadata({ searchParams }) {
  const filtered = Boolean(searchParams?.kind || searchParams?.q);
  return { title: 'Study Articles, Solved Exercises & Exam Preparation', description: 'Read original study articles, step-by-step solved exercises and exam preparation guides for students.', alternates: { canonical: '/articles' }, robots: filtered ? { index: false, follow: true } : { index: true, follow: true } };
}

const iconFor = (a) => (/math/i.test(`${a.category} ${a.title}`) ? 'calc' : a.kind === 'paper' ? 'paper' : 'file');

export default async function Articles({ searchParams }) {
  const kind = searchParams.kind;
  const q = (searchParams.q || '').replace(/[^\w\s-]/g, '').trim();
  let query = supabase.from('articles').select('id,slug,title,kind,category,excerpt,created_at').order('created_at', { ascending: false });
  if (kind) query = query.eq('kind', kind);
  if (q) query = query.ilike('title', `%${q}%`);
  const { data } = await query;
  const list = data || [];
  const tabs = [['', 'All', 'list'], ['article', 'Articles', 'file'], ['paper', 'Exam papers', 'paper']];

  return (
    <>
      <section className="ahero">
        <div className="awrap1">
          <span className="kind"><Icon name="bulb" size={16} /> Learn and practise</span>
          <h1>Articles, solved exercises and papers</h1>
          <p>Step-by-step solutions and exam preparation guides, written for students.</p>
          <form action="/articles" className="asearch" role="search">
            <Icon name="search" size={20} />
            <input name="q" defaultValue={q} placeholder="Search articles" aria-label="Search articles" />
            <button>Search</button>
          </form>
        </div>
      </section>
      <div className="wrap">
        <nav className="tabs2" aria-label="Filter">
          {tabs.map(([k, l, i]) => (
            <Link key={k} href={k ? `/articles?kind=${k}` : '/articles'} className={(kind || '') === k ? 'on' : ''}><Icon name={i} /> {l}</Link>
          ))}
        </nav>
        <Ad />
        {list.length === 0 && <p className="empty">Nothing found.</p>}
        <div className="agrid">
          {list.map((a) => (
            <Link key={a.id} href={`/articles/${a.slug}`} className="acard">
              <span className="ibox"><Icon name={iconFor(a)} size={26} /></span>
              <span className="kind2">{a.kind === 'paper' ? 'Exam paper' : 'Article'}</span>
              <h2>{a.title}</h2>
              {a.excerpt && <p>{a.excerpt}</p>}
              <span className="ameta">
                <span><Icon name="calendar" size={14} /> {fdate(a.created_at)}</span>
                {a.category && <span><Icon name="tag" size={14} /> {a.category}</span>}
              </span>
              <span className="more2">Read now <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
