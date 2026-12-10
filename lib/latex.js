import katex from 'katex';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');


const COLORS = ['#1d4ed8', '#f59e0b', '#16a34a', '#ef4444', '#7c3aed', '#0e7490'];
const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const short = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}k` : `${+n.toFixed(2)}`);

// \barchart{Title|Label:Value,Label:Value|unit} draws a bar chart as an inline SVG.
function barChart(args) {
  const [title = '', data = '', unit = ''] = args.split('|');
  const rows = data.split(',').map((s) => { const i = s.lastIndexOf(':'); return [s.slice(0, i).trim(), parseFloat(s.slice(i + 1))]; }).filter((r) => r[0] && isFinite(r[1]));
  if (!rows.length) return '';
  const W = 560, H = 300, L = 62, R = 18, T = 50, B = 54;
  const max = (Math.max(...rows.map((r) => r[1])) * 1.15) || 1;
  const ph = H - T - B, bw = (W - L - R) / rows.length;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const y = T + ph * (1 - i / 4);
    g += `<line x1="${L}" y1="${y}" x2="${W - R}" y2="${y}" stroke="#d8dfe9" stroke-width="1"/><text x="${L - 8}" y="${y + 4}" font-size="11" text-anchor="end" fill="#64718a">${short((max * i) / 4)}</text>`;
  }
  rows.forEach(([label, v], i) => {
    const h = (ph * v) / max, x = L + i * bw + bw * 0.18, w = bw * 0.64, y = H - B - h;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${COLORS[i % COLORS.length]}"/>`
      + `<text x="${x + w / 2}" y="${y - 6}" font-size="12" font-weight="700" text-anchor="middle" fill="#17202e">${fmt(v)}</text>`
      + `<text x="${x + w / 2}" y="${H - B + 18}" font-size="12" text-anchor="middle" fill="#17202e">${esc(label.length > 16 ? label.slice(0, 15) + '…' : label)}</text>`;
  });
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">`
    + `<text x="${W / 2}" y="24" font-size="16" font-weight="700" text-anchor="middle" fill="#17202e">${esc(title)}</text>`
    + (unit ? `<text x="${L}" y="${T - 10}" font-size="11" fill="#64718a">${esc(unit)}</text>` : '')
    + `${g}<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="#17202e" stroke-width="1.5"/></svg></figure>`;
}


// \numberline{from|to|dot:0.75:3/4;open:2:x;ray:6:right:closed;seg:-2:4:open:open} draws a number line as inline SVG.
function numberLine(args) {
  const [a = '-5', b = '5', raw = ''] = args.split('|');
  const lo = Math.floor(parseFloat(a)), hi = Math.ceil(parseFloat(b));
  if (!isFinite(lo) || !isFinite(hi) || hi <= lo || hi - lo > 40) return '';
  const W = 640, H = 120, L = 36, R = 36, y = 64;
  const X = (v) => L + ((v - lo) * (W - L - R)) / (hi - lo);
  const dot = (v, closed, c) => `<circle cx="${X(v)}" cy="${y}" r="7" fill="${closed ? c : '#fff'}" stroke="${c}" stroke-width="3"/>`;
  let g = `<line x1="${L - 18}" y1="${y}" x2="${W - R + 18}" y2="${y}" stroke="#17202e" stroke-width="2.5"/>`
    + `<polygon points="${L - 24},${y} ${L - 12},${y - 6} ${L - 12},${y + 6}" fill="#17202e"/><polygon points="${W - R + 24},${y} ${W - R + 12},${y - 6} ${W - R + 12},${y + 6}" fill="#17202e"/>`;
  for (let i = lo; i <= hi; i++) g += `<line x1="${X(i)}" y1="${y - 7}" x2="${X(i)}" y2="${y + 7}" stroke="#17202e" stroke-width="2"/><text x="${X(i)}" y="${y + 26}" font-size="13" text-anchor="middle" fill="#17202e">${i}</text>`;
  const BLUE = '#1d4ed8', ORANGE = '#f59e0b';
  raw.split(';').map((t) => t.trim()).filter(Boolean).forEach((it) => {
    const p = it.split(':'), t = p[0];
    if (t === 'seg') {
      const A = parseFloat(p[1]), B = parseFloat(p[2]);
      g += `<line x1="${X(A)}" y1="${y}" x2="${X(B)}" y2="${y}" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>${dot(A, p[3] === 'closed', BLUE)}${dot(B, p[4] === 'closed', BLUE)}`;
    } else if (t === 'ray') {
      const A = parseFloat(p[1]), end = p[2] === 'left' ? L - 14 : W - R + 14;
      g += `<line x1="${X(A)}" y1="${y}" x2="${end}" y2="${y}" stroke="${ORANGE}" stroke-width="6" stroke-linecap="round"/>${dot(A, p[3] === 'closed', BLUE)}`;
    } else if (t === 'dot' || t === 'open') {
      const v = parseFloat(p[1]);
      g += dot(v, t === 'dot', BLUE) + (p[2] ? `<text x="${X(v)}" y="${y - 16}" font-size="14" font-weight="700" text-anchor="middle" fill="${BLUE}">${esc(p.slice(2).join(':'))}</text>` : '');
    }
  });
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Number line from ${lo} to ${hi}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">${g}</svg></figure>`;
}

// Turns simple LaTeX-style text into safe HTML. Math in $...$ and $$...$$ is rendered with KaTeX.
export function renderPaper(src = '') {
  const math = [];
  const charts = [];
  const stash = (tex, display) => {
    let h;
    try { h = katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false }); } catch { h = esc(tex); }
    math.push(h);
    return `\u0000${math.length - 1}\u0000`;
  };
  let t = src
    .replace(/\\numberline\{([^}]*)\}/g, (_, a) => { charts.push(numberLine(a)); return `\u0001${charts.length - 1}\u0001`; })
    .replace(/\\barchart\{([^}]*)\}/g, (_, a) => { charts.push(barChart(a)); return `\u0001${charts.length - 1}\u0001`; })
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
    if (/^\u0001\d+\u0001$/.test(b)) return b;
    return /^<(h2|h3|ol|ul)/.test(b) ? b : `<p>${b.replace(/\n/g, ' ')}</p>`;
  }).join('\n');
  return html.replace(/\u0001(\d+)\u0001/g, (_, i) => charts[i]).replace(/\u0000(\d+)\u0000/g, (_, i) => math[i]);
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
