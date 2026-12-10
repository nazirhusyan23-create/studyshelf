'use client';
import { useEffect, useState } from 'react';
import { supabase, uniqueSlug } from '@/lib/supabase';
import { renderPaper } from '@/lib/latex';

const slug = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const empty = { title: '', kind: 'article', category: '', excerpt: '', body: '' };
const sample = `\\section{Section A: Short Questions}
\\begin{enumerate}
\\item Solve $x^2 - 5x + 6 = 0$. \\marks{2}
\\item Find the value of $$\\int_0^1 x^2\\,dx$$ \\marks{3}
\\end{enumerate}`;

export default function ArticleAdmin() {
  const [list, setList] = useState([]);
  const [f, setF] = useState(empty);
  const [editing, setEditing] = useState(null); // the article being edited, or null for a new one
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const load = async () => {
    const { data } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
    setList(data || []);
  };
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const reset = () => { setF(empty); setEditing(null); setPreview(false); };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg('Saving…');
    try {
      const row = { title: f.title.trim(), kind: f.kind, category: f.category.trim(), excerpt: f.excerpt, body: f.body };
      if (editing) {
        // Editing: change only this article. Its page address stays the same.
        const { error } = await supabase.from('articles').update(row).eq('id', editing.id);
        if (error) throw error;
        setMsg(`Updated "${row.title}".`);
      } else {
        const base = slug(row.title);
        if (!base) throw new Error('Enter a title.');
        const sl = await uniqueSlug('articles', base);
        const { error } = await supabase.from('articles').insert({ slug: sl, ...row });
        if (error) throw error;
        setMsg(sl === base
          ? `Saved as a new article: /articles/${sl}`
          : `An article with this title already exists, so your old one was NOT changed. This one was saved as a new article: /articles/${sl}`);
      }
      reset(); load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const remove = async (a) => {
    if (!confirm(`Delete "${a.title}"? This cannot be undone.`)) return;
    await supabase.from('articles').delete().eq('id', a.id);
    if (editing?.id === a.id) reset();
    load();
  };

  const edit = (a) => {
    setEditing(a);
    setF({ title: a.title, kind: a.kind, category: a.category || '', excerpt: a.excerpt || '', body: a.body });
    setMsg('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <h1>{editing ? 'Edit article' : 'Write a new article or exam paper'}</h1>
      {editing && (
        <p className="editbar">
          You are editing: <strong>{editing.title}</strong>. Saving will change only this article.{' '}
          <button type="button" className="link" onClick={reset}>Cancel and start a new article</button>
        </p>
      )}
      <form onSubmit={save} className="form">
        <label>Title<input value={f.title} onChange={set('title')} required placeholder="Class 9 Mathematics Paper 2026" /></label>
        <div className="row">
          <label>Type<select value={f.kind} onChange={set('kind')}><option value="article">Article</option><option value="paper">Exam paper</option></select></label>
          <label>Category<input value={f.category} onChange={set('category')} placeholder="Mathematics" /></label>
        </div>
        <label>Short summary (shown on Google)<textarea rows="2" value={f.excerpt} onChange={set('excerpt')} /></label>
        <label>Content (LaTeX style)
          <textarea rows="14" value={f.body} onChange={set('body')} required placeholder={sample} />
        </label>
        <p className="muted">Use $...$ for inline maths and $$...$$ for equations. Supported: \section, \subsection, \textbf, \textit, \begin&#123;enumerate&#125;, \item, \marks&#123;3&#125;, \barchart, \numberline, blank line = new paragraph.</p>
        <p><button type="button" className="btn alt" onClick={() => setPreview(!preview)}>{preview ? 'Hide preview' : 'Show preview'}</button></p>
        {preview && <div className="paper panel" dangerouslySetInnerHTML={{ __html: renderPaper(f.body) }} />}
        <button className="btn" disabled={busy}>{busy ? 'Saving…' : editing ? 'Update this article' : 'Publish as new article'}</button>
        {msg && <p className="msg">{msg}</p>}
      </form>
      <h2>Published ({list.length})</h2>
      <ul className="list">
        {list.map((a) => (
          <li key={a.id}><a href={`/articles/${a.slug}`}>{a.title}</a>
            <span><button onClick={() => edit(a)}>Edit</button> <button onClick={() => remove(a)}>Delete</button></span></li>
        ))}
      </ul>
    </>
  );
}
