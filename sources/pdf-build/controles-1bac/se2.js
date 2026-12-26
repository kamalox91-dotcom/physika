// Outils communs des controles 1ere Bac SE
const L = require('./lib'); const { S, sin, cos, tan } = L;
const meta = { num: 2, sem: 1, niveau: '1ère Bac Sciences Expérimentales', court: '1ère Bac SE', annee: '2026/2027', duree: '2 heures', dir: 'se2/' };
const box = (w, svg) => `<div class="cf"><div style="width:${w}mm">${svg}</div></div><!--/-->`;
const dash = (x1, y1, x2, y2) => S.L(x1, y1, x2, y2, { c: S.GRY, w: .8, dash: '3 2' });
const ang = (x, y, r, a0, a1, t, dx, dy) => S.ARC(x, y, r, a0, a1) + (/\d/.test(t) ? S.V(x + dx, y + dy, t, { color: S.RED, size: 7.4 }) : S.M(x + dx, y + dy, t, { color: S.RED }));
module.exports = { ...L, meta, box, dash, ang, r: String.raw, v: (E, m) => Math.sqrt(2 * E / m), g: 10 };
// fiole jaugée, flacon
const fiole = (x, y, lab, col = '#e2effc', lvl = 1) => S.PATH(`M${x - 4},${y} V${y + 30} Q${x - 26},${y + 38} ${x - 26},${y + 58} Q${x - 26},${y + 76} ${x},${y + 76} Q${x + 26},${y + 76} ${x + 26},${y + 58} Q${x + 26},${y + 38} ${x + 4},${y + 30} V${y}`, { fill: lvl ? col : '#fff', w: 1.3 }) + (lvl === .5 ? `` : '') + S.L(x - 5.5, y + 16, x + 5.5, y + 16, { c: S.RED, w: 1 }) + S.V(x, y + 62, lab, { size: 7.6 });
const flacon = (x, y, L) => S.R(x, y + 14, 40, 62, { fill: '#8a5a2b', rx: 5 }) + S.R(x + 12, y, 16, 14, { fill: '#c62828', rx: 1 }) + S.R(x + 3, y + 26, 34, 36, { fill: '#fff', rx: 1 }) + L.map((t, i) => S.V(x + 20, y + 36 + i * 10, t, { size: i ? 6.8 : 8, bold: !i })).join('');
Object.assign(module.exports, { fiole, flacon });
