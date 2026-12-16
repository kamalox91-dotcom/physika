const S = require('./svglib');
const { INK, RED, BLUE, ORG, GRY, GRN, LB, WATER, SVG, T, P, V, M, L, PL, PATH, A, C, R, G, BLOCK, DIMV, DIMH, ARC, PLOT, pol } = S;

const F = {};

// 1 — Parcours ABCDE
F.s1e1 = () => {
  const Rr = 38, Cx = 100, gy = 82, O = [Cx, gy - Rr];
  const B = [Cx - Rr * Math.sin(Math.PI / 6), O[1] + Rr * Math.cos(Math.PI / 6)];
  const Ap = [B[0] - 62 * Math.cos(Math.PI / 6), B[1] - 62 * Math.sin(Math.PI / 6)];
  const D = [165, gy], E = [D[0] + 36, gy - 36];
  let s = '';
  s += L(Ap[0], Ap[1], B[0], B[1], { c: RED, w: 2.2 });
  s += PATH(`M${B[0]},${B[1]} A${Rr},${Rr} 0 0 0 ${Cx},${gy}`, { w: 2 });
  s += L(Cx, gy, D[0], D[1], { c: RED, w: 2.2 });
  s += L(D[0], D[1], E[0], E[1], { w: 2 });
  s += L(Ap[0], Ap[1], Ap[0] + 42, Ap[1], { c: GRY, w: 0.8, dash: '3 2' });
  s += ARC(Ap[0], Ap[1], 24, 0, -30) + T(Ap[0] + 33, Ap[1] + 9, '30°', { color: RED, size: 8 });
  s += L(D[0], D[1], D[0] + 40, D[1], { c: GRY, w: 0.8, dash: '3 2' });
  s += ARC(D[0], D[1], 20, 0, 45) + T(D[0] + 30, D[1] - 6, '45°', { color: RED, size: 8 });
  s += L(O[0], O[1], Cx, gy, { c: GRY, w: 0.8, dash: '3 2' }) + M(Cx + 5, O[1] + 12, 'R', { size: 9 });
  s += BLOCK(Ap[0], Ap[1] - 0.5, { rot: 30, w: 11, h: 7 });
  s += P(Ap[0] - 7, Ap[1] - 6, 'A') + P(B[0] - 3, B[1] + 12, 'B') + P(Cx + 2, gy + 12, 'C') + P(D[0], gy + 12, 'D') + P(E[0] + 2, E[1] - 5, 'E');
  s += T((Ap[0] + B[0]) / 2 - 6, (Ap[1] + B[1]) / 2 + 11, 'rugueux', { color: RED, size: 7.5, anchor: 'end' });
  s += T((Cx + D[0]) / 2 + 2, gy + 12, 'rugueux', { color: RED, size: 7.5 });
  return SVG(240, 100, s);
};

// 2 — Graphe d'énergie du skieur
F.s1e2 = () => PLOT({
  W: 224, H: 146, xmax: 100, ymax: 35, xt: 20, yt: 5, mx: 4, my: 1, xlab: 'x (m)', ylab: 'E (kJ)',
  series: [
    { pts: [[0, 30], [100, 0]], c: BLUE, label: { x: 66, y: 13, t: 'E_pp' } },
    { pts: [[0, 30], [40, 30], [100, 24]], c: GRN, label: { x: 78, y: 27.4, t: 'E_m' } },
  ],
}).svg;

