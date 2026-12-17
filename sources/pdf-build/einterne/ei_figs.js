const S = require('./svglib');
const { INK, RED, BLUE, ORG, GRY, GRN, LB, WATER, SVG, T, P, V, M, L, PL, PATH, A, C, R, G } = S;
const F = {};
const fr = x => String(x).replace('.', ',');

// ---- Diagramme de Clapeyron générique ----
// o: {vmax,pmax,vt,pt,xl,yl,curves:[{pts,c,dash,arrow}],shade:[{pts,fill}],points:[{n,v,p,dx,dy}],W,H}
F.clap = (o) => {
  const W = o.W || 230, H = o.H || 150, x0 = 38, y0 = H - 30, pw = W - x0 - 14, ph = y0 - 16;
  const X = v => x0 + v / o.vmax * pw, Y = p => y0 - p / o.pmax * ph;
  let s = '';
  for (let v = 0; v <= o.vmax + 1e-9; v += o.vt) s += L(X(v), 16, X(v), y0, { c: '#f1c58a', w: 0.45 });
  for (let p = 0; p <= o.pmax + 1e-9; p += o.pt) s += L(x0, Y(p), x0 + pw, Y(p), { c: '#f1c58a', w: 0.45 });
  for (const sh of (o.shade || [])) s += PL(sh.pts.map(q => [X(q[0]), Y(q[1])]), { fill: sh.fill || 'rgba(37,99,235,.18)', c: 'none', w: 0, close: true });
  s += A(x0, y0, x0 + pw + 8, y0, { w: 1.2 }) + A(x0, y0, x0, 8, { w: 1.2 });
  for (let v = 0; v <= o.vmax + 1e-9; v += o.vt) s += T(X(v), y0 + 10, fr(+v.toFixed(2)), { size: 7.5 });
  for (let p = 0; p <= o.pmax + 1e-9; p += o.pt) s += T(x0 - 4, Y(p) + 2.5, fr(+p.toFixed(2)), { size: 7.5, anchor: 'end' });
  s += T(x0 + pw + 8, y0 + 19, o.xl || 'V (L)', { size: 8, anchor: 'end' }) + T(x0 + 4, 9, o.yl || 'P (bar)', { size: 8, anchor: 'start' });
  for (const c of o.curves) {
    const pts = c.pts.map(q => [X(q[0]), Y(q[1])]);
    s += PL(pts, { c: c.c || BLUE, w: 1.8, dash: c.dash || '' });
    if (c.arrow) { const i = Math.floor(pts.length / 2), a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i)]; s += A(a[0], a[1], b[0], b[1], { c: c.c || BLUE, w: 1.8 }); }
  }
  for (const q of (o.points || [])) {
    s += C(X(q.v), Y(q.p), 2.4, { fill: RED });
    if (q.dv !== false) { s += L(x0, Y(q.p), X(q.v), Y(q.p), { c: GRY, w: 0.6, dash: '2 2' }) + L(X(q.v), Y(q.p), X(q.v), y0, { c: GRY, w: 0.6, dash: '2 2' }); }
    s += P(X(q.v) + (q.dx ?? 5), Y(q.p) + (q.dy ?? -5), q.n, { anchor: 'start', color: RED });
  }
  return SVG(W, H, s);
};
// isotherme (hyperbole) : points (V,P) avec PV = k entre v1 et v2
F.iso = (k, v1, v2, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const v = v1 + (v2 - v1) * i / n; return [v, k / v]; });

