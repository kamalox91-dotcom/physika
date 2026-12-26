// Outils communs des controles 1ere Bac SM
const L = require('./lib'); const { S, sin, cos, tan } = L;
const meta = { num: 1, sem: 1, niveau: '1ère Bac Sciences Mathématiques', court: '1ère Bac SM', annee: '2026/2027', duree: '2 heures', dir: 'sm1/' };
const box = (w, svg) => `<div class="cf"><div style="width:${w}mm">${svg}</div></div><!--/-->`;
const dash = (x1, y1, x2, y2) => S.L(x1, y1, x2, y2, { c: S.GRY, w: .8, dash: '3 2' });
const ang = (x, y, r, a0, a1, t, dx, dy) => S.ARC(x, y, r, a0, a1) + (/\d/.test(t) ? S.V(x + dx, y + dy, t, { color: S.RED, size: 7.4 }) : S.M(x + dx, y + dy, t, { color: S.RED }));
const mmol = h => h.replace("(mol)", "(mmol)");
module.exports = { mmol, ...L, meta, box, dash, ang, r: String.raw, v: (E, m) => Math.sqrt(2 * E / m), g: 10 };
