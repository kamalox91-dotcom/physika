// node series.js <module> [e|c] : énoncé et correction
const { build, chromium } = require('./engine'), { tx } = require('./lib');
const TH = {
  app1: { a: '#0f766e', b: '#ea580c', bg: 'linear-gradient(100deg,#115e59,#0d9488 55%,#f59e0b)', soft: '#f0fdfa', d: '#134e4a' },
  app2: { a: '#0369a1', b: '#db2777', bg: 'linear-gradient(100deg,#0c4a6e,#0284c7 55%,#f472b6)', soft: '#f0f9ff', d: '#0c4a6e' },
  trav1: { a: '#b45309', b: '#0e7490', bg: 'linear-gradient(100deg,#7c2d12,#c2410c 55%,#fbbf24)', soft: '#fffbeb', d: '#7c2d12' },
  trav2: { a: '#4d7c0f', b: '#b91c1c', bg: 'linear-gradient(100deg,#365314,#4d7c0f 55%,#facc15)', soft: '#f7fee7', d: '#365314' },
  ent1: { a: '#9f1239', b: '#1d4ed8', bg: 'linear-gradient(100deg,#1f2937,#881337 55%,#f97316)', soft: '#fff1f2', d: '#4c0519' },
  ent2: { a: '#1e3a8a', b: '#c2410c', bg: 'linear-gradient(100deg,#0f172a,#1e3a8a 55%,#38bdf8)', soft: '#eff6ff', d: '#0f172a' },
};
const TITRE = 'Énergie thermique et transfert thermique';
const sun = '<svg viewBox="0 0 60 60" width="15mm" height="15mm"><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".95"><rect x="25" y="6" width="10" height="34" rx="5"/><circle cx="30" cy="45" r="8" fill="#fff" stroke="none"/><path d="M30 18V44M43 14h7M43 22h5M43 30h7"/><path d="M12 14q-4 4 0 8t0 8t0 8M4 16q-3 4 0 7t0 7"/></g></svg>';
const banner = (l, sub, bg) => `<header class="hd" style="background:${bg}"><div>${sun}</div><div class="ht"><span class="pill">${l}</span><h1>${TITRE}</h1></div><div class="hr">1ère Bac SM<br>Physique • Leçon 6<br>${sub}</div></header>`;
const CSSH = `.hd{display:flex;align-items:center;gap:4mm;color:#fff;border-radius:4mm;padding:2.6mm 5mm;font-size:10pt;line-height:1.35}.ht{flex:1}.hd h1{font:800 15pt PP;margin:1.4mm 0 0;line-height:1.2;white-space:nowrap;letter-spacing:-.2px}.pill{background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.55);border-radius:9mm;padding:.4mm 3mm;font-weight:700;font-size:9.4pt}.hr{text-align:right;font-size:8.4pt;opacity:.97}`;
const table = t => `<table class="tb">${t.map((r, i) => `<tr>${r.map((c, j) => i && j ? `<td>${tx(c)}</td>` : `<th>${tx(c)}</th>`).join('')}</tr>`).join('')}</table>`;
const star = s => `<span class="st">${'●'.repeat(s)}<i>${'●'.repeat(5 - s)}</i></span>`;
function enonce(C, key) {
  const t = TH[key], groups = [{ cls: 'data', sep: 7, atoms: [{ h: tx(C.data) }] }];
  C.ex.forEach((e, i) => {
    const at = [{ h: `<div class="xh"><b>${i + 1}</b><span>${e.t}</span>${star(e.s)}</div><p class="in">${tx(e.intro)}</p>`, keep: true }];
    if (e.fig) at.push({ h: `<figure class="fig" style="width:calc(${e.w}mm * var(--fig))">${e.fig}${e.cap ? `<figcaption>${e.cap}</figcaption>` : ''}</figure>`, keep: true });
    if (e.table) at.push({ h: table(e.table), keep: true });
    let k = 0; e.parts.forEach(p => { if (p.h) at.push({ h: `<div class="pt">${tx(p.h)}</div>`, keep: true }); p.qs.forEach(q => at.push({ h: `<div class="q"><b>${++k}.</b><div>${tx(q)}</div></div>`, gap: 3 })); });
    groups.push({ cls: 'ex', atoms: at });
  });
  return { N: C.N, groups, banner: banner(C.label, 'Prof. Kamal Boukentar<br>2026/2027', t.bg), footer: ['Physique-Chimie • Prof Kamal Boukentar', C.label], figs: C.theme === 'app' ? [1.1, 1, .9, .8] : [1.25, 1.12, 1, .9], fsMax: 11.8, fsMin: 9, css: CSSH + `
  body{--lh:1.46}.data{background:${t.soft};border:1px solid ${t.a}55;border-left:1.6mm solid ${t.b};border-radius:2mm;padding:1.4mm 3mm;font-size:.93em}
  .ex{padding:0 0 0 3.4mm;border-left:.7mm solid ${t.a}44}.ex.first{border-top-left-radius:3mm}
  .xh{display:flex;align-items:center;gap:2.4mm;margin-left:-3.8mm;background:linear-gradient(90deg,${t.a}22,${t.a}0a 70%,transparent);border-radius:4mm;padding-right:2mm}.xh b{background:${t.a};color:#fff;font:800 1.02em PP;min-width:7.4mm;height:7mm;display:flex;align-items:center;justify-content:center;border-radius:50%;}.xh span{font-weight:750;color:${t.d};font-size:1.1em}.xh .st{margin-left:auto;font-size:.62em;color:${t.b};letter-spacing:1px}.st i{color:#d1d5db}
  .in{margin-top:4px}.pt{font-weight:700;color:${t.b};border-bottom:1px dashed ${t.b}88;display:inline-block;padding-right:6mm}.q{display:flex;gap:1.8mm}.q .katex .base{padding:.1em 0}.q>b{color:${t.a};min-width:4.6mm}
  .tb{border-collapse:collapse;margin:0 auto;font-size:.95em}.tb th,.tb td{border:1px solid ${t.a}66;padding:.7mm 3.2mm;text-align:center}.tb th{background:${t.a}18;font-weight:650}` };
}
function corr(C, key, N) {
  const t = TH[key], groups = C.ex.map((e, i) => ({ cls: 'cx', sep: 8, atoms: e.sol.map((s, j) => ({ h: (j ? '' : `<div class="xh"><b>Exercice ${i + 1}</b><span>${e.t}</span></div>`) + `<div class="so">${tx(s)}</div>`, gap: 4 })) }));
  const co = (x, y, r) => `<svg style="position:absolute;${x}:5mm;${y}:8.4mm;transform:rotate(${r}deg)" width="13mm" height="13mm" viewBox="0 0 40 40"><path d="M3 37V13Q3 3 13 3H37" fill="none" stroke="${t.b}" stroke-width="2.4"/><path d="M9 32V17Q9 9 17 9H32" fill="none" stroke="${t.a}" stroke-width="1.3"/><circle cx="14" cy="14" r="2.4" fill="${t.b}"/></svg>`;
  return { N, groups, pad: [12, 13.5, 15.5, 13.5], banner: banner('Correction • ' + C.label, 'Prof. Kamal Boukentar<br>2026/2027', t.bg), footer: ['Physique-Chimie • Prof Kamal Boukentar', 'Correction • ' + C.label], fsMax: C.theme === 'app' ? 14 : 13, fsMin: 9, figs: [1],
    frame: `<div style="position:absolute;inset:7mm 6.4mm 10.4mm;border:1px solid ${t.a}77;border-radius:3mm"></div>` + co('left', 'top', 0).replace('8.4mm', '5.4mm') + co('right', 'top', 90).replace('8.4mm', '5.4mm') + co('right', 'bottom', 180) + co('left', 'bottom', 270),
    css: CSSH + `body{font-family:CR;--lh:1.55;color:#1e3a5f}.ft{font-family:Inter}.hd{font-family:Inter}.xh{margin-bottom:1.2mm}.xh b{background:${t.a};color:#fff;border-radius:2mm 4mm 2mm 4mm;padding:.5mm 3mm;margin-right:2.4mm}.xh span{color:${t.b};font-weight:700;border-bottom:.5mm solid ${t.b}55}.so b{color:${t.b}}.bx{border:1.4px solid ${t.a};border-radius:2mm;background:${t.soft};padding:.3mm 1.6mm;display:inline-block;margin:1px 0;color:#0f172a}.katex{font-size:1.06em}.so .katex .base{padding:.14em 0}.ft{bottom:4.4mm}` };
}
module.exports = { TH, enonce, corr, banner, CSSH, table, TITRE };
if (require.main === module) (async () => {
  const b = await chromium.launch(), NC = { app: 2, trav: 4, ent: 6 }, NM = { app: 'application', trav: 'travail', ent: 'entrainement' };
  for (const key of process.argv[2].split(',')) { const C = require('./' + key), nm = NM[C.theme] + '-' + C.n;
    await build(enonce(C, key), `out/${nm}.pdf`, b); for (const N of ({ app: [2], trav: [3], ent: [5] })[C.theme]) { const f = `out/${nm}-correction.pdf`; const s = corr(C, key, N); const ok = await build(s, f, b); } }
  await b.close();
})();
