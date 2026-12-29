// Petite bibliothèque SVG pour les figures de situation (PhysiKa)
const INK = '#1f2937', RED = '#c62828', BLUE = '#2563eb', ORG = '#e8890c', GRY = '#8a94a6', GRN = '#15803d', LB = '#dbe8fb', LO = '#fde7c4', SAND = '#f4dc8a', WATER = '#bfdcf7';
const f = n => Math.round(n * 100) / 100;
const mk = c => ({ [INK]: 'k', [RED]: 'r', [BLUE]: 'b', [GRN]: 'g', [GRY]: 'y', [ORG]: 'o' }[c] || 'k');

function SVG(w, h, body, x0 = 0) {
  const m = (id, c) => `<marker id="ah${id}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0,1.2 L10,5 L0,8.8 z" fill="${c}"/></marker>`;
  return `<svg class="fsvg" viewBox="${x0} 0 ${w - x0} ${h}" xmlns="http://www.w3.org/2000/svg"><defs>${m('k', INK)}${m('r', RED)}${m('b', BLUE)}${m('g', GRN)}${m('y', GRY)}${m('o', ORG)}</defs>${body}</svg>`;
}

// texte. o.m : variable mathématique (italique KaTeX). _X : indice
function T(x, y, s, o = {}) {
  const { size = 8.5, anchor = 'middle', color = INK, bold = false, m = false, rot = 0 } = o;
  const esc = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const body = esc.replace(/_([A-Za-z0-9′ℓ]+)/g, (_, a) => `<tspan baseline-shift="sub" font-size="${f(size * 0.72)}">${a}</tspan>`);
  const fam = m ? `font-family="KaTeX_Math, 'Times New Roman', serif" font-style="italic"` : `font-family="Inter, sans-serif" ${bold ? 'font-weight="700"' : ''}`;
  const tr = rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : '';
  return `<text x="${f(x)}" y="${f(y)}" font-size="${size}" text-anchor="${anchor}" fill="${color}" ${fam}${tr}>${body}</text>`;
}
// étiquette de point (gras)
const P = (x, y, s, o = {}) => T(x, y, s, { bold: true, size: 9, ...o });
// étiquette « valeur » (police normale, légèrement plus petite)
const V = (x, y, s, o = {}) => T(x, y, s, { size: 8, ...o });
// variable math
const M = (x, y, s, o = {}) => T(x, y, s, { m: true, size: 9.5, ...o });

