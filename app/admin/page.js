'use client';
import { useEffect, useState } from 'react';
import { supabase, uniqueSlug } from '@/lib/supabase';
import ArticleAdmin from '@/components/ArticleAdmin';

const slug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const empty = { title: '', category: '', publisher: '', session: '', description: '', chapters: '', tags: '' };

export default function Admin() {
  const [user, setUser] = useState(null);
  const [cred, setCred] = useState({ email: '', password: '' });
  const [f, setF] = useState(empty);
  const [pdf, setPdf] = useState(null);
  const [cover, setCover] = useState(null);
  const [books, setBooks] = useState([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState('books');
  const [editing, setEditing] = useState(null); // the book being edited, or null for a new one
  const [formKey, setFormKey] = useState(0);

  const load = async () => {
    const { data } = await supabase.from('books').select('*').order('created_at', { ascending: false });
    setBooks(data || []);
  };
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    load();
    return () => sub.subscription.unsubscribe();
  }, []);

  const login = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword(cred);
    setMsg(error ? error.message : '');
  };

  const upload = async (file, path) => {
    const { error } = await supabase.storage.from('books').upload(path, file, { upsert: true, contentType: file.type });
    if (error) throw error;
    return supabase.storage.from('books').getPublicUrl(path).data.publicUrl;
  };

  const resetForm = () => { setF(empty); setPdf(null); setCover(null); setEditing(null); setFormKey((k) => k + 1); };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg('Uploading…');
    try {
      const base = slug(f.title);
      if (!base) throw new Error('Enter a title.');
      if (!editing && !pdf) throw new Error('Choose a PDF file.');
      const sl = editing ? editing.slug : await uniqueSlug('books', base);
      const pdf_url = pdf ? await upload(pdf, `${sl}/book-${Date.now()}.pdf`) : editing.pdf_url;
      const cover_url = cover ? await upload(cover, `${sl}/cover-${Date.now()}.${cover.name.split('.').pop()}`) : editing?.cover_url || null;
      const row = {
        title: f.title.trim(), category: f.category.trim(), publisher: f.publisher.trim(),
        session: f.session, description: f.description, tags: f.tags, pdf_url, cover_url,
        file_size: pdf ? pdf.size : editing?.file_size || null,
        chapters: f.chapters.split('\n').map((c) => c.trim()).filter(Boolean),
      };
      const { error } = editing
        ? await supabase.from('books').update(row).eq('id', editing.id)
        : await supabase.from('books').insert({ slug: sl, ...row });
      if (error) throw error;
      setMsg(editing ? `Updated "${row.title}".` : sl === base
        ? `Saved as a new book: /books/${sl}`
        : `A book with this title already exists, so your old one was NOT changed. This one was saved as a new book: /books/${sl}`);
      resetForm(); load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const remove = async (b) => {
    if (!confirm(`Delete "${b.title}"?`)) return;
    await supabase.from('books').delete().eq('id', b.id);
    if (editing?.id === b.id) resetForm();
    load();
  };
  const edit = (b) => {
    setEditing(b); setPdf(null); setCover(null); setFormKey((k) => k + 1);
    setF({ title: b.title, category: b.category || '', publisher: b.publisher || '', session: b.session || '',
      description: b.description || '', chapters: (b.chapters || []).join('\n'), tags: b.tags || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMsg('');
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const cats = [...new Set(books.map((b) => b.category).filter(Boolean))];

  if (!user) return (
    <div className="wrap narrow">
      <h1>Admin sign in</h1>
      <form onSubmit={login} className="form">
        <label>Email<input type="email" required onChange={(e) => setCred({ ...cred, email: e.target.value })} /></label>
        <label>Password<input type="password" required onChange={(e) => setCred({ ...cred, password: e.target.value })} /></label>
        <button className="btn">Sign in</button>
        {msg && <p className="msg">{msg}</p>}
      </form>
    </div>
  );

  return (
    <div className="wrap narrow">
      <p className="tabs">
        <button className={tab === 'books' ? 'on' : ''} onClick={() => setTab('books')}>Books</button>
        <button className={tab === 'articles' ? 'on' : ''} onClick={() => setTab('articles')}>Articles and papers</button>
        <button className="link" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </p>
      {tab === 'articles' ? <ArticleAdmin /> : <>
      <h1>{editing ? 'Edit book' : 'Upload a new book'}</h1>
      {editing && (
        <p className="editbar">
          You are editing: <strong>{editing.title}</strong>. Saving will change only this book. Leave the PDF empty to keep its current file.{' '}
          <button type="button" className="link" onClick={resetForm}>Cancel and upload a new book</button>
        </p>
      )}
      <form key={formKey} onSubmit={save} className="form">
        <label>Book title<input value={f.title} onChange={set('title')} required placeholder="9th Class Math Text Book Federal Board" /></label>
        <label>Category<input list="cats" value={f.category} onChange={set('category')} required placeholder="9th Text Books (Federal)" /></label>
        <datalist id="cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
        <div className="row">
          <label>Author or publisher<input value={f.publisher} onChange={set('publisher')} placeholder="FBISE" /></label>
          <label>Session (optional)<input value={f.session} onChange={set('session')} placeholder="2026-2027" /></label>
        </div>
        <label>Description<textarea rows="4" value={f.description} onChange={set('description')} /></label>
        <label>Chapters (one per line, optional)<textarea rows="5" value={f.chapters} onChange={set('chapters')} /></label>
        <label>Tags (comma separated)<input value={f.tags} onChange={set('tags')} placeholder="9th class math book, fbise, nbf" /></label>
        <label>Book PDF<input type="file" accept="application/pdf" onChange={(e) => setPdf(e.target.files[0])} /></label>
        <label>Cover image (optional)<input type="file" accept="image/*" onChange={(e) => setCover(e.target.files[0])} /></label>
        <button className="btn" disabled={busy}>{busy ? 'Saving…' : editing ? 'Update this book' : 'Upload as new book'}</button>
        {msg && <p className="msg">{msg}</p>}
      </form>

      <h2>Uploaded books</h2>
      <ul className="list">
        {books.map((b) => (
          <li key={b.id}>
            <a href={`/books/${b.slug}`}>{b.title}</a>
            <span><button onClick={() => edit(b)}>Edit</button> <button onClick={() => remove(b)}>Delete</button></span>
          </li>
        ))}
      </ul>
      </>}
    </div>
  );
}
