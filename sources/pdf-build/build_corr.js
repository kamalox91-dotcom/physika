const katex = require('katex'); const fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const macros = { '\\ms': '\\mathrm{m\\cdot s^{-1}}', '\\kmh': '\\mathrm{km\\cdot h^{-1}}', '\\kg': '\\mathrm{kg}', '\\gr': '\\mathrm{g}', '\\m': '\\mathrm{m}', '\\N': '\\mathrm{N}', '\\Nkg': '\\mathrm{N\\cdot kg^{-1}}', '\\J': '\\mathrm{J}' };
const math = m => katex.renderToString(m.replace(/(\d),(\d)/g, '$1{,}$2'), { macros, throwOnError: true, output: 'html' });
function plain(s) {
  const parts = s.split('$'); let out = '';
  for (let i = 0; i < parts.length; i++) {
    if (i % 2) { let h = math(parts[i]); const nx = parts[i + 1] || ''; const m = nx.match(/^[.,;)]+/); if (m) { h = '<span style="white-space:nowrap">' + h + m[0] + '</span>'; parts[i + 1] = nx.slice(m[0].length); } out += h; }
    else out += parts[i].replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out;
}
function tx(s) {
  s = s.replace(/\[\[([\s\S]*?)\]\]/g, (_, a) => '\u0001' + a + '\u0002');
  s = s.replace(/\*\*([\s\S]*?)\*\*/g, (_, a) => '\u0003' + a + '\u0004');
  const h = plain(s);
  return h.replace(/\u0001/g, '<span class="bx">').replace(/\u0002/g, '</span>').replace(/\u0003/g, '<b class="ky">').replace(/\u0004/g, '</b>');
}
function html(C, o) {
  const ex = C.ex.map((e, i) => `<section class="ex"><h3><span>Exercice ${i + 1}</span></h3>${e.map((q, k) => q.startsWith('@') ? `<div class="sub">${tx(q.slice(1))}</div>` : `<p class="l">${q.startsWith('#') ? tx(q.slice(1)) : tx(q)}</p>`).join('')}</section>`).join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:PP;src:url(node_modules/@fontsource/poppins/files/poppins-latin-800-normal.woff2);font-weight:800}
@page{size:A4;margin:13mm 14mm 18mm}
*{box-sizing:border-box}
html{font-family:CR,'Comic Sans MS',sans-serif;color:#1f2937}
body{margin:0;font-size:${o.fs}pt;line-height:${o.lh}}
.f1{position:fixed;left:-8mm;right:-8mm;top:-8mm;bottom:-8mm;border:2px solid #2f5fd0;border-radius:7px}
.f2{position:fixed;left:-5mm;right:-5mm;top:-5mm;bottom:-5mm;border:1px dashed #f0b44c;border-radius:6px}
.hd{background:linear-gradient(95deg,#1d3fa8,#2f6be0);border-radius:14px;padding:9px 14px;display:flex;justify-content:space-between;align-items:center;color:#fff;margin-bottom:6px}
.hd h1{margin:0;font-family:PP,sans-serif;font-weight:800;font-size:15.5pt}
.hd small{font-size:6.8pt;text-align:right;line-height:1.3;font-family:Inter,sans-serif}
.sub0{text-align:center;color:#f58220;font-weight:700;font-size:${(o.fs * 1.12).toFixed(2)}pt;margin:0 0 ${o.eg}mm}
.ex{border-left:3px solid #2f5fd0;padding-left:8px;margin:0 0 ${o.eg}mm}
.ex h3{margin:0 0 1mm;font-size:${(o.fs * 1.03).toFixed(2)}pt;color:#2f5fd0;break-after:avoid}
.ex h3 span{background:linear-gradient(transparent 55%,#fde68a 55%);padding:0 5px}
.l{margin:0 0 ${o.qg}mm}
.sub{break-after:avoid;font-weight:700;color:#2f5fd0;margin:${o.qg}mm 0 ${o.qg}mm}
.bx{border:1.3px solid #f58220;border-radius:7px;padding:0 4px;white-space:nowrap}
.ky{color:#f58220}
.katex{font-size:1.04em}
.tb{border-collapse:collapse;margin:1mm auto 1.5mm}.tb td,.tb th{border:1px solid #9aa;padding:1px 7px;text-align:center}.tb th{background:#eef2fb}
</style></head><body>
<div class="hd"><h1>Correction – Série d'entraînement n°${C.n}</h1><small>1ère Bac SM · 2026/2027<br>Prof. Kamal Boukentar</small></div>
<div class="sub0">Travail et énergie potentielle de pesanteur – Énergie mécanique</div>
${ex}</body></html>`;
}
async function render(C, o, out, b) {
  const file = `${__dirname}/tmp_corr${C.n}.html`; fs.writeFileSync(file, html(C, o));
  const p = await b.newPage(); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true, headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#444;padding:0 17mm;display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>Correction Série d'entraînement n°${C.n} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
  await p.close();
}
module.exports = { render };
if (require.main === module) (async () => {
  const { execSync } = require('child_process');
  const frame = f => execSync(`python3 frame.py ${f}`); const n = process.argv[2]; const C = require('./corr' + n + '.js'); const b = await chromium.launch();
  for (const a of process.argv.slice(3)) { const [fs_, lh, eg, qg] = a.split(',').map(Number);
    await render(C, { fs: fs_, lh, eg, qg }, `out_corr${n}.pdf`, b); frame(`out_corr${n}.pdf`);
    console.log(a, execSync(`python3 -c "import pdfplumber;pdf=pdfplumber.open('out_corr${n}.pdf');print([round((max(w['bottom'] for w in p.extract_words() if w['bottom']<p.height-36)-28)/(p.height-70.5),3) for p in pdf.pages])" 2>/dev/null`).toString().trim()); }
  await b.close();
})();
