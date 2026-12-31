// aides communes aux séries
const F = require('./figs'), { n } = require('./lib'); const r = String.raw, pi = Math.PI, D = pi / 180;
const w = N => N * pi / 30; // tr/min -> rad/s
const sin = a => Math.sin(a * D), cos = a => Math.cos(a * D);
const RED = '#c62828', BLUE = '#2563eb', GRN = '#15803d', VIO = '#6d28d9';
// tableau d'avancement : esp = espèces (mhchem), nr = nombre de réactifs, rows = [[état, avancement, quantités…]] ; o.w = largeurs relatives, o.u = unité
const TAV = (esp, nr, rows, o = {}) => { const N = esp.length, W = o.w || esp.map(() => 1), g = o.g || [21, 13], op = 3.1, tot = W.reduce((a, b) => a + b, 0), lib = 100 - g[0] - g[1] - 2 * op * (N - 1);
  const col = `<col style="width:${g[0]}%"><col style="width:${g[1]}%">` + W.map((k, i) => `<col style="width:${lib * k / tot}%">` + (i < N - 1 ? `<col style="width:${op}%"><col style="width:${op}%">` : '')).join('');
  const eq = esp.map((e, i) => `<td class="e">$\\ce{${e}}$</td>` + (i < N - 1 ? `<td class="o" colspan="2">$${i === nr - 1 ? '\\to' : '+'}$</td>` : '')).join('');
  return `<table class="tav"><colgroup>${col}</colgroup><tr><th colspan="2">Équation de la réaction</th>${eq}</tr><tr><th>État du système</th><th>Avancement</th><th colspan="${3 * N - 2}">Quantités de matière (${o.u || 'mol'})</th></tr>${rows.map(l => `<tr><td>${l[0]}</td><td>${l[1]}</td>${l.slice(2).map((c, i) => `<td colspan="${i === 0 || i === N - 1 ? 2 : 3}">${c}</td>`).join('')}</tr>`).join('')}</table>`; };
// série : X(titre, étoiles, énoncé, parties, réponses, [indice1, indice2, méthode], options) ; parties : [q…] ou [{h,qs}]
function serie() {
  const ex = []; const X = (t, s, intro, parts, sol, aide, o = {}) => {
    const p = parts[0].qs ? parts : [{ qs: parts, cols: o.cols }], nq = p.reduce((a, b) => a + b.qs.length, 0);
    if (nq !== sol.length) throw new Error(`${t} : ${nq} questions, ${sol.length} réponses`);
    ex.push({ t, s, intro, parts: p, sol: sol.map((x, i) => `**${i + 1}.** ` + x), aide: [t, ...aide], fig: o.fig, w: o.w, cap: o.cap, table: o.table, html: o.html });
  }; return { ex, X };
}
// champs créés par un courant (tesla)
const mu = 4e-7 * pi, Bf = (I, d) => 2e-7 * I / d, Bb = (N, I, R) => mu * N * I / 2 / R, Bs = (N, I, L) => mu * N * I / L;
const mT = (x, k) => n(x * 1e3, k) + '\\mT', uT = (x, k) => n(x * 1e6, k) + '\\uT';
const mN = (x, k) => n(x * 1e3, k) + '\\mN', tan = a => Math.tan(a * D), atan = x => Math.atan(x) / D, asin = x => Math.asin(x) / D;
module.exports = { mN, tan, atan, asin, mu, Bf, Bb, Bs, mT, uT, F, n, r, pi, D, w, sin, cos, RED, BLUE, GRN, VIO, serie, TAV };
