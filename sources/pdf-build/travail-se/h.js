// aides communes aux séries
const F = require('./figs'), { n } = require('./lib'); const r = String.raw, pi = Math.PI, D = pi / 180;
const w = N => N * pi / 30; // tr/min -> rad/s
const sin = a => Math.sin(a * D), cos = a => Math.cos(a * D);
const RED = '#c62828', BLUE = '#2563eb', GRN = '#15803d', VIO = '#6d28d9';
// série : X(titre, étoiles, énoncé, parties, réponses, [indice1, indice2, méthode], options) ; parties : [q…] ou [{h,qs}]
function serie() {
  const ex = []; const X = (t, s, intro, parts, sol, aide, o = {}) => {
    const p = parts[0].qs ? parts : [{ qs: parts, cols: o.cols }], nq = p.reduce((a, b) => a + b.qs.length, 0);
    if (nq !== sol.length) throw new Error(`${t} : ${nq} questions, ${sol.length} réponses`);
    ex.push({ t, s, intro, parts: p, sol: sol.map((x, i) => `**${i + 1}.** ` + x), aide: [t, ...aide], fig: o.fig, w: o.w, cap: o.cap, table: o.table });
  }; return { ex, X };
}
module.exports = { F, n, r, pi, D, w, sin, cos, RED, BLUE, GRN, VIO, serie };
