const { F, r } = require('../h'); const { pol, et } = require('./figs_se');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const C = [
 ['#0e7490', 'Solide ionique', r`Neutre : $\ce{X_pY_q}$ avec [[$p\cdot a=q\cdot b$]]|$\ce{Fe^3+}$ et $\ce{SO4^2-}$ : $\ce{Fe2(SO4)3}$`],
 ['#c2410c', 'Molécule polaire', r`Centres des charges différents|Polaires : $\ce{H2O}$, $\ce{HCl}$, $\ce{NH3}$|Non polaires : $\ce{CO2}$, $\ce{CH4}$, $\ce{I2}$`],
 ['#1d4ed8', 'Dissolution', r`Dissociation, solvatation, dispersion|Dans l'eau, force entre ions divisée par $80$`],
 ['#7e22ce', 'Deux concentrations', r`Apportée : [[$C=\dfrac{m}{M\cdot V}$]]|Effectives : [[$[\ce{X}]=p\,C$]] ; [[$[\ce{Y}]=q\,C$]]`],
 ['#be123c', 'Neutralité', r`Charges $+$ $=$ charges $-$|$\ce{MgCl2}$ et $\ce{KCl}$ :|[[$2[\ce{Mg^2+}]+[\ce{K+}]=[\ce{Cl-}]$]]`],
 ['#15803d', 'Solution commerciale', r`[[$C=\dfrac{10\,p\,d}{M}$]]|$p$ : pourcentage ; $d$ : densité`],
 ['#0369a1', 'Dilution', r`[[$C_0V_0=C_1V_1$]] ; $F=\dfrac{V_1}{V_0}$|Deux dilutions : $F=F_1\times F_2$`],
 ['#a16207', 'Mélange', r`[[$[\ce{X}]=\dfrac{n_1+n_2}{V_1+V_2}$]]|On ajoute les quantités de matière`]];
const FO = [[r`$p\cdot a=q\cdot b$`, 'formule du solide'], [r`$C=\dfrac{m}{M\cdot V}$`, 'soluté apporté'], [r`$[\ce{X}]=\dfrac{n(\ce{X})}{V}$`, 'ion présent'], [r`$[\ce{X}]=p\,C$`, 'cation'], [r`$[\ce{Y}]=q\,C$`, 'anion'], [r`$C=\dfrac{10\,p\,d}{M}$`, 'solution commerciale'], [r`$m=C\cdot V\cdot M$`, 'masse à peser'], [r`$C_0V_0=C_1V_1$`, 'dilution'], [r`$[\ce{X}]=\dfrac{n_1+n_2}{V_1+V_2}$`, 'mélange']];
const map = [['#0e7490', 'Solide ionique', 'neutre, ions rangés'], ['#c2410c', 'Polarité', 'eau : solvant polaire'], ['#1d4ed8', 'Dissolution', 'trois étapes'], ['#7e22ce', 'Concentrations', 'C et [X]'], ['#be123c', 'Neutralité', 'trouver un ion manquant'], ['#15803d', 'Au laboratoire', 'dissoudre, diluer, mélanger']];
const blocs = [
 ['Deux schémas à savoir refaire', `<div style="width:78%;margin:0 auto"><figure class="fig">${pol}<figcaption>Polarité : liaisons et forme de la molécule</figcaption></figure><figure class="fig">${et}<figcaption>Les trois étapes de la dissolution</figcaption></figure></div>`],
 ['Du soluté aux ions', T([['Soluté apporté', 'Cation', 'Anion', 'Neutralité'], [r`$\ce{NaCl}$`, r`$C$`, r`$C$`, r`$C=C$`], [r`$\ce{MgCl2}$`, r`$C$`, r`$2C$`, r`$2\times C=2C$`], [r`$\ce{K3PO4}$`, r`$3C$`, r`$C$`, r`$3C=3\times C$`], [r`$\ce{Fe2(SO4)3}$`, r`$2C$`, r`$3C$`, r`$3\times2C=2\times3C$`]])],
 ['Quelle droite tracer ?', T([['On cherche', 'On trace', 'Pente'], [r`la formule $\ce{X_pY_q}$`, r`$[\ce{Y}]$ en fonction de $[\ce{X}]$`, r`$\dfrac{q}{p}$`], [r`la masse molaire du soluté`, r`$m$ en fonction de $C$`, r`$M\cdot V$`], [r`la solubilité`, r`$[\ce{X}]$ en fonction de $m$`, 'droite, puis palier']])]];
const EX = [r`$\ce{K3PO4}$ : $10,6\g$ dans $250\mL$ : $C=\dfrac{10,6}{212\times0,250}$ ⇒ [[$0,200\molL$ ; $[\ce{K+}]=0,600\molL$]]`, r`Déboucheur à $20\,\%$, $d=1,20$ : $C=\dfrac{10\times20\times1,20}{40}$ ⇒ [[$6,0\molL$]]`, r`$[\ce{Fe^2+}]=0,15$ et $[\ce{K+}]=0,10$ : $2\times0,15+0,10$ ⇒ [[$[\ce{Cl-}]=0,40\molL$]]`, r`Facteur $200$ : $10\times20$ ⇒ [[deux dilutions successives]]`, r`$100\mL$ à $0,10$ et $50\mL$ à $0,40\molL$ : $\dfrac{10+20}{150}$ ⇒ [[$0,20\molL$]]`];
const pieges = [r`Ajouter les concentrations au lieu des quantités.`, r`Oublier l'eau du cristal dans $M$.`, r`Écrire la neutralité sans multiplier par les charges.`, r`Prendre le volume d'eau versée au lieu du volume de la solution.`, r`Croire qu'une molécule à liaisons polarisées est toujours polaire.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Solutions', 'ioniques'], A: '#0e7490', B: '#c2410c', col: { d: '#164e63', s: '#ecfeff', t: '#cffafe', l: '#67e8f9' } };
