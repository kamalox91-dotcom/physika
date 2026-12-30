const { F, r } = require('../h');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#c2410c', 'Courant et ions', r`Cations vers la borne $-$, anions vers la borne $+$|Pas d'ions, presque pas de courant`],
 ['#0e7490', 'Conductance', r`[[$G=\dfrac{I}{U}=\dfrac{1}{R}$]] en siemens|Tension alternative ; $\ce{A}$ en série`],
 ['#6d28d9', 'Les facteurs', r`$G$ augmente avec $S$, $C$ et la température|$G$ diminue quand $L$ augmente`],
 ['#be123c', 'Étalonnage', r`[[$G=a\cdot C$]] si $C\leq10^{-2}\molL$|Même cellule, même température`],
 ['#1d4ed8', 'Conductivité', r`[[$G=\sigma\cdot\dfrac{S}{L}=\sigma\cdot k$]]|$\sigma$ en $\Sm$ ; $k$ en m`],
 ['#15803d', 'Somme des ions', r`[[$\sigma=\sum\lambda_i[\ce{X_i}]$]]|$[\ce{X}]$ en $\molmc$`],
 ['#b45309', 'Convertir', r`$1\mmolL=1\molmc$|$1\mScm=0,1\Sm$`],
 ['#0369a1', 'Limites', r`Solution diluée, soluté seul et connu|Trop concentrée ? [[on dilue]]`]];
const FO = [[r`$G=\dfrac{I}{U}$`, 'conductance (S)'], [r`$R=\dfrac{1}{G}$`, 'résistance (ohm)'], [r`$G=a\cdot C$`, 'étalonnage, solution diluée'], [r`$k=\dfrac{S}{L}$`, 'constante de cellule (m)'], [r`$G=\sigma\cdot k$`, 'conductance et conductivité'], [r`$\sigma=\sum\lambda_i[\ce{X_i}]$`, 'somme sur tous les ions'], [r`$\sigma=(\lambda_{\ce{Na+}}+\lambda_{\ce{Cl-}})\,C$`, 'chlorure de sodium'], [r`$\sigma=(\lambda_{\ce{Ca^2+}}+2\lambda_{\ce{Cl-}})\,C$`, 'chlorure de calcium'], [r`$C_0=F\cdot C_1$`, 'après une dilution F fois']];
const map = [['#c2410c', 'Ions', 'porteurs de charge'], ['#0e7490', 'Conductance G', 'montage, loi d’Ohm'], ['#6d28d9', 'Facteurs', 'S, L, C, nature, température'], ['#be123c', 'Étalonnage', 'droite par l’origine'], ['#1d4ed8', 'Conductivité σ', 'propre à la solution'], ['#15803d', 'λ des ions', 'somme des contributions']];
const eta = F.gr({ xmax: 10, ymax: 1.6, xt: 2, yt: .4, mx: .4, my: .08, ydec: 1, xlab: 'C (mmol·L⁻¹)', ylab: 'G (mS)', se: [{ p: [[0, 0], [10, 1.264]] }, { p: [[2, .253], [4, .506], [6, .758], [8, 1.011], [10, 1.264]], x: 1, line: false }, { p: [[0, .82], [6.49, .82], [6.49, 0]], c: F.RED, dash: '4 3' }] });
const blocs = [
 ['Deux schémas à savoir refaire', fg(F.CELL(), 'Le montage de mesure', eta, 'Lire une concentration sur la courbe')],
 ['De la formule à la conductivité', T([['Soluté', 'Ions', 'Conductivité'], [r`$\ce{KCl}$`, r`$[\ce{K+}]=[\ce{Cl-}]=C$`, r`$\sigma=(\lambda_{\ce{K+}}+\lambda_{\ce{Cl-}})\,C$`], [r`$\ce{MgCl2}$`, r`$[\ce{Mg^2+}]=C$ ; $[\ce{Cl-}]=2C$`, r`$\sigma=(\lambda_{\ce{Mg^2+}}+2\lambda_{\ce{Cl-}})\,C$`], [r`$\ce{Na2SO4}$`, r`$[\ce{Na+}]=2C$ ; $[\ce{SO4^2-}]=C$`, r`$\sigma=(2\lambda_{\ce{Na+}}+\lambda_{\ce{SO4^2-}})\,C$`]])],
 ['Quel effet ?', T([['On augmente…', r`$S$`, r`$L$`, r`$C$`, 'la température'], [r`$G$`, 'augmente', 'diminue', 'augmente', 'augmente'], [r`$\sigma$`, 'ne change pas', 'ne change pas', 'augmente', 'augmente']])]];
const EX = [r`$U=1,50\V$ et $I=3,0\mA$ ⇒ [[$G=2,0\mS$]] et [[$R=500\Om$]]`, r`$S=1,5\cmq$, $L=1,0\cm$, $G=1,8\mS$ ⇒ [[$\sigma=0,12\Sm$]]`, r`$\ce{NaCl}$ à $5,0\mmolL$ : $\sigma=(5,01+7,63)\times10^{-3}\times5,0$ ⇒ [[$\approx0,063\Sm$]]`, r`$\ce{CaCl2}$ à $2,0\mmolL$ : $11,9\times2,0+7,63\times4,0$ ⇒ [[$\approx54\mSm$]]`, r`Sérum dilué 20 fois, $C_1=7,7\mmolL$ ⇒ [[$C_0=0,154\molL$]], soit $\approx9,0\gL$`];
const pieges = [r`Laisser $[\ce{X}]$ en $\molL$ dans $\sigma=\sum\lambda_i[\ce{X_i}]$.`, r`Confondre $G$ (avec la cellule) et $\sigma$ (sans la cellule).`, r`Oublier l'indice : $\ce{CaCl2}$ apporte deux ions chlorure.`, r`Convertir les $\cmq$ en $\mq$ avec $10^{-2}$ : il faut $10^{-4}$.`, r`Oublier de multiplier par le facteur de dilution.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['G et σ', 'conductimétrie'], A: '#c2410c', B: '#0e7490', col: { d: '#7c2d12', s: '#fff7ed', t: '#ffedd5', l: '#fdba74' } };
