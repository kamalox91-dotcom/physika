const fs = require('fs'); const { tx: tx0 } = require('./build_ei'); const S = require('./svglib'); const F = require('./ei_figs');
function tx(s) { s = s.replace(/\[\[([\s\S]*?)\]\]/g, (_, a) => '\u0001' + a + '\u0002').replace(/\*\*([\s\S]*?)\*\*/g, (_, a) => '\u0003' + a + '\u0004'); return tx0(s).replace(/\u0001/g, '<span class="bx">').replace(/\u0002/g, '</span>').replace(/\u0003/g, '<b>').replace(/\u0004/g, '</b>'); }
const r = String.raw;
const CARDS = [
  { c: '#fde68a', b: '#d97706', t: '1  Température', body: r`Agitation thermique des molécules. $T(\K)=\theta(^\circ\mathrm C)+273$. Zéro absolu : $0\,\K=-273^\circ\mathrm C$. $\Delta T=\Delta\theta$.` },
  { c: '#bfdbfe', b: '#2563eb', t: '2  Pression', body: r`$P=\dfrac FS$ ; force pressante ⟂ paroi. $1\,\mathrm{bar}=10^5\,\Pa$ ; $1\,\mathrm{cm}^2=10^{-4}\,\m^2$ ; $1\,\mathrm L=10^{-3}\,\m^3$.` },
  { c: '#bbf7d0', b: '#16a34a', t: '3  Gaz parfait', body: r`[[$PV=nRT$]] ($R=8{,}31$). Boyle : $PV=\text{cte}$ ($T$ cste). $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$. $V_m=\dfrac{RT}{P}$.` },
  { c: '#fecaca', b: '#dc2626', t: '4  Travail de pression', body: r`[[$W=-P\Delta V$]] ($P$ cste). Compression : $W>0$ (reçu). Détente : $W<0$ (cédé). Isochore : $W=0$.` },
  { c: '#e9d5ff', b: '#9333ea', t: '5  Clapeyron', body: r`$P=f(V)$. $|W|=$ **aire** sous la courbe. Isobare : horizontale ; isochore : verticale ; isotherme : hyperbole. Cycle : aire intérieure.` },
  { c: '#fed7aa', b: '#ea580c', t: '6  Énergie interne', body: r`$U$ = énergie microscopique. Gaz parfait : $U(T)$. $\Delta U=C\Delta T$. **Fonction d'état** : $\Delta U$ indépendante du chemin.` },
  { c: '#a5f3fc', b: '#0891b2', t: '7  Premier principe', body: r`[[$\Delta U=W+Q$]]. Reçu $+$, cédé $-$. Isochore : $\Delta U=Q$. Isotherme : $\Delta U=0$, $W=-Q$. Adiabatique : $Q=0$, $\Delta U=W$.` },
  { c: '#fbcfe8', b: '#db2777', t: '8  Travail → chaleur', body: r`Frottements, marteau, Joule : l'énergie mécanique devient énergie interne. $\Delta U=-\Delta E_m$ ; Joule : $\Delta U=Nmgh=C\Delta T$.` }];
