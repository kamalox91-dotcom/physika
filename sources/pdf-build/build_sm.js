const katex = require('katex');
const fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const macros = { '\\ms': '\\mathrm{m\\cdot s^{-1}}', '\\kmh': '\\mathrm{km\\cdot h^{-1}}', '\\kg': '\\mathrm{kg}', '\\gr': '\\mathrm{g}', '\\m': '\\mathrm{m}', '\\N': '\\mathrm{N}', '\\Nkg': '\\mathrm{N\\cdot kg^{-1}}', '\\J': '\\mathrm{J}' };
function math(m) { m = m.replace(/(\d),(\d)/g, '$1{,}$2'); return katex.renderToString(m, { macros, throwOnError: true, output: 'html' }); }
function tx(s) {
  s = s.replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>');
  const parts = s.split('$'); let out = '';
  for (let i = 0; i < parts.length; i++) {
    let p = parts[i];
    if (i % 2) {
      let h = math(p), nx = parts[i + 1] || ''; const m = nx.match(/^[.,;)]+/);
      if (m) { h = '<span style="white-space:nowrap">' + h + m[0] + '</span>'; parts[i + 1] = nx.slice(m[0].length); }
      out += h;
    } else out += p.replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out;
}
const stars = n => '<span class="on">' + '★'.repeat(n) + '</span><span class="off">' + '★'.repeat(5 - n) + '</span>';
function html(C, o) {
  const { fs: fsz, fig, lh } = o; const T2 = C.n === 2;
  const ex = C.ex.map((e, i) => {
    let k = 0;
    const figH = e.fig ? `<figure class="fig" style="width:${(e.w * fig).toFixed(1)}mm">${e.fig}${e.cap ? `<figcaption>${tx(e.cap)}</figcaption>` : ''}</figure>` : '';
    const tb = e.table ? `<table class="tb">${e.table.map((row, ri) => '<tr>' + row.map((c, ci) => (ci === 0 || ri === 0 ? '<th>' : '<td>') + tx(c) + (ci === 0 || ri === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('')}</table>` : '';
    const parts = e.parts.map(p => (p.h ? `<div class="ph">${tx(p.h)}</div>` : '') + (p.txt ? `<p class="pt">${tx(p.txt)}</p>` : '') + p.qs.map(q => `<div class="q"><span class="qn"><i>${++k}</i></span>${tx(q)}</div>`).join('')).join('');
    return `<section class="ex"><header><span class="num">Exercice ${i + 1}</span><span class="ttl">${tx(e.t)}</span><span class="stars">${stars(e.s)}</span></header><div class="bd"><div class="ib"><p class="intro">${tx(e.intro)}</p>${e.note ? `<p class="note">${tx(e.note)}</p>` : ''}${figH}</div>${tb}${parts}</div></section>`;
  }).join('\n');
  const th1 = `
.hd{background:linear-gradient(100deg,#0f172a 0%,#1e1b3a 50%,#7f1d1d 100%);border-radius:16px;padding:14px 18px;display:flex;gap:16px;align-items:center;color:#fff}
.ic{width:50px;height:50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fbbf24,#dc2626);display:flex;align-items:center;justify-content:center;font-size:24pt;flex:none}
.pill{display:inline-block;background:#f59e0b;color:#1f1300;font-weight:800;font-size:6.6pt;letter-spacing:.04em;padding:2px 8px;border-radius:99px;margin-bottom:5px}
.ex{border:1px solid #e5d3d3;border-radius:7px;margin:0 0 ${o.gap}mm}
.ex>header{display:flex;align-items:center;gap:8px;padding:5px 8px 4px;margin:0 6px;border-bottom:1.5px solid #7f1d1d;break-after:avoid}
.num{color:#ea580c;font-weight:800;font-size:${(fsz * 0.92).toFixed(2)}pt;letter-spacing:.06em;text-transform:uppercase}
.ttl{background:#fde2e8;color:#9f1239;font-weight:800;font-size:${(fsz * 0.92).toFixed(2)}pt;border-radius:99px;padding:1.5px 11px}
.qn{position:absolute;left:3px;top:${(0.2 * fsz / 9.5).toFixed(2)}em;width:11px;height:11px;background:#b91c1c;transform:rotate(45deg);display:flex;align-items:center;justify-content:center}
.qn i{transform:rotate(-45deg);color:#fff;font-style:normal;font-weight:800;font-size:6.3pt}
.ph{border-left:4px solid #b91c1c;background:#fef2f2;color:#991b1b;font-weight:800;padding:1.5px 8px;margin:1.2mm 0 1.2mm;font-size:${(fsz * 0.96).toFixed(2)}pt;break-after:avoid}
.note{border-left:3px solid #b91c1c;padding-left:7px;color:#991b1b}`;
  const th2 = `
.hd{background:linear-gradient(100deg,#1c1917 0%,#450a0a 55%,#7f1d1d 100%);border-radius:10px;padding:0;display:flex;align-items:stretch;color:#fff;overflow:hidden;position:relative}
.blk{background:#dc2626;padding:12px 15px;font-weight:800;font-size:9.5pt;line-height:1.2;display:flex;align-items:center;text-align:center;width:36mm;flex:none;letter-spacing:.03em}
.hd .tt{padding:18px 20px 12px 16px;display:flex;align-items:center}
.rib{position:absolute;right:0;top:0;background:#f59e0b;color:#1c0a00;font-weight:800;font-size:6.6pt;letter-spacing:.14em;padding:3px 12px;border-radius:0 0 0 8px}
.ex{border:1px solid #e7dccb;border-left:4px solid #d4a017;border-radius:6px;margin:0 0 ${o.gap}mm}
.ex>header{display:flex;align-items:center;gap:8px;background:#5b1a1a;color:#fff;padding:4px 10px;border-radius:2px 5px 0 0;break-after:avoid}
.num{color:#fcd34d;font-weight:800;font-size:${(fsz * 0.95).toFixed(2)}pt}
.ttl{color:#fcd34d;font-weight:800;font-size:${(fsz * 0.95).toFixed(2)}pt}.ttl:before{content:"— ";color:#fff}
.stars{margin-left:auto;font-size:9pt}.on{color:#fbbf24}.off{color:#8b5a5a}
.qn{position:absolute;left:0;top:${(0.14 * fsz / 9.5).toFixed(2)}em;width:14px;height:14px;background:#1c1917;border-radius:50%;display:flex;align-items:center;justify-content:center}
.qn i{color:#fcd34d;font-style:normal;font-weight:800;font-size:6.8pt}
.ph{background:#fbf3e0;color:#7c2d12;font-weight:800;padding:1.5px 8px;margin:1.2mm 0 1.2mm;border-bottom:1.5px solid #d4a017;font-size:${(fsz * 0.96).toFixed(2)}pt;break-after:avoid}
.note{border-left:3px solid #d4a017;padding-left:7px;color:#7c2d12}`;
  const banner = T2
    ? `<div class="hd"><div class="blk">SÉRIE D'ENTRAÎNEMENT<br>N° 2</div><div class="tt"><h1 style="margin:0;font-size:14.5pt;line-height:1.15;font-weight:800">Travail et énergie potentielle de pesanteur – Énergie mécanique</h1></div><div class="rib">APPROFONDI</div></div>`
    : `<div class="hd"><div class="ic">🏆</div><div><span class="pill">SÉRIE D'ENTRAÎNEMENT N°1 · NIVEAU APPROFONDI</span><h1 style="margin:0;font-size:17pt;line-height:1.15;font-weight:800">Travail et énergie potentielle de pesanteur – Énergie mécanique</h1></div></div>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@page{size:A4;margin:10mm 10.5mm 15mm}
*{box-sizing:border-box}
html{font-family:Inter,sans-serif;color:#1f2937}
body{margin:0;font-size:${fsz}pt;line-height:${lh}}
.meta{display:flex;margin:6px 0 6px;border-bottom:1.5px solid #1f2937;padding-bottom:5px}
.meta div{flex:1;font-size:7.4pt;font-weight:700}.meta small{display:block;font-size:5.8pt;letter-spacing:.1em;color:#6b7280;font-weight:800}
.dn{background:#111827;color:#fff;border-radius:9px;padding:6px 12px;margin-bottom:6px;font-size:${(fsz * 0.98).toFixed(2)}pt}
.dn .katex{color:#fff}
.stars{margin-left:auto;font-size:9pt;letter-spacing:1px}.on{color:#d32f2f}.off{color:#cbd5e1}
.bd{padding:${o.pad}mm 9px}
.bd p{margin:0 0 ${o.pg}mm}
.q{position:relative;padding-left:21px;margin:0 0 ${o.qg}mm}
.ib{}
.fig{margin:0.5mm auto ${o.fg}mm;text-align:center;break-inside:avoid}
.fig svg{width:100%;height:auto;display:block}
.fig figcaption{font-size:6.2pt;color:#6b7280;margin-top:1px}
.tb{border-collapse:collapse;margin:1mm auto 2mm;font-size:${(fsz * 0.92).toFixed(2)}pt}
.tb th,.tb td{border:1px solid #c9b5b5;padding:1.5px 7px;text-align:center;min-width:9mm}
.tb th{background:#f8ecec;font-weight:700}
.katex{font-size:1.05em}
${T2 ? th2 : th1}
</style></head><body>
${banner}
<div class="meta"><div><small>NIVEAU</small>1ère Bac SM</div><div><small>MATIÈRE</small>Physique · Leçon 4</div><div><small>ANNÉE</small>2026/2027</div><div><small>PROFESSEUR</small>Kamal Boukentar</div></div>
<div class="dn">${tx(C.data)}</div>
${ex}
</body></html>`;
}
async function render(C, o, out, browser) {
  const file = `${__dirname}/tmp_sm${C.n}.html`;
  fs.writeFileSync(file, html(C, o));
  const p = await browser.newPage();
  await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true, headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#555;padding:0 10.5mm;display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>Série d'entraînement n°${C.n} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
  await p.close();
}
module.exports = { render };
if (require.main === module) (async () => {
  const n = process.argv[2], C = require('./sm' + n + '.js');
  const o = { fs: +process.argv[3] || 9.2, fig: +process.argv[4] || 1, lh: +process.argv[5] || 1.42, gap: 2.2, pad: 2.2, pg: 1.2, qg: 0.8, fg: 1.5 };
  const b = await chromium.launch(); await render(C, o, `out_sm${n}.pdf`, b); await b.close();
})();
