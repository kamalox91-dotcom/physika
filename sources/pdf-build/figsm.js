const S = require('./svglib');
const { INK, RED, BLUE, ORG, GRY, GRN, LB, WATER, SVG, T, P, V, M, L, PL, PATH, A, C, R, G, BLOCK, DIMV, DIMH, ARC, PLOT, pol } = S;
const q = p => p[0] + ',' + p[1];
const rad = d => d * Math.PI / 180;
const F = {};

// ---------- SÉRIE 1 ----------
F.m1_plan = () => {
  const bx = 14, by = 66, a = rad(25), run = 160, tx = bx + run, ty = by - run * Math.tan(a);
  const dx = Math.cos(a), dy = -Math.sin(a), nr = [Math.sin(a), -Math.cos(a)];
  let s = PL([[bx, by], [tx, ty], [tx, by]], { fill: '#eef3fb', c: INK, w: 1.4, close: true }) + G(bx - 6, tx + 14, by);
  s += BLOCK(bx + 14 * dx, by + 14 * dy, { rot: -25, w: 14, h: 9 });
  s += A(bx + 30 * dx + 12 * nr[0], by + 30 * dy + 12 * nr[1], bx + 70 * dx + 12 * nr[0], by + 70 * dy + 12 * nr[1], { c: BLUE, w: 1.5 }) + M(bx + 76 * dx + 12 * nr[0], by + 76 * dy + 12 * nr[1], 'v_0', { color: BLUE, size: 10, anchor: 'start' });
  s += L(bx, by, bx + 44, by, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(bx, by, 36, 0, 25) + M(bx + 52, by - 6, 'α', { color: RED, size: 10 });
  s += P(bx - 4, by + 12, 'O', { anchor: 'end' });
  return SVG(200, 80, s);
};
F.m1_graph1 = () => PLOT({
  W: 224, H: 150, xmax: 200, ymax: 70, xt: 50, yt: 10, mx: 10, my: 2, xlab: 'd (m)', ylab: 'énergie (kJ)',
  series: [
    { pts: [[0, 60], [200, 30]], c: BLUE, label: { x: 128, y: 49, t: '(1)', m: false } },
    { pts: [[0, 60], [200, 0]], c: RED, label: { x: 46, y: 41, t: '(2)', m: false } },
    { pts: [[0, 0], [200, 30]], c: GRN, label: { x: 70, y: 4, t: '(3)', m: false } },
  ] }).svg;
F.m1_pendule = () => {
  const O = [100, 12], l = 76, th = rad(45), cf = 0.6;
  const Aa = [O[0] - l * Math.sin(th), O[1] + l * Math.cos(th)], B = [O[0], O[1] + l], Cc = [O[0], O[1] + cf * l];
  let s = L(60, O[1], 140, O[1], { w: 1.6 });
  for (let x = 64; x < 140; x += 6) s += L(x, O[1], x - 3, O[1] - 4, { c: GRY, w: 0.8 });
  s += L(O[0], O[1], B[0], B[1], { c: GRY, w: 0.8, dash: '3 2' }) + L(O[0], O[1], Aa[0], Aa[1], { w: 1.4 });
  s += C(Aa[0], Aa[1], 5, { fill: ORG, stroke: INK, w: 0.8 }) + C(B[0], B[1], 5, { fill: '#eaf0fb', stroke: INK }) + C(Cc[0], Cc[1], 2.6, { fill: RED });
  s += ARC(O[0], O[1], 24, -90, -135) + M(O[0] - 14, O[1] + 38, 'θ_0', { color: RED, size: 9.5 });
  s += P(O[0] + 5, O[1] + 3, 'O', { anchor: 'start' }) + P(Aa[0] - 8, Aa[1] + 3, 'A') + P(B[0] + 9, B[1] + 5, 'B') + P(Cc[0] + 7, Cc[1] + 1, 'C', { color: RED, anchor: 'start' });
  s += M((O[0] + Aa[0]) / 2 - 6, (O[1] + Aa[1]) / 2 - 3, 'ℓ', { size: 10 });
  s += T(Cc[0] + 20, Cc[1] + 14, 'clou', { size: 7.5, color: RED, anchor: 'start' });
  return SVG(200, 100, s);
};
F.m1_skatepark = () => {
  const gy = 90, k = 14, R0 = 3 * k, O = [58, gy - R0];
  const Ap = [O[0] - R0, O[1]], B = [O[0], gy], Cc = [150, gy];
  const D = [Cc[0] + 3.6 * Math.cos(rad(30)) * 10, gy - 1.8 * k], E = [226, gy - 0.5 * k];
  let s = G(6, 290, gy + 0.1, { c: 'none', w: 0 }).replace('', '');
  s += PL([B, Cc, D, [D[0], gy], [B[0], gy]], { fill: '#eef1f6', c: 'none', w: 0, close: true });
  s += PATH(`M${q(Ap)} A${R0},${R0} 0 0 0 ${q(B)}`, { w: 2.4 });
  s += L(B[0], B[1], Cc[0], Cc[1], { c: RED, w: 2.8 }) + L(Cc[0], Cc[1], D[0], D[1], { w: 2.4 });
  s += L(E[0] - 6, E[1], 284, E[1], { c: RED, w: 2.8 });
  s += PATH(`M${q(D)} Q ${D[0] + 28},${D[1] - 22} ${E[0]},${E[1]}`, { c: BLUE, w: 1.3, dash: '3.5 2.5' });
  s += L(O[0], O[1], Ap[0], Ap[1], { c: GRY, w: 0.8, dash: '3 2' }) + L(O[0], O[1], B[0], B[1], { c: GRY, w: 0.8, dash: '3 2' }) + C(O[0], O[1], 1.8, { fill: GRY });
  s += M(O[0] - 18, O[1] + 11, 'R', { size: 9.5 }) + P(O[0] + 5, O[1] - 2, 'O', { anchor: 'start', size: 8 });
  s += BLOCK(Ap[0] + 3, Ap[1] - 1, { w: 9, h: 11, fill: ORG });
  s += L(Cc[0], gy, 284, gy, { c: GRY, w: 0.7, dash: '2 2' });
  s += ARC(Cc[0], gy, 22, 0, 30) + T(Cc[0] + 32, gy - 4, '30°', { color: RED, size: 8 });
  s += L(D[0], D[1], D[0] + 12, D[1], { c: GRY, w: 0.7, dash: '2 2' }) + A(D[0] + 10, gy, D[0] + 10, D[1], { both: true, w: 1 }) + T(D[0] + 14, 80, '1,8 m', { size: 7.5, anchor: 'start' });
  s += A(270, gy, 270, E[1], { both: true, w: 1 }) + T(270, 101, '0,5 m', { size: 7, anchor: 'middle' });
  s += P(Ap[0] - 8, Ap[1] - 3, 'A', { anchor: 'end' }) + P(B[0], gy + 12, 'B') + P(Cc[0], gy + 12, 'C') + P(D[0] - 3, D[1] - 7, 'D') + P(E[0] - 4, E[1] - 8, 'E');
  s += T((B[0] + Cc[0]) / 2, gy + 11, 'rugueux (f)', { color: RED, size: 7.5 }) + T(250, E[1] - 6, 'rugueux (f′)', { color: RED, size: 7.5 });
  return SVG(290, 76, '<g transform="translate(0,-34)">' + s + '</g>');
};
F.m1_graph5 = () => PLOT({
  W: 224, H: 150, xmax: 3, ymax: 24, xt: 0.5, yt: 4, mx: 0.1, my: 1, xlab: 'd (m)', ylab: 'v² (m²·s⁻²)', xfmt: v => String(v).replace('.', ','),
  series: [{ pts: [[0.5, 4], [1, 8], [1.5, 12.5], [2, 16], [2.5, 20]], cross: true, line: false }] }).svg;
F.m1_toits = () => {
  const gy = 112, A0 = [18, 30], a = rad(30), L1 = 52, B = [A0[0] + L1 * Math.cos(a), A0[1] + L1 * Math.sin(a)];
  const roofY = B[1] + 30, C0 = [128, roofY], D = [236, roofY];
  let s = G(4, 270, gy);
  s += PL([A0, B, [B[0], gy], [A0[0], gy]], { fill: '#e9e4d6', c: 'none', w: 0, close: true });
  s += L(A0[0], A0[1], B[0], B[1], { c: INK, w: 2.6 });
  s += R(112, roofY, 140, gy - roofY, { fill: '#dfe6f2', stroke: 'none', rx: 0 }) + L(112, roofY, D[0], D[1], { c: RED, w: 2.8 });
  s += PL([[A0[0], gy], [A0[0], A0[1]]], { c: INK, w: 1.6 }) + L(B[0], B[1], B[0], gy, { c: INK, w: 1.6 }) + L(112, roofY, 112, gy, { c: INK, w: 1.6 });
  s += PATH(`M${q(B)} Q ${B[0] + 42},${B[1] + 24} ${C0[0]},${C0[1]}`, { c: BLUE, w: 1.3, dash: '3.5 2.5' });
  s += BLOCK(A0[0] + 4, A0[1] + 2, { rot: 30, w: 9, h: 12, fill: ORG });
  s += L(B[0], B[1], 118, B[1], { c: GRY, w: 0.7, dash: '2 2' }) + A(112, B[1], 112, roofY, { both: true, w: 1 }) + T(109, roofY + 14, '3,0 m', { size: 8, anchor: 'end' });
  s += L(A0[0], A0[1], A0[0] + 40, A0[1], { c: GRY, w: 0.7, dash: '2 2' }) + ARC(A0[0], A0[1], 26, 0, -30) + T(A0[0] + 36, A0[1] + 11, '30°', { color: RED, size: 8 });
  s += P(A0[0] - 7, A0[1] - 5, 'A') + P(B[0] + 2, B[1] - 6, 'B') + P(C0[0] + 2, roofY - 7, 'C') + P(D[0] + 4, D[1] - 6, 'D');
  s += T(40, 90, 'rugueux (f)', { size: 7.5, color: RED });
  s += T(178, roofY + 12, 'roulade (f′)', { size: 7.5, color: RED });
  return SVG(268, 120, s);
};
F.m1_vaetvient = () => {
  const gy = 78;
  let s = L(70, gy, 140, gy, { c: RED, w: 3 }) + L(24, 14, 70, gy, { w: 2.2 }) + L(140, gy, 186, 30, { w: 2.2 });
  s += BLOCK(26, 13, { w: 9, h: 9, fill: ORG, rot: 36 });
  s += L(24, 14, 24, gy, { c: GRY, w: 0.7, dash: '2 2' }) + L(12, gy, 30, gy, { c: GRY, w: 0.7, dash: '2 2' }) + A(14, gy, 14, 14, { both: true, w: 1 }) + T(11, 50, '1,5 m', { size: 8, anchor: 'end' });
  s += DIMH(gy + 11, 70, 140, '2,0 m', { size: 8, above: false });
  s += P(18, 12, 'A', { anchor: 'end' }) + P(70, gy - 7, 'B') + P(140, gy - 7, 'C') + P(190, 28, 'D', { anchor: 'start' });
  s += T(105, gy - 6, 'f = 4,0 N', { size: 8, color: RED });
  return SVG(224, 98, s, -14);
};
F.m1_skieur = () => {
  const gy = 78, A0 = [24, 22], B = [92, gy], Cc = [150, gy], Rr = 30, O = [Cc[0], gy - Rr];
  const D = [O[0] + Rr * Math.sin(rad(60)), O[1] + Rr * Math.cos(rad(60))], Ey = gy + 18, E = [238, Ey];
  let s = G(4, 150, gy) + L(180, Ey, 264, Ey, { c: INK, w: 2.2 }) + L(180, Ey, 180, Ey + 8, { w: 0 });
  s += R(180, Ey, 84, 12, { fill: '#e7ecf4', stroke: 'none', rx: 0 }) + L(180, Ey, 264, Ey, { c: INK, w: 2.4 }) + L(180, D[1] + 4, 180, Ey + 12, { c: INK, w: 1.8 });
  s += L(A0[0], A0[1], B[0], B[1], { c: INK, w: 2.4 }) + L(B[0], B[1], Cc[0], Cc[1], { c: INK, w: 2.4 });
  s += PATH(`M${q(Cc)} A${Rr},${Rr} 0 0 0 ${q(D)}`, { w: 2.4 });
  const ct = [D[0] + 26 * Math.cos(rad(60)), D[1] - 26 * Math.sin(rad(60))];
  s += PATH(`M${q(D)} Q ${q(ct)} ${E[0]},${E[1]}`, { c: ORG, w: 1.3, dash: '3.5 2.5' });
  s += BLOCK(A0[0] + 2, A0[1] + 2, { rot: 38, w: 10, h: 12, fill: ORG });
  s += L(O[0], O[1], D[0], D[1], { c: GRY, w: 0.7, dash: '2 2' }) + L(O[0], O[1], Cc[0], Cc[1], { c: GRY, w: 0.7, dash: '2 2' }) + ARC(O[0], O[1], 14, -90, -30) + T(O[0] + 9, O[1] + 12, '60°', { color: RED, size: 7.5, anchor: 'start' });
  s += M(O[0] - 11, O[1] + 12, 'R', { size: 9 });
  s += T(54, 36, 'f', { m: true, size: 9.5, color: RED }) + T(120, gy - 5, 'f′', { m: true, size: 9.5, color: RED });
  s += L(B[0], gy, 266, gy, { c: GRY, w: 0.7, dash: '2 2' }) + A(272, gy, 272, Ey, { both: true, w: 1 }) + T(276, 90, '3,0 m', { size: 8, anchor: 'start' });
  s += P(A0[0] - 7, A0[1] - 4, 'A') + P(B[0], gy + 12, 'B') + P(Cc[0], gy + 12, 'C') + P(D[0] + 3, D[1] - 6, 'D', { anchor: 'start' }) + P(E[0], E[1] - 6, 'E');
  return SVG(304, 104, s);
};
F.m1_maxwell = () => {
  let s = R(38, 6, 84, 6, { fill: '#cfd6e2', stroke: INK, sw: 1, rx: 1 });
  s += L(78, 12, 78, 40, { w: 1 }) + L(84, 12, 84, 40, { w: 1 });
  s += C(81, 40, 17, { fill: LB, stroke: INK, w: 1.3 }) + C(81, 40, 3, { fill: INK });
  s += P(106, 44, '(1)', { anchor: 'start', size: 8 });
  s += `<circle cx="81" cy="104" r="17" fill="none" stroke="${GRY}" stroke-width="1.1" stroke-dasharray="3 2.5"/>`;
  s += L(78, 40, 78, 104, { c: GRY, w: 0.8, dash: '2 2' }) + L(84, 40, 84, 104, { c: GRY, w: 0.8, dash: '2 2' });
  s += P(106, 108, '(2)', { anchor: 'start', size: 8 });
  s += A(130, 40, 130, 104, { both: true, w: 1 }) + M(134, 74, 'h', { anchor: 'start', size: 10 });
  s += L(98, 40, 128, 40, { c: GRY, w: 0.7, dash: '2 2' }) + L(98, 104, 128, 104, { c: GRY, w: 0.7, dash: '2 2' });
  s += M(54, 58, 'r', { size: 9, color: RED }) + L(81, 40, 87, 40, { c: RED, w: 0.9 });
  s += T(50, 78, 'fils', { size: 7.5, anchor: 'end' }) + T(36, 36, 'roue', { size: 7.5, anchor: 'end' });
  return SVG(170, 124, s);
};
F.m1_piste3 = () => {
  const gy = 98, k = 14, R1 = 2.5 * k, C0 = [104, gy], a = rad(35), O1 = [C0[0], gy - R1];
  const B = [O1[0] - R1 * Math.sin(a), O1[1] + R1 * Math.cos(a)], A0 = [B[0] - 5 * k * Math.cos(a), B[1] - 5 * k * Math.sin(a)];
  const D = [C0[0] + 2 * k, gy], R2 = 1.2 * k, E = [D[0] + R2, gy - R2];
  let s = G(4, 180, gy + 0.5, { c: 'none', w: 0 });
  s += L(A0[0], A0[1], B[0], B[1], { w: 2.4 }) + PATH(`M${q(B)} A${R1},${R1} 0 0 0 ${q(C0)}`, { w: 2.4 });
  s += L(C0[0], C0[1], D[0], D[1], { c: RED, w: 3 }) + PATH(`M${q(D)} A${R2},${R2} 0 0 0 ${q(E)}`, { w: 2.4 });
  s += L(O1[0], O1[1], C0[0], C0[1], { c: GRY, w: 0.7, dash: '2 2' }) + L(O1[0], O1[1], B[0], B[1], { c: GRY, w: 0.7, dash: '2 2' });
  s += M(C0[0] + 3, O1[1] + 18, 'R_1', { size: 9, anchor: 'start' }) + M(D[0] + 4, D[1] - 6, 'R_2', { size: 9, anchor: 'start' });
  s += L(B[0], B[1], B[0] + 36, B[1], { c: GRY, w: 0.7, dash: '2 2' });
  s += L(A0[0], A0[1], A0[0] + 36, A0[1] + 0, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(A0[0], A0[1], 22, 0, -35) + T(A0[0] + 28, A0[1] + 12, 'α', { m: true, size: 9.5, color: RED });
  s += BLOCK(A0[0] + 3, A0[1] + 2, { rot: 35, w: 8, h: 8, fill: ORG });
  s += A(E[0], E[1] - 4, E[0], 32, { c: BLUE, w: 1.3 }) + M(E[0] + 5, 40, 'z′', { color: BLUE, size: 9.5, anchor: 'start' });
  s += P(A0[0] - 6, A0[1] - 4, 'A') + P(B[0] - 6, B[1] + 11, 'B') + P(C0[0], gy + 12, 'C') + P(D[0], gy + 12, 'D') + P(E[0] + 5, E[1] + 4, 'E', { anchor: 'start' });
  s += T((C0[0] + D[0]) / 2, gy + 12, 'f', { m: true, size: 9.5, color: RED });
  return SVG(200, 112, s);
};

// ---------- SÉRIE 2 ----------
F.m2_pendule = () => {
  const O = [60, 8], l = 62, th = rad(40);
  const Bp = [O[0] + l * Math.sin(th), O[1] + l * Math.cos(th)];
  let s = L(24, 8, 96, 8, { w: 1.6 });
  for (let x = 28; x < 96; x += 6) s += L(x, 8, x - 3, 3.5, { c: GRY, w: 0.8 });
  s += L(O[0], O[1], O[0], O[1] + l, { c: GRY, w: 0.8, dash: '3 2' }) + L(O[0], O[1], Bp[0], Bp[1], { w: 1.4 });
  s += C(Bp[0], Bp[1], 5, { fill: ORG, stroke: INK, w: 0.8 }) + C(O[0], O[1] + l, 4, { fill: '#eaf0fb', stroke: INK, w: 0.8 });
  s += L(O[0], Bp[1], Bp[0], Bp[1], { c: GRY, w: 0.7, dash: '2 2' }) + A(O[0] - 10, O[1] + l, O[0] - 10, Bp[1], { both: true, w: 1 }) + M(O[0] - 14, 52, 'z', { anchor: 'end', size: 9.5 });
  s += ARC(O[0], O[1], 22, -90, -90 + 40) + M(O[0] + 16, O[1] + 36, 'θ', { color: RED, size: 9.5 });
  s += M(O[0] + 20, 28, 'ℓ', { size: 10 }) + P(O[0] + 4, O[1] + l + 12, 'O′', { anchor: 'start', size: 8 });
  return SVG(130, 90, s);
};
F.m2_halfpipe = () => {
  const gy = 92, A0 = [14, 54], B = [80, gy], Cc = [170, gy], Rr = 38, O = [170, gy - Rr], D = [208, gy - Rr];
  let s = PL([A0, B, Cc, D, [D[0], gy + 10], [A0[0], gy + 10]], { fill: '#e8eef8', c: 'none', w: 0, close: true });
  s += L(A0[0], A0[1], B[0], B[1], { c: INK, w: 2.4 }) + L(B[0], B[1], Cc[0], Cc[1], { c: RED, w: 3 });
  s += PATH(`M${q(Cc)} A${Rr},${Rr} 0 0 0 ${q(D)}`, { w: 2.4 });
  s += L(O[0], O[1], D[0], D[1], { c: GRY, w: 0.7, dash: '2 2' }) + L(O[0], O[1], Cc[0], Cc[1], { c: GRY, w: 0.7, dash: '2 2' }) + M(O[0] + 12, O[1] + 14, 'R', { size: 9.5 });
  s += A(D[0], D[1] - 4, D[0], 8, { c: BLUE, w: 1.4, dash: '3 2' }) + M(D[0] + 5, 22, 'h′', { color: BLUE, size: 9.5, anchor: 'start' });
  s += L(A0[0], gy, B[0], gy, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(B[0], gy, 26, 180, 160) + T(B[0] - 34, gy - 3, '20°', { color: RED, size: 8 });
  s += BLOCK(A0[0] + 4, A0[1] + 3, { rot: 20, w: 12, h: 4, fill: ORG });
  s += DIMH(gy + 12, B[0], Cc[0], 'BC = 10 m', { size: 8, above: false });
  s += P(A0[0] - 5, A0[1] - 5, 'A') + P(B[0] - 3, gy - 7, 'B') + P(Cc[0] + 2, gy - 7, 'C') + P(D[0] + 4, D[1] + 4, 'D', { anchor: 'start' });
  s += T(125, gy - 5, 'f′', { m: true, size: 9.5, color: RED }) + T(36, 62, 'f', { m: true, size: 9.5, color: RED });
  return SVG(240, 126, s);
};
F.m2_demi = () => {
  const O = [120, 30], Rr = 62, bot = O[1] + Rr, th = 2.4 / 3 * Rr, yz = bot - th, xz = O[0] + Math.sqrt(Rr * Rr - (yz - O[1]) ** 2);
  let s = PATH(`M${O[0] - Rr},${O[1]} A${Rr},${Rr} 0 0 0 ${O[0] + Rr},${O[1]}`, { w: 2.4 });
  s += L(O[0] - Rr - 6, O[1], O[0] + Rr + 6, O[1], { c: GRY, w: 0.7, dash: '3 2' });
  s += BLOCK(O[0] - Rr + 3, O[1] - 1, { w: 8, h: 11, fill: ORG }) + `<circle cx="${xz}" cy="${yz}" r="4.5" fill="none" stroke="${ORG}" stroke-width="1.3" stroke-dasharray="2.5 2"/>`;
  s += L(xz, yz, xz + 24, yz, { c: GRY, w: 0.7, dash: '2 2' }) + L(O[0], bot, xz + 24, bot, { c: GRY, w: 0.7, dash: '2 2' }) + A(xz + 20, bot, xz + 20, yz, { both: true, w: 1 }) + T(xz + 24, (bot + yz) / 2 + 3, '2,4 m', { size: 8, anchor: 'start' });
  s += L(O[0], O[1], O[0] - Rr * 0.7, O[1] + Rr * 0.7, { c: GRY, w: 0.8, dash: '2 2' }) + M(O[0] - 26, O[1] + 24, 'R', { size: 10 }) + C(O[0], O[1], 1.8, { fill: GRY });
  s += P(O[0] - Rr - 3, O[1] - 5, 'A', { anchor: 'end' }) + P(O[0] + Rr + 4, O[1] - 5, 'C', { anchor: 'start' }) + P(O[0], bot + 12, 'O′');
  return SVG(260, 108, s);
};
F.m2_saut = () => {
  const A0 = [12, 18], a = rad(35), B = [A0[0] + 56 * Math.cos(a), A0[1] + 56 * Math.sin(a)], Rr = 38;
  const O = [B[0] + Rr * Math.sin(a), B[1] - Rr * Math.cos(a)], Cc = [O[0], O[1] + Rr];
  const b = rad(10), D = [Cc[0] + 30 * Math.cos(b), Cc[1] - 30 * Math.sin(b)];
  const E = [172, 92];
  let s = G(0, 0, 0, { c: 'none', w: 0 }).replace('', '');
  s += PL([A0, B, Cc, D, [D[0], 112], [A0[0], 112]], { fill: '#e8eef8', c: 'none', w: 0, close: true });
  s += L(A0[0], A0[1], B[0], B[1], { w: 2.4 }) + PATH(`M${q(B)} A${Rr},${Rr} 0 0 0 ${q(Cc)}`, { w: 2.4 }) + L(Cc[0], Cc[1], D[0], D[1], { w: 2.4 });
  s += L(D[0] + 4, 64, 224, 112, { c: INK, w: 2.2 }) + PL([[D[0] + 4, 64], [D[0] + 4, 112]], { c: 'none', w: 0 });
  s += PATH(`M${q(D)} Q ${D[0] + 34},${D[1] - 18} ${E[0]},${E[1] - 4}`, { c: ORG, w: 1.3, dash: '3.5 2.5' });
  s += BLOCK(A0[0] + 3, A0[1] + 3, { rot: 35, w: 9, h: 12, fill: ORG });
  s += L(A0[0], A0[1], A0[0] + 36, A0[1], { c: GRY, w: 0.7, dash: '2 2' }) + ARC(A0[0], A0[1], 24, 0, -35) + T(A0[0] + 32, A0[1] + 12, '35°', { color: RED, size: 7.5 });
  s += L(O[0], O[1], Cc[0], Cc[1], { c: GRY, w: 0.7, dash: '2 2' }) + L(O[0], O[1], B[0], B[1], { c: GRY, w: 0.7, dash: '2 2' }) + M(O[0] + 4, O[1] + 14, 'R', { size: 9.5, anchor: 'start' });
  s += L(D[0], D[1], D[0] + 24, D[1] - 4, { c: GRY, w: 0.7, dash: '2 2' }) + ARC(Cc[0], Cc[1], 20, 0, 10) + T(Cc[0] + 24, Cc[1] - 4, '10°', { color: RED, size: 7 });
  s += L(D[0], D[1], D[0] + 6, D[1], { c: 'none', w: 0 }) + L(D[0] + 4, D[1] + 0.1, 118, D[1], { c: GRY, w: 0.7, dash: '2 2' }) + A(124, D[1], 124, E[1] - 4, { both: true, w: 1 }) + T(120, 76, '12 m', { size: 8, anchor: 'end' });
  s += P(A0[0] - 5, A0[1] - 5, 'A') + P(B[0] - 4, B[1] + 11, 'B') + P(Cc[0] - 3, Cc[1] + 12, 'C') + P(D[0] - 7, D[1] - 6, 'D') + P(E[0] + 4, E[1] - 6, 'E', { anchor: 'start' });
  return SVG(240, 124, s);
};
F.m2_marteau = () => {
  let s = R(8, 70, 124, 36, { fill: '#e6dcc8', stroke: 'none', rx: 0 }) + L(8, 70, 132, 70, { w: 1.4 });
  for (let x = 12; x < 130; x += 8) if (x < 82 || x > 110) s += L(x, 70, x - 4, 76, { c: GRY, w: 0.7 });
  s += R(63, 62, 12, 40, { fill: '#cbd5e1', stroke: INK, sw: 1.1, rx: 0 });
  s += R(50, 4, 38, 14, { fill: '#93c5fd', stroke: INK, sw: 1.2, rx: 1.5 }) + M(69, 15, 'm', { size: 10 });
  s += L(40, 0, 40, 62, { c: GRY, w: 1.2 }) + L(98, 0, 98, 62, { c: GRY, w: 1.2 });
  s += L(88, 18, 108, 18, { c: GRY, w: 0.7, dash: '2 2' }) + L(75, 62, 108, 62, { c: GRY, w: 0.7, dash: '2 2' }) + A(104, 18, 104, 62, { both: true, w: 1 }) + M(108, 44, 'h', { size: 10, anchor: 'start' });
  s += A(86, 62, 86, 71, { both: true, w: 1 }) + M(90, 76, 'd', { size: 9.5, anchor: 'start' });
  s += T(30, 92, 'sol', { size: 8 }) + T(69, 112, 'pieu', { size: 7.5 });
  return SVG(140, 116, s);
};
F.m2_bille = () => {
  const z0 = 98, k = 42;
  let s = L(6, z0, 268, z0, { c: GRY, w: 0.7, dash: '3 2' }) + T(8, z0 + 10, 'z = 0', { size: 7.5, anchor: 'start' });
  s += L(6, z0 - 1.2 * k, 70, z0 - 1.2 * k, { c: GRY, w: 0.6, dash: '2 2' }) + L(6, z0 - 1.1 * k, 270, z0 - 1.1 * k, { c: GRY, w: 0.6, dash: '2 2' });
  s += PATH(`M20,${z0 - 1.2 * k} C 34,${z0 - 1.2 * k} 46,${z0} 66,${z0} C 86,${z0} 92,${z0 - 0.8 * k} 112,${z0 - 0.8 * k} C 132,${z0 - 0.8 * k} 138,${z0} 156,${z0}`, { w: 2.4 });
  s += L(156, z0, 214, z0, { c: RED, w: 3.2 });
  s += PATH(`M214,${z0} C 234,${z0} 238,${z0 - 1.1 * k} 256,${z0 - 1.1 * k} C 264,${z0 - 1.1 * k} 268,${z0 - 1 * k} 270,${z0 - 0.9 * k}`, { w: 2.4 });
  s += C(22, z0 - 1.2 * k - 4, 4, { fill: ORG, stroke: INK, w: 0.7 });
  s += A(12, z0, 12, z0 - 1.2 * k, { both: true, w: 1 }) + T(9, z0 - 25, '1,20 m', { size: 7.5, anchor: 'end' });
  s += A(116, z0, 116, z0 - 0.8 * k, { both: true, w: 0.9 }) + T(120, z0 - 0.8 * k - 5, '0,80 m', { size: 7.5, anchor: 'start' });
  s += A(262, z0, 262, z0 - 1.1 * k, { both: true, w: 0.9 }) + T(266, z0 - 24, '1,10 m', { size: 7.5, anchor: 'start' });
  s += DIMH(z0 + 14, 156, 214, 'EF = 2,0 m', { size: 7.5, above: false });
  s += P(16, z0 - 1.2 * k - 10, 'A') + P(66, z0 + 12, 'B') + P(112, z0 - 0.8 * k - 7, 'C') + P(156, z0 + 12, 'E') + P(214, z0 + 12, 'F') + P(256, z0 - 1.1 * k - 7, 'G');
  s += T(185, z0 - 7, 'f = 0,040 N', { size: 7.5, color: RED });
  return SVG(310, 128, s, -26);
};
F.m2_jouet = () => {
  const gy = 92, k = 50, A0 = [14, gy], B = [14 + 1.5 * k, gy], Cc = [B[0] + 1.0 * k * Math.cos(rad(30)), gy - 0.5 * k], D = [236, gy];
  let s = G(4, 260, gy + 0.1) + L(A0[0], gy, B[0], gy, { c: RED, w: 2.8 }) + L(B[0], gy, Cc[0], Cc[1], { c: RED, w: 2.8 });
  s += PL([B, Cc, [Cc[0], gy]], { fill: '#eef3fb', c: 'none', w: 0, close: true });
  s += L(B[0], gy, Cc[0], Cc[1], { c: RED, w: 2.8 });
  s += PATH(`M${q(Cc)} Q 168,38 ${D[0]},${D[1] - 3}`, { c: BLUE, w: 1.3, dash: '3.5 2.5' });
  s += BLOCK(A0[0] + 6, gy - 0.5, { w: 9, h: 7, fill: ORG });
  s += A(A0[0] + 18, gy - 16, A0[0] + 46, gy - 16, { c: BLUE, w: 1.4 }) + M(A0[0] + 50, gy - 12, 'v_A', { color: BLUE, size: 9.5, anchor: 'start' });
  s += ARC(B[0], gy, 30, 0, 30) + T(B[0] + 44, gy - 5, '30°', { color: RED, size: 8 });
  s += L(Cc[0], Cc[1], Cc[0] + 18, Cc[1], { c: GRY, w: 0.7, dash: '2 2' }) + A(Cc[0] + 14, gy, Cc[0] + 14, Cc[1], { both: true, w: 1 }) + T(Cc[0] + 18, 82, '0,50 m', { size: 8, anchor: 'start' });
  s += P(A0[0] + 1, gy + 12, 'A') + P(B[0], gy + 12, 'B') + P(Cc[0] - 6, Cc[1] - 6, 'C') + P(D[0] + 3, D[1] + 12, 'D');
  s += DIMH(gy + 12, A0[0], B[0], 'AB = 1,5 m', { size: 7.5, above: false });
  s += T((B[0] + Cc[0]) / 2 + 2, (B[1] + Cc[1]) / 2 + 22, 'BC = 1,0 m', { size: 7.5, color: RED });
  return SVG(260, 122, s);
};
F.m2_seau = () => {
  const O = [70, 32], r = 18;
  let s = L(26, 8, 26, 64, { w: 1.6 }); for (let y = 14; y < 64; y += 6) s += L(26, y, 20, y + 4, { c: GRY, w: 0.8 });
  s += L(26, O[1], O[0], O[1], { c: GRY, w: 2 });
  s += C(O[0], O[1], r, { fill: '#dfe6f3', stroke: INK, w: 1.4 }) + C(O[0], O[1], 2.2, { fill: INK });
  s += L(O[0], O[1], O[0] + r, O[1], { c: RED, w: 0.9, dash: '2 1.5' }) + M(O[0] + 8, O[1] - 3, 'r', { size: 8.5, color: RED });
  s += PATH(`M${O[0] - 10},${O[1] - 26} A28,28 0 0 1 ${O[0] + 24},${O[1] - 17}`, { c: GRN, w: 1.3 }) + A(O[0] + 23, O[1] - 18, O[0] + 26, O[1] - 15, { c: GRN, w: 1.3 }) + M(O[0] - 15, O[1] - 24, 'ω', { color: GRN, size: 9.5 });
  s += PATH(`M${O[0] - 8},${O[1] + 8} A10,10 0 0 0 ${O[0] + 8},${O[1] + 8}`, { c: RED, w: 1.2 }) + M(O[0] - 3, O[1] + 24, 'M_f', { color: RED, size: 8.5, anchor: 'end' });
  s += L(O[0] + r, O[1], O[0] + r, 90, { w: 1.1 });
  const bucket = (y, dash) => `<path d="M${O[0] + r - 8},${y} L${O[0] + r + 8},${y} L${O[0] + r + 6},${y + 12} L${O[0] + r - 6},${y + 12} Z" fill="${dash ? 'none' : '#f59e0b'}" stroke="${dash ? GRY : INK}" stroke-width="1" ${dash ? 'stroke-dasharray="3 2"' : ''}/>`;
  s += bucket(56, true) + bucket(88, false);
  s += L(O[0] + r + 8, 62, O[0] + r + 36, 62, { c: GRY, w: 0.6, dash: '2 2' }) + A(O[0] + r + 32, 62, O[0] + r + 32, 94, { both: true, w: 1 }) + M(O[0] + r + 36, 80, 'h', { size: 10, anchor: 'start' });
  s += R(34, 104, 100, 8, { fill: WATER, stroke: 'none', rx: 0 }) + L(34, 104, 134, 104, { c: BLUE, w: 1.1 }) + T(120, 118, 'eau', { size: 7.5, color: BLUE });
  return SVG(160, 122, s);
};
F.m2_tige = () => {
  const O = [34, 20], l = 96, th = rad(40);
  const A0 = [O[0] + l, O[1]], Bv = [O[0], O[1] + l], Mid = [O[0] + l * Math.cos(th), O[1] + l * Math.sin(th)];
  let s = L(26, 6, 26, 40, { w: 2 }); for (let y = 10; y < 40; y += 6) s += L(26, y, 21, y + 4, { c: GRY, w: 0.8 });
  s += L(O[0], O[1], A0[0], A0[1], { c: INK, w: 3 }) + C(A0[0], A0[1], 5, { fill: ORG, stroke: INK, w: 0.8 });
  s += L(O[0], O[1], Bv[0], Bv[1], { c: GRY, w: 1.2, dash: '3 2.5' }) + C(Bv[0], Bv[1], 4, { fill: 'none', stroke: GRY, w: 1 });
  s += L(O[0], O[1], Mid[0], Mid[1], { c: BLUE, w: 2.2, dash: '4 2.5' }) + C(Mid[0], Mid[1], 5, { fill: 'none', stroke: BLUE, w: 1.2 });
  s += C(O[0], O[1], 3, { fill: INK }) + ARC(O[0], O[1], 30, 0, -40) + M(O[0] + 34, O[1] + 12, 'θ', { color: RED, size: 10 });
  s += P(O[0] - 4, O[1] - 6, 'O', { anchor: 'end' }) + P(A0[0] + 4, A0[1] - 6, 'A') + P(Bv[0] + 7, Bv[1] + 4, 'B', { anchor: 'start' }) + C(O[0] + l / 2, O[1], 1.8, { fill: RED }) + T(O[0] + l / 2, O[1] - 5, 'G', { size: 8, bold: true, color: RED });
  s += M(O[0] + 54, O[1] + 30, 'ℓ', { size: 10, anchor: 'start' }) + T(60, 108, 'tige OA', { size: 7.5, anchor: 'start' });
  return SVG(160, 126, s);
};
F.m1_plongeur = () => {
  let s = R(10, 8, 56, 6, { fill: '#cbd5e1', stroke: INK, sw: 1.1, rx: 1 }) + R(10, 14, 6, 70, { fill: '#e2e8f0', stroke: INK, sw: 1, rx: 0 });
  s += R(4, 84, 150, 36, { fill: WATER, stroke: 'none', rx: 0 }) + L(4, 84, 154, 84, { c: BLUE, w: 1.3 });
  s += C(58, 2, 3.2, { fill: ORG, stroke: INK, w: 0.7 }) + A(58, 0, 58, -16, { c: BLUE, w: 1.3 }) + M(62, -8, 'v_0', { color: BLUE, size: 9, anchor: 'start' });
  s += L(76, 11, 90, 11, { c: GRY, w: 0.7, dash: '2 2' }) + L(76, 84, 90, 84, { c: GRY, w: 0.7, dash: '2 2' }) + A(86, 11, 86, 84, { both: true, w: 1 }) + T(90, 50, '10 m', { size: 8, anchor: 'start' });
  s += L(76, 108, 90, 108, { c: GRY, w: 0.7, dash: '2 2' }) + A(86, 84, 86, 108, { both: true, w: 1 }) + T(90, 100, 'd = 3,0 m', { size: 8, anchor: 'start' });
  s += C(58, 108, 3.2, { fill: 'none', stroke: INK, w: 0.9, dash: '2 1.5' }) + T(120, 112, 'eau', { size: 7.5, color: BLUE });
  return SVG(170, 150, '<g transform="translate(0,22)">' + s + '</g>');
};
F.m2_graph = () => PLOT({
  W: 224, H: 140, xmax: 2, ymax: 5, xt: 0.5, yt: 1, mx: 0.1, my: 0.2, xlab: 'x (m)', ylab: 'énergie (J)', xfmt: v => String(v).replace('.', ','),
  series: [
    { pts: [[0, 4], [1.6, 0]], c: BLUE, label: { x: 0.35, y: 3.1, t: '(a)', m: false } },
    { pts: [[0, 0], [1.6, 2.4]], c: RED, label: { x: 1.35, y: 1.3, t: '(b)', m: false } },
  ] }).svg;
module.exports = F;