// 3 — Pendule et clou
F.s1e3 = () => {
  const O = [100, 12], l = 68;
  const Aa = [O[0] - l * Math.sin(Math.PI / 3), O[1] + l * Math.cos(Math.PI / 3)];
  const B = [O[0], O[1] + l], Cc = [O[0], O[1] + 0.4 * l], r = 0.6 * l;
  const Ay = Aa[1], Ap = [Cc[0] + Math.sqrt(r * r - (Ay - Cc[1]) ** 2), Ay];
  let s = '';
  s += L(60, O[1], 140, O[1], { w: 1.6 });
  for (let x = 64; x < 140; x += 6) s += L(x, O[1], x - 3, O[1] - 4, { c: GRY, w: 0.8 });
  s += L(O[0], O[1], B[0], B[1], { c: GRY, w: 0.8, dash: '3 2' });
  s += L(O[0], O[1], Aa[0], Aa[1], { w: 1.4 });
  s += PATH(`M${B[0]},${B[1]} A${r},${r} 0 0 0 ${Ap[0]},${Ap[1]}`, { c: BLUE, w: 1.2, dash: '3 2.5' });
  s += L(Cc[0], Cc[1], Ap[0], Ap[1], { c: BLUE, w: 1, dash: '3 2.5' });
  s += C(Aa[0], Aa[1], 5, { fill: BLUE }) + C(B[0], B[1], 5, { fill: LB, stroke: INK }) + C(Ap[0], Ap[1], 4.5, { fill: LB, stroke: BLUE });
  s += C(Cc[0], Cc[1], 2.6, { fill: RED });
  s += ARC(O[0], O[1], 20, -90, -150) + M(O[0] - 12, O[1] + 31, 'θ_0', { color: RED, size: 9 });
  s += ARC(Cc[0], Cc[1], 15, -90, -9.6, { c: BLUE }) + M(Cc[0] + 20, Cc[1] + 14, 'θ′', { color: BLUE, size: 9 });
  s += P(O[0] + 5, O[1] + 3, 'O', { anchor: 'start' }) + P(Aa[0] - 8, Aa[1] + 3, 'A') + P(B[0] + 9, B[1] + 5, 'B') + P(Cc[0] + 7, Cc[1] - 2, 'C', { color: RED, anchor: 'start' });
  s += M((O[0] + Aa[0]) / 2 - 4, (O[1] + Aa[1]) / 2 - 3, 'ℓ', { size: 10 });
  return SVG(200, 92, s);
};

// 4 — Chronophotographie sur plan incliné
F.s1e4 = () => {
  const T0 = [14, 12], k = 3.95, ang = 20 * Math.PI / 180;
  const dir = [Math.cos(ang), Math.sin(ang)], nrm = [Math.sin(ang), -Math.cos(ang)];
  const Q = [T0[0] + 190 * dir[0], T0[1] + 190 * dir[1]], by = Q[1];
  let s = '';
  s += PL([T0, Q, [T0[0], by]], { fill: '#eef3fb', c: INK, w: 1.3, close: true });
  s += G(T0[0], Q[0] + 8, by);
  const xs = [0, 1.21, 4.84, 10.89, 19.36, 30.25, 43.56];
  xs.forEach((x, n) => {
    const p = [T0[0] + k * x * dir[0] + 4.5 * nrm[0], T0[1] + k * x * dir[1] + 4.5 * nrm[1]];
    s += C(p[0], p[1], n === 0 ? 3.4 : 2.8, { fill: n === 0 ? ORG : BLUE });
    const up = n % 2 === 0;
    const q = [p[0] + (up ? 11 : -3) * nrm[0] * (up ? 1 : -1) + (up ? 0 : 0), p[1] + (up ? 11 : -11) * nrm[1] * (up ? 1 : -1) * (up ? 1 : -1)];
    const off = up ? 10 : -9;
    s += T(p[0] + off * nrm[0] + (up ? 0 : 1), p[1] + off * nrm[1] + 3, 'M_' + n, { size: 8, m: true });
  });
  s += ARC(Q[0], Q[1], 30, 180, 160) + T(Q[0] - 40, Q[1] - 3, '20°', { color: RED, size: 8 });
  return SVG(232, 86, s);
};

