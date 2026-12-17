const fs = require('fs'); const { tx: tx0 } = require('./build_ei'); const { sec } = require('./cours_content');
function tx(s) {
  s = s.replace(/\[\[([\s\S]*?)\]\]/g, (_, a) => '\u0001' + a + '\u0002').replace(/\*\*([\s\S]*?)\*\*/g, (_, a) => '\u0003' + a + '\u0004');
  return tx0(s).replace(/\u0001/g, '<span class="bx">').replace(/\u0002/g, '</span>').replace(/\u0003/g, '<b>').replace(/\u0004/g, '</b>');
}
const TH = {
  illus: { a: '#1f5eff', a2: '#f58220', soft: '#eaf1ff', hd: 'linear-gradient(100deg,#1b3fa6,#2f6be0)', dk: '#1b3fa6', def: '#eaf1ff', prop: '#e8f7ee', ex: '#fff7e0', warn: '#fdecec' },
  cahier: { a: '#0f9b8e', a2: '#e08a00', soft: '#e6f7f4', hd: 'linear-gradient(100deg,#0b6e66,#15a595)', dk: '#134e4a', def: '#e6f7f4', prop: '#eef2ff', ex: '#fff6e0', warn: '#fdecec' }
};
function block(b, T, th, o) {
  if (b.sub) return `<h3 class="sub"><span>${tx(b.sub)}</span></h3>`;
  if (b.p) return `<p>${tx(b.p)}</p>`;
  if (b.fig) return `<figure class="fig" style="width:${(b.w * o.fig).toFixed(1)}mm">${b.fig}<figcaption>${tx(b.cap)}</figcaption></figure>`;
  if (b.def) return `<div class="box def"><span class="tag">${th === 'cahier' ? 'D' : ''}${th === 'cahier' ? '' : 'Définition'}</span><div><b class="bt">${tx(b.def)}</b> — ${tx(b.txt)}</div></div>`;
  if (b.prop) return `<div class="box prop"><span class="tag">${th === 'cahier' ? 'P' : ''}${th === 'cahier' ? '' : 'Propriété'}</span><div><b class="bt">${tx(b.prop)}</b> — ${tx(b.txt)}</div></div>`;
  if (b.ex) return `<div class="box exm"><span class="tag">${th === 'cahier' ? 'Exemple résolu' : 'Exemple'}</span><div>${tx(b.ex)}</div></div>`;
  if (b.exr) return `<div class="exr"><div class="eh">Exemple résolu${b.exr.t ? ' : ' + tx(b.exr.t) : ''}</div><div class="eb"><p><b>Énoncé.</b> ${tx(b.exr.q)}</p>${b.exr.sol.map(x => `<p class="sl">${tx(x)}</p>`).join('')}</div></div>`;
  if (b.warn) return `<div class="box warn"><span class="tag">!</span><div>${tx(b.warn)}</div></div>`;
  if (b.list) return `<ul>${b.list.map(x => `<li>${tx(x)}</li>`).join('')}</ul>`;
  if (b.tab) return `<table class="tb">${b.tab.map((row, i) => '<tr>' + row.map((c, j) => (i === 0 ? '<th>' : '<td>') + tx(c) + (i === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('')}</table>`;
  if (b.html) return b.html;
  return '';
}
function html(spec, o) {
  const th = spec.theme, T = TH[th];
  const body = spec.sections.map(s => `<section><h2><span class="n">${s.n}</span>${tx(s.title)}</h2>${s.blocks.map(b => block(b, T, th, o)).join('')}</section>`).join('');
  const banner = th === 'illus'
    ? `<div class="hd"><div class="lc"><small>Leçon</small><b>5</b></div><div><h1>Travail et énergie interne</h1><div class="sb">Mécanique : travail et énergie · 1ère Bac Sciences Mathématiques</div></div><small class="pr">Version illustrée<br>Prof. Kamal Boukentar</small></div>`
    : `<div class="hd"><div><h1>Travail et énergie interne</h1><div class="tags"><span>Leçon 5</span><span>1ère Bac SM</span><span>Thermodynamique</span><span>Version cahier</span></div></div><small class="pr">2026/2027<br>Prof. Kamal Boukentar</small></div>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@page{size:A4;margin:10mm 11mm 15mm}*{box-sizing:border-box}html{font-family:Inter,sans-serif;color:#1f2937}
body{margin:0;font-size:${o.fs}pt;line-height:${o.lh}}
.hd{background:${T.hd};border-radius:14px;color:#fff;padding:12px 18px;display:flex;gap:14px;align-items:center;margin-bottom:${o.gap}mm}
.hd h1{margin:0;font-size:17pt;line-height:1.15}.sb{font-size:8pt;opacity:.9;margin-top:3px}.pr{margin-left:auto;text-align:right;font-size:7pt;line-height:1.35}
.lc{background:#fff;color:${T.a};width:48px;height:48px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}.lc small{font-size:6pt;font-weight:700}.lc b{font-size:19pt}
.tags{margin-top:5px;display:flex;gap:6px}.tags span{background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:1px 8px;font-size:6.8pt;font-weight:700}
section{margin:0 0 ${o.gap}mm}
h2{margin:0 0 ${(o.gap * 0.6).toFixed(1)}mm;font-size:${(o.fs * 1.28).toFixed(2)}pt;color:#fff;background:${th === 'illus' ? T.a : T.dk};border-radius:${th === 'illus' ? '5px' : '99px'};padding:3px 10px;display:flex;align-items:center;gap:8px;break-after:avoid}
h2 .n{background:#fff;color:${th === 'illus' ? T.a : T.dk};border-radius:50%;width:17px;height:17px;display:inline-flex;align-items:center;justify-content:center;font-size:${(o.fs * 1.0).toFixed(2)}pt}
h3.sub{margin:${(o.gap * 0.5).toFixed(1)}mm 0 1mm;font-size:${(o.fs * 1.08).toFixed(2)}pt;color:${T.a2};break-after:avoid}h3.sub span{border-bottom:2px solid ${T.a2}}
p{margin:0 0 ${(o.gap * 0.45).toFixed(1)}mm}ul{margin:0 0 ${(o.gap * 0.45).toFixed(1)}mm;padding-left:16px}li{margin:0 0 .7mm}
.box{display:flex;gap:8px;border-radius:8px;padding:5px 9px;margin:0 0 ${(o.gap * 0.5).toFixed(1)}mm;border:1px solid;break-inside:avoid;align-items:flex-start}
.box .tag{font-weight:800;font-size:${(o.fs * 0.82).toFixed(2)}pt;border-radius:5px;padding:1px 7px;white-space:nowrap;color:#fff;margin-top:1px}
.def{background:${T.def};border-color:${T.a}}.def .tag{background:${T.a}}.prop{background:${T.prop};border-color:#16a34a}.prop .tag{background:#16a34a}
.exm{background:${T.ex};border-color:${T.a2}}.exm .tag{background:${th === 'cahier' ? '#1f2937' : T.a2}}.warn{background:${T.warn};border-color:#dc2626}.warn .tag{background:#dc2626}
.bt{color:${T.dk}}
.exr{break-inside:avoid;border:1.3px solid ${T.dk};border-radius:8px;margin:0 0 ${(o.gap * 0.55).toFixed(1)}mm;overflow:hidden}.eh{background:${T.dk};color:#fff;font-weight:800;padding:2px 9px;font-size:${(o.fs * 0.95).toFixed(2)}pt;break-after:avoid}.eb{padding:4px 9px}.eb p{margin:0 0 1mm}.sl{padding-left:10px;border-left:3px solid ${T.a2}}
.bx{border:1.3px solid ${T.a2};border-radius:6px;padding:0 4px}
.fig{margin:0 auto ${(o.gap * 0.5).toFixed(1)}mm;text-align:center;break-inside:avoid}.fig svg{width:100%;height:auto;display:block}.fig figcaption{font-size:6.4pt;color:#6b7280}
.tb{border-collapse:collapse;margin:1mm auto ${o.gap * 0.5}mm;width:100%;font-size:${(o.fs * 0.95).toFixed(2)}pt}.tb th{background:${T.a};color:#fff;padding:2px 6px}.tb td{border:1px solid #cbd5e1;padding:2px 6px;text-align:center}
.card{border:1.2px solid ${T.a};border-radius:8px;padding:4px 8px;background:${T.soft}}.grid4{display:grid;grid-template-columns:1fr 1fr;gap:${(o.gap * 0.5).toFixed(1)}mm;margin-bottom:${(o.gap * 0.5).toFixed(1)}mm}
.act{border:2px dashed ${T.a2};border-radius:10px;padding:6px 10px;background:#fffbf0;margin-bottom:${o.gap}mm}.act h4{margin:0 0 2mm;color:${T.a2};font-size:${(o.fs * 1.1).toFixed(2)}pt}
.obj{border-left:4px solid ${T.a};background:${T.soft};padding:4px 10px;border-radius:0 8px 8px 0;margin-bottom:${o.gap}mm}.obj b{color:${T.dk}}
.katex{font-size:1.04em}
</style></head><body>${banner}${spec.pre || ''}${body}${spec.post || ''}</body></html>`;
}
async function render(spec, o, out, b) {
  const file = `${__dirname}/tmp_cours_${spec.name}.html`; fs.writeFileSync(file, html(spec, o));
  const p = await b.newPage(); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true, headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#555;padding:0 11mm;display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>${spec.footer} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
  await p.close();
}
module.exports = { render, tx, sec };