// ---- Cylindre + piston ----
// o: {gas:'gaz', F:true, d:'8,0 cm', label:'P_ext', spring:false, S:'S', hline}
F.piston = (o = {}) => {
  const x0 = 30, y0 = 34, w = 110, h = 52;
  const px = o.px || 90;  // abscisse du piston
  let s = R(x0, y0, w + 8, h, { fill: '#f8fafc', stroke: INK, sw: 1.8, rx: 1 });
  s += R(x0 + 2, y0 + 2, px - x0 - 4, h - 4, { fill: o.gasFill || 'rgba(251,191,36,.28)', stroke: 'none', rx: 0 });
  // molécules
  const mol = [[10, 10], [24, 30], [38, 16], [52, 36], [18, 40], [46, 8], [64, 22], [30, 24]];
  for (const q of mol) if (x0 + q[0] < px - 6) s += C(x0 + q[0], y0 + q[1], 2.2, { fill: '#d97706' });
  s += R(px - 3, y0 + 1, 6, h - 2, { fill: '#cbd5e1', stroke: INK, sw: 1.3, rx: 1 }) + L(px, y0 + h / 2, px + 52, y0 + h / 2, { w: 2.4 }) + L(px + 52, y0 + 8, px + 52, y0 + h - 8, { w: 2.4 });
  s += L(x0 - 6, y0 + h, x0 + w + 14, y0 + h, { w: 2 });
  if (o.F) s += A(px + 46, y0 - 14, px + 46, y0 + 4, { c: RED, w: 1.6 }) + T(px + 52, y0 - 10, o.F, { m: true, size: 9.5, color: RED, anchor: 'start' });
  if (o.Fx) s += A(px + 80, y0 + h / 2, px + 56, y0 + h / 2, { c: RED, w: 1.6 }) + T(px + 70, y0 + h / 2 - 5, o.Fx, { m: true, size: 9.5, color: RED });
  s += T((x0 + px) / 2, y0 + h / 2 + 3, o.gas || 'gaz', { size: 9, color: '#92400e', bold: true });
  if (o.d) s += A(px, y0 - 9, px - 28, y0 - 9, { both: true, w: 1 }) + L(px - 28, y0 - 12, px - 28, y0, { c: GRY, w: 0.6, dash: '2 2' }) + T(px - 14, y0 - 13, o.d, { size: 8 });
  if (o.S) s += T(x0 + w + 10, y0 + h / 2 + 3, o.S, { m: true, size: 9.5, anchor: 'start' });
  if (o.Text) s += T(px + 56, y0 + h / 2 + 22, o.Text, { size: 7.5, color: GRY, anchor: 'start' });
  return SVG(o.W || 200, o.H || 108, s);
};
F.pompe = () => {
  let s = R(30, 38, 100, 24, { fill: '#e2e8f0', stroke: INK, sw: 1.6, rx: 2 }) + R(34, 41, 56, 18, { fill: 'rgba(251,191,36,.3)', stroke: 'none', rx: 0 });
  s += R(88, 40, 5, 20, { fill: '#94a3b8', stroke: INK, sw: 1.1, rx: 1 }) + L(93, 50, 150, 50, { w: 3 }) + L(150, 38, 150, 62, { w: 3 }) + A(165, 50, 152, 50, { c: RED, w: 1.8 }) + M(167, 44, 'F', { color: RED, size: 10, anchor: 'start' });
  s += L(30, 50, 14, 50, { w: 2.4 }) + PL([[14, 50], [8, 56]], { w: 2.4 }) + T(60, 53, 'air', { size: 8.5, color: '#92400e', bold: true });
  s += A(93, 30, 34, 30, { both: true, w: 1 }) + M(62, 25, 'L', { size: 9.5 }) + T(120, 80, 'pompe à vélo', { size: 8, color: GRY });
  return SVG(190, 92, s);
};
F.joule = () => {
  let s = R(100, 56, 70, 52, { fill: WATER, stroke: INK, sw: 1.6, rx: 3 }) + T(135, 100, 'eau', { size: 8, color: '#1d4ed8' });
  s += L(135, 20, 135, 82, { w: 2.2 }) + L(122, 82, 148, 82, { w: 2.4 }) + L(135, 70, 124, 66, { w: 2.2 }) + L(135, 70, 146, 74, { w: 2.2 });
  s += C(135, 20, 3, { fill: INK }) + PL([[135, 20], [60, 20], [60, 34]], { w: 1 }) + PL([[135, 20], [135, 14], [30, 14], [30, 34]], { w: 1 });
  s += R(54, 34, 12, 14, { fill: '#93c5fd', stroke: INK, rx: 1 }) + R(24, 34, 12, 14, { fill: '#93c5fd', stroke: INK, rx: 1 });
  s += M(60, 60, 'm', { size: 10 }) + A(78, 60, 78, 96, { c: BLUE, w: 1.2 }) + M(84, 82, 'h', { color: BLUE, size: 10, anchor: 'start' });
  s += R(176, 30, 12, 60, { fill: '#e2e8f0', stroke: INK, rx: 2 }) + R(178, 52, 8, 36, { fill: '#ef4444', stroke: 'none', rx: 0 }) + T(182, 24, 'θ', { m: true, size: 9.5 });
  s += L(170, 70, 176, 70, { w: 1 });
  return SVG(200, 116, s);
};
F.marteau = () => {
  let s = G(8, 150, 100) + R(40, 70, 70, 30, { fill: '#cbd5e1', stroke: INK, sw: 1.5, rx: 2 }) + T(75, 89, 'enclume', { size: 8 });
  s += R(48, 54, 54, 16, { fill: '#e8890c', stroke: INK, sw: 1.3, rx: 2 }) + T(75, 65, 'bloc de cuivre', { size: 6.2, color: '#fff', bold: true });
  s += R(60, 18, 30, 16, { fill: '#93c5fd', stroke: INK, rx: 2 }) + L(75, 34, 75, 14, { w: 0 }) + A(75, 40, 75, 52, { c: RED, w: 1.6 }) + M(80, 48, 'v', { color: RED, size: 9.5, anchor: 'start' });
  s += T(75, 29, 'marteau', { size: 7 });
  return SVG(160, 110, s);
};
F.bouteille = () => {
  let s = R(52, 30, 46, 72, { fill: '#e2e8f0', stroke: INK, sw: 1.8, rx: 12 }) + R(66, 18, 18, 14, { fill: '#94a3b8', stroke: INK, sw: 1.3, rx: 2 });
  s += C(75, 14, 11, { fill: '#fff', stroke: INK, w: 1.4 }) + L(75, 14, 80, 9, { c: RED, w: 1.4 }) + T(75, 36, '', { size: 1 }) + T(75, 70, 'gaz', { size: 10, bold: true, color: '#92400e' });
  s += T(75, 112, 'bouteille de gaz', { size: 8, color: GRY });
  return SVG(150, 118, s);
};
F.cylindrebis = () => {
  let s = R(40, 20, 54, 80, { fill: '#f8fafc', stroke: INK, sw: 1.8, rx: 1 }) + R(42, 62, 50, 36, { fill: 'rgba(251,191,36,.3)', stroke: 'none', rx: 0 });
  s += R(40, 56, 54, 6, { fill: '#cbd5e1', stroke: INK, sw: 1.3, rx: 1 }) + R(44, 38, 46, 18, { fill: '#94a3b8', stroke: INK, rx: 1 }) + T(67, 51, 'masse M', { size: 7.5, color: '#fff', bold: true });
  s += A(112, 56, 112, 36, { c: BLUE, w: 1.2 }) + M(116, 50, 'h', { color: BLUE, size: 10, anchor: 'start' }) + T(67, 82, 'gaz', { size: 9, bold: true, color: '#92400e' });
  s += G(30, 104, 100);
  return SVG(170, 112, s);
};