// 5 — Circuit et freinage
F.s1e5 = () => {
  const gy = 100;
  let s = '';
  s += G(8, 225, gy);
  s += PATH('M32,32 C 46,30 62,92 86,92 C 112,92 114,50 136,50 C 152,50 154,76 172,76', { w: 2 });
  s += L(172, 76, 216, 76, { c: RED, w: 2.8 });
  s += BLOCK(34, 31, { w: 11, h: 7, rot: 0 });
  s += A(44, 22, 66, 22, { c: BLUE, w: 1.3 }) + M(77, 25, 'v_A', { color: BLUE, size: 9 });
  s += A(22, gy, 22, 33, { both: true, w: 1 }) + T(19, 70, '25 m', { anchor: 'end', size: 8 });
  s += A(86, gy, 86, 92, { both: true, w: 1 }) + T(92, 97, '3 m', { anchor: 'start', size: 8 });
  s += L(136, 50, 136, gy, { c: GRY, w: 0.7, dash: '2 2' }) + A(124, gy, 124, 50, { both: true, w: 1 }) + T(121, 78, '18 m', { anchor: 'end', size: 8 });
  s += A(166, gy, 166, 76, { both: true, w: 1 }) + T(163, 92, '8 m', { anchor: 'end', size: 8 });
  s += P(30, 25, 'A', { anchor: 'end' }) + P(86, 87, 'B') + P(136, 45, 'C') + P(166, 71, 'D', { anchor: 'end' }) + P(216, 70, 'E', { anchor: 'end' });
  s += T(194, 70, 'frein', { color: RED, size: 8 });
  return SVG(232, 108, s);
};

