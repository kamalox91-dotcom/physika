// Corrections manuscrites des controles 1ere Bac. usage : node corr.js <modele> [...]
const fs = require('fs'), path = require('path'), { execSync } = require('child_process'); const { tx } = require('./lib');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const META = { num: 3, sem: 1, niveau: '1ère Bac Sciences Mathématiques', annee: '2026/2027' };
const face = [400, 700].map(w => `@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-${w}-normal.woff2);font-weight:${w}}`).join('');
const css = face + `@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0}body{font:var(--fs)/var(--lh,1.5) CR;color:#1c2536}
.page{width:210mm;height:297mm;padding:13mm 15mm 0;position:relative;break-after:page;overflow:hidden}.page:last-child{break-after:auto}.in{height:264mm;display:flex;flex-direction:column}
.ft{position:absolute;left:15mm;right:15mm;bottom:7.5mm;display:flex;justify-content:space-between;font-size:8pt;color:#333}
.hd{border:.5mm solid #2f5fd0;border-radius:2.5mm;padding:2.4mm 4mm;text-align:center;background:#f3f7ff}.hd b{font-size:17pt;color:#2f5fd0;display:block;line-height:1.25}.hd span{color:#e07b1a;font-weight:700;font-size:11pt}
.b{padding-top:var(--bp,1.4mm)}.et{color:#2f5fd0;font-weight:700;font-size:1.16em;border-bottom:.35mm solid #2f5fd0;padding-top:1.6mm;display:flex;justify-content:space-between}.et i{font-style:normal;color:#e07b1a}
.q{display:grid;grid-template-columns:2.1em 1fr;column-gap:1mm}.k{color:#e07b1a;font-weight:700}.l{margin-bottom:var(--lm,.4mm)}.part{color:#1f8a4c;font-weight:700;padding-top:1.2mm}
.bx{border:.4mm solid #e07b1a;border-radius:1.2mm;padding:.35mm 1.3mm;background:#fff8ee;display:inline-block;margin:.25mm 0}.katex{font-size:1.02em}.katex .strut{margin-top:.22em}.katex-html .frac-line{border-bottom-width:.05em}
.tav{border-collapse:collapse;border:.35mm solid #2f5fd0;margin:1mm auto;font-size:.88em;width:100%}.tav th,.tav td{border-top:.25mm solid #7f9be0;border-bottom:.25mm solid #7f9be0;padding:.7mm 1.2mm;text-align:center;position:relative}
.tav tr>:first-child{border-right:.25mm solid #7f9be0}.tav tr:first-child>:first-child{border-right:.35mm solid #2f5fd0}.tav tr:not(:first-child)>:nth-child(2){border-right:.35mm solid #2f5fd0}.tav th{color:#2f5fd0;background:#eef3ff}
.tav .v:not(:last-child){border-right:.25mm solid #7f9be0}.nb,.nw.s{white-space:nowrap}.cf{display:flex;justify-content:center;align-items:center;gap:8mm;margin:1mm 0}.tav .eq{padding-left:4.2mm;padding-right:4.2mm;white-space:nowrap}.tav .op{position:absolute;right:0;top:50%;transform:translate(50%,-50%);z-index:2}`;
const line = s => `<div class="l">${tx(s.replace(/⇒ \[\[([\s\S]*?)\]\]/g, '\u0005⇒ [[$1]]\u0006')).replace(/\u0005/g, '<span class="nb">').replace(/\u0006/g, '</span>')}</div>`;
const sol = s => s.split('§').map((p, i) => i ? (() => { const k = p.includes('<!--/-->') ? p.indexOf('<!--/-->') + 8 : p.lastIndexOf('</table>') + 8; return p.slice(0, k) + (p.slice(k) ? p.slice(k).split('#').filter(Boolean).map(line).join('') : ''); })() : p.split('#').filter(Boolean).map(line).join('')).join('');
const PAG = M => {
  const src = document.getElementById('src'), out = document.getElementById('out'), root = document.documentElement.style, H = 264 / 25.4 * 96;
  const bl = [...src.children];
  const lay = fs => { root.setProperty('--fs', fs + 'pt'); const pages = [[]]; let h = 0; const hs = bl.map(b => b.getBoundingClientRect().height);
    bl.forEach((b, i) => { let need = hs[i]; if (b.dataset.keep) { let j = i; while (bl[j].dataset.keep) need += hs[++j]; } if (h + need > H && pages[pages.length - 1].length) { pages.push([]); h = 0; } pages[pages.length - 1].push(i); h += hs[i]; });
    const f = pages.map(p => p.reduce((a, i) => a + hs[i], 0) / H); return { fs, pages, f, score: Math.min(...f) }; };
  let best = null; for (let fs = 9.9; fs <= 13; fs += .05) { const r = lay(+fs.toFixed(2)); if (!best || r.score > best.score + .004) best = r; }
  // correction courte : on aere (interligne, espaces) au lieu de laisser une fin de page vide
  if (best.score < .85) { const air = k => { root.setProperty('--lh', 1.5 + .45 * k); root.setProperty('--bp', 1.4 + 3 * k + 'mm'); root.setProperty('--lm', .4 + 1.6 * k + 'mm'); }; const n0 = best.pages.length; let bk = 0;
    for (let k = .05; k <= 1.001; k += .05) { air(k); for (const fs of [13, 12.8, 12.6, 12.4]) { const r = lay(fs); if (r.pages.length === n0 && r.score > best.score + .004) { best = r; bk = k; } } } air(bk); }
  const r = lay(best.fs), n = r.pages.length;
  r.pages.forEach((p, i) => { const d = document.createElement('div'); d.className = 'page'; d.innerHTML = `<div class="in"></div><div class="ft"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>Correction C${M.num} • Modèle ${M.n} • Page ${i + 1}/${n}</span></div>`; const I = d.firstChild; const free = (1 - r.f[i]) * H, g = p.length - 1; p.forEach((k, j) => { if (j) bl[k].style.marginTop = Math.min(free / g, 26) + 'px'; I.appendChild(bl[k]); }); out.appendChild(d); });
  src.remove(); return { fs: r.fs, n, f: r.f.map(x => +x.toFixed(2)) };
};
(async () => {
  const br = await chromium.launch();
  for (const a of process.argv.slice(2)) {
    const M = require('./' + (/^\d/.test(a) ? 'm' : '') + a), m = { ...META, ...(M.meta || {}) };
    let h = `<div class="b"><div class="hd"><b>Correction – Contrôle n°${m.num} – Modèle ${M.n}</b><span>Contrôle n°${m.num} – Semestre ${m.sem} · ${m.niveau} · ${m.annee}</span></div></div>`;
    M.ex.forEach((e, i) => { if (e.sol.length !== e.qs.length) throw Error('sol ' + a + '.' + (i + 1)); h += `<div class="b" data-keep="1"><div class="et"><span>Exercice ${i + 1} : ${tx(e.t)}</span><i>${e.pts} pts</i></div></div>`;
      e.sol.forEach((s, j) => { if (e.qs[j][2]) h += `<div class="part" data-keep="1">${tx(e.qs[j][2])}</div>`; h += `<div class="b q"><span class="k">${j + 1})</span><div>${sol(s)}</div></div>`; }); });
    const f = path.join(__dirname, `c${a}.html`), pdf = `out/${m.dir || ''}s1c${m.num}-m${M.n}-corr.pdf`;
    fs.writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>${css}#src{width:180mm}#src>*{display:flow-root}#src>.q{display:grid}</style><div id="src">${h}</div><div id="out"></div>`);
    const p = await br.newPage(); await p.goto('file://' + f); await p.evaluate(async () => { await Promise.all([...document.fonts].map(f => f.load().catch(() => 0))); await document.fonts.ready; });
    await p.evaluate(() => document.querySelectorAll('.nw').forEach(e => e.textContent.length < 48 && e.classList.add('s')));
    const res = await p.evaluate(PAG, { n: M.n, num: m.num });
    const ov = await p.evaluate(() => [...document.querySelectorAll('.l')].filter(l => l.scrollWidth > l.clientWidth + 2).map(l => l.textContent.slice(0, 50)));
    await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true }); await p.close();
    execSync(`python3 frame.py ${pdf}`); console.log(a, JSON.stringify(res), ov);
  }
  await br.close();
})();
