'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const slug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const empty = { board: 'fbise', grade: '', subject: '', publisher: 'National Book Foundation (NBF)', session: '', description: '', chapters: '', tags: '' };

export default function Admin() {
  const [user, setUser] = useState(null);
  const [cred, setCred] = useState({ email: '', password: '' });
  const [f, setF] = useState(empty);
  const [pdf, setPdf] = useState(null);
  const [cover, setCover] = useState(null);
  const [books, setBooks] = useState([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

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

  const save = async (e) => {
    e.preventDefault();
    const form = e.target;
    setBusy(true); setMsg('Uploading…');
    try {
      const board = slug(f.board), grade = slug(f.grade), subject = slug(f.subject);
      const base = `${board}/${grade}/${subject}`;
      const existing = books.find((b) => b.board === board && b.grade === grade && b.subject === subject);
      if (!pdf && !existing) throw new Error('Choose a PDF file.');
      const pdf_url = pdf ? await upload(pdf, `${base}/book-${Date.now()}.pdf`) : existing.pdf_url;
      const cover_url = cover ? await upload(cover, `${base}/cover-${Date.now()}.${cover.name.split('.').pop()}`) : existing?.cover_url || null;
      const { error } = await supabase.from('books').upsert({
        board, grade, subject, pdf_url, cover_url,
        title: `Class ${grade} ${subject}`,
        publisher: f.publisher, session: f.session, description: f.description, tags: f.tags,
        file_size: pdf ? pdf.size : existing?.file_size || null,
        chapters: f.chapters.split('\n').map((c) => c.trim()).filter(Boolean),
      }, { onConflict: 'board,grade,subject' });
      if (error) throw error;
      setMsg('Saved. The book page is live within a minute.');
      setF(empty); setPdf(null); setCover(null); form.reset(); load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const remove = async (b) => {
    if (!confirm(`Delete Class ${b.grade} ${b.subject}?`)) return;
    await supabase.from('books').delete().eq('id', b.id);
    load();
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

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
      <h1>Upload a book</h1>
      <form onSubmit={save} className="form">
        <div className="row">
          <label>Board<input value={f.board} onChange={set('board')} required placeholder="fbise" /></label>
          <label>Class<input value={f.grade} onChange={set('grade')} required placeholder="9" /></label>
          <label>Subject<input value={f.subject} onChange={set('subject')} required placeholder="mathematics" /></label>
        </div>
        <div className="row">
          <label>Publisher<input value={f.publisher} onChange={set('publisher')} /></label>
          <label>Session<input value={f.session} onChange={set('session')} placeholder="2026-2027" /></label>
        </div>
        <label>Description<textarea rows="4" value={f.description} onChange={set('description')} /></label>
        <label>Chapters (one per line)<textarea rows="6" value={f.chapters} onChange={set('chapters')} /></label>
        <label>Tags (comma separated)<input value={f.tags} onChange={set('tags')} placeholder="9th class math book, fbise, nbf" /></label>
        <label>Book PDF<input type="file" accept="application/pdf" onChange={(e) => setPdf(e.target.files[0])} /></label>
        <label>Cover image (optional)<input type="file" accept="image/*" onChange={(e) => setCover(e.target.files[0])} /></label>
        <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Save book'}</button>
        {msg && <p className="msg">{msg}</p>}
      </form>

      <h2>Uploaded books</h2>
      <ul className="list">
        {books.map((b) => (
          <li key={b.id}>
            <a href={`/books/${b.board}/${b.grade}/${b.subject}`}>{b.board.toUpperCase()} · Class {b.grade} · {b.subject}</a>
            <button onClick={() => remove(b)}>Delete</button>
          </li>
        ))}
      </ul>
      <button className="link" onClick={() => supabase.auth.signOut()}>Sign out</button>
    </div>
  );
}
