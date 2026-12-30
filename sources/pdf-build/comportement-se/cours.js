const { build, chromium } = require('./engine'), { tx } = require('./lib'), F = require('./figs'), D = require('./cours_content'), { TITRE } = require('./series');
const r = String.raw; const FT = 'Physique-Chimie • Prof Kamal Boukentar';
const big = `<svg viewBox="0 0 120 100" width="38mm" height="31mm"><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8V86H112"/><path d="M18 22L100 66" stroke="#fde047" stroke-width="4"/><path d="M18 64L100 26" stroke="#fff" stroke-width="4"/><circle cx="64" cy="43" r="6" fill="#fde047"/><path d="M64 50V85M57 44H19" stroke-dasharray="5 6" stroke-width="2"/><path d="M13 13l5-6 5 6M107 81l6 5-6 5"/></g></svg>`;
const tab = t => `<table class="tb">${t.map((q, i) => `<tr>${q.map((c, j) => i && j ? `<td>${tx(c)}</td>` : `<th>${tx(c)}</th>`).join('')}</tr>`).join('')}</table>`;
function atoms(b, v) {
  const box = (c, l, t, x) => [{ h: `<div class="bo ${c}"><span class="tg">${l}</span><div><b class="ti">${tx(t)}</b> ${tx(x)}</div></div>` }];
  if (b.sub) return [{ h: `<h3>${b.sub}</h3>`, keep: true }];
  if (b.p) return [{ h: `<p>${tx(b.p)}</p>`, keep: /:$/.test(b.p) }];
  if (b.fig) return [{ h: `<figure class="fig" style="width:calc(${b.w}mm * var(--fig))">${b.fig}<figcaption>${b.cap}</figcaption></figure>` }];
  if (b.def) return box('df', 'Définition', b.def + ' —', b.x); if (b.prop) return box('pr', 'Propriété', b.prop + ' —', b.x);
  if (b.ex) return box('xm', 'Exemple', '', b.ex); if (b.warn) return box('wa', 'Attention', '', b.warn);
  if (b.list) return [{ h: `<ul>${b.list.map(x => `<li>${tx(x)}</li>`).join('')}</ul>` }];
  if (b.tab) return [{ h: tab(b.tab) }]; if (b.html) return [{ h: b.html.replace(/>(\$.*\$)</, (_, m) => '>' + tx(m) + '<') }];
  if (b.exr) return [{ h: `<div class="xr"><div class="xt">Exemple résolu : ${b.exr}</div><div class="xb"><p><b>Énoncé.</b> ${tx(b.q)}</p>${b.s.map(x => `<p class="sl">${tx(x)}</p>`).join('')}</div></div>` }];
}
const base = (A, B, dk) => `body{--lh:1.5}p{margin:0}h3{margin:0;font-size:1.12em;color:${B}}ul{margin:0;padding-left:5mm}li+li{margin-top:1.4mm}
.tb{border-collapse:collapse;margin:0 auto;font-size:.93em;width:100%}.tb th,.tb td{border:1px solid ${A}55;padding:1mm 1.8mm;text-align:center}.tb th{background:${A}1c;color:${dk}}.tb tr:first-child th{background:${A};color:#fff}
.bo{display:flex;gap:2.6mm;align-items:flex-start;border-radius:2.4mm;padding:1.6mm 2.8mm}.tg{font-weight:750;font-size:.78em;color:#fff;border-radius:1.4mm;padding:.4mm 2mm;white-space:nowrap;margin-top:.5mm}
.xr{border:1.2px solid ${dk};border-radius:2.6mm;overflow:hidden}.xt{background:${dk};color:#fff;font-weight:700;padding:.8mm 3mm}.xb{padding:1.4mm 3mm}.xb p+p{margin-top:1.2mm}.sl{border-left:.8mm solid ${B};padding-left:2.6mm}
.bx{border:1.4px solid ${B};border-radius:1.6mm;padding:.2mm 1.4mm;background:#fff}.eq{text-align:center;border:1.4px dashed ${A};border-radius:2.4mm;padding:1.6mm;font-size:1.08em;background:${A}0d}
.nw,.bx{white-space:nowrap}.katex .base{padding:.12em 0}`;
const bil = `<div class="bl">${D.bilan.map(([a, b]) => `<div><small>${tx(a)}</small>${tx(b)}</div>`).join('')}</div>`, met = `<div class="mt"><b>Méthode : étudier un circuit</b><ol>${D.meth.map(x => `<li>${tx(x)}</li>`).join('')}</ol></div>`;
const fl = `<div class="fl"><b>Questions flash</b><ol>${D.flash.map(x => `<li>${tx(x)}</li>`).join('')}</ol><p class="rp">Réponses : ${D.flashR.map((x, i) => `<b>${i + 1}.</b> ${tx(x)}`).join(' &nbsp; ')}</p></div>`;
const extra = A => `.bl{display:grid;grid-template-columns:repeat(4,1fr);gap:2mm}.bl div{border:1.4px solid ${A};border-radius:2.4mm;text-align:center;padding:1.4mm;background:${A}10}.bl small{display:block;color:#475569;font-size:.78em}.mt ol,.fl ol{margin:.8mm 0 0;padding-left:6mm}`;
const secs = (h, v, cls) => D.sec.map((s, i) => ({ cls, atoms: [{ h: h(i + 1, s.t), keep: true }, ...s.b.flatMap(b => atoms(b, v))] }));
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const illus = () => { const A = '#0f766e', B = '#b45309', dk = '#134e4a'; return { N: +(process.argv[3] || 6), footer: [FT, 'Cours • Leçon 6 • version illustrée'], fsMax: 11.6, fsMin: 9, figs: [1.25, 1.12, 1, .9, .8],
  banner: `<header class="hc"><div>${big}</div><div><span>Physique • Leçon 6 • 1ère Bac Sciences Expérimentales</span><h1>${TITRE}</h1><em>Prof. Kamal Boukentar — 2026/2027</em></div></header>`,
  groups: [{ cls: 'si', sep: 9, atoms: [{ h: `<div class="s2"><div><b>Situation</b><p>${tx(D.intro.sit)}</p></div><div><b>Objectifs</b><ul>${D.intro.obj.map(x => `<li>${tx(x)}</li>`).join('')}</ul></div></div>` }] },
    ...secs((i, t) => `<h2><i>${i}</i>${t}</h2>`, 1, 'se'), { cls: 'se', atoms: [{ h: `<h2><i>★</i>À retenir</h2>`, keep: true }, { h: bil }, { h: met }, { h: fl }] }],
  css: base(A, B, dk) + extra(A) + `
  .hc{display:flex;gap:4mm;align-items:center;color:#fff;border-radius:5mm;padding:4mm 7mm;background:linear-gradient(115deg,#a3e635 0,#0d9488 36%,#0f766e 66%,#042f2e)}.hc h1{font:800 14.6pt PP;margin:1.6mm 0;line-height:1.2;white-space:nowrap}.hc span{font-weight:650;font-size:10pt}.hc em{font-size:9.4pt;opacity:.95}
  .s2{display:grid;grid-template-columns:1.12fr 1fr;gap:3mm;font-size:.95em}.s2>div{border-radius:3mm;padding:2mm 3.4mm;background:#f0fdfa;border:1px solid #5eead4}.s2>div+div{background:#fffbeb;border-color:#fcd34d}.s2 b{color:${B}}.s2>div>b:first-child{font-size:1.1em;display:block}
  h2{margin:0;font-size:1.32em;color:${dk};border-bottom:.7mm solid ${A};padding-bottom:.8mm;display:flex;gap:2.6mm;align-items:center}h2 i{font:800 1em PP;background:linear-gradient(135deg,#14b8a6,#115e59);color:#fff;border-radius:2mm;min-width:8mm;height:8mm;display:flex;align-items:center;justify-content:center}h3{border-left:1.3mm solid ${B};padding-left:2.2mm}
  .df{background:#f0fdfa;border:1px solid #5eead4}.df .tg{background:${A}}.pr{background:#fffbeb;border:1px solid #fcd34d}.pr .tg{background:${B}}.xm{background:#f0fdf4;border:1px solid #86efac}.xm .tg{background:#15803d}.wa{background:#fefce8;border:1px solid #facc15}.wa .tg{background:#a16207}.ti{color:${dk}}
  .mt,.fl{background:#f0fdfa;border-radius:3mm;border:1px solid #5eead4;padding:2mm 4mm}.mt>b,.fl>b{color:${B}}.fl{background:#fffbeb;border-color:#fcd34d}.rp{font-size:.86em;color:#475569;margin:1mm 0 0}` }; };