// 6 — Ballon lancé d'un toit
F.s1e6 = () => {
  const gy = 102;
  let s = '';
  s += G(8, 190, gy);
  s += R(66, 44, 54, gy - 44, { fill: '#e7ecf4', stroke: INK, sw: 1.3, rx: 0 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) s += R(74 + j * 11, 56 + i * 15, 6, 8, { fill: '#c5d4ea', stroke: GRY, sw: 0.5, rx: 0 });
  s += C(93, 39, 4.5, { fill: ORG, stroke: INK, w: 0.8 });
  s += A(93, 31, 93, 8, { c: BLUE, w: 1.5 }) + M(100, 14, 'v_0', { color: BLUE, size: 9.5, anchor: 'start' });
  s += A(145, 44, 145, gy - 2, { c: GRY, w: 1.1, dash: '3 2.5' });
  s += L(120, 44, 150, 44, { c: GRY, w: 0.7, dash: '2 2' });
  s += C(145, 40, 4, { fill: 'none', stroke: GRY, w: 0.9 });
  s += A(52, gy, 52, 44, { both: true, w: 1 }) + M(49, 76, 'h', { anchor: 'end', size: 10 });
  s += T(160, gy - 4, 'sol : z = 0', { size: 7.5, anchor: 'start', color: INK });
  return SVG(196, 110, s);
};

// 7 — Bille dans une cuvette
F.s1e7 = () => {
  const by = 80;
  let s = '';
  s += PATH(`M28,32 C 32,72 70,${by} 112,${by} C 154,${by} 192,72 196,36`, { w: 2.2 });
  s += L(6, by, 214, by, { c: GRY, w: 0.8, dash: '3 2' });
  s += L(28, 32, 60, 32, { c: GRY, w: 0.7, dash: '2 2' });
  s += L(196, 36, 168, 36, { c: GRY, w: 0.7, dash: '2 2' });
  s += C(28, 27.5, 4.5, { fill: ORG, stroke: INK, w: 0.8 }) + C(196, 31.5, 4.5, { fill: 'none', stroke: ORG, w: 1.1 });
  s += A(14, by, 14, 32, { both: true, w: 1 }) + M(11, 58, 'h_0', { anchor: 'end', size: 9.5 });
  s += A(210, by, 210, 36, { both: true, w: 1 }) + M(213, 60, 'h_1', { anchor: 'start', size: 9.5 });
  s += T(112, by + 11, 'fond', { size: 8 });
  s += A(62, 20, 90, 20, { c: BLUE, w: 1.2, dash: '3 2' }) + A(150, 20, 178, 20, { c: BLUE, w: 1.2, dash: '3 2' });
  return SVG(224, 96, s);
};

// 8 — Deux solides reliés par un fil
F.s1e8 = () => {
  const bx = 18, by = 96, tx = 150, ty = by - (tx - bx) * Math.tan(Math.PI / 6);
  let s = '';
  s += PL([[bx, by], [tx, ty], [tx, by]], { fill: '#e6eefc', c: INK, w: 1.3, close: true });
  s += G(bx - 6, tx + 50, by);
  s += C(tx + 2, ty - 1, 6.5, { fill: '#cfd6e2', stroke: INK, w: 1 });
  const t = 0.52, px = bx + (tx - bx) * t, py = by - (tx - bx) * t * Math.tan(Math.PI / 6);
  s += BLOCK(px, py, { rot: -30, w: 15, h: 9 });
  s += M(px - 11, py - 13, 'S_1', { size: 9.5 });
  const nx = -Math.sin(Math.PI / 6), ny = -Math.cos(Math.PI / 6);
  s += L(px + 6 * Math.cos(Math.PI / 6) + nx * -4.5 * -1 * 0 + 0, py - 6 * Math.sin(Math.PI / 6) - 4.5, tx - 3, ty - 7, { w: 0.9 });
  s += L(tx + 8, ty - 1, tx + 8, ty + 40, { w: 0.9 });
  s += R(tx + 1, ty + 40, 14, 17, { fill: '#93c5fd', stroke: INK, rx: 1.4 });
  s += M(tx + 25, ty + 52, 'S_2', { size: 9.5 });
  s += ARC(bx, by, 28, 0, 30) + T(bx + 43, by - 5, '30°', { color: RED, size: 8 });
  return SVG(224, 106, s);
};

// 9 — Graphe v² = f(d)
F.s1e9 = () => PLOT({
  W: 224, H: 146, xmax: 2, ymax: 16, xt: 0.5, yt: 4, mx: 0.1, my: 1, xlab: 'd (m)', ylab: 'v² (m²·s⁻²)',
  xfmt: v => String(v).replace('.', ','),
  series: [{ pts: [[0, 0], [2, 14]], c: BLUE }, { pts: [[0.5, 3.5], [1, 7], [1.5, 10.5], [2, 14]], cross: true, line: false }],
}).svg;

// 10 — Skieur : piste et tremplin
F.s1e10 = () => {
  const gy = 100, ox = 22, sc = 1.3, zA = 45 * sc, zB = 15 * sc;
  const Ap = [ox + 22, gy - zA], B = [ox + 98, gy - zB], r = 26;
  const O = [B[0], B[1] - r];
  const Cc = [O[0] + r * Math.sin(40 * Math.PI / 180), O[1] + r * Math.cos(40 * Math.PI / 180)];
  const D = [ox + 196, gy];
  let s = '';
  s += G(6, 236, gy);
  s += L(Ap[0], Ap[1], B[0], B[1], { w: 2 });
  s += PATH(`M${B[0]},${B[1]} A${r},${r} 0 0 0 ${Cc[0]},${Cc[1]}`, { w: 2 });
  const ctrl = [Cc[0] + 46 * Math.cos(40 * Math.PI / 180), Cc[1] - 46 * Math.sin(40 * Math.PI / 180)];
  s += PATH(`M${Cc[0]},${Cc[1]} Q${ctrl[0]},${ctrl[1]} ${D[0]},${D[1]}`, { c: BLUE, w: 1.3, dash: '3.5 2.5' });
  s += BLOCK(Ap[0], Ap[1] - 0.5, { rot: 25.5, w: 10, h: 7 });
  s += A(ox - 6, gy, ox - 6, Ap[1], { both: true, w: 1 }) + T(ox - 9, 66, '45 m', { anchor: 'end', size: 8 });
  s += L(B[0], B[1], B[0] + 40, B[1], { c: GRY, w: 0.7, dash: '2 2' });
  s += A(B[0] + 36, gy, B[0] + 36, B[1], { both: true, w: 1 }) + T(B[0] + 40, 92, '15 m', { anchor: 'start', size: 8 });
  s += L(O[0], O[1], Cc[0], Cc[1], { c: GRY, w: 0.8, dash: '2 2' }) + L(O[0], O[1], B[0], B[1], { c: GRY, w: 0.8, dash: '2 2' });
  s += ARC(O[0], O[1], 14, -90, -50) + T(O[0] + 3, O[1] + 11, '40°', { color: RED, size: 7.5, anchor: 'start' });
  s += M(O[0] + 12, O[1] - 2, 'R', { size: 9 });
  s += P(Ap[0] - 8, Ap[1] - 6, 'A') + P(B[0] - 6, B[1] + 11, 'B') + P(Cc[0] + 4, Cc[1] - 5, 'C', { anchor: 'start' }) + P(D[0] + 3, D[1] - 5, 'D', { anchor: 'start' });
  return SVG(240, 108, s, -20);
};

// 11 — Pompe et château d'eau
F.s1e11 = () => {
  const gy = 74;
  let s = '';
  // puits
  s += R(12, gy, 54, 32, { fill: '#f1f3f7', stroke: INK, sw: 1.2, rx: 0 });
  s += R(13, gy + 20, 52, 11, { fill: WATER, stroke: 'none', rx: 0 });
  s += L(13, gy + 20, 65, gy + 20, { c: BLUE, w: 1.1 });
  s += G(0, 12, gy) + G(66, 205, gy);
  s += T(39, gy + 12, 'puits', { size: 7.5 });
  // pompe
  s += R(28, gy - 15, 18, 15, { fill: '#fbbf24', stroke: INK, sw: 1.1, rx: 2 }) + T(37, gy - 5, 'P', { size: 8.5, bold: true });
  // tuyau
  s += PL([[60, gy + 24], [60, 44], [136, 44]], { c: BLUE, w: 2.4 });
  s += A(60, 60, 60, 50, { c: BLUE, w: 1.2 });
  // château d'eau
  s += R(136, 14, 54, 38, { fill: '#f4f7fc', stroke: INK, sw: 1.3, rx: 2 });
  s += R(137, 30, 52, 21, { fill: WATER, stroke: 'none', rx: 0 }) + L(137, 30, 189, 30, { c: BLUE, w: 1.1 });
  s += L(144, 52, 140, gy, { w: 1.3 }) + L(182, 52, 186, gy, { w: 1.3 }) + L(143, 62, 184, 70, { c: GRY, w: 0.8 }) + L(183, 62, 142, 70, { c: GRY, w: 0.8 });
  s += T(163, 24, 'château d’eau', { size: 7 }) ;
  s += L(66, gy + 20, 200, gy + 20, { c: GRY, w: 0.7, dash: '2 2' }) + L(190, 30, 204, 30, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(200, gy + 20, 200, 30, { both: true, w: 1 }) + M(196, 66, 'h', { anchor: 'end', size: 10 });
  s += T(120, 36, 'eau', { size: 7, color: BLUE });
  return SVG(212, 106, s);
};

// 12 — Toboggan de piscine
F.s1e12 = () => {
  const gy = 90, sc = 11, zA = 6 * sc, zB = 1 * sc;
  const Ay = gy - zA, By = gy - zB;
  let s = '';
  s += R(112, gy, 100, 20, { fill: WATER, stroke: 'none', rx: 0 }) + L(112, gy, 212, gy, { c: BLUE, w: 1.3 });
  s += G(4, 112, gy);
  s += PATH(`M28,${Ay} C 56,${Ay} 66,${By} 100,${By} L116,${By}`, { w: 2.6 });
  s += L(38, Ay + 3, 38, gy, { c: GRY, w: 1.1 }) + L(78, By - 2, 78, gy, { c: GRY, w: 1.1 }) + L(38, Ay + 22, 78, By - 5, { c: GRY, w: 0.8 });
  s += BLOCK(30, Ay - 1, { w: 8, h: 10, fill: '#f59e0b' });
  s += P(21, Ay - 3, 'A', { anchor: 'end' }) + P(114, By - 6, 'B');
  s += L(14, Ay, 40, Ay, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(14, gy, 14, Ay, { both: true, w: 1 }) + T(11, 56, '6,0 m', { anchor: 'end', size: 8 });
  s += L(116, By, 140, By, { c: GRY, w: 0.7, dash: '2 2' }) + A(138, gy, 138, By, { both: true, w: 1 }) + T(142, gy - 5, '1,0 m', { anchor: 'start', size: 8 });
  s += PATH(`M116,${By} Q 154,${By} 170,${gy}`, { c: BLUE, w: 1.2, dash: '3.5 2.5' });
  s += A(122, By - 10, 140, By - 10, { c: BLUE, w: 1.3 }) + M(147, By - 7, 'v_B', { color: BLUE, size: 9, anchor: 'start' });
  s += T(176, gy + 14, 'eau', { size: 8, color: BLUE });
  return SVG(222, 112, s, -20);
};

// 13 — Table, plan incliné et vol
F.s1e13 = () => {
  const gy = 104, ty = 40;
  const B = [82, ty], Cc = [82 + 40 * Math.cos(20 * Math.PI / 180), ty - 40 * Math.sin(20 * Math.PI / 180)];
  let s = '';
  s += G(6, 224, gy);
  s += R(12, ty, 118, 5, { fill: '#d9b98a', stroke: INK, sw: 1.1, rx: 0 });
  s += L(20, ty + 5, 20, gy, { w: 2 }) + L(122, ty + 5, 122, gy, { w: 2 });
  s += PL([B, [Cc[0], ty], Cc], { fill: '#e6eefc', c: INK, w: 1.2, close: true });
  s += L(22, ty, 82, ty, { c: RED, w: 2.4 });
  s += BLOCK(26, ty - 2.4, { w: 9, h: 6, fill: '#f59e0b' });
  s += A(34, ty - 13, 54, ty - 13, { c: BLUE, w: 1.3 }) + M(60, ty - 10, 'v_A', { color: BLUE, size: 9, anchor: 'start' });
  const D = [192, gy];
  s += PATH(`M${Cc[0]},${Cc[1]} Q 158,${Cc[1] - 26} ${D[0]},${D[1]}`, { c: BLUE, w: 1.3, dash: '3.5 2.5' });
  s += ARC(Cc[0] - 40, ty, 24, 0, 20) + T(B[0] + 28, ty - 4, '20°', { color: RED, size: 7.5 });
  s += P(24, ty - 14, 'A', { anchor: 'end' }) + P(B[0] - 1, ty + 12, 'B') + P(Cc[0] + 3, Cc[1] - 5, 'C', { anchor: 'start' }) + P(D[0] + 3, D[1] - 5, 'D', { anchor: 'start' });
  s += L(122, ty, 148, ty, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(145, gy, 145, ty, { both: true, w: 1 }) + M(150, 76, 'H', { anchor: 'start', size: 10 });
  return SVG(224, 112, s);
};

// 14 — Graphe Ec(z)
F.s1e14 = () => PLOT({
  W: 224, H: 146, xmax: 20, ymax: 44, xt: 4, yt: 10, mx: 1, my: 2, xlab: 'z (m)', ylab: 'E_c (J)',
  series: [
    { pts: [[0, 40], [16, 0]], c: RED, label: { x: 4.6, y: 32.5, t: '(1)', m: false } },
    { pts: [[0, 24], [16, 0]], c: BLUE, label: { x: 4.8, y: 16.5, t: '(2)', m: false } },
  ],
}).svg;

// 15 — Rampe de skate
F.s1e15 = () => {
  const ox = 24, top = 36, fl = 78;
  let s = '';
  s += PATH(`M${ox},${top} A40,40 0 0 0 ${ox + 40},${fl} L${ox + 150},${fl} A40,40 0 0 0 ${ox + 190},${top}`, { w: 2.2 });
  s += L(ox + 40, fl, ox + 150, fl, { c: RED, w: 2.8 });
  s += L(ox - 4, top, ox + 200, top, { c: GRY, w: 0.7, dash: '2 2' });
  s += BLOCK(ox + 2, top + 1, { w: 8, h: 10, rot: 0 });
  s += A(ox - 12, fl, ox - 12, top, { both: true, w: 1 }) + M(ox - 15, 62, 'h', { anchor: 'end', size: 10 });
  s += DIMH(fl + 12, ox + 40, ox + 150, 'L', { m: true, above: false, size: 9.5 });
  s += T(ox + 95, fl - 5, 'fond plat (frottement)', { size: 7.5, color: RED });
  s += T(ox + 200, top - 4, '?', { size: 11, color: BLUE, anchor: 'end', bold: true });
  return SVG(240, 106, s);
};

// 16 — Treuil et plan incliné
F.s1e16 = () => {
  const bx = 16, by = 96, a = 25 * Math.PI / 180, len = 186;
  const tx = bx + len * Math.cos(a), ty = by - len * Math.sin(a);
  let s = '';
  s += PL([[bx, by], [tx, ty], [tx, by]], { fill: '#e6eefc', c: INK, w: 1.3, close: true });
  s += G(bx - 6, tx + 14, by);
  const t = 0.46, px = bx + len * t * Math.cos(a), py = by - len * t * Math.sin(a);
  s += BLOCK(px, py, { rot: -25, w: 17, h: 12 });
  const nx = -Math.sin(a), ny = -Math.cos(a);
  s += L(px + 9 * Math.cos(a) + nx * 7, py - 9 * Math.sin(a) + ny * 7 - 0, tx - 6 * Math.cos(a) + nx * 7, ty + 6 * Math.sin(a) + ny * 7, { w: 1 });
  s += C(tx + 3, ty - 8, 8, { fill: '#cfd6e2', stroke: INK, w: 1.2 }) + T(tx + 3, ty - 5.5, 'treuil', { size: 4.8 });
  s += A(px + 16 * Math.cos(a) + nx * 19, py - 16 * Math.sin(a) + ny * 19, px + 40 * Math.cos(a) + nx * 19, py - 40 * Math.sin(a) + ny * 19, { c: BLUE, w: 1.4 });
  s += M(px + 44 * Math.cos(a) + nx * 20, py - 44 * Math.sin(a) + ny * 20, 'v', { color: BLUE, anchor: 'start', size: 9.5 });
  s += A(px - 14 * Math.cos(a) - nx * 6, py + 14 * Math.sin(a) - ny * 6 + 1, px - 34 * Math.cos(a) - nx * 6, py + 34 * Math.sin(a) - ny * 6 + 1, { c: RED, w: 1.2 });
  s += ARC(bx, by, 32, 0, 25) + T(bx + 46, by - 6, '25°', { color: RED, size: 8 });
  s += T(px - 40, py - 26, 'L = 15 m', { size: 8, anchor: 'end' });
  return SVG(232, 104, s);
};

// 17 — Descente en VTT
F.s1e17 = () => {
  const gy = 98;
  let s = '';
  s += PL([[8, gy], [8, 92], [34, 88], [72, 76], [120, 58], [168, 30], [210, 44], [222, gy]], { fill: '#e8efe3', c: GRN, w: 1.6, close: true });
  s += PATH('M168,30 C 150,38 152,48 128,54 C 100,60 104,72 76,74 C 56,76 52,86 34,88', { c: ORG, w: 1.7, dash: '4 2.5' });
  s += L(30, 84, 164, 20, { c: GRY, w: 1.1 });
  s += R(92, 40, 9, 7, { fill: '#93c5fd', stroke: INK, sw: 0.9, rx: 1 });
  s += T(94, 33, 'téléphérique', { size: 7, anchor: 'middle', color: INK });
  s += C(168, 24, 3, { fill: ORG, stroke: INK, w: 0.7 });
  s += L(168, 30, 200, 30, { c: GRY, w: 0.7, dash: '2 2' }) + L(34, gy - 6, 200, gy - 6, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(196, gy - 6, 196, 30, { both: true, w: 1 }) + T(192, 66, '600 m', { anchor: 'end', size: 8 });
  s += T(112, 84, 'chemin : 4,0 km', { size: 7.5, color: ORG });
  s += T(24, gy + 7, 'vallée', { size: 7.5 }) + T(176, 18, 'col', { size: 7.5 });
  return SVG(226, 106, s);
};

// 18 — Piste ABCDE (palet)
F.s1e18 = () => {
  const gy = 92, k = 28;
  const pts = { A: [28, gy - 2.0 * k], B: [84, gy - 0.8 * k], C: [126, gy - 1.3 * k], D: [166, gy], E: [214, gy] };
  let s = '';
  s += L(6, gy, 224, gy, { c: GRY, w: 0.8, dash: '3 2' });
  const q = p => p[0] + ',' + p[1];
  s += PATH(`M${q(pts.A)} C 50,${pts.A[1]} 64,${pts.B[1]} ${q(pts.B)} C 104,${pts.B[1]} 106,${pts.C[1]} ${q(pts.C)} C 146,${pts.C[1]} 144,${gy} ${q(pts.D)} L${q(pts.E)}`, { w: 2 });
  for (const [n, p] of Object.entries(pts)) s += C(p[0], p[1], 3, { fill: n === 'A' ? ORG : BLUE, stroke: INK, w: 0.6 });
  s += P(pts.A[0] - 4, pts.A[1] - 6, 'A', { anchor: 'end' }) + P(pts.B[0], pts.B[1] + 12, 'B') + P(pts.C[0], pts.C[1] - 7, 'C') + P(pts.D[0], pts.D[1] + 12, 'D') + P(pts.E[0], pts.E[1] + 12, 'E');
  s += T(12, gy + 10, 'sol (z = 0)', { size: 7.5, anchor: 'start' });
  s += A(pts.A[0] - 14, gy, pts.A[0] - 14, pts.A[1], { both: true, w: 1 }) + M(pts.A[0] - 17, 66, 'z', { anchor: 'end', size: 9.5 });
  return SVG(232, 104, s);
};

// 19 — Le plongeon
F.s1e19 = () => {
  const gy = 90, pf = 30;
  let s = '';
  s += R(46, gy, 150, 28, { fill: WATER, stroke: 'none', rx: 0 }) + L(46, gy, 196, gy, { c: BLUE, w: 1.3 });
  s += G(2, 46, gy) + R(22, pf - 1, 28, 5, { fill: '#d9b98a', stroke: INK, sw: 1, rx: 0 });
  s += L(26, pf + 4, 26, gy, { w: 1.8 }) + L(46, pf, 80, pf, { w: 1.8 }) + L(40, pf + 1, 40, pf + 8, { w: 0 });
  s += R(46, pf, 36, 4, { fill: '#d9b98a', stroke: INK, sw: 1, rx: 0 });
  s += C(76, pf - 4, 3.6, { fill: ORG, stroke: INK, w: 0.7 });
  s += A(76, pf - 10, 76, 6, { c: BLUE, w: 1.4 }) + M(83, 14, 'v_0', { color: BLUE, size: 9.5, anchor: 'start' });
  s += L(82, pf + 4, 156, pf + 4, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(150, gy, 150, pf + 4, { both: true, w: 1 }) + T(154, 62, '10 m', { anchor: 'start', size: 8 });
  s += L(46, gy + 17.4, 156, gy + 17.4, { c: GRY, w: 0.7, dash: '2 2' });
  s += A(150, gy, 150, gy + 17.4, { both: true, w: 1 }) + T(154, gy + 14.5, '3,0 m', { anchor: 'start', size: 8 });
  s += A(76, pf + 20, 76, gy - 3, { c: GRY, w: 1, dash: '3 2.5' }) + C(76, gy + 17.4, 3, { fill: 'none', stroke: INK, w: 0.9 });
  s += T(110, gy + 24, 'eau', { size: 8, color: BLUE });
  return SVG(200, 116, s);
};

// 21 — Goutte de pluie
F.s1e21 = () => {
  const gy = 108;
  let s = '';
  s += G(6, 154, gy);
  const cloud = (cx, cy) => `<g fill="#cfd8e6" stroke="${INK}" stroke-width="1"><ellipse cx="${cx - 18}" cy="${cy + 4}" rx="16" ry="9"/><ellipse cx="${cx}" cy="${cy - 4}" rx="18" ry="11"/><ellipse cx="${cx + 19}" cy="${cy + 4}" rx="15" ry="9"/></g>`;
  s += cloud(82, 20);
  s += A(82, 36, 82, gy - 2, { c: GRY, w: 1, dash: '3 2.5' });
  s += `<path d="M82,58 C 77,67 74,70 74,74 A8,8 0 0 0 90,74 C 90,70 87,67 82,58 Z" fill="${BLUE}" stroke="${INK}" stroke-width="0.8"/>`;
  s += A(100, 60, 100, 88, { c: BLUE, w: 1.4 }) + M(106, 74, 'v_ℓ', { color: BLUE, size: 9.5, anchor: 'start' }) + T(106, 84, '= cte', { size: 7.5, color: BLUE, anchor: 'start' });
  s += A(24, 30, 24, gy, { both: true, w: 1 }) + T(21, 70, '1 500 m', { anchor: 'end', size: 8 });
  s += T(130, gy - 4, 'sol', { size: 8 });
  return SVG(160, 116, s, -22);
};

module.exports = F;
