// Moteur de pages : atomes -> N pages exactes, remplies de haut en bas
const fs = require('fs'), path = require('path'); const { chromium } = require('/opt/node22/lib/node_modules/playwright');
// spec : { css, banner, groups:[{cls, atoms:[{h, keep, gap}]}], footer:[g,d], N, pad:[t,r,b,l] mm, fsMax, fsMin, frame }
async function build(spec, out, browser) {
  const [pt, pr, pb, pl] = spec.pad || [9, 10.5, 13, 10.5];
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-700-normal.woff2);font-weight:700}
@font-face{font-family:PP;src:url(node_modules/@fontsource/poppins/files/poppins-latin-800-normal.woff2);font-weight:800}
@page{size:A4;margin:0}*{box-sizing:border-box}html{font-family:Inter,sans-serif;color:#1f2937}body{margin:0;font-size:var(--fs);line-height:var(--lh,1.5)}
.pg{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;padding:${pt}mm ${pr}mm ${pb}mm ${pl}mm;display:flex;flex-direction:column}.pg:last-child{break-after:auto}
.ft{position:absolute;left:${pl}mm;right:${pr}mm;bottom:5.4mm;display:flex;justify-content:space-between;font:6.6pt Inter;color:#555}
#m{position:absolute;left:0;top:0;width:${210 - pl - pr}mm;visibility:hidden}.at{display:flow-root}
p{margin:0}.nw{white-space:nowrap}.fig svg{width:100%;height:auto;display:block}.fig{margin:0 auto;text-align:center}.fig figcaption{font-size:.68em;color:#6b7280;line-height:1.25;margin-top:1px}.katex{font-size:1.05em}.bx{white-space:nowrap}
.tav{border-collapse:collapse;table-layout:fixed;width:100%;font-size:.86em;margin:1mm 0;background:#fff}.tav th,.tav td{border:1px solid currentColor;padding:.5mm .4mm;text-align:center;font-weight:400}.tav th{font-weight:700;font-size:.93em}.tav td.e,.tav td.o{border-left:0;border-right:0;padding-left:0;padding-right:0}.tav tr:first-child td:last-child{border-right:1px solid currentColor}.tav .katex{font-size:1em;white-space:nowrap}
${spec.css}</style></head><body><div id="m"></div></body></html>`;
  const file = path.join(__dirname, 'tmp_' + (process.env.L || '') + '_' + path.basename(out, '.pdf') + '.html'); fs.writeFileSync(file, html);
  const p = await browser.newPage(); await p.goto('file://' + file); 
  const res = await p.evaluate(async ({ groups, banner, footer, N, pad, fsMax, fsMin, frame, figs }) => {
    const m = document.getElementById('m'), root = document.documentElement.style, MM = 96 / 25.4;
    const H = (297 - pad[0] - pad[2]) * MM;
    m.innerHTML = `<div id="bn">${banner}</div>` + groups.map((g, i) => `<section class="${g.cls} first last">${g.atoms.map((a, j) => `<div class="at ${a.c || ''}" data-i="${i}" data-j="${j}">${a.h}</div>`).join('')}</section>`).join('');
    root.setProperty('--fs', '11pt'); await document.fonts.ready; for (const f of document.fonts) try { await f.load() } catch (e) { }
    const secs = [...m.querySelectorAll(':scope>section')];
    const G = 5, GX = groups[0].sep ?? 9;       // espaces minimaux (px) entre atomes / entre groupes
    function measure(fz, fg) {
      root.setProperty('--fs', fz + 'pt'); root.setProperty('--fig', fg);
      const bh = document.getElementById('bn').offsetHeight;
      const at = [];
      secs.forEach((s, i) => { const cs = getComputedStyle(s), pd = [parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth), parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth)]; [...s.children].forEach((e, j) => at.push({ i, j, h: e.getBoundingClientRect().height, keep: groups[i].atoms[j].keep, pd, g: groups[i].atoms[j].gap ?? G })); });
      return { bh, at };
    }
    const cost = (list) => { let t = 0, last = -1; for (const a of list) { if (a.i !== last) { t += (last >= 0 ? GX : 0) + a.pd[0] + a.pd[1]; } else t += a.g; t += a.h; last = a.i; } return t; };
    function paginate({ bh, at }, cap) {
      // blocs insécables (keep)
      const bl = []; let cur = []; at.forEach(a => { cur.push(a); if (!a.keep) { bl.push(cur); cur = []; } }); if (cur.length) bl.push(cur);
      const pages = [[]]; let used = bh + (bh ? GX : 0);
      for (const b of bl) { const c = cost([...pages[pages.length - 1], ...b]) + (pages.length === 1 ? bh + (bh ? GX : 0) : 0); if (c > cap && pages[pages.length - 1].length) pages.push([...b]); else pages[pages.length - 1].push(...b); if (cost(b) > cap) return null; }
      return pages;
    }
    let best = null;
    for (const fg of figs) for (let fz = fsMax; fz >= fsMin - 1e-9; fz -= 0.1) {
      const M = measure(fz, fg); let P = paginate(M, H); if (!P || P.length !== N) { if (P && P.length < N) break; continue; }
      let lo = H * 0.5, hi = H; for (let k = 0; k < 18; k++) { const c = (lo + hi) / 2, q = paginate(M, c); if (q && q.length === N) hi = c; else lo = c; } P = paginate(M, hi);
      const fill = P.map((l, k) => (cost(l) + (k ? 0 : M.bh + (M.bh ? GX : 0))) / H), sc = Math.min(...fill) * 3 + fz * 0.12;
      if (!best || sc > best.sc) best = { sc, fz: +fz.toFixed(1), fg, P, fill, M }; break;
    }
    if (!best) { const o = []; for (const fz of [fsMin, fsMax]) { const q = paginate(measure(fz, figs[0]), H); o.push([fz, q && q.length]); } return { err: o }; }
    measure(best.fz, best.fg); const src = m.cloneNode(true); m.remove();
    best.P.forEach((l, k) => {
      const pg = document.createElement('div'); pg.className = 'pg'; if (k === 0 && banner) { const b = src.querySelector('#bn'); pg.appendChild(b); }
      if (frame) pg.insertAdjacentHTML('afterbegin', frame);
      const left = H - best.fill[k] * H; let ng = 0, nx = k === 0 && banner ? 1 : 0; l.forEach((a, x) => { if (x) { if (l[x - 1].i === a.i) ng++; else nx++; } });
      const w = 2, unit = left / Math.max(1, ng + w * nx), gA = Math.min(unit, 26), gXx = Math.max(0, (left - gA * ng) / Math.max(1, nx));
      let sec = null, last = -1;
      l.forEach((a, x) => {
        if (a.i !== last) { const all = groups[a.i].atoms.length; sec = document.createElement('section'); const end = l.filter(q => q.i === a.i).pop().j; sec.className = groups[a.i].cls + (a.j === 0 ? ' first' : ' cont') + (end === all - 1 ? ' last' : ' more'); sec.style.marginTop = (x || (k === 0 && banner) ? GX + (nx ? gXx : 0) : 0) + 'px'; pg.appendChild(sec); last = a.i; }
        const e = src.querySelector(`.at[data-i="${a.i}"][data-j="${a.j}"]`); if (x && l[x - 1].i === a.i) e.style.marginTop = a.g + gA + 'px'; sec.appendChild(e);
      });
      pg.insertAdjacentHTML('beforeend', `<div class="ft"><span>${footer[0]}</span><span>${footer[1]} • Page ${k + 1}/${N}</span></div>`); document.body.appendChild(pg);
    });
    const over = [...document.querySelectorAll('.pg')].map((q, k) => { const ls = [...q.children].filter(e => e.tagName === 'SECTION').pop().getBoundingClientRect().bottom - q.getBoundingClientRect().top; const wide = [...q.querySelectorAll('.at')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.slice(0, 50)); return [+(ls / MM).toFixed(0), ...wide]; });
    return { fs: best.fz, fig: best.fg, fill: best.fill.map(x => +x.toFixed(2)), bas: over };
  }, { groups: spec.groups, banner: spec.banner || '', footer: spec.footer, N: spec.N, pad: [pt, pr, pb, pl], fsMax: spec.fsMax || 11.6, fsMin: spec.fsMin || 9.4, frame: spec.frame || '', figs: spec.figs || [1.15, 1, 0.88] });
  console.log(path.basename(out), JSON.stringify(res)); if (!res.err) await p.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await p.close(); return !res.err;
}
module.exports = { build, chromium };