const L = (x1, y1, x2, y2, o = {}) => {
  const { c = INK, w = 1.2, dash = '', cap = 'round' } = o;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="${cap}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
const PL = (pts, o = {}) => {
  const { c = INK, w = 1.4, fill = 'none', dash = '', close = false } = o;
  const d = pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ',' + f(p[1])).join(' ') + (close ? ' Z' : '');
  return `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
const PATH = (d, o = {}) => {
  const { c = INK, w = 1.4, fill = 'none', dash = '' } = o;
  return `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
const A = (x1, y1, x2, y2, o = {}) => {
  const { c = INK, w = 1.4, dash = '', both = false } = o;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}" marker-end="url(#ah${mk(c)})"${both ? ` marker-start="url(#ah${mk(c)})"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
};
const C = (x, y, r, o = {}) => {
  const { fill = INK, stroke = 'none', w = 1 } = o;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
};
const R = (x, y, w, h, o = {}) => {
  const { fill = LB, stroke = INK, sw = 1.1, rot = 0, rx = 1.5 } = o;
  const g = rot ? ` transform="rotate(${rot} ${f(x + w / 2)} ${f(y + h / 2)})"` : '';
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${g}/>`;
};
// sol hachuré
function G(x1, x2, y, o = {}) {
  const { step = 5, len = 4.5, c = INK, w = 1.3 } = o;
  let s = L(x1, y, x2, y, { c, w });
  for (let x = x1 + step; x <= x2 + 0.1; x += step) s += L(x, y, x - len * 0.7, y + len, { c: GRY, w: 0.8 });
  return s;
}
// solide : cube/pastille orange posé en (x,y) = centre, orientation rot (deg)
function BLOCK(x, y, o = {}) {
  const { w = 11, h = 7, rot = 0, fill = '#f59e0b' } = o;
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="1.4" fill="${fill}" stroke="${INK}" stroke-width="1"/></g>`;
}
// cote verticale avec étiquette
function DIMV(x, y1, y2, label, o = {}) {
  const { side = 'left', c = INK, size = 8, m = false, off = 3 } = o;
  const ym = (y1 + y2) / 2;
  const tx = side === 'left' ? x - off : x + off;
  return A(x, y1, x, y2, { c, w: 1, both: true }) + T(tx, ym + size * 0.35, label, { anchor: side === 'left' ? 'end' : 'start', size, color: c, m });
}
function DIMH(y, x1, x2, label, o = {}) {
  const { c = INK, size = 8, m = false, above = true } = o;
  const xm = (x1 + x2) / 2;
  return A(x1, y, x2, y, { c, w: 1, both: true }) + T(xm, above ? y - 2.5 : y + size + 1.5, label, { size, color: c, m });
}
// arc d'angle entre deux directions (deg, sens trigonométrique écran : y vers le bas => angles « math »)
function ARC(cx, cy, r, a0, a1, o = {}) {
  const { c = RED, w = 1.1, dash = '' } = o;
  const p = a => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 0 : 1;
  return `<path d="M${f(x0)},${f(y0)} A${r},${r} 0 ${large} ${sweep} ${f(x1)},${f(y1)}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
const pol = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];

// graphique sur papier millimétré
function PLOT(o) {
  const { W = 220, H = 150, x0 = 30, y0 = 12, pw = 172, ph = 112, xmax, ymax, xt, yt, mx, my, xlab, ylab, series = [], extra = '', xdec = 0, ydec = 0, xfmt, yfmt, xmin = 0 } = o;
  const X = v => x0 + ((v - xmin) / (xmax - xmin)) * pw;
  const Y = v => y0 + ph - (v / ymax) * ph;
  const fm = (v, d) => String(v.toFixed(d)).replace('.', ',');
  let s = '';
  // grille fine
  const gmx = mx || xt / 5, gmy = my || yt / 5;
  for (let v = xmin; v <= xmax + 1e-9; v += gmx) s += L(X(v), y0, X(v), y0 + ph, { c: '#fbd9a6', w: 0.4 });
  for (let v = 0; v <= ymax + 1e-9; v += gmy) s += L(x0, Y(v), x0 + pw, Y(v), { c: '#fbd9a6', w: 0.4 });
  for (let v = xmin; v <= xmax + 1e-9; v += xt) s += L(X(v), y0, X(v), y0 + ph, { c: '#f2b261', w: 0.7 });
  for (let v = 0; v <= ymax + 1e-9; v += yt) s += L(x0, Y(v), x0 + pw, Y(v), { c: '#f2b261', w: 0.7 });
  // axes
  s += A(x0, y0 + ph, x0 + pw + 8, y0 + ph, { w: 1.2 }) + A(x0, y0 + ph, x0, y0 - 6, { w: 1.2 });
  for (let v = xmin; v <= xmax + 1e-9; v += xt) s += T(X(v), y0 + ph + 10, xfmt ? xfmt(v) : fm(v, xdec), { size: 8 });
  for (let v = 0; v <= ymax + 1e-9; v += yt) s += T(x0 - 3.5, Y(v) + 2.8, yfmt ? yfmt(v) : fm(v, ydec), { size: 8, anchor: 'end' });
  s += T(x0 + pw + 8, y0 + ph + 20, xlab, { size: 8.5, anchor: 'end' });
  s += T(x0 + 4, y0 - 3, ylab, { size: 8.5, anchor: 'start' });
  for (const sr of series) {
    if (sr.pts && sr.line !== false) s += PL(sr.pts.map(p => [X(p[0]), Y(p[1])]), { c: sr.c || BLUE, w: sr.w || 1.6, dash: sr.dash || '' });
    if (sr.cross) for (const p of sr.pts) s += L(X(p[0]) - 2.6, Y(p[1]) - 2.6, X(p[0]) + 2.6, Y(p[1]) + 2.6, { c: RED, w: 1.2 }) + L(X(p[0]) - 2.6, Y(p[1]) + 2.6, X(p[0]) + 2.6, Y(p[1]) - 2.6, { c: RED, w: 1.2 });
    if (sr.label) s += T(X(sr.label.x), Y(sr.label.y), sr.label.t, { size: 9, color: sr.c || BLUE, m: sr.label.m !== false });
  }
  s += extra ? extra.replace(/\{X\(([^)]+)\)\}/g, (_, v) => f(X(+v))) : '';
  return { svg: SVG(W, H, s), X, Y };
}

module.exports = { INK, RED, BLUE, ORG, GRY, GRN, LB, LO, SAND, WATER, f, SVG, T, P, V, M, L, PL, PATH, A, C, R, G, BLOCK, DIMV, DIMH, ARC, PLOT, pol };
