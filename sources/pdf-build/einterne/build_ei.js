const katex = require('katex'); const fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const macros = { '\\ms': '\\mathrm{m\\cdot s^{-1}}', '\\kmh': '\\mathrm{km\\cdot h^{-1}}', '\\kg': '\\mathrm{kg}', '\\gr': '\\mathrm{g}', '\\m': '\\mathrm{m}', '\\N': '\\mathrm{N}', '\\Nkg': '\\mathrm{N\\cdot kg^{-1}}', '\\J': '\\mathrm{J}', '\\Pa': '\\mathrm{Pa}', '\\K': '\\mathrm{K}', '\\mol': '\\mathrm{mol}', '\\JK': '\\mathrm{J\\cdot K^{-1}}', '\\Jmol': '\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}' };
const math = m => katex.renderToString(m.replace(/(\d),(\d)/g, '$1{,}$2'), { macros, throwOnError: true, output: 'html' });
function tx(s) {
  s = s.replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>');
  const parts = s.split('$'); let out = '';
  for (let i = 0; i < parts.length; i++) {
    let p = parts[i];
    if (i % 2) { let h = math(p), nx = parts[i + 1] || ''; const m = nx.match(/^[.,;)]+/); if (m) { h = '<span style="white-space:nowrap">' + h + m[0] + '</span>'; parts[i + 1] = nx.slice(m[0].length); } out += h; }
    else out += p.replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out;
}
const stars = n => '<span class="on">' + '★'.repeat(n) + '</span><span class="off">' + '★'.repeat(5 - n) + '</span>';
const THEMES = {
  app: { acc: '#1f5eff', acc2: '#ff8a3d', soft: '#eaf1ff', hd: 'linear-gradient(100deg,#1b3fa6,#2f6be0)', ttl: '#fff7ed;color:#c2410c;border:1px solid #fdba74', num: 'radius' },
  trav: { acc: '#7b2ff7', acc2: '#e5484d', soft: '#f3ecff', hd: 'linear-gradient(100deg,#4c1d95,#8b3ff0)', ttl: '#fff;color:#b91c1c;border:1px solid #f0a0a0', num: 'dark' },
  e1: { acc: '#b91c1c', acc2: '#ea580c', soft: '#fef2f2', hd: 'linear-gradient(100deg,#0f172a 0%,#1e1b3a 50%,#7f1d1d 100%)', ttl: '#fde2e8;color:#9f1239', num: 'diamond' },
  e2: { acc: '#d4a017', acc2: '#7c2d12', soft: '#fbf3e0', hd: 'linear-gradient(100deg,#1c1917 0%,#450a0a 55%,#7f1d1d 100%)', ttl: '#5b1a1a;color:#fcd34d', num: 'round' }
};
function html(C, o) {
  const fsz = o.fs, TH = C.theme, T = THEMES[TH];
  const ex = C.ex.map((e, i) => {
    let k = 0;
    const figH = e.fig ? `<figure class="fig" style="width:${(e.w * o.fig).toFixed(1)}mm">${e.fig}${e.cap ? `<figcaption>${tx(e.cap)}</figcaption>` : ''}</figure>` : '';
    const tb = e.table ? `<table class="tb">${e.table.map((row, ri) => '<tr>' + row.map((c, ci) => (ci === 0 || ri === 0 ? '<th>' : '<td>') + tx(c) + (ci === 0 || ri === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('')}</table>` : '';
    const parts = e.parts.map(p => (p.h ? `<div class="ph">${tx(p.h)}</div>` : '') + (p.txt ? `<p class="pt">${tx(p.txt)}</p>` : '') + p.qs.map(q => `<div class="q"><span class="qn"><i>${++k}</i></span>${tx(q)}</div>`).join('')).join('');
    return `<section class="ex"><header><span class="num">Exercice ${i + 1}</span><span class="ttl">${tx(e.t)}</span><span class="stars">${stars(e.s)}</span></header><div class="bd"><p class="intro">${tx(e.intro)}</p>${e.note ? `<p class="note">${tx(e.note)}</p>` : ''}${figH}${tb}${parts}</div></section>`;
  }).join('\n');
  const numCss = {
    radius: `.num{background:${T.acc};color:#fff;font-weight:800;border-radius:6px;padding:1px 10px;font-size:${(fsz * 0.95).toFixed(2)}pt}.qn{position:absolute;left:0;top:.15em;width:14px;height:14px;background:${T.acc2};border-radius:3px;display:flex;align-items:center;justify-content:center}.qn i{color:#fff;font-style:normal;font-weight:800;font-size:6.8pt}`,
    dark: `.num{background:#111827;color:#fff;font-weight:800;border-radius:5px;padding:1px 10px;font-size:${(fsz * 0.95).toFixed(2)}pt}.qn{position:absolute;left:0;top:.15em;width:14px;height:14px;border:1.4px solid ${T.acc};border-radius:50%;display:flex;align-items:center;justify-content:center}.qn i{color:${T.acc};font-style:normal;font-weight:800;font-size:6.8pt}`,
    diamond: `.num{color:#ea580c;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:${(fsz * 0.92).toFixed(2)}pt}.qn{position:absolute;left:3px;top:.2em;width:11px;height:11px;background:#b91c1c;transform:rotate(45deg);display:flex;align-items:center;justify-content:center}.qn i{transform:rotate(-45deg);color:#fff;font-style:normal;font-weight:800;font-size:6.3pt}`,
    round: `.num{color:#fcd34d;font-weight:800;font-size:${(fsz * 0.95).toFixed(2)}pt}.qn{position:absolute;left:0;top:.14em;width:14px;height:14px;background:#1c1917;border-radius:50%;display:flex;align-items:center;justify-content:center}.qn i{color:#fcd34d;font-style:normal;font-weight:800;font-size:6.8pt}`
  }[T.num];
  const exCss = TH === 'e2'
    ? `.ex{border:1px solid #e7dccb;border-left:4px solid #d4a017;border-radius:6px;margin:0 0 ${o.gap}mm}.ex>header{display:flex;align-items:center;gap:8px;background:#5b1a1a;color:#fff;padding:4px 10px;border-radius:2px 5px 0 0;break-after:avoid}.ttl{color:#fcd34d;font-weight:800;font-size:${(fsz * 0.95).toFixed(2)}pt}.ttl:before{content:"— ";color:#fff}.on{color:#fbbf24}.off{color:#8b5a5a}.ph{background:#fbf3e0;color:#7c2d12;font-weight:800;padding:1.5px 8px;margin:1.2mm 0;border-bottom:1.5px solid #d4a017;break-after:avoid}.note{border-left:3px solid #d4a017;padding-left:7px;color:#7c2d12}`
    : TH === 'e1'
      ? `.ex{border:1px solid #e5d3d3;border-radius:7px;margin:0 0 ${o.gap}mm}.ex>header{display:flex;align-items:center;gap:8px;padding:5px 8px 4px;margin:0 6px;border-bottom:1.5px solid #7f1d1d;break-after:avoid}.ttl{background:#fde2e8;color:#9f1239;font-weight:800;border-radius:99px;padding:1.5px 11px;font-size:${(fsz * 0.92).toFixed(2)}pt}.on{color:#d32f2f}.off{color:#cbd5e1}.ph{border-left:4px solid #b91c1c;background:#fef2f2;color:#991b1b;font-weight:800;padding:1.5px 8px;margin:1.2mm 0;break-after:avoid}.note{border-left:3px solid #b91c1c;padding-left:7px;color:#991b1b}`
      : `.ex{border:1px solid ${T.acc}55;border-radius:8px;margin:0 0 ${o.gap}mm;background:#fff}.ex>header{display:flex;align-items:center;gap:8px;padding:4px 8px;background:${T.soft};border-radius:7px 7px 0 0;border-bottom:1.5px solid ${T.acc};break-after:avoid}.ttl{background:${T.ttl};font-weight:700;border-radius:99px;padding:1px 10px;font-size:${(fsz * 0.9).toFixed(2)}pt}.on{color:#f5a524}.off{color:#d6dbe5}.ph{border-left:4px solid ${T.acc};background:${T.soft};color:${T.acc};font-weight:800;padding:1.5px 8px;margin:1.2mm 0;break-after:avoid}.note{border-left:3px solid ${T.acc2};padding-left:7px}`;
  const banner = TH === 'e2'
    ? `<div class="hd2"><div class="blk">${C.label.replace(' n°', '<br>N° ')}</div><div class="tt"><h1>${C.title}</h1></div><div class="rib">${C.ribbon || 'APPROFONDI'}</div></div>`
    : `<div class="hd" style="background:${T.hd}"><div><span class="pill">${C.label.toUpperCase()}${C.ribbon ? ' · ' + C.ribbon : ''}</span><h1>${C.title}</h1></div><small>1ère Bac SM · 2026/2027<br>Prof. Kamal Boukentar</small></div>`;
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@page{size:A4;margin:10mm 10.5mm 15mm}
*{box-sizing:border-box}
html{font-family:Inter,sans-serif;color:#1f2937}
body{margin:0;font-size:${fsz}pt;line-height:${o.lh}}
.hd{border-radius:14px;padding:12px 18px;display:flex;gap:16px;align-items:center;justify-content:space-between;color:#fff}.hd h1{margin:0;font-size:15pt;line-height:1.15;font-weight:800}.hd small{font-size:6.8pt;text-align:right;line-height:1.35;flex:none}
.pill{display:inline-block;background:#f59e0b;color:#1f1300;font-weight:800;font-size:6.6pt;letter-spacing:.04em;padding:2px 8px;border-radius:99px;margin-bottom:5px}
.hd2{background:linear-gradient(100deg,#1c1917,#450a0a 55%,#7f1d1d);border-radius:10px;display:flex;align-items:stretch;color:#fff;overflow:hidden;position:relative}.hd2 .blk{background:#dc2626;padding:12px 15px;font-weight:800;font-size:9.5pt;line-height:1.2;display:flex;align-items:center;text-align:center;width:36mm;flex:none}.hd2 .tt{padding:18px 20px 12px 16px;display:flex;align-items:center}.hd2 h1{margin:0;font-size:14.5pt;line-height:1.15;font-weight:800}.rib{position:absolute;right:0;top:0;background:#f59e0b;color:#1c0a00;font-weight:800;font-size:6.6pt;letter-spacing:.14em;padding:3px 12px;border-radius:0 0 0 8px}
.meta{display:flex;margin:6px 0;border-bottom:1.5px solid #1f2937;padding-bottom:5px}.meta div{flex:1;font-size:7.4pt;font-weight:700}.meta small{display:block;font-size:5.8pt;letter-spacing:.1em;color:#6b7280;font-weight:800}
.dn{background:#111827;color:#fff;border-radius:9px;padding:6px 12px;margin-bottom:6px;font-size:${(fsz * 0.98).toFixed(2)}pt}.dn .katex{color:#fff}
.stars{margin-left:auto;font-size:9pt;letter-spacing:1px}
.bd{padding:${o.pad}mm 9px}.bd p{margin:0 0 ${o.pg}mm}
.q{position:relative;padding-left:21px;margin:0 0 ${o.qg}mm}
.fig{margin:0.5mm auto ${o.fg}mm;text-align:center;break-inside:avoid}.fig svg{width:100%;height:auto;display:block}.fig figcaption{font-size:6.2pt;color:#6b7280;margin-top:1px}
.tb{border-collapse:collapse;margin:1mm auto 2mm;font-size:${(fsz * 0.92).toFixed(2)}pt}.tb th,.tb td{border:1px solid #c9b5b5;padding:1.5px 7px;text-align:center;min-width:9mm}.tb th{background:#f4eeee;font-weight:700}
.katex{font-size:1.05em}
${numCss}${exCss}
</style></head><body>
${banner}
<div class="meta"><div><small>NIVEAU</small>1ère Bac SM</div><div><small>MATIÈRE</small>Physique · Leçon 5</div><div><small>ANNÉE</small>2026/2027</div><div><small>PROFESSEUR</small>Kamal Boukentar</div></div>
<div class="dn">${tx(C.data)}</div>
${ex}
</body></html>`;
}
async function render(C, o, out, browser) {
  const file = `${__dirname}/tmp_${C.theme}_${C.n}.html`; fs.writeFileSync(file, html(C, o));
  const p = await browser.newPage(); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true, headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#555;padding:0 10.5mm;display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>${C.label} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
  await p.close();
}
module.exports = { render, tx };