const cahier = () => { const A = '#1e40af', B = '#c2410c', dk = '#172554'; const rap = [[r`Récepteur`, r`Il reçoit $\P=U_{AB}\,I$ ; $U_{AB}$ et $I$ ont des sens contraires.`], [r`Générateur`, r`Il fournit $\P=U_{PN}\,I$ ; $U_{PN}$ et $I$ ont le même sens.`], [r`Loi de Joule`, r`Conducteur ohmique : $\P_J=R\,I^2$ et $W_J=R\,I^2\,\Delta t$.`], [r`Associations`, r`Série : $R_{eq}=R_1+R_2$. Dérivation : $\dfrac1{R_{eq}}=\dfrac1{R_1}+\dfrac1{R_2}$.`]];
  return { N: +(process.argv[3] || 6), footer: [FT, 'Cours • Leçon 6 • version cahier'], pad: [10, 11, 13.5, 19], fsMax: 12, fsMin: 9, figs: [1.2, 1.08, .98, .88, .78], frame: `<div style="position:absolute;left:14mm;top:0;bottom:0;border-left:.5mm solid #f8717188"></div>` + [40, 110, 180, 250].map(y => `<div style="position:absolute;left:4.6mm;top:${y}mm;width:5mm;height:5mm;border-radius:50%;background:#e2e8f0;box-shadow:inset .4mm .5mm .8mm #94a3b8"></div>`).join(''),
  banner: `<header class="hk"><small>1ère Bac SE — Physique — Leçon 6</small><h1>${TITRE}</h1><small>Prof. Kamal Boukentar • 2026/2027</small></header>`,
  groups: [{ cls: 'se', sep: 9, atoms: [{ h: `<h2><i>✎</i><span>Rappels</span></h2>`, keep: true }, { h: `<div class="ra">${rap.map(([a, b]) => `<div><b>${a}</b><br>${tx(b)}</div>`).join('')}</div>` }] },
    { cls: 'se', atoms: [{ h: `<div class="ac"><b>Activité : la tension qui disparaît</b><p>${tx(D.intro.sit)}</p><p><b>1.</b> Pourquoi le voltmètre indique-t-il deux valeurs différentes ? <b>2.</b> Quel phénomène chauffe la pile ? <b>3.</b> Quelles énergies le moteur produit-il ? Comment comparer l'énergie utile à l'énergie de la pile ? <i>(Réponses dans les parties I, II et III.)</i></p></div>` }] },
    ...secs((i, t) => `<h2><i>${roman[i - 1]}</i><span>${t}</span></h2>`, 2, 'se'), { cls: 'se', atoms: [{ h: met }, { h: fl }] }],
  css: base(A, B, dk) + extra(A) + `
  .hk{text-align:center;border-bottom:.9mm double ${A};padding-bottom:2mm}.hk h1{font:800 20pt PP;color:${A};margin:.6mm 0;line-height:1.2}.hk small{font-size:9.6pt;color:#475569;font-weight:600}
  h2{margin:0;font-size:1.3em;color:${B};display:flex;gap:2.4mm}h2 i{font-style:normal;color:${A};font-weight:800}h2 span{border-bottom:.6mm solid ${B};}h3{color:${A};text-decoration:underline;text-decoration-thickness:.4mm;text-underline-offset:1mm}
  .bo{border-radius:0;border-left:1.3mm solid;padding:1.2mm 3mm;display:block}.bo .tg{display:inline-block;margin-right:2mm}.bo>div{display:inline}.df{border-color:${A};background:#eff6ff}.df .tg{background:${A}}.pr{border:1.4px solid ${B};background:#fff}.pr .tg{background:${B}}.xm{border-color:#64748b;background:#f8fafc}.xm .tg{background:#475569}.wa{border-color:#ca8a04;background:#fefce8}.wa .tg{background:#a16207}.ti{color:${dk}}
  .ra{display:grid;grid-template-columns:1fr 1fr;gap:2mm}.ra div{border:1px solid ${A}66;padding:1.2mm 2.6mm}.ra b{color:${A}}.ac{border:1.6px dashed ${B};padding:2mm 3.4mm;background:#fffaf5}.ac>b{color:${B};font-size:1.08em}.ac p{margin-top:1mm}
  .mt,.fl{border:1.4px solid ${A};padding:1.6mm 3.4mm}.mt>b,.fl>b{color:${B}}.fl{margin-top:0}.rp{font-size:.86em;color:#475569;margin-top:1mm;border-top:1px dashed #94a3b8;padding-top:.8mm}` }; };
(async () => { const b = await chromium.launch(); const w = process.argv[2] || '12'; if (w.includes('1')) await build(illus(), 'out/cours-1.pdf', b); if (w.includes('2')) await build(cahier(), 'out/cours-2.pdf', b); await b.close(); })();
