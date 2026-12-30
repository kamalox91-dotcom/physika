const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $n=\dfrac{m}{M}=\dfrac{N}{\mathcal{N}_A}$ ; $\rho=\dfrac{m}{V}$ ; $d=\dfrac{\rho}{\rho_e}$ ; $\rho_e=1,00\gmL$ ; $\mathcal{N}_A=6,02\times10^{23}\,\mathrm{mol^{-1}}$. Masses molaires en $\gmol$ : H : 1 ; C : 12 ; O : 16 ; Na : 23 ; Cl : 35,5 ; Hg : 200,6.`;
X('Composition en masse', 1, r`Le carbonate de sodium a pour formule $\ce{Na2CO3}$.`,
  [r`Calculer sa masse molaire, puis le pourcentage en masse de chaque élément.`, r`Quelle masse de sodium contiennent $53,0\g$ de carbonate de sodium ?`],
  [r`$M=2\times23+12+3\times16$ ⇒ [[$106\gmol$]] ; Na : $\dfrac{46}{106}$ ⇒ [[$43,4\,\%$]] ; C : [[$11,3\,\%$]] ; O : [[$45,3\,\%$]]`, r`$53,0\times\dfrac{46}{106}$ ⇒ [[$23,0\g$]]`],
  ["Pourcentage : masse de l'élément dans une mole, divisée par M.", "Vérifie que la somme fait 100 %.", 'pct']);
X("Le plus d'atomes d'hydrogène", 2, r`On dispose de trois échantillons : A, $730\mg$ de chlorure d'hydrogène $\ce{HCl}$ ; B, $1,0\times10^{-2}\mol$ de glucose $\ce{C6H12O6}$ ; C, $1,0\mL$ d'eau.`,
  [r`Calculer la quantité de matière d'atomes H dans chaque échantillon.`, r`Lequel contient le plus d'atomes d'hydrogène ? Calculer ce nombre d'atomes.`],
  [r`A : $\dfrac{0,730}{36,5}$ ⇒ [[$0,020\mol$]] ; B : $12\times0,010$ ⇒ [[$0,12\mol$]] ; C : $2\times\dfrac{1,0}{18}$ ⇒ [[$0,11\mol$]]`, r`[[Le glucose]] ; $N=0,12\times6,02\times10^{23}$ ⇒ [[$\approx7,2\times10^{22}$ atomes]]`],
  ["Multiplie n par le nombre d'atomes H de la formule.", "N = n·N_{A}.", 'mole'], { w: 88, fig: F.SC(300, 78, F.ERL(50, 56, 1, 0, 'none') + F.CT(50, 44, 'HCl', { size: 9, bold: true }) + F.CT(50, 72, 'A : 730 mg', { size: 9.4 }) + F.PL([[126, 56], [150, 34], [174, 56]], { close: true, fill: '#f8fafc', w: 1.2 }) + F.CT(150, 72, 'B : 0,010 mol', { size: 9.4 }) + F.EPR(238, 56, 50, 5, 1, F.W1, { w: 20 }) + F.CT(248, 72, 'C : 1,0 mL', { size: 9.4 })) });
X("Une goutte d'eau", 1, r`Une goutte d'eau a un volume de $0,050\mL$. La Terre compte environ $8,0\times10^9$ habitants.`,
  [r`Calculer le nombre de molécules dans cette goutte, puis la masse d'une molécule d'eau.`, r`On partage ces molécules entre tous les habitants. Combien chacun en reçoit-il ?`],
  [r`$n=\dfrac{0,050}{18}=2,8\times10^{-3}\mol$ ⇒ [[$N\approx1,7\times10^{21}$]] ; $\dfrac{18}{6,02\times10^{23}}$ ⇒ [[$\approx3,0\times10^{-23}\g$]]`, r`$\dfrac{1,7\times10^{21}}{8,0\times10^9}$ ⇒ [[$\approx2,1\times10^{11}$ molécules]]`],
  ["Volume, puis masse, puis moles.", "Une molécule : {{M|N_{A}}}.", 'mole']);
