const katex = require('katex'); require('katex/contrib/mhchem');
const S = require('./svglib');
const macros = { '\\u': '\\,\\mathrm{#1}' };
const math = m => katex.renderToString(m.replace(/(\d),(\d)/g, '$1{,}$2'), { macros: { ...macros }, throwOnError: true, output: 'html', strict: false });
function tx(s) {
  s = s.replace(/\[\[([\s\S]*?)\]\]/g, '\u0001$1\u0002').replace(/\*\*([\s\S]*?)\*\*/g, '\u0003$1\u0004');
  const p = s.split('$'); if (p.length % 2 === 0) throw new Error('dollar impair: ' + s);
  let out = '';
  for (let i = 0; i < p.length; i++) {
    if (i % 2) { let h = math(p[i]); const m = (p[i + 1] || '').match(/^[.,;)]+/); if (m) { h = '<span class="nw">' + h + m[0] + '</span>'; p[i + 1] = p[i + 1].slice(m[0].length); } out += h; }
    else out += p[i].replace(/[σωθαβ](?![a-zà-ÿ])/g, c => math({ 'σ': '\\sigma', 'ω': '\\omega', 'θ': '\\theta', 'α': '\\alpha', 'β': '\\beta' }[c])).replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out.replace(/\u0001/g, '<span class="bx">').replace(/\u0002/g, '</span>').replace(/\u0003/g, '<b class="ky">').replace(/\u0004/g, '</b>');
}
// nombre -> LaTeX, chiffres significatifs, virgule decimale
function n(x, sig = 3) {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(Number(x.toPrecision(sig)))));
  if (e >= -2 && e < Math.max(sig, 4) && !(e >= sig)) return x.toFixed(Math.max(0, sig - 1 - e)).replace('.', ',');
  let [a, b] = x.toExponential(sig - 1).split('e');
  return a.replace('.', ',') + '\\times10^{' + Number(b) + '}';
}
const q = (x, sig, u) => n(x, sig) + '\\u{' + u + '}';
const L_ = { H: 35.0, OH: 19.9, Na: 5.01, K: 7.35, Ca: 11.9, Mg: 10.6, Al: 18.3, Fe: 10.8, Cl: 7.63, NO3: 7.14, SO4: 16.0, HCOO: 5.46, Li: 3.87 };
const sin = d => Math.sin(d * Math.PI / 180), cos = d => Math.cos(d * Math.PI / 180), tan = d => Math.tan(d * Math.PI / 180);
const acos = x => Math.acos(x) * 180 / Math.PI;

// ---- graphe millimetre generique
function plot(o) {
  const { W = 260, H = 130, l = 30, t = 12, r = 14, b = 22, x: [xa, xb, xs], y: [ya, yb, ys], xl, yl, curves = [], xd = 0, yd = 0, sub = 5, extra } = o;
  const pw = W - l - r, ph = H - t - b, X = v => l + (v - xa) / (xb - xa) * pw, Y = v => t + ph - (v - ya) / (yb - ya) * ph;
  const G = o.grid || ['#f3dcc0', '#dfb88a']; let s = '';
  const nx = Math.round((xb - xa) / xs * sub), ny = Math.round((yb - ya) / ys * sub);
  for (let i = 0; i <= nx; i++) s += S.L(X(xa + i * xs / sub), t, X(xa + i * xs / sub), t + ph, { c: G[i % sub ? 0 : 1], w: i % sub ? .35 : .6 });
  for (let i = 0; i <= ny; i++) s += S.L(l, Y(ya + i * ys / sub), l + pw, Y(ya + i * ys / sub), { c: G[i % sub ? 0 : 1], w: i % sub ? .35 : .6 });
  s += S.A(l, t + ph, W - 4, t + ph, { w: 1.1 }) + S.A(l, t + ph, l, t - 8, { w: 1.1 });
  const fm = (v, d) => v.toFixed(d).replace('.', ',').replace('-', '−');
  for (let v = xa; v <= xb + 1e-9; v += xs) s += S.T(X(v), t + ph + 9, fm(v, xd), { size: 7.2 });
  for (let v = ya; v <= yb + 1e-9; v += ys) s += S.T(l - 3, Y(v) + 2.5, fm(v, yd), { size: 7.2, anchor: 'end' });
  s += S.T(W - 4, t + ph + 19, xl, { size: 7.6, anchor: 'end' }) + S.T(l + 5, t - 3, yl, { size: 7.6, anchor: 'start' });
  for (const c of curves) {
    if (c.pts && !c.only) s += S.PL(c.pts.map(p => [X(p[0]), Y(p[1])]), { c: c.c || S.BLUE, w: 1.6, dash: c.dash || '' });
    if (c.marks) for (const p of c.marks) s += S.L(X(p[0]) - 2.4, Y(p[1]), X(p[0]) + 2.4, Y(p[1]), { c: S.RED, w: 1.1 }) + S.L(X(p[0]), Y(p[1]) - 2.4, X(p[0]), Y(p[1]) + 2.4, { c: S.RED, w: 1.1 });
    if (c.lab) s += S.T(X(c.lab[0]), Y(c.lab[1]), c.lab[2], { size: 8.2, bold: true, color: c.c || S.BLUE });
  }
  if (extra) s += extra(X, Y);
  return S.SVG(W, H, s);
}
// ---- repere physique (metres) -> figure
function world(k, x0, y0) { const X = x => x0 + x * k, Y = z => y0 - z * k; return { X, Y, k, p: (x, z) => [X(x), Y(z)] }; }
const seq = (a, b, m = 40) => Array.from({ length: m + 1 }, (_, i) => a + (b - a) * i / m);
// piste : trait epais, sol hachure dessous
function track(w, pts, o = {}) { return S.PL(pts.map(p => w.p(...p)), { c: o.c || S.INK, w: o.w || 2.2, dash: o.dash || '' }); }
function fill(w, pts, base, col = '#eef1f5') { const a = pts.map(p => w.p(...p)); return S.PL([...a, [a[a.length - 1][0], base], [a[0][0], base]], { c: 'none', w: 0, fill: col, close: true }); }
const dot = (w, x, z, lab, dx, dy, o = {}) => S.C(w.X(x), w.Y(z), 1.8) + S.P(w.X(x) + dx, w.Y(z) + dy, lab, { size: 8.6, ...o });
// ---- tableau d'avancement (regle du professeur)
// sp: [['2','\\ce{Al}'],...] ; ia: indice de l'espece apres laquelle vient la fleche
function avance(sp, ia, rows) {
  const N = sp.length;
  const eq = sp.map((e, i) => `<td class="eq">${tx('$' + e + '$')}${i < N - 1 ? `<span class="op">${tx(i === ia ? '$\\longrightarrow$' : '$+$')}</span>` : ''}</td>`).join('');
  return `<table class="tav"><tr><th colspan="2">Équation de la réaction</th>${eq}</tr><tr><th>État du système</th><th>Avancement</th><th colspan="${N}">Quantités de matière (mol)</th></tr>${rows.map(r => `<tr><td class="c1">${tx(r[0])}</td><td>${tx(r[1])}</td>${r.slice(2).map(c => `<td class="v">${tx(c)}</td>`).join('')}</tr>`).join('')}</table>`;
}
module.exports = { ...S, S, tx, n, q, lam: L_, sin, cos, tan, acos, plot, world, seq, track, fill, dot, avance };
