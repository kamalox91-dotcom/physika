// node series.js <module> [e|c] : énoncé et correction
const { build, chromium } = require('./engine'), { tx } = require('./lib');
const TH = {
  app1: { a: '#0f766e', b: '#be123c', bg: 'linear-gradient(100deg,#042f2e,#0f766e 56%,#2dd4bf)', soft: '#f0fdfa', d: '#134e4a' },
  app2: { a: '#4338ca', b: '#c2410c', bg: 'linear-gradient(100deg,#1e1b4b,#4338ca 56%,#a5b4fc)', soft: '#eef2ff', d: '#312e81' },
  trav1: { a: '#9d174d', b: '#0369a1', bg: 'linear-gradient(100deg,#3b0a24,#9d174d 56%,#fda4af)', soft: '#fdf2f8', d: '#831843' },
  trav2: { a: '#0369a1', b: '#a16207', bg: 'linear-gradient(100deg,#082f49,#0369a1 56%,#7dd3fc)', soft: '#f0f9ff', d: '#0c4a6e' },
  ent1: { a: '#4d7c0f', b: '#7e22ce', bg: 'linear-gradient(100deg,#1a2e05,#4d7c0f 56%,#bef264)', soft: '#f7fee7', d: '#365314' },
  ent2: { a: '#1e40af', b: '#b45309', bg: 'linear-gradient(100deg,#0b1437,#1e40af 56%,#f59e0b)', soft: '#eff6ff', d: '#1e3a8a' },
};
const TITRE = "Comportement global d'un circuit électrique";
const sun = '<svg viewBox="0 0 60 60" width="15mm" height="15mm"><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6V50H54"/><path d="M10 14L50 40" stroke="#fde047" stroke-width="3"/><path d="M10 38L50 18" stroke="#fff"/><circle cx="31.500" cy="27.500" r="4" fill="#fde047" stroke="#fff"/><path d="M31.500 33V50M26 27.500H10" stroke-dasharray="3 3.500" stroke-width="1.600"/></g></svg>';
const banner = (l, sub, bg) => `<header class="hd" style="background:${bg}"><div>${sun}</div><div class="ht"><span class="pill">${l}</span><h1>${TITRE}</h1></div><div class="hr">1ère Bac SE<br>Physique • Leçon 6<br>${sub}</div></header>`;
const CSSH = `.hd{display:flex;align-items:center;gap:4mm;color:#fff;border-radius:4mm;padding:2.6mm 5mm;font-size:10pt;line-height:1.35}.ht{flex:1}.hd h1{font:800 14pt PP;margin:1.4mm 0 0;line-height:1.2;white-space:nowrap;letter-spacing:-.2px}.pill{background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.55);border-radius:9mm;padding:.4mm 3mm;font-weight:700;font-size:9.4pt}.hr{text-align:right;font-size:8.4pt;opacity:.97}`;
const table = t => `<table class="tb">${t.map((r, i) => `<tr>${r.map((c, j) => i && j ? `<td>${tx(c)}</td>` : `<th>${tx(c)}</th>`).join('')}</tr>`).join('')}</table>`;
const star = s => `<span class="st">${'●'.repeat(s)}<i>${'●'.repeat(5 - s)}</i></span>`;
function enonce(C, key) {
  const t = TH[key], groups = [{ cls: 'data', sep: 7, atoms: [{ h: tx(C.data) }] }];
  C.ex.forEach((e, i) => {
    const at = [{ h: `<div class="xh"><b>Ex ${i + 1}</b><span>${e.t}</span>${star(e.s)}</div><p class="in">${tx(e.intro)}</p>`, keep: true }];
    if (e.fig) at.push({ h: `<figure class="fig" style="width:calc(${e.w}mm * var(--fig))">${e.fig}${e.cap ? `<figcaption>${e.cap}</figcaption>` : ''}</figure>`, keep: true });
    if (e.table) at.push({ h: table(e.table), keep: true });
    let k = 0; e.parts.forEach(p => { if (p.h) at.push({ h: `<div class="pt">${tx(p.h)}</div>`, keep: true }); if (p.cols) at.push({ h: `<div class="q2">${p.qs.map(q => `<div class="q"><b>${++k}.</b><div>${tx(q)}</div></div>`).join('')}</div>`, gap: 3 }); else p.qs.forEach(q => at.push({ h: `<div class="q"><b>${++k}.</b><div>${tx(q)}</div></div>`, gap: 3 })); });
    groups.push({ cls: 'ex', atoms: at });
  });
  return { N: C.N, groups, banner: banner(C.label, 'Prof. Kamal Boukentar<br>2026/2027', t.bg), footer: ['Physique-Chimie • Prof Kamal Boukentar', C.label], figs: C.theme === 'app' ? [1.1, 1, .9, .8] : C.theme === 'trav' ? [1.12, 1.04, .98, .92] : [1.25, 1.12, 1.04, .98], fsMax: 11.8, fsMin: 9, css: CSSH + `
  body{--lh:1.46}.data{background:${t.soft};border:1px solid ${t.a}55;border-bottom:1mm solid ${t.b};border-radius:2mm;padding:1.4mm 3mm;font-size:.93em}
  .ex{padding:1.1mm 3.2mm 1.3mm;background:#fff;border:1.1px solid ${t.a}66;border-top:0;border-radius:0 0 3mm 3mm}.ex.first{border-top:1mm solid ${t.a};border-radius:0 0 3mm 3mm}.ex.more{border-bottom:0;border-radius:0}.ex.first.more{border-radius:0}
  .xh{display:flex;align-items:center;gap:2.4mm;border-bottom:1px solid ${t.a}33;padding-bottom:1mm}.xh b{background:${t.a};color:#fff;font:800 .95em PP;padding:.5mm 2.6mm;border-radius:1.4mm;transform:skewX(-8deg)}.xh span{font-weight:750;color:${t.d};font-size:1.08em}.xh .st{margin-left:auto;font-size:.62em;color:${t.b};letter-spacing:1px}.st i{color:#d1d5db}
  .q2{display:grid;grid-template-columns:1fr 1fr;gap:1mm 5mm}
  .in .katex,.q .katex{white-space:nowrap}
  .in{margin-top:4px}.pt{font-weight:700;color:${t.b};border-bottom:1px dashed ${t.b}88;display:inline-block;padding-right:6mm}.q{display:flex;gap:1.8mm}.q .katex .base{padding:.1em 0}.q>b{color:${t.a};min-width:4.6mm}
  .tb{border-collapse:collapse;margin:0 auto;font-size:.95em}.tb th,.tb td{border:1px solid ${t.a}66;padding:.7mm 3.2mm;text-align:center}.tb th{background:${t.a}18;font-weight:650}` };
}
function corr(C, key, N) {
  const t = TH[key], groups = C.ex.map((e, i) => ({ cls: 'cx', sep: 8, atoms: e.sol.map((s, j) => ({ h: (j ? '' : `<div class="xh"><b>Exercice ${i + 1}</b><span>${e.t}</span></div>`) + `<div class="so">${tx(s)}</div>`, gap: 4 })) }));
  const co = (x, y, r) => `<svg style="position:absolute;${x}:5mm;${y}:8.4mm;transform:rotate(${r}deg)" width="13mm" height="13mm" viewBox="0 0 40 40"><path d="M3 37V13Q3 3 13 3H37" fill="none" stroke="${t.b}" stroke-width="2.4"/><path d="M9 32V17Q9 9 17 9H32" fill="none" stroke="${t.a}" stroke-width="1.3"/><circle cx="14" cy="14" r="2.4" fill="${t.b}"/></svg>`;
  return { N, groups, pad: [12, 13.5, 15.5, 13.5], banner: banner('Correction • ' + C.label, 'Prof. Kamal Boukentar<br>2026/2027', t.bg), footer: ['Physique-Chimie • Prof Kamal Boukentar', 'Correction • ' + C.label], fsMax: 14, fsMin: 9, figs: [1],
    frame: `<div style="position:absolute;inset:7mm 6.4mm 10.4mm;border:1px solid ${t.a}77;border-radius:3mm"></div>` + co('left', 'top', 0).replace('8.4mm', '5.4mm') + co('right', 'top', 90).replace('8.4mm', '5.4mm') + co('right', 'bottom', 180) + co('left', 'bottom', 270),
    css: CSSH + `body{font-family:CR;--lh:1.55;color:#1e3a5f}.ft{font-family:Inter}.hd{font-family:Inter}.xh{margin-bottom:1.2mm}.xh b{background:${t.a};color:#fff;border-radius:2mm 4mm 2mm 4mm;padding:.5mm 3mm;margin-right:2.4mm}.xh span{color:${t.b};font-weight:700;border-bottom:.5mm solid ${t.b}55}.so b{color:${t.b}}.bx{border:1.4px solid ${t.a};border-radius:2mm;background:${t.soft};padding:.3mm 1.6mm;display:inline-block;margin:1px 0;color:#0f172a}.katex{font-size:1.06em}.so .katex .base{padding:.14em 0}.ft{bottom:4.4mm}` };
}
module.exports = { TH, enonce, corr, banner, CSSH, table, TITRE };
if (require.main === module) (async () => {
  const b = await chromium.launch(), NC = { app: 2, trav: 4, ent: 6 }, NM = { app: 'application', trav: 'travail', ent: 'entrainement' };
  for (const key of process.argv[2].split(',')) { const C = require('./' + key), nm = NM[C.theme] + '-' + C.n;
    await build(enonce(C, key), `out/${nm}.pdf`, b); for (const N of ({ app: [2], trav: [3, 2], ent: [4, 3] })[C.theme]) { const f = `out/${nm}-correction.pdf`; const s = corr(C, key, N); const ok = await build(s, f, b); if (ok) break; } }
  await b.close();
})();