X('Un comprimé effervescent', 2, r`Un comprimé contient trois espèces actives, dont la masse est donnée dans le tableau.`,
  [r`Calculer la quantité de matière de chaque espèce.`, r`Calculer la masse de sodium dans le comprimé. Ce médicament convient-il à un régime sans sel ?`],
  [r`$\dfrac{0,324}{180}$ ⇒ [[$1,80\mmol$]] ; $\dfrac{1,625}{84}$ ⇒ [[$19,3\mmol$]] ; $\dfrac{0,965}{192}$ ⇒ [[$5,03\mmol$]]`, r`$m=19,3\times10^{-3}\times23$ ⇒ [[$\approx445\mg$]] ; [[non]], il apporte beaucoup de sodium.`],
  ["Calcule d'abord les trois masses molaires.", "Une mole de NaHCO_{3} contient une mole de sodium.", 'mole'], { table: [['Espèce', "acide acétylsalicylique", "hydrogénocarbonate de sodium", 'acide citrique'], ['Formule', r`$\ce{C9H8O4}$`, r`$\ce{NaHCO3}$`, r`$\ce{C6H8O7}$`], ['Masse (mg)', '324', '1625', '965']] });
X("Du volume à la quantité de matière", 2, r`Un liquide pur a une densité $d$ et une masse molaire $M$. On prélève un volume $V$.`,
  [r`Démontrer que $n=\dfrac{d\cdot\rho_e\cdot V}{M}$.`, r`L'éther a pour formule $\ce{C4H10O}$ et pour densité $0,71$. Quel volume contient $0,200\mol$ ?`],
  [r`$n=\dfrac{m}{M}$, $m=\rho V$ et $\rho=d\cdot\rho_e$ ⇒ [[$n=\dfrac{d\cdot\rho_e\cdot V}{M}$]]`, r`$V=\dfrac{n\cdot M}{d\cdot\rho_e}=\dfrac{0,200\times74}{0,71}$ ⇒ [[$\approx20,8\mL$]]`],
  ["Remplace m, puis ρ.", "Isole V avant de calculer.", 'liq']);
X('Le mercure liquide', 2, r`Le mercure est liquide à $20\dC$ ; sa masse volumique est $13,6\gcm$.`,
  [r`Établir l'expression du volume d'une mole de mercure et le calculer.`, r`À $20\dC$, une mole de gaz occupe $24,0\L$. Calculer le rapport de ces deux volumes et l'expliquer.`],
  [r`$V=\dfrac{M}{\rho}=\dfrac{200,6}{13,6}$ ⇒ [[$\approx14,8\cmc$]]`, r`$\dfrac{24\,000}{14,8}$ ⇒ [[$\approx1,6\times10^3$]] : dans un gaz, les particules sont [[très éloignées]].`],
  ["Pour une mole, m = M.", "Mets les deux volumes dans la même unité.", 'liq'], { w: 86, fig: F.SC(280, 72, F.BEC(30, 60, 42, 40, .4, '#cbd5e1', { ng: 1 }) + F.CT(51, 71, 'liquide', { size: 9 }) + [[40, 54], [47, 54], [54, 54], [61, 54], [43.5, 49], [50.5, 49], [57.5, 49]].map(([x, y]) => F.C(x, y, 2.9, { fill: '#64748b' })).join('') + F.R(170, 8, 76, 52, { fill: '#f8fafc', sw: 1.4, rx: 2 }) + [[182, 18], [214, 28], [236, 16], [192, 46], [228, 50]].map(([x, y]) => F.C(x, y, 2.9, { fill: '#64748b' })).join('') + F.CT(208, 71, 'gaz', { size: 9 })) });
X('Un mélange équimolaire', 3, r`On veut préparer $32,0\g$ d'un mélange d'eau et d'éthanol $\ce{C2H6O}$ (densité $0,79$) contenant la même quantité de matière $n$ de chaque liquide.`,
  [r`Établir l'expression de $n$ et la calculer.`, r`Quels volumes d'eau et d'éthanol faut-il mesurer ?`],
  [r`$m=n(M_1+M_2)$ ⇒ [[$n=\dfrac{m}{M_1+M_2}$]] $=\dfrac{32,0}{18+46}$ ⇒ [[$0,500\mol$]]`, r`Eau : $9,0\g$ ⇒ [[$9,0\mL$]] ; éthanol : $\dfrac{23,0}{0,79}$ ⇒ [[$\approx29,1\mL$]]`],
  ["La masse totale est la somme des deux masses.", "V = {{m|ρ}} pour chaque liquide.", 'liq']);
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
