import katex from 'katex';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Turns simple LaTeX-style text into safe HTML. Math in $...$ and $$...$$ is rendered with KaTeX.
export function renderPaper(src = '') {
  const math = [];
  const stash = (tex, display) => {
    let h;
    try { h = katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false }); } catch { h = esc(tex); }
    math.push(h);
    return `\u0000${math.length - 1}\u0000`;
  };
  let t = src
    .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (_, a, b) => stash(a || b, true))
    .replace(/\$([^$\n]+?)\$|\\\(([\s\S]+?)\\\)/g, (_, a, b) => stash(a || b, false));
  t = esc(t)
    .replace(/\\section\*?\{([^}]*)\}/g, '\n\n<h2>$1</h2>\n\n')
    .replace(/\\subsection\*?\{([^}]*)\}/g, '\n\n<h3>$1</h3>\n\n')
    .replace(/\\textbf\{([^}]*)\}/g, '<strong>$1</strong>')
    .replace(/\\(?:textit|emph)\{([^}]*)\}/g, '<em>$1</em>')
    .replace(/\\underline\{([^}]*)\}/g, '<u>$1</u>')
    .replace(/\\marks\{([^}]*)\}/g, '<span class="marks">[$1]</span>')
    .replace(/\\(?:vspace|hspace)\*?\{[^}]*\}|\\(?:noindent|newpage|clearpage|hfill)/g, '')
    .replace(/\\begin\{(enumerate|itemize)\}\s*/g, (_, k) => (k === 'enumerate' ? '\n<ol>' : '\n<ul>'))
    .replace(/\\end\{enumerate\}/g, '</li></ol>\n').replace(/\\end\{itemize\}/g, '</li></ul>\n')
    .replace(/\\item\s*/g, '</li><li>')
    .replace(/(<[ou]l>)\s*<\/li>/g, '$1')
    .replace(/\\\\/g, '<br>')
    .replace(/^# (.+)$/gm, '<h2>$1</h2>').replace(/^## (.+)$/gm, '<h3>$1</h3>');
  const html = t.split(/\n{2,}/).map((blk) => {
    const b = blk.trim();
    if (!b) return '';
    return /^<(h2|h3|ol|ul)/.test(b) ? b : `<p>${b.replace(/\n/g, ' ')}</p>`;
  }).join('\n');
  return html.replace(/\u0000(\d+)\u0000/g, (_, i) => math[i]);
}

// Adds ids to headings, builds a table of contents, and tags question/solution paragraphs for styling.
export function withToc(html) {
  const toc = [];
  const out = html
    .replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
      const text = t.replace(/<[^>]+>/g, '');
      const id = 's' + (toc.length + 1) + '-' + text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
      toc.push({ id, text });
      return `<h2 id="${id}">${t}</h2>`;
    })
    .replace(/<p><strong>Solution/g, '<p class="sol"><strong>Solution')
    .replace(/<p><strong>Q/g, '<p class="q"><strong>Q');
  return { html: out, toc };
}
