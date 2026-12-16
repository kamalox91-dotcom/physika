const katex = require('katex');
const fs = require('fs');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const macros = {
  '\\ms': '\\mathrm{m\\cdot s^{-1}}', '\\kmh': '\\mathrm{km\\cdot h^{-1}}', '\\kg': '\\mathrm{kg}', '\\gr': '\\mathrm{g}', '\\m': '\\mathrm{m}',
  '\\N': '\\mathrm{N}', '\\Nkg': '\\mathrm{N\\cdot kg^{-1}}',
};
function math(m) {
  m = m.replace(/(\d),(\d)/g, '$1{,}$2');
  return katex.renderToString(m, { macros, throwOnError: true, output: 'html' });
}
function tx(s) {
  s = s.replace(/\\textbf\{([^}]*)\}/g, '<b>$1</b>');
  const parts = s.split('$'); let out = '';
  for (let i = 0; i < parts.length; i++) {
    let p = parts[i];
    if (i % 2) {
      let h = math(p), nx = parts[i + 1] || '';
      const m = nx.match(/^[.,;)]+/);
      if (m) { h = '<span style="white-space:nowrap">' + h + m[0] + '</span>'; parts[i + 1] = nx.slice(m[0].length); }
      out += h;
    } else out += p.replace(/ ([?!:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;');
  }
  return out;
}
const stars = n => '<span class="on">' + '★'.repeat(n) + '</span><span class="off">' + '★'.repeat(5 - n) + '</span>';

function html(C, o) {
  const { fs: fsz, fig, lh } = o;
  const ex = C.ex.map((e, i) => {
    const figH = e.fig ? `<figure class="fig" style="width:${(e.w * fig).toFixed(1)}mm">${e.fig}${e.cap ? `<figcaption>${tx(e.cap)}</figcaption>` : ''}</figure>` : '';
    const tb = e.table ? `<table class="tb">${e.table.map((row, ri) => '<tr>' + row.map((c, ci) => (ci === 0 || ri === 0 ? '<th>' : '<td>') + tx(c) + (ci === 0 || ri === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('')}</table>` : '';
    const note = e.note ? `<p class="note"><b>Description :</b> ${tx(e.note)}</p>` : '';
    const qs = e.qs.map((q, k) => `<div class="q"><span class="qn">${k + 1}</span>${tx(q)}</div>`).join('');
    return `<section class="ex"><header><span class="num">Exercice ${i + 1}</span><span class="ttl">${tx(e.t)}</span><span class="stars">${stars(e.s)}</span></header><div class="bd">${figH}<p class="intro">${tx(e.intro)}</p>${note}${tb}${qs}</div></section>`;
  }).join('\n');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@page{size:A4;margin:10mm 10.5mm 15mm}
*{box-sizing:border-box}
html{font-family:Inter,sans-serif;color:#1f2937}
body{margin:0;font-size:${fsz}pt;line-height:${lh}}
.hd{background:linear-gradient(100deg,#0f172a 0%,#1e1b3a 50%,#7f1d1d 100%);border-radius:16px;padding:14px 18px;display:flex;gap:16px;align-items:center;color:#fff}
.ic{width:50px;height:50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fbbf24,#dc2626);display:flex;align-items:center;justify-content:center;font-size:24pt;flex:none;box-shadow:0 2px 6px rgba(0,0,0,.4)}
.pill{display:inline-block;background:#f59e0b;color:#1f1300;font-weight:800;font-size:6.6pt;letter-spacing:.04em;padding:2px 8px;border-radius:99px;margin-bottom:5px}
.hd h1{margin:0;font-size:17pt;line-height:1.15;font-weight:800}
.meta{display:flex;margin:6px 0 6px;border-bottom:1.5px solid #1f2937;padding-bottom:5px}
.meta div{flex:1;font-size:7.4pt;font-weight:700}.meta small{display:block;font-size:5.8pt;letter-spacing:.1em;color:#6b7280;font-weight:800}
.dn{background:#111827;color:#fff;border-radius:9px;padding:6px 12px;margin-bottom:6px;font-size:${(fsz * 0.98).toFixed(2)}pt}
.dn .katex{color:#fff}
.ex{border:1px solid #dbe1ea;border-radius:7px;margin:0 0 ${o.gap}mm;overflow:visible}
.ex>header{display:flex;align-items:center;gap:8px;padding:5px 8px 3px;border-bottom:1.5px solid #111827;margin:0 6px 0 6px;break-after:avoid}
.num{background:#111827;color:#fff;font-weight:800;font-size:${(fsz * 1.05).toFixed(2)}pt;border-radius:5px;padding:2px 10px}
.ttl{color:#c62828;font-weight:800;font-size:${(fsz * 0.9).toFixed(2)}pt}
.stars{margin-left:auto;font-size:9pt;letter-spacing:1px}.on{color:#d32f2f}.off{color:#cbd5e1}
.bd{padding:${o.pad}mm 9px ${o.pad}mm 9px}
.bd p{margin:0 0 ${o.pg}mm}
.note{border-left:3px solid #c62828;padding-left:7px;color:#b91c1c;font-weight:600}
.note b{color:#b91c1c}
.q{position:relative;padding-left:21px;margin:0 0 ${o.qg}mm}
.qn{position:absolute;left:0;top:${(0.12 * fsz / 9.5).toFixed(2)}em;width:14px;height:14px;border:1.3px solid #c62828;border-radius:50%;color:#c62828;font-weight:800;font-size:6.8pt;display:flex;align-items:center;justify-content:center;line-height:1}
.fig{float:right;margin:0 0 1.5mm 4mm;text-align:center;break-inside:avoid}
.fig svg{width:100%;height:auto;display:block}
.fig figcaption{font-size:6pt;color:#6b7280;margin-top:1px}
.tb{border-collapse:collapse;margin:1mm auto 2mm;font-size:${(fsz * 0.92).toFixed(2)}pt}
.tb th,.tb td{border:1px solid #9db0d0;padding:1.5px 7px;text-align:center;min-width:9mm}
.tb th{background:#eaf0fb;font-weight:700}
.katex{font-size:1.05em}
</style></head><body>
<div class="hd"><div class="ic">🏆</div><div><span class="pill">SÉRIE D'ENTRAÎNEMENT N°${C.n} · NIVEAU APPROFONDI</span><h1>Travail et énergie potentielle de pesanteur – Énergie mécanique</h1></div></div>
<div class="meta"><div><small>NIVEAU</small>1ère Bac SE</div><div><small>MATIÈRE</small>Physique · Leçon 4</div><div><small>ANNÉE</small>2026/2027</div><div><small>PROFESSEUR</small>Kamal Boukentar</div></div>
<div class="dn">${tx(C.data)}</div>
${ex}
</body></html>`;
}

async function render(C, o, out, browser) {
  const file = `${__dirname}/tmp_s${C.n}.html`;
  fs.writeFileSync(file, html(C, o));
  const p = await browser.newPage();
  await p.goto('file://' + file);
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({
    path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true,
    headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#555;padding:0 10.5mm;display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>Série d'entraînement n°${C.n} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
  });
  await p.close();
}
module.exports = { render };

if (require.main === module) (async () => {
  const n = process.argv[2], C = require('./content' + n + '.js');
  const o = { fs: +process.argv[3] || 9.2, fig: +process.argv[4] || 1, lh: 1.42, gap: 2.2, pad: 2.2, pg: 1.2, qg: 0.7 };
  const b = await chromium.launch();
  await render(C, o, `out_s${n}.pdf`, b);
  await b.close();
})();
