const S = require('./svglib');
const { INK, RED, BLUE, ORG, GRY, GRN, LB, WATER, SAND, SVG, T, P, V, M, L, PL, PATH, A, C, R, G, BLOCK, DIMV, DIMH, ARC, PLOT, pol } = S;
const q = p => p[0] + ',' + p[1];
const F = {};
const rad = d => d * Math.PI / 180;

// 1 — Piste de luge
F.s2e1 = () => {
  const gy = 76, Rr = 44, Bx = 86;
  const Ap = [Bx - Rr, gy - Rr], B = [Bx, gy], Cc = [162, gy];
  const D = [Cc[0] + 32 * Math.cos(rad(20)), gy - 32 * Math.sin(rad(20))], E = [214, D[1]];
  let s = '';
  s += PL([B, Cc, D, E, [240, D[1]], [240, 86], [Bx, 86]], { fill: '#eef1f6', c: 'none', w: 0, close: true });
  s += PATH(`M${q(Ap)} A${Rr},${Rr} 0 0 0 ${q(B)}`, { w: 2.2 });
  s += L(B[0], B[1], Cc[0], Cc[1], { c: RED, w: 2.6 });
  s += L(Cc[0], Cc[1], D[0], D[1], { w: 2.2 }) + L(D[0], D[1], E[0], E[1], { w: 2.2 });
  s += R(E[0], D[1] - 6, 26, 6, { fill: SAND, stroke: '#b8962e', sw: 0.8, rx: 0 }) + L(E[0], D[1], 240, D[1], { w: 2.2 });
  s += T(E[0] + 13, D[1] - 9, 'sable', { size: 7.5, color: '#8a6d12' });
  s += L(Ap[0], Ap[1], B[0], Ap[1], { c: GRY, w: 0.8, dash: '3 2' }) + L(B[0], Ap[1], B[0], B[1], { c: GRY, w: 0.8, dash: '3 2' });
  s += M(B[0] + 5, 55, 'R', { size: 9.5, anchor: 'start' });
  s += BLOCK(Ap[0] + 3, Ap[1] - 0.5, { w: 11, h: 7, rot: 0 });
  s += L(Cc[0], gy, 232, gy, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(226, gy, 226, D[1], { both: true, w: 1 });
  s += T(224, D[1] + 17, '1,0 m', { size: 7.5, anchor: 'end' });
  s += ARC(Cc[0], Cc[1], 20, 0, 20) + T(Cc[0] + 26, gy + 9, '20°', { color: RED, size: 7.5 });
  s += P(Ap[0] - 8, Ap[1] - 6, 'A') + P(B[0] - 2, B[1] + 12, 'B') + P(Cc[0], gy + 12, 'C') + P(D[0] - 2, D[1] - 6, 'D') + P(E[0] - 4, E[1] + 12, 'E', { anchor: 'end' });
  s += T((B[0] + Cc[0]) / 2, gy + 9, 'rugueux (f)', { color: RED, size: 7.5 });
  return SVG(250, 98, s);
};

// 2 — La balançoire
F.s2e2 = () => {
  const O = [100, 12], l = 70;
  const th = Math.acos(1 - 0.8 / 2.5);
  const Bp = [O[0], O[1] + l], Mx = [O[0] - l * Math.sin(th), O[1] + l * Math.cos(th)];
  let s = '';
  s += L(36, O[1], 164, O[1], { w: 3 });
  s += L(36, O[1], 20, 100, { w: 2.2 }) + L(36, O[1], 52, 100, { w: 2.2 }) + L(164, O[1], 148, 100, { w: 2.2 }) + L(164, O[1], 180, 100, { w: 2.2 });
  s += G(6, 196, 100);
  s += L(O[0], O[1], Mx[0], Mx[1], { c: BLUE, w: 1.2, dash: '3.5 2.5' });
  s += C(Mx[0], Mx[1], 5, { fill: 'none', stroke: BLUE, w: 1.2 });
  s += L(O[0], O[1], Bp[0], Bp[1], { w: 1.3 });
  s += R(Bp[0] - 9, Bp[1], 18, 3, { fill: '#d9b98a', stroke: INK, sw: 0.8, rx: 0 });
  s += C(Bp[0], Bp[1] - 5, 5, { fill: ORG, stroke: INK, w: 0.8 });
  s += A(Bp[0] + 14, Bp[1] - 5, Bp[0] + 36, Bp[1] - 5, { c: BLUE, w: 1.3 }) + M(Bp[0] + 40, Bp[1] - 2, 'v_B', { color: BLUE, size: 9, anchor: 'start' });
  s += L(Mx[0] - 8, Bp[1] - 1, Bp[0] + 12, Bp[1] - 1, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(Mx[0] - 6, Bp[1] - 1, Mx[0] - 6, Mx[1], { both: true, w: 1 }) + M(Mx[0] - 9, 72, 'h', { anchor: 'end', size: 9.5 });
  s += ARC(O[0], O[1], 24, -90, -90 - th * 180 / Math.PI) + M(O[0] - 16, O[1] + 37, 'θ_max', { size: 8.5, color: RED, anchor: 'middle' });
  s += M((O[0] + 4), 50, 'ℓ', { size: 10, anchor: 'start' });
  s += P(O[0] + 4, O[1] - 3, 'O', { anchor: 'start' }) + P(Bp[0] + 2, Bp[1] + 14, 'B');
  return SVG(200, 108, s);
};

// 3 — Lancer vertical : chronophotographie
F.s2e3 = () => {
  const gy = 112, sc = 55, ax = 48;
  const zs = [0, 0.55, 1.0, 1.35, 1.6, 1.75, 1.8];
  let s = '';
  s += G(18, 82, gy);
  s += A(ax, gy, ax, 4, { w: 1.2 }) + T(ax - 6, 9, 'z', { m: true, size: 9.5, anchor: 'end' });
  zs.forEach((z, n) => {
    const y = gy - sc * z;
    s += L(ax - 3, y, ax + 3, y, { w: 1 });
    s += C(ax, y, 2.8, { fill: n === 0 ? ORG : BLUE, stroke: INK, w: 0.5 });
    const right = n % 2 === 0;
    s += M(ax + (right ? 9 : -9), y + 3, 'P_' + n, { size: 8, anchor: right ? 'start' : 'end' });
  });
  s += A(100, gy - 4, 100, gy - 48, { c: BLUE, w: 1.5 }) + M(106, gy - 24, 'v_0', { color: BLUE, size: 9.5, anchor: 'start' });
  s += L(ax, gy - sc * 1.8, ax + 50, gy - sc * 1.8, { c: GRY, w: 0.6, dash: '2 2' });
  return SVG(134, 120, s);
};

// 4 — Profil énergétique
F.s2e4 = () => PLOT({
  W: 224, H: 146, xmax: 8, ymax: 12, xt: 1, yt: 2, mx: 0.2, my: 0.4, xlab: 'x (m)', ylab: 'E (J)',
  series: [
    { pts: [[0, 8], [2, 2], [4, 6], [6, 0], [8, 10]], c: BLUE, label: { x: 6.9, y: 10.2, t: 'E_pp' } },
    { pts: [[0, 7], [8, 7]], c: GRN, dash: '4 3', label: { x: 0.35, y: 7.7, t: 'E_m' } },
  ],
}).svg;

// 5 — Voie de détresse
F.s2e5 = () => {
  const gy = 80, bx = 96, a = rad(10), len = 140;
  const T1 = [bx + len * Math.cos(a), gy - len * Math.sin(a)];
  let s = '';
  s += PL([[8, gy], [bx, gy], T1, [T1[0], gy + 8], [8, gy + 8]], { fill: '#eef1f6', c: 'none', close: true, w: 0 });
  s += L(8, gy, bx, gy, { w: 2 }) + L(bx, gy, T1[0], T1[1], { w: 2 });
  s += G(8, T1[0] + 6, gy + 8, { c: 'none', w: 0 });
  for (let t = 6; t < len - 2; t += 5) { const p = [bx + t * Math.cos(a), gy - t * Math.sin(a)]; s += C(p[0], p[1] - 2.4, 0.9, { fill: '#8a6d3b' }); s += C(p[0] + 2, p[1] - 4.2, 0.7, { fill: '#8a6d3b' }); }
  const truck = (x, y, c, f) => R(x, y - 17, 26, 12, { fill: f, stroke: c, sw: 1.1, rx: 1.5 }) + R(x + 26, y - 13, 10, 8, { fill: f, stroke: c, sw: 1.1, rx: 1.5 }) + C(x + 7, y - 3.5, 3.6, { fill: '#fff', stroke: c, w: 1.1 }) + C(x + 30, y - 3.5, 3.6, { fill: '#fff', stroke: c, w: 1.1 });
  s += truck(28, gy, INK, '#f59e0b');
  s += A(40, gy - 28, 66, gy - 28, { c: BLUE, w: 1.4 }) + M(70, gy - 25, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  const nx = Math.sin(a), ny = -Math.cos(a);
  const s0 = [bx + 6 * nx * -1 + 0, gy - 0], off = 16;
  s += A(bx + off * nx, gy + off * ny, T1[0] + off * nx, T1[1] + off * ny, { both: true, w: 1 });
  s += M((bx + T1[0]) / 2 + 2 * nx - 0, (gy + T1[1]) / 2 - 20, 'd', { size: 10 });
  s += L(bx, gy, bx + 34, gy, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(bx, gy, 28, 0, 10) + T(bx + 40, gy - 3, '10°', { color: RED, size: 7.5 });
  s += T(150, gy + 20, 'gravier', { size: 7.5, color: '#8a6d3b' });
  return SVG(246, 100, s);
};

// 6 — Le téléski
F.s2e6 = () => {
  const bx = 12, by = 96, a = rad(15), len = 206;
  const tx = bx + len * Math.cos(a), ty = by - len * Math.sin(a);
  const nx = -Math.sin(a) * -1 * -1, ny = -Math.cos(a);
  let s = '';
  s += PL([[bx, by], [tx, ty], [tx, by]], { fill: '#eef3fb', c: INK, w: 1.4, close: true });
  s += G(bx - 4, tx + 6, by);
  // câble
  const cable = (x) => [x, by - 62 - (x - bx) * Math.tan(a) + 0];
  const t = 0.46, px = bx + len * t * Math.cos(a), py = by - len * t * Math.sin(a);
  // skieur
  s += C(px, py - 21, 3.4, { fill: ORG, stroke: INK, w: 0.7 }) + L(px, py - 17, px, py - 6, { w: 2.2 }) + L(px, py - 6, px - 4, py, { w: 1.6 }) + L(px, py - 6, px + 5, py - 1, { w: 1.6 });
  s += L(px - 9, py + 0.5, px + 10, py - 5, { c: RED, w: 1.2 });
  // perche parallèle à la piste
  const dx = Math.cos(a), dy = -Math.sin(a);
  s += L(px + 2, py - 12, px + 2 + 34 * dx, py - 12 + 34 * dy, { c: BLUE, w: 1.6 });
  s += A(px + 4 + 34 * dx, py - 12 + 34 * dy, px + 4 + 56 * dx, py - 12 + 56 * dy, { c: BLUE, w: 1.4 }) + M(px + 60 * dx, py - 16 + 60 * dy, 'F', { color: BLUE, size: 9.5, anchor: 'start' });
  s += A(px - 12 * dx, py + 6 - 12 * dy, px - 32 * dx, py + 6 - 32 * dy, { c: RED, w: 1.3 }) + M(px - 38 * dx, py + 11 - 36 * dy, 'f', { color: RED, size: 9.5 });
  s += A(px + 4, py - 31, px + 4 + 18, py - 31 - 18 * Math.tan(a), { c: GRN, w: 1.2 }) + M(px + 28, py - 40, 'v', { color: GRN, size: 9.5, anchor: 'start' });
  s += L(bx, by, bx + 40, by, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(bx, by, 32, 0, 15) + T(bx + 46, by - 3, '15°', { color: RED, size: 7.5 });
  s += T(tx - 40, ty + 26, 'L = 600 m', { size: 8, anchor: 'end' });
  return SVG(232, 104, s);
};

// 7 — Seau et treuil
F.s2e7 = () => {
  const O = [64, 32], r = 18;
  let s = '';
  s += L(26, 8, 26, 64, { w: 1.6 }); for (let y = 14; y < 64; y += 6) s += L(26, y, 20, y + 4, { c: GRY, w: 0.8 });
  s += L(26, O[1], O[0], O[1], { c: GRY, w: 2 });
  s += C(O[0], O[1], r, { fill: '#dfe6f3', stroke: INK, w: 1.4 }) + C(O[0], O[1], 2.2, { fill: INK });
  s += L(O[0], O[1], O[0] + r, O[1], { c: RED, w: 0.9, dash: '2 1.5' }) + M(O[0] + 8, O[1] - 3, 'r', { size: 8.5, color: RED });
  s += M(O[0] - 3, O[1] + 14, 'J_Δ', { size: 8.5, anchor: 'end' });
  s += PATH(`M${O[0] - 9},${O[1] - 27} A28,28 0 0 1 ${O[0] + 24},${O[1] - 17}`, { c: GRN, w: 1.3 }) + A(O[0] + 23, O[1] - 18, O[0] + 26, O[1] - 15, { c: GRN, w: 1.3 }) + M(O[0] - 14, O[1] - 25, 'ω', { color: GRN, size: 9.5 });
  s += L(O[0] + r, O[1], O[0] + r, 84, { w: 1.1 });
  const bucket = (y, dash) => `<path d="M${O[0] + r - 8},${y} L${O[0] + r + 8},${y} L${O[0] + r + 6},${y + 13} L${O[0] + r - 6},${y + 13} Z" fill="${dash ? 'none' : '#f59e0b'}" stroke="${dash ? GRY : INK}" stroke-width="1" ${dash ? 'stroke-dasharray="3 2"' : ''}/>`;
  s += bucket(62, true) + bucket(84, false);
  s += A(O[0] + r + 15, 74, O[0] + r + 15, 102, { c: BLUE, w: 1.4 }) + M(O[0] + r + 19, 90, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  s += L(O[0] + r + 8, 69, O[0] + r + 40, 69, { c: GRY, w: 0.6, dash: '2 2' }) + L(O[0] + r + 8, 91, O[0] + r + 40, 91, { c: GRY, w: 0.6, dash: '2 2' });
  s += A(O[0] + r + 36, 69, O[0] + r + 36, 91, { both: true, w: 1 }) + M(O[0] + r + 40, 82, 'h', { size: 9.5, anchor: 'start' });
  return SVG(150, 112, s);
};

// 8 — Bobsleigh
F.s2e8 = () => {
  const gy = 104, k = 0.75;
  const pts = [[20, gy - 120 * k], [76, gy - 90 * k], [139, gy - 55 * k], [209, gy - 20 * k]];
  let s = '';
  s += L(6, gy, 226, gy, { c: GRY, w: 0.8, dash: '3 2' }) + T(12, gy + 10, 'z = 0', { size: 7.5, anchor: 'start' });
  s += PATH(`M${q(pts[0])} C 44,${pts[0][1]} 54,${pts[1][1]} ${q(pts[1])} C 100,${pts[1][1] + 2} 112,${pts[2][1] - 4} ${q(pts[2])} C 164,${pts[2][1] + 8} 184,${pts[3][1] - 6} ${q(pts[3])}`, { w: 2.4, c: '#5b7aa6' });
  s += BLOCK(pts[0][0] + 2, pts[0][1] - 1, { w: 13, h: 6, rot: 8, fill: '#e11d48' });
  pts.forEach((p, i) => {
    s += C(p[0], p[1], 2.6, { fill: BLUE, stroke: INK, w: 0.6 });
    s += L(p[0], p[1], p[0], gy, { c: GRY, w: 0.6, dash: '2 2' });
    s += P(p[0] + (i === 0 ? -7 : 7), p[1] - 6, 'ABCD'[i], { anchor: i === 0 ? 'end' : 'start' });
  });
  s += A(10, gy, 10, pts[0][1], { both: true, w: 1 }) + M(8, 56, 'z', { anchor: 'end', size: 9.5 });
  s += T(48, 33, 'AB', { size: 7, color: GRY }) ;
  return SVG(232, 112, s);
};

// 9 — Plan incliné : deux lancers
F.s2e9 = () => {
  const bx = 14, by = 94, a = rad(30), run = 156;
  const tx = bx + run, ty = by - run * Math.tan(a);
  const dx = Math.cos(a), dy = -Math.sin(a), nx = -dy * -1 * -1, ny = -Math.cos(a);
  const nrm = [Math.sin(a), -Math.cos(a)];
  const t0 = 24, t1 = 24 + 92;
  const p0 = [bx + t0 * dx, by + t0 * dy], p1 = [bx + t1 * dx, by + t1 * dy];
  let s = '';
  s += PL([[bx, by], [tx, ty], [tx, by]], { fill: '#eef3fb', c: INK, w: 1.3, close: true });
  s += G(bx - 4, tx + 20, by);
  s += BLOCK(p0[0], p0[1], { rot: -30, w: 12, h: 8 });
  s += C(p1[0] + 3 * nrm[0], p1[1] + 3 * nrm[1] - 0, 0.1, {});
  s += `<g transform="translate(${p1[0]} ${p1[1]}) rotate(-30)"><rect x="-6" y="-8" width="12" height="8" rx="1.4" fill="none" stroke="${GRY}" stroke-width="1" stroke-dasharray="3 2"/></g>`;
  const o = 18;
  s += A(p0[0] + 8 * dx + o * nrm[0], p0[1] + 8 * dy + o * nrm[1], p0[0] + 34 * dx + o * nrm[0], p0[1] + 34 * dy + o * nrm[1], { c: BLUE, w: 1.4 }) + M(p0[0] + 38 * dx + (o + 1) * nrm[0], p0[1] + 38 * dy + (o + 1) * nrm[1], 'v', { size: 9.5, color: BLUE });
  s += A(p0[0] + 4 * dx + 6 * nrm[0] * -1 + 0, p0[1] + 4 * dy + 0, p0[0] - 14 * dx, p0[1] - 14 * dy, { c: RED, w: 1.2 }) + M(p0[0] - 20 * dx - 3, p0[1] - 20 * dy + 8, 'f', { size: 9.5, color: RED });
  const o2 = -9;
  s += A(p0[0] + o2 * nrm[0], p0[1] + o2 * nrm[1] + 0, p1[0] + o2 * nrm[0], p1[1] + o2 * nrm[1], { both: true, w: 1, c: INK, dash: '' });
  s += M((p0[0] + p1[0]) / 2 + (o2 - 5) * nrm[0] + 6, (p0[1] + p1[1]) / 2 + (o2 - 5) * nrm[1] + 12, 'd_1', { size: 9.5 });
  s += ARC(bx, by, 28, 0, 30) + T(bx + 44, by - 5, '30°', { color: RED, size: 8 });
  return SVG(230, 102, s);
};

// 10 — Montagnes russes à boucle
F.s2e10 = () => {
  const gy = 100, cx = 168, cy = 72, r = 28;
  let s = '';
  s += G(8, 230, gy);
  s += PATH(`M30,18 C 62,18 74,${gy} 116,${gy} L 140,${gy}`, { w: 2.2 });
  s += L(140, gy, 226, gy, { w: 2.2 });
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  s += BLOCK(31, 17, { w: 11, h: 7, rot: 10 });
  s += P(28, 12, 'A', { anchor: 'end' }) + P(cx, gy + 12, 'B') + P(cx, cy - r - 5, 'S');
  s += A(16, gy, 16, 18, { both: true, w: 1 }) + M(13, 62, 'h', { anchor: 'end', size: 10 });
  s += L(cx + r, cy - r, 212, cy - r, { c: GRY, w: 0.7, dash: '2 2' }) + A(206, gy, 206, cy - r, { both: true, w: 1 }) + M(209, 82, '2r', { anchor: 'start', size: 9.5 });
  s += L(cx, cy, cx + r * 0.7, cy - r * 0.7, { c: GRY, w: 0.8, dash: '2 2' }) + M(cx + 7, cy - 2, 'r', { size: 9 });
  return SVG(236, 118, s);
};

// 11 — Chemin en escalier
F.s2e11 = () => {
  let s = '';
  const Ap = [30, 22], B = [196, 84];
  s += A(12, 100, 12, 8, { w: 1.1 }) + M(18, 10, 'z', { size: 9.5, anchor: 'start' });
  s += L(8, Ap[1], Ap[0], Ap[1], { c: GRY, w: 0.7, dash: '2 2' }) + L(8, B[1], B[0], B[1], { c: GRY, w: 0.7, dash: '2 2' });
  s += M(24, Ap[1] - 4, 'z_A', { size: 8.5, anchor: 'start', color: GRY }) + M(24, B[1] + 11, 'z_B', { size: 8.5, anchor: 'start', color: GRY });
  s += PATH(`M${q(Ap)} C 72,22 84,52 118,58 C 152,64 162,84 ${q(B)}`, { c: BLUE, w: 1.8 });
  s += PL([[30, 22], [64, 22], [64, 36], [96, 36], [96, 53], [130, 53], [130, 66], [164, 66], [164, 84], [196, 84]], { c: RED, w: 1.2, dash: '3 2' });
  s += A(104, 36, 104, 53, { both: true, w: 0.9 }) + M(108, 48, 'Δz_i', { size: 8.5, anchor: 'start' });
  s += A(70, 22.0 - 5, 90, 22 - 5, { c: GRY, w: 0 }) ;
  s += C(Ap[0], Ap[1], 3.2, { fill: ORG, stroke: INK, w: 0.7 }) + C(B[0], B[1], 3.2, { fill: BLUE, stroke: INK, w: 0.7 });
  s += P(Ap[0] - 3, Ap[1] - 6, 'A', { anchor: 'end' }) + P(B[0] + 3, B[1] + 12, 'B');
  s += T(66, 17, 'déplacement horizontal', { size: 6.5, color: RED, anchor: 'start' });
  return SVG(214, 106, s);
};

// 12 — Deux toboggans
F.s2e12 = () => {
  const gy = 90, h = 56;
  const run1 = Math.sqrt(84 * 84 - h * h), run2 = Math.sqrt(140 * 140 - h * h);
  const x1 = 28, x2 = 112;
  let s = '';
  s += G(6, 240, gy);
  const slide = (x, run, lab) => {
    let r = PL([[x, gy - h], [x + run, gy], [x, gy]], { fill: '#e6eefc', c: INK, w: 1.2, close: true });
    r += L(x, gy - h, x + run, gy, { w: 2.6, c: '#2563eb' });
    r += BLOCK(x + 4, gy - h - 1, { w: 8, h: 10, rot: 0, fill: '#f59e0b' });
    return r;
  };
  s += slide(x1, run1) + slide(x2, run2);
  s += A(x1 - 10, gy, x1 - 10, gy - h, { both: true, w: 1 }) + M(x1 - 13, 62, 'h', { anchor: 'end', size: 10 });
  s += A(x2 - 10, gy, x2 - 10, gy - h, { both: true, w: 1 }) + M(x2 - 13, 62, 'h', { anchor: 'end', size: 10 });
  s += M(x1 + run1 / 2 + 6, gy - h / 2 - 5, 'L_1', { size: 9.5, anchor: 'start' });
  s += M(x2 + run2 / 2 + 6, gy - h / 2 - 5, 'L_2', { size: 9.5, anchor: 'start' });
  s += T(x1 + 8, gy + 12, 'toboggan 1', { size: 7.5, anchor: 'start' }) + T(x2 + 8, gy + 12, 'toboggan 2', { size: 7.5, anchor: 'start' });
  return SVG(250, 106, s);
};

// 14 — Trace de freinage
F.s2e14 = () => {
  const gy = 62;
  const car = (x, c, dash, fill) => {
    const d = dash ? `stroke-dasharray="3 2"` : '';
    return `<g fill="${fill}" stroke="${c}" stroke-width="1.2" ${d}><rect x="${x}" y="38" width="52" height="15" rx="4"/><path d="M${x + 11},38 L${x + 19},27 L${x + 38},27 L${x + 45},38 Z"/><circle cx="${x + 12}" cy="${gy - 3}" r="6.2" fill="#fff"/><circle cx="${x + 41}" cy="${gy - 3}" r="6.2" fill="#fff"/></g>`;
  };
  let s = '';
  s += PL([[6, gy + 3], [236, gy + 3], [236, gy + 10], [6, gy + 10]], { fill: '#e5e7eb', c: 'none', close: true, w: 0 });
  s += L(6, gy + 3, 236, gy + 3, { w: 1.6 });
  s += L(22, gy + 5.5, 152, gy + 5.5, { c: '#111827', w: 3 });
  s += car(10, INK, false, '#fbbf24') + car(140, GRY, true, 'none');
  s += A(20, 20, 56, 20, { c: BLUE, w: 1.5 }) + M(60, 23, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  s += A(22, gy + 20, 152, gy + 20, { both: true, w: 1.1 }) + T(87, gy + 17, 'd = 35 m', { size: 8.5 });
  s += L(22, gy + 11, 22, gy + 24, { c: GRY, w: 0.7 }) + L(152, gy + 11, 152, gy + 24, { c: GRY, w: 0.7 });
  s += T(94, 34, 'trace de freinage', { size: 7.5, color: '#374151' });
  return SVG(240, 88, s);
};

// 15 — Falaise
F.s2e15 = () => {
  const sy = 90, top = 34;
  let s = '';
  s += R(70, sy, 156, 20, { fill: WATER, stroke: 'none', rx: 0 }) + L(70, sy, 226, sy, { c: BLUE, w: 1.3 });
  s += PL([[4, 110], [4, top], [70, top], [70, 110]], { fill: '#e7d9bd', c: INK, w: 1.4, close: true });
  for (let y = 46; y < 108; y += 12) s += L(10, y, 62, y - 3, { c: '#c9b88d', w: 0.8 });
  s += C(70, top - 4, 3.8, { fill: ORG, stroke: INK, w: 0.7 });
  const a = rad(38);
  s += A(74, top - 6, 74 + 28 * Math.cos(a), top - 6 - 28 * Math.sin(a), { c: BLUE, w: 1.5 }) + M(104, 14, 'v_0', { color: BLUE, size: 9.5, anchor: 'start' });
  s += PATH(`M72,${top - 4} Q 130,-22 200,${sy}`, { c: BLUE, w: 1.2, dash: '3.5 2.5' });
  s += PATH(`M74,${top - 4} Q 140,${top - 4} 178,${sy}`, { c: GRN, w: 1.2, dash: '3.5 2.5' });
  s += T(212, 60, 'direction', { size: 7, color: BLUE, anchor: 'end' }) + T(212, 69, 'quelconque', { size: 7, color: BLUE, anchor: 'end' });
  s += L(70, top, 98, top, { c: GRY, w: 0.7, dash: '2 2' }) + A(92, sy, 92, top, { both: true, w: 1 }) + M(96, 66, 'h', { anchor: 'start', size: 10 });
  s += T(150, sy + 13, 'mer', { size: 8, color: BLUE }) + T(34, 76, 'falaise', { size: 8, color: '#7a6a45' });
  return SVG(232, 112, s);
};

// 16 — Bille sur un rail
F.s2e16 = () => {
  const gy = 86, by = 66;
  let s = '';
  s += G(8, 236, gy);
  s += L(8, by, 228, by, { c: GRY, w: 0.7, dash: '3 2' });
  s += PATH(`M28,34 C 42,34 52,${by} 72,${by}`, { w: 2.2 });
  s += L(72, by, 120, by, { c: RED, w: 2.8 });
  s += PATH(`M120,${by} C 134,${by} 140,54 154,54`, { w: 2.2 });
  s += C(30, 30, 4, { fill: ORG, stroke: INK, w: 0.7 });
  s += PATH(`M154,54 Q 192,50 206,${gy}`, { c: BLUE, w: 1.2, dash: '3.5 2.5' });
  s += L(28, 34, 28, gy, { c: GRY, w: 0.8, dash: '2 2' });
  s += A(16, by, 16, 34, { both: true, w: 1 }) + M(13, 54, 'h_1', { anchor: 'end', size: 9 });
  s += L(154, 54, 170, 54, { c: GRY, w: 0.7, dash: '2 2' }) + A(166, by, 166, 54, { both: true, w: 0.9 }) + T(170, 63, '0,30 m', { anchor: 'start', size: 7 });
  s += A(228, by, 228, gy, { both: true, w: 0.9 }) + T(224, 79, '0,50 m', { anchor: 'end', size: 7 });
  s += P(24, 26, 'A', { anchor: 'end' }) + P(72, by + 12, 'B') + P(120, by + 12, 'C') + P(154, 47, 'D', { anchor: 'start' });
  s += T(96, by + 11, 'f', { m: true, size: 9, color: RED });
  s += T(48, by + 12, 'niveau BC', { size: 6.5, color: GRY, anchor: 'end' });
  return SVG(240, 98, s);
};

// 17 — Glissière
F.s2e17 = () => {
  const gy = 84;
  let s = '';
  s += G(10, 196, gy + 8);
  s += PATH(`M20,12 C 50,12 62,${gy} 104,${gy} L158,${gy}`, { w: 2.4 });
  s += L(104, gy + 1, 158, gy + 1, { c: 'none' });
  s += C(28, 8, 4, { fill: ORG, stroke: INK, w: 0.7 });
  s += L(6, gy, 190, gy, { c: GRY, w: 0.7, dash: '3 2' });
  s += A(12, gy, 12, 12, { both: true, w: 1 }) + M(9, 50, 'h', { anchor: 'end', size: 10 });
  s += L(14, 12, 44, 12, { c: GRY, w: 0.7, dash: '2 2' });
  s += P(158, gy - 6, 'S', { anchor: 'start' });
  s += T(110, gy + 22, 'glissière : L = 1,0 m parcourue', { size: 7.5 });
  s += A(158, gy - 14, 182, gy - 14, { c: BLUE, w: 1.4 }) + M(186, gy - 11, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  return SVG(200, 112, s);
};

// 18 — Ascension du Toubkal
F.s2e18 = () => {
  const by = 98;
  let s = '';
  s += PL([[6, by], [6, 74], [30, 66], [56, 70], [86, 54], [112, 56], [140, 38], [166, 22], [188, 38], [214, 62], [224, by]], { fill: '#e8efe3', c: GRN, w: 1.6, close: true });
  s += PATH('M34,66 C 56,70 70,64 88,56 C 108,54 118,56 134,42 C 144,34 156,30 164,24', { c: ORG, w: 1.6, dash: '4 2.5' });
  s += R(26, 59, 8, 6, { fill: '#e9d8b4', stroke: INK, sw: 0.8, rx: 0 }) + `<path d="M25,59 L30,54 L35,59 Z" fill="${RED}" stroke="${INK}" stroke-width="0.7"/>`;
  s += L(166, 22, 166, 10, { w: 1 }) + `<path d="M166,10 L176,13 L166,16 Z" fill="${RED}"/>`;
  s += T(30, 49, 'Imlil', { size: 8, bold: true }) + T(22, 80, '1 740 m', { size: 7.5, anchor: 'start', color: '#374151' });
  s += T(150, 8, 'Toubkal', { size: 8, bold: true, anchor: 'end' }) + T(166, 36, '4 167 m', { size: 7.5, anchor: 'middle', color: '#374151' });
  s += L(34, 66, 4, 66, { c: GRY, w: 0.6, dash: '2 2' });
  s += L(166, 22, 215, 22, { c: GRY, w: 0.7, dash: '2 2' }) + L(34, 66, 215, 66, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(212, 66, 212, 22, { both: true, w: 1 }) + M(208, 48, 'Δz', { anchor: 'end', size: 9.5 });
  return SVG(230, 104, s);
};

// 19 — Ascenseur à contrepoids
F.s2e19 = () => {
  let s = '';
  s += R(26, 4, 128, 112, { fill: '#f4f6fa', stroke: INK, sw: 1.2, rx: 0 });
  s += C(90, 18, 9, { fill: '#cfd6e2', stroke: INK, w: 1.2 }) + C(90, 18, 1.8, { fill: INK });
  s += L(81, 18, 81, 66, { w: 1 }) + L(99, 18, 99, 28, { w: 1 });
  s += R(64, 66, 34, 32, { fill: '#93c5fd', stroke: INK, sw: 1.2, rx: 1.5 }) + M(81, 85, 'M', { size: 11 });
  s += R(100, 28, 24, 26, { fill: '#fbbf24', stroke: INK, sw: 1.2, rx: 1.5 }) + M(112, 45, 'M′', { size: 10 });
  s += `<rect x="64" y="30" width="34" height="32" rx="1.5" fill="none" stroke="${GRY}" stroke-width="1" stroke-dasharray="3 2.5"/>`;
  s += `<rect x="100" y="64" width="24" height="26" rx="1.5" fill="none" stroke="${GRY}" stroke-width="1" stroke-dasharray="3 2.5"/>`;
  s += A(52, 94, 52, 34, { c: BLUE, w: 1.5 }) + T(49, 66, '20 m', { size: 8, anchor: 'end', color: BLUE });
  s += A(138, 32, 138, 90, { c: RED, w: 1.5 }) + T(142, 62, '20 m', { size: 8, anchor: 'start', color: RED });
  s += T(50, 112, 'cabine', { size: 7.5 }) + T(112, 110, 'contrepoids', { size: 7.5 });
  return SVG(180, 120, s);
};

// 20 — Tour de chute libre
F.s2e20 = () => {
  const gy = 114, sc = 1.5;
  const y = m => gy - m * sc;
  let s = '';
  s += G(6, 154, gy);
  s += L(64, gy, 64, y(60) - 8, { w: 2 }) + L(88, gy, 88, y(60) - 8, { w: 2 });
  for (let m = 0; m < 60; m += 12) s += L(64, y(m), 88, y(m + 12), { c: GRY, w: 0.8 }) + L(88, y(m), 64, y(m + 12), { c: GRY, w: 0.8 });
  s += R(66, y(60) - 11, 20, 11, { fill: '#f59e0b', stroke: INK, sw: 1, rx: 1.5 });
  [[60, '60 m'], [20, '20 m'], [5, '5,0 m']].forEach(([m, t]) => {
    s += L(88, y(m), 108, y(m), { c: GRY, w: 0.7, dash: '2 2' });
    s += T(148, y(m) + 3, t, { size: 8, anchor: 'end' });
  });
  s += A(100, y(60), 100, y(20), { c: BLUE, w: 1.5 }) + T(104, y(40) + 3, 'chute libre', { size: 7, color: BLUE, anchor: 'start' });
  s += A(100, y(20), 100, y(5), { c: RED, w: 1.5 }) + T(104, y(12) + 3, 'freinage', { size: 7, color: RED, anchor: 'start' });
  s += M(95, y(12) + 3, 'F', { size: 9.5, color: RED, anchor: 'end' });
  s += A(50, y(10), 50, y(54), { c: GRN, w: 1.2 }) + T(46, y(32), 'hissée', { size: 7, color: GRN, anchor: 'end' });
  return SVG(158, 122, s);
};

// 21 — Vitesse et hauteur de chute
F.s2e21 = () => {
  const gy = 78;
  let s = '';
  s += G(6, 228, gy);
  // mur
  s += R(100, 36, 7, gy - 36, { fill: '#cbd5e1', stroke: INK, sw: 1.2, rx: 0 });
  for (let y = 40; y < gy; y += 8) s += L(107, y, 112, y + 4, { c: GRY, w: 0.8 });
  // voiture
  s += `<g fill="#fbbf24" stroke="${INK}" stroke-width="1.2"><rect x="38" y="52" width="48" height="14" rx="4"/><path d="M48,52 L55,42 L74,42 L80,52 Z"/><circle cx="50" cy="${gy - 3}" r="6" fill="#fff"/><circle cx="76" cy="${gy - 3}" r="6" fill="#fff"/></g>`;
  s += A(20, 34, 56, 34, { c: BLUE, w: 1.5 }) + M(60, 37, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  s += T(70, 24, 'choc', { size: 8, color: '#374151' });
  s += T(130, 50, '⇔', { size: 18, color: '#374151' });
  // chute
  s += R(180, 6, 18, 14, { fill: '#f59e0b', stroke: INK, sw: 1.1, rx: 1.5 });
  s += A(189, 24, 189, gy - 4, { c: GRY, w: 1.1, dash: '3 2.5' });
  s += A(166, gy, 166, 6, { both: true, w: 1 }) + M(162, 44, 'h', { anchor: 'end', size: 10 });
  s += L(166, 6, 180, 6, { c: GRY, w: 0.7, dash: '2 2' });
  s += T(189, 66, 'chute', { size: 8, color: '#374151', anchor: 'start' });
  return SVG(232, 90, s);
};

// 22 — Patineur sur une rampe
F.s2e22 = () => {
  const gy = 94, k = 20;
  const a = Math.asin(2.5 / 6);
  const Ap = [16, gy], B = [16 + 6 * Math.cos(a) * k, gy - 2.5 * k];
  let s = '';
  s += PL([Ap, B, [B[0], gy]], { fill: '#e6eefc', c: INK, w: 1.3, close: true });
  s += G(6, 232, gy);
  s += L(Ap[0], Ap[1], B[0], B[1], { w: 2.4 });
  s += BLOCK(Ap[0] + 12, Ap[1] - 4, { rot: -a * 180 / Math.PI, w: 9, h: 12 });
  const dx = Math.cos(a), dy = -Math.sin(a), nx = Math.sin(a), ny = -Math.cos(a);
  s += A(Ap[0] + 4 * dx + 18 * nx, Ap[1] + 4 * dy + 18 * ny - 0, Ap[0] + 30 * dx + 18 * nx, Ap[1] + 30 * dy + 18 * ny, { c: BLUE, w: 1.4 }) + M(Ap[0] + 34 * dx + 19 * nx, Ap[1] + 34 * dy + 19 * ny, 'v_A', { color: BLUE, size: 9, anchor: 'start' });
  const ctrl = [B[0] + 46 * dx, B[1] + 46 * dy];
  s += PATH(`M${q(B)} Q ${q(ctrl)} 214,${gy}`, { c: BLUE, w: 1.2, dash: '3.5 2.5' });
  s += A(B[0] + 4 * dx, B[1] + 4 * dy - 4, B[0] + 26 * dx, B[1] + 26 * dy - 4, { c: BLUE, w: 1.4 }) + M(B[0] + 30 * dx, B[1] + 30 * dy - 7, 'v_B', { color: BLUE, size: 9, anchor: 'start' });
  s += L(B[0], B[1], B[0] + 20, B[1], { c: GRY, w: 0.7, dash: '2 2' });
  s += A(B[0] + 14, gy, B[0] + 14, B[1], { both: true, w: 1 }) + T(B[0] + 18, 76, '2,5 m', { size: 8, anchor: 'start' });
  s += T(84, 88, '6,0 m', { size: 7.5, anchor: 'middle' });
  s += P(Ap[0] - 3, Ap[1] + 12, 'A', { anchor: 'end' }) + P(B[0] - 7, B[1] - 4, 'B', { anchor: 'end' });
  return SVG(232, 104, s);
};

// 23 — Seau tiré d'un puits
F.s2e23 = () => {
  const gy = 42, bot = 114;
  let s = '';
  s += G(4, 58, gy) + G(108, 166, gy);
  s += L(58, gy, 58, bot, { w: 1.8 }) + L(108, gy, 108, bot, { w: 1.8 }) + L(58, bot, 108, bot, { w: 1.8 });
  s += R(58, 106, 50, 8, { fill: WATER, stroke: 'none', rx: 0 });
  s += R(50, gy - 8, 8, 8, { fill: '#cbd5e1', stroke: INK, sw: 1, rx: 0 }) + R(108, gy - 8, 8, 8, { fill: '#cbd5e1', stroke: INK, sw: 1, rx: 0 });
  s += L(54, gy - 8, 54, 20, { w: 1.6 }) + L(112, gy - 8, 112, 20, { w: 1.6 }) + L(54, 20, 112, 20, { w: 1.6 });
  s += C(83, 24, 8, { fill: '#cfd6e2', stroke: INK, w: 1.2 }) + C(83, 24, 1.6, { fill: INK });
  s += L(75, 24, 75, 94, { w: 1.1 }) + L(91, 24, 91, 40, { w: 1.1 });
  s += `<path d="M66,94 L84,94 L82,106 L68,106 Z" fill="#f59e0b" stroke="${INK}" stroke-width="1"/>`;
  s += A(100, 98, 100, 60, { c: BLUE, w: 1.4 }) + M(104, 80, 'v', { color: BLUE, size: 9.5, anchor: 'start' });
  s += L(108, gy, 128, gy, { c: GRY, w: 0.7, dash: '2 2' }) + L(84, bot, 128, bot, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(124, gy, 124, bot, { both: true, w: 1 }) + T(128, 80, '15 m', { size: 8, anchor: 'start' });
  s += T(30, gy - 4, 'sol', { size: 8 }) + T(34, 80, '', { size: 7 });
  s += T(130, gy - 12, '0,80 m', { size: 7, anchor: 'start' }) + A(126, gy - 8, 126, gy, { both: true, w: 0.8 });
  s += T(83, 120, 'fond du puits', { size: 7.5, color: BLUE });
  return SVG(170, 126, s);
};

// 24 — Deux pendules
F.s2e24 = () => {
  const y0 = 10, k = 40, th = rad(45);
  let s = '';
  s += L(10, y0, 222, y0, { w: 2 });
  for (let x = 14; x < 222; x += 7) s += L(x, y0, x - 3.5, y0 - 4.5, { c: GRY, w: 0.8 });
  const pend = (ox, l, rr, nm, lab) => {
    const len = l * k, bx = ox - len * Math.sin(th), by = y0 + len * Math.cos(th), lx = ox, ly = y0 + len;
    let r = L(ox, y0, ox, ly, { c: GRY, w: 0.8, dash: '3 2' });
    r += L(ox, y0, bx, by, { w: 1.3 }) + C(bx, by, rr, { fill: BLUE, stroke: INK, w: 0.8 }) + C(lx, ly, rr, { fill: '#eaf0fb', stroke: INK, w: 0.8, });
    r += ARC(ox, y0, Math.min(len * 0.55, 22), -90, -135) + M(ox - Math.min(len * 0.55, 22) - 3, y0 + Math.min(len * 0.55, 22) * 0.9 + 4, 'θ_0', { size: 8, color: RED, anchor: 'end' });
    r += M(ox + 7, y0 + len / 2 + 3, nm, { size: 9, anchor: 'start' });
    r += P(ox + rr + 3, ly + 4, lab, { anchor: 'start', size: 8.5 });
    return r;
  };
  s += pend(70, 0.5, 4, 'ℓ_1', 'P_1');
  s += pend(166, 2.0, 6.5, 'ℓ_2', 'P_2');
  return SVG(232, 100, s);
};

module.exports = F;