F.agit = () => {
  let s = '';
  const box = (x, hot) => {
    let b = R(x, 14, 82, 62, { fill: hot ? '#fef2f2' : '#eff6ff', stroke: INK, sw: 1.5, rx: 2 });
    const pts = [[14, 20], [40, 14], [62, 30], [26, 42], [52, 48], [70, 18], [16, 56], [42, 62]];
    pts.forEach((p, i) => { const ang = i * 1.7, l = hot ? 14 : 6; b += C(x + p[0], 14 + p[1] * 0.78 + 2, 2.4, { fill: hot ? RED : BLUE }) + A(x + p[0], 14 + p[1] * 0.78 + 2, x + p[0] + l * Math.cos(ang), 14 + p[1] * 0.78 + 2 + l * Math.sin(ang), { c: hot ? RED : BLUE, w: 1 }); });
    return b + T(x + 41, 92, hot ? 'T élevée : agitation forte' : 'T basse : agitation faible', { size: 7.6, bold: true, color: hot ? RED : BLUE });
  };
  s += box(6, false) + box(104, true);
  return SVG(196, 100, s);
};
F.fpress = () => {
  let s = R(10, 12, 94, 66, { fill: '#fff7e6', stroke: 'none' }) + R(104, 12, 8, 66, { fill: '#cbd5e1', stroke: INK, sw: 1.4, rx: 1 });
  [[30, 22], [50, 38], [70, 26], [36, 56], [62, 62], [86, 46]].forEach(p => s += C(p[0], p[1], 2.5, { fill: '#d97706' }));
  s += A(70, 26, 100, 34, { c: '#d97706', w: 1 }) + A(86, 46, 101, 48, { c: '#d97706', w: 1 });
  s += A(112, 45, 150, 45, { c: RED, w: 2 }) + M(131, 38, 'F', { color: RED, size: 11 }) + T(131, 60, 'perpendiculaire', { size: 7.5, color: RED });
  s += T(108, 88, 'paroi de surface S', { size: 7.8, bold: true }) + T(50, 88, 'gaz', { size: 8, bold: true, color: '#92400e' });
  return SVG(170, 96, s);
};
F.signes = () => {
  let s = R(30, 28, 70, 44, { fill: '#e0f2fe', stroke: INK, sw: 1.8, rx: 6 }) + T(65, 54, 'système', { size: 9, bold: true });
  s += A(0, 40, 28, 40, { c: RED, w: 1.8 }) + M(10, 33, 'W', { color: RED, size: 11 }) + A(0, 60, 28, 60, { c: BLUE, w: 1.8 }) + M(10, 75, 'Q', { color: BLUE, size: 11 });
  s += T(150, 40, 'W > 0, Q > 0 : reçu', { size: 8, anchor: 'start', color: GRN, bold: true }) + T(150, 60, 'W < 0, Q < 0 : cédé', { size: 8, anchor: 'start', color: RED, bold: true });
  return SVG(260, 90, s);
};
module.exports = F;
