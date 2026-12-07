'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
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
  const [preview, setPreview] = useState(false);
  const [msg, setMsg] = useState('');
  const load = async () => {
    const { data } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
    setList(data || []);
  };
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const sl = slug(f.title);
    if (!sl) return setMsg('Enter a title.');
    const { error } = await supabase.from('articles').upsert({ slug: sl, ...f, title: f.title.trim() }, { onConflict: 'slug' });
    if (error) return setMsg(error.message);
    setMsg('Saved. It is live within a minute.'); setF(empty); load();
  };
  const remove = async (a) => {
    if (!confirm(`Delete "${a.title}"?`)) return;
    await supabase.from('articles').delete().eq('id', a.id); load();
  };

  return (
    <>
      <h1>Write an article or exam paper</h1>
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
        <p className="muted">Use $...$ for inline maths and $$...$$ for equations. Supported: \section, \subsection, \textbf, \textit, \begin&#123;enumerate&#125;, \item, \marks&#123;3&#125;, blank line = new paragraph.</p>
        <p><button type="button" className="btn alt" onClick={() => setPreview(!preview)}>{preview ? 'Hide preview' : 'Show preview'}</button></p>
        {preview && <div className="paper panel" dangerouslySetInnerHTML={{ __html: renderPaper(f.body) }} />}
        <button className="btn">Save</button>
        {msg && <p className="msg">{msg}</p>}
      </form>
      <h2>Published</h2>
      <ul className="list">
        {list.map((a) => (
          <li key={a.id}><a href={`/articles/${a.slug}`}>{a.title}</a>
            <span><button onClick={() => { setF({ title: a.title, kind: a.kind, category: a.category || '', excerpt: a.excerpt || '', body: a.body }); window.scrollTo(0, 0); }}>Edit</button> <button onClick={() => remove(a)}>Delete</button></span></li>
        ))}
      </ul>
    </>
  );
}
