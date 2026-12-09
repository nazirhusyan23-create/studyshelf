import Link from 'next/link';
import BookCard from '@/components/BookCard';
import HeroArt from '@/components/HeroArt';
import Icon from '@/components/Icon';
import Ad from '@/components/Ad';
import { supabase, catLink, fdate } from '@/lib/supabase';

export const revalidate = 60;

const FEATURES = [
  ['book', 'Free textbooks', 'Read online or download as PDF, no sign up.'],
  ['calc', 'Solved exercises', 'Step-by-step solutions you can follow.'],
  ['paper', 'Exam papers', 'Model papers and practice questions.'],
  ['zap', 'Fast on every phone', 'Light pages that load quickly.'],
];

export default async function Home({ searchParams }) {
  const cat = searchParams.cat;
  const q = (searchParams.q || '').replace(/[^\w\s-]/g, '').trim();
  let query = supabase.from('books').select('*').order('created_at', { ascending: false }).limit(200);
  if (cat) query = query.eq('category', cat);
  if (q) query = query.ilike('title', `%${q}%`);
  const { data } = await query;
  const books = data || [];

  if (cat || q) {
    return (
      <div className="wrap">
        <Ad />
        <h1 className="h1">{q ? `Results for “${q}”` : cat}</h1>
        <p><Link href="/" className="more">Show all books</Link></p>
        {books.length === 0 && <p className="empty">No books found.</p>}
        <div className="grid">{books.map((b) => <BookCard key={b.id} b={b} />)}</div>
      </div>
    );
  }

  const { data: arts } = await supabase.from('articles').select('id,slug,title,kind,category,excerpt,created_at').order('created_at', { ascending: false }).limit(200);
  const articles = arts || [];
  const groups = {};
  books.forEach((b) => { (groups[b.category || 'Other'] ||= []).push(b); });
  const names = Object.keys(groups).sort();

  return (
    <>
      <section className="hero2">
        <div className="h2wrap">
          <div className="h2text">
            <span className="kind"><Icon name="cap" size={16} /> Free learning for every student</span>
            <h1>Study smarter with free books and solved exercises</h1>
            <p>Download textbooks, follow step-by-step solutions and practise with exam papers. Everything is free and works on any phone.</p>
            <form action="/" className="hsearch" role="search">
              <Icon name="search" size={20} />
              <input name="q" placeholder="Search for a book, e.g. mathematics" aria-label="Search books" />
              <button>Search</button>
            </form>
            <div className="hbtns">
              <a href="#books" className="hbtn main"><Icon name="download" size={18} /> Browse books</a>
              <Link href="/articles" className="hbtn"><Icon name="file" size={18} /> Read solutions</Link>
            </div>
            <ul className="hstats">
              <li><strong>{books.length}</strong> books</li>
              <li><strong>{articles.length}</strong> articles and papers</li>
              <li><strong>{names.length}</strong> categories</li>
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <section className="features" aria-label="Why Bookshelf">
        {FEATURES.map(([i, t, d]) => (
          <div key={t} className="ftile"><span className="ibox"><Icon name={i} size={22} /></span><div><strong>{t}</strong><p>{d}</p></div></div>
        ))}
      </section>

      <div className="wrap" id="books">
        <Ad />
        {names.length > 0 && (
          <section className="sec">
            <div className="sechead"><h2>Browse by category</h2></div>
            <div className="tiles">
              {names.map((n) => (
                <Link key={n} href={catLink(n)} className="tile">
                  <span className="ibox"><Icon name="layers" size={22} /></span>
                  <span><strong>{n}</strong><small>{groups[n].length} {groups[n].length === 1 ? 'book' : 'books'}</small></span>
                  <Icon name="arrow" size={18} className="go" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {books.length > 0 && (
          <section className="sec">
            <div className="sechead"><h2>Latest books</h2></div>
            <div className="grid">{books.slice(0, 6).map((b) => <BookCard key={b.id} b={b} />)}</div>
          </section>
        )}

        {articles.length > 0 && (
          <section className="sec">
            <div className="sechead"><h2>Latest solutions and articles</h2><Link href="/articles" className="more">View all</Link></div>
            <div className="agrid">
              {articles.slice(0, 3).map((a) => (
                <Link key={a.id} href={`/articles/${a.slug}`} className="acard">
                  <span className="ibox"><Icon name={/math/i.test(`${a.category} ${a.title}`) ? 'calc' : a.kind === 'paper' ? 'paper' : 'file'} size={26} /></span>
                  <span className="kind2">{a.kind === 'paper' ? 'Exam paper' : 'Article'}</span>
                  <h3>{a.title}</h3>
                  {a.excerpt && <p>{a.excerpt}</p>}
                  <span className="ameta"><span><Icon name="calendar" size={14} /> {fdate(a.created_at)}</span></span>
                  <span className="more2">Read now <Icon name="arrow" size={16} /></span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {names.map((n) => groups[n].length > 6 && (
          <section className="sec" key={n}>
            <div className="sechead"><h2>{n}</h2><Link href={catLink(n)} className="more">View all</Link></div>
            <div className="grid">{groups[n].slice(0, 6).map((b) => <BookCard key={b.id} b={b} />)}</div>
          </section>
        ))}

        <Ad />
        <section className="cta">
          <span className="ibox"><Icon name="shield" size={26} /></span>
          <div><h2>New solutions are added regularly</h2><p>Check back often for the next exercise, or browse all solved exercises and exam papers now.</p></div>
          <Link href="/articles" className="hbtn main">See all articles <Icon name="arrow" size={18} /></Link>
        </section>
        {books.length === 0 && <p className="empty">No books yet.</p>}
      </div>
    </>
  );
}