const EXC = ["$27^\\circ\\mathrm C\\to300\\,\\K$", "$300\\,\\N$ sur $60\\,\\mathrm{cm}^2$ : $5{,}0\\times10^4\\,\\Pa$", "$0{,}50\\,\\mol$, $12\\,\\mathrm L$, $300\\,\\K$ : $1{,}04\\times10^5\\,\\Pa$", "$2{,}0\\,\\mathrm{bar}$, de $3$ \u00e0 $5\\,\\mathrm L$ : $W=-400\\,\\J$", "isobare $3\\to5\\,\\mathrm L$ \u00e0 $2\\,\\mathrm{bar}$ : aire $400\\,\\J$", "cuivre $C=77\\,\\JK$, $+20\\,\\K$ : $\\Delta U\\approx1{,}5\\times10^3\\,\\J$", "$W=+120\\,\\J$, $Q=-45\\,\\J$ : $\\Delta U=+75\\,\\J$", "palet $2{,}0\\,\\kg$ \u00e0 $3{,}0\\,\\ms$ arr\u00eat\u00e9 : $\\Delta U=9{,}0\\,\\J$"];
function resume1(o) {
  const cards = CARDS.map((c, i) => `<div class="cd" style="background:${c.c};border-color:${c.b}"><div class="ct" style="color:${c.b}">${c.t}</div>${tx(c.body)}<div class="ex"><b>Ex :</b> ${tx(EXC[i])}</div></div>`).join('');
  
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-400-normal.woff2);font-weight:400}
@font-face{font-family:CR;src:url(node_modules/@fontsource/comic-relief/files/comic-relief-latin-700-normal.woff2);font-weight:700}
@page{size:A4;margin:0}*{box-sizing:border-box}html{background:#fff7c2}body{margin:0;padding:11mm 12mm 14mm;font-family:CR,sans-serif;color:#1f2937;font-size:${o.fs}pt;line-height:${o.lh};min-height:297mm;background:#fff7c2}
h1{margin:0 0 2mm;text-align:center;font-size:21pt;color:#b45309;text-decoration:underline wavy #f59e0b;text-underline-offset:5px}.sub{text-align:center;font-size:9pt;color:#6b7280;margin-bottom:${o.gap}mm}
.g{display:grid;grid-template-columns:1fr 1fr;gap:${o.gap}mm}.cd{border:2.4px solid;border-radius:12px;padding:6px 10px;box-shadow:2px 3px 0 rgba(0,0,0,.12)}.ct{font-weight:700;font-size:${(o.fs * 1.18).toFixed(1)}pt;margin-bottom:2px}
.ex{margin-top:3px;border-top:1.6px dashed rgba(0,0,0,.35);padding-top:3px}.bx{border:1.6px solid #ea580c;border-radius:7px;padding:0 4px}.katex{font-size:1.05em}.ft{position:absolute;bottom:6mm;left:12mm;right:12mm;display:flex;justify-content:space-between;font-family:Inter,sans-serif;font-size:6.5px;color:#555}
</style></head><body><h1>Travail et énergie interne</h1><div class="sub">Résumé manuscrit · Leçon 5 · 1ère Bac SM</div><div class="g">${cards}</div></body></html>`;
}
const FORM = [
  [r`$T(\K)=\theta(^\circ\mathrm C)+273$`, 'Échelle absolue'], [r`$P=\dfrac FS$`, 'Pression, force pressante'], [r`$PV=nRT$`, 'Gaz parfait'],
  [r`$\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$`, 'Entre deux états ($n$ cste)'], [r`$W=-P\,\Delta V$`, 'Travail ($P$ constante)'], [r`$\Delta U=C\,\Delta T$`, 'Énergie interne'],
  [r`$\Delta U=W+Q$`, 'Premier principe'], [r`$\Delta U=0\Rightarrow W=-Q$`, 'Isotherme (gaz parfait)'], [r`$Q=0\Rightarrow\Delta U=W$`, 'Adiabatique']];
const EXS = [
  [r`$300\,\N$ sur $60\,\mathrm{cm}^2$`, r`$P=\dfrac{300}{60\times10^{-4}}=5{,}0\times10^4\,\Pa$`],
  [r`$n=0{,}50\,\mol$, $12\,\mathrm L$, $300\,\K$`, r`$P=\dfrac{nRT}V\approx1{,}04\times10^5\,\Pa$`],
  [r`Détente à $2{,}0\,\mathrm{bar}$ de $3$ à $5\,\mathrm L$`, r`$W=-2{,}0\times10^5\times2{,}0\times10^{-3}=-400\,\J$`],
  [r`$W=+120\,\J$, $Q=-45\,\J$`, r`$\Delta U=+75\,\J$ : $T$ augmente`],
  [r`Compression isotherme, $W=+660\,\J$`, r`$\Delta U=0$ ; $Q=-660\,\J$ (cédé)`],
  [r`Palet $2{,}0\,\kg$ à $3{,}0\,\ms$ arrêté ; $C=4{,}5\,\JK$`, r`$\Delta U=\tfrac12mv^2=9{,}0\,\J$ ; $\Delta T=2{,}0\,\K$`]];
function mm() {
  const { SVG, T, L, R } = S;
  const nodes = [['Gaz parfait', 'PV = nRT', 20, 8, '#2563eb'], ['Travail des forces de pression', 'W = −PΔV', 310, 8, '#dc2626'], ['Énergie interne', 'ΔU = CΔT', 20, 100, '#ea580c'], ['Premier principe', 'ΔU = W + Q', 310, 100, '#16a34a']];
  let s = '';
  for (const n of nodes) s += L(220, 80, n[2] < 100 ? n[2] + 110 : n[2], n[3] + 19, { c: n[4], w: 2 });
  s += R(160, 62, 120, 38, { fill: '#0f766e', stroke: 'none', rx: 19 }) + T(220, 78, 'Travail et', { size: 9.5, color: '#fff', bold: true }) + T(220, 91, 'énergie interne', { size: 9.5, color: '#fff', bold: true });
  for (const n of nodes) s += R(n[2], n[3], 110, 40, { fill: '#fff', stroke: n[4], sw: 2, rx: 9 }) + T(n[2] + 55, n[3] + 16, n[0], { size: n[0].length > 20 ? 6.6 : 8.6, bold: true, color: n[4] }) + T(n[2] + 55, n[3] + 31, n[1], { size: 8.4 });
  s += T(220, 158, 'Transformations : isochore · isobare · isotherme · adiabatique', { size: 8, bold: true });
  s += T(220, 171, 'Frottements, Joule : énergie mécanique → énergie interne', { size: 8, color: '#6b7280' });
  return SVG(430, 178, s);
}
const TAB = rows => '<table class="tb">' + rows.map((rw, i) => '<tr>' + rw.map(c => (i ? '<td>' : '<th>') + tx(c) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>';
const CL = () => {
  const f = (curves, shade, pts) => F.clap({ vmax: 6, pmax: 4, vt: 1, pt: 1, curves, shade, points: pts, W: 200, H: 120 });
  return [
    ['Isobare : W = −P·ΔV (aire rectangle)', f([{ pts: [[1.5, 2.5], [4.5, 2.5]], arrow: true }], [{ pts: [[1.5, 0], [1.5, 2.5], [4.5, 2.5], [4.5, 0]] }], [{ n: 'A', v: 1.5, p: 2.5 }, { n: 'B', v: 4.5, p: 2.5 }])],
    ['Isochore : W = 0 (aucune aire)', f([{ pts: [[3, 0.8], [3, 3.2]], arrow: true }], [], [{ n: 'A', v: 3, p: 0.8 }, { n: 'B', v: 3, p: 3.2 }])],
    ['Isotherme : P·V = cte (hyperbole)', f([{ pts: F.iso(6, 1.6, 5), arrow: true }], [{ pts: [[1.6, 0], ...F.iso(6, 1.6, 5), [5, 0]] }], [{ n: 'A', v: 1.6, p: 3.75 }, { n: 'B', v: 5, p: 1.2 }])]
  ].map(x => `<div class="cl"><div class="cf">${x[1]}</div><div class="cc">${x[0]}</div></div>`).join('');
};
function resume2(o) {
  const f = FORM.map(x => `<div class="fm"><div class="fe">${tx(x[0])}</div><div class="fl">${x[1]}</div></div>`).join('');
  const ex = EXS.map((e, i) => `<div class="xr"><b>${i + 1}.</b> ${tx(e[0])} <span class="ar">→</span> ${tx(e[1])}</div>`).join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>
@page{size:A4;margin:10mm 11mm 15mm}*{box-sizing:border-box}html{font-family:Inter,sans-serif;color:#1f2937}body{margin:0;font-size:${o.fs}pt;line-height:${o.lh}}
.hd{background:linear-gradient(100deg,#064e3b,#0f766e);border-radius:14px;color:#fff;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;margin-bottom:${o.gap}mm}.hd h1{margin:0;font-size:17pt}.hd small{font-size:7pt;text-align:right}
h2{break-after:avoid;margin:0 0 2mm;color:#064e3b;font-size:${(o.fs * 1.2).toFixed(1)}pt;border-bottom:2px solid #f59e0b;display:inline-block;break-after:avoid}
.fg{display:grid;grid-template-columns:repeat(3,1fr);gap:${(o.gap * 0.6).toFixed(1)}mm;margin-bottom:${o.gap}mm}.fm{background:#ecfdf5;border:1.4px solid #10b981;border-radius:9px;text-align:center;padding:4px}.fe{font-size:${(o.fs * 1.15).toFixed(1)}pt}.fl{font-size:6.8pt;color:#047857;font-weight:700}
.mm{text-align:center;margin-bottom:${o.gap}mm}.mm svg{width:${(130 * o.fig).toFixed(0)}mm}
.xr{border-left:4px solid #f59e0b;background:#fffbeb;border-radius:0 7px 7px 0;padding:3px 9px;margin-bottom:${(o.gap * 0.5).toFixed(1)}mm}.ar{color:#f59e0b;font-weight:800}
.pg{display:grid;grid-template-columns:1fr 1fr;gap:${o.gap}mm;margin-bottom:${o.gap}mm}.pc{border-radius:10px;padding:6px 10px;border:1.5px solid}.pc ul{margin:2px 0 0;padding-left:14px}.pc li{margin-bottom:.8mm}
.pb{background:#fef2f2;border-color:#ef4444}.mt{background:#eff6ff;border-color:#3b82f6}.pc h3{margin:0;font-size:${(o.fs * 1.1).toFixed(1)}pt}
.tbw{break-inside:avoid}.cv{display:grid;grid-template-columns:1fr 1.4fr;gap:3mm;align-items:center;margin-bottom:${o.gap}mm}.cvf svg{width:100%;height:auto}.cv .tb{margin:0}.cg{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-bottom:${o.gap}mm}.cl{border:1.3px solid #99f6e4;border-radius:9px;padding:3px;text-align:center}.cf svg{width:100%;height:auto}.cc{font-size:7pt;font-weight:700;color:#0f766e}.bx{border:1.3px solid #f59e0b;border-radius:6px;padding:0 4px}.katex{font-size:1.04em}table.tb{width:100%;border-collapse:collapse;margin-bottom:${o.gap}mm;font-size:${(o.fs * 0.95).toFixed(1)}pt}.tb th{background:#0f766e;color:#fff;padding:2px 5px}.tb td{border:1px solid #cbd5e1;padding:2px 5px;text-align:center}
</style></head><body><div class="hd"><h1>Travail et énergie interne</h1><small>Résumé imprimé · Leçon 5<br>1ère Bac SM · Prof. Kamal Boukentar</small></div>
<h2>L'essentiel en 9 formules</h2><div class="fg">${f}</div>
<h2>Carte mentale</h2><div class="mm">${mm()}</div>
<h2>Diagramme de Clapeyron</h2><div class="cg">${CL()}</div><div class=\"tbw\"><h2>Transformations particulières</h2>${TAB([['Transformation', 'Condition', '$W$', '$Q$', '$\\Delta U$'], ['Isochore', '$V$ cste', '$0$', '$\\Delta U$', '$Q$'], ['Isobare', '$P$ cste', '$-P\\Delta V$', '$\\Delta U-W$', '$W+Q$'], ['Isotherme (gaz parfait)', '$T$ cste', '$-Q$', '$-W$', '$0$'], ['Adiabatique', '$Q=0$', '$\\Delta U$', '$0$', '$W$']])}</div><div class=\"tbw\"><h2>Conventions et unités</h2><div class=\"cv\"><div class=\"cvf\">${F.signes()}</div><div class=\"tbw\">${TAB([['Grandeur', 'Unité SI', 'Conversions'], [r`Pression $P$`, 'pascal (Pa)', r`$1\,\mathrm{bar}=10^5\,\mathrm{Pa}$`], [r`Volume $V$`, r`$\mathrm{m^3}$`, r`$1\,\mathrm L=10^{-3}\,\mathrm{m^3}$`], [r`Température $T$`, 'kelvin (K)', r`$T=\theta+273$`], [r`Énergie $U$, $W$, $Q$`, 'joule (J)', r`$1\,\mathrm{bar\cdot L}=100\,\mathrm J$`]])}</div></div></div><h2>6 exemples résolus</h2>${ex}
<div class="pg"><div class="pc pb"><h3>⚠ Pièges</h3><ul><li>${tx(r`Oublier de passer en **kelvin** ($T=\theta+273$).`)}</li><li>${tx(r`Garder $V$ en litre et $P$ en bar dans $PV=nRT$ avec $R=8{,}31$.`)}</li><li>${tx(r`Se tromper de signe : **reçu** $=+$, **cédé** $=-$.`)}</li><li>${tx(r`Confondre adiabatique ($Q=0$) et isotherme ($T$ cste).`)}</li><li>${tx(r`Croire que $\Delta U$ dépend du chemin (c'est $W$ et $Q$).`)}</li></ul></div>
<div class="pc mt"><h3>Méthode en 5 étapes</h3><ul><li>${tx(r`Identifier système et transformation.`)}</li><li>${tx(r`Convertir toutes les unités (SI, kelvin).`)}</li><li>${tx(r`Calculer $W$ (aire ou $-P\Delta V$).`)}</li><li>${tx(r`Calculer $\Delta U$ ($C\Delta T$ ou $0$).`)}</li><li>${tx(r`En déduire $Q=\Delta U-W$ et vérifier les signes.`)}</li></ul></div></div></body></html>`;
}
async function renderTo(htmlStr, name, footer, o, b, pad = '11mm') {
  const file = `${__dirname}/tmp_res_${name}.html`; fs.writeFileSync(file, htmlStr);
  const p = await b.newPage(); await p.goto('file://' + file); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: o.out, format: 'A4', printBackground: true, displayHeaderFooter: true, preferCSSPageSize: true, headerTemplate: '<div></div>',
    footerTemplate: `<div style="width:100%;font-family:Inter;font-size:6.5px;color:#555;padding:0 ${pad};display:flex;justify-content:space-between"><span>Physique-Chimie • Prof Kamal Boukentar</span><span>${footer} • Page <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>` });
  await p.close();
}
module.exports = { resume1, resume2, renderTo };
