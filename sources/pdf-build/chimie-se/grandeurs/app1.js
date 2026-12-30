const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $n=\dfrac{N}{\mathcal{N}_A}$ ; $n=\dfrac{m}{M}$ ; $m=\rho V$ ; $d=\dfrac{\rho}{\rho_e}$ avec $\rho_e=1,00\gmL$ ; gaz : $n=\dfrac{V}{V_m}$. $\;\mathcal{N}_A=6,02\times10^{23}\,\mathrm{mol^{-1}}$. En $\gmol$ : H : 1 ; He : 4 ; C : 12 ; N : 14 ; O : 16 ; Al : 27 ; Ca : 40 ; Fe : 56 ; Cu : 63,5.`;
X("Des atomes à la mole", 1, r`Un fil de cuivre contient $N=1,204\times10^{24}$ atomes de cuivre.`,
  [r`Calculer la quantité de matière de cuivre.`, r`Calculer la masse du fil.`],
  [r`$n=\dfrac{N}{\mathcal{N}_A}=\dfrac{1,204\times10^{24}}{6,02\times10^{23}}$ ⇒ [[$2,00\mol$]]`, r`$m=n\cdot M=2,00\times63,5$ ⇒ [[$127\g$]]`],
  ["Une mole contient 6,02 × 10^{23} atomes.", "m = n·M.", 'mole'], { cols: 1 });
X('Calculer des masses molaires', 1, r`On donne trois formules : l'hydroxyde de calcium $\ce{Ca(OH)2}$, l'urée $\ce{CO(NH2)2}$ et le calcaire $\ce{CaCO3}$.`,
  [r`Calculer les trois masses molaires.`, r`Quelle quantité de matière y a-t-il dans $25,0\g$ de calcaire ?`],
  [r`$40+2\times17$ ⇒ [[$74\gmol$]] ; $12+16+2\times16$ ⇒ [[$60\gmol$]] ; $40+12+3\times16$ ⇒ [[$100\gmol$]]`, r`$n=\dfrac{25,0}{100}$ ⇒ [[$0,250\mol$]]`],
  ["L'indice placé après une parenthèse multiplie tout le groupe.", "n = {{m|M}}.", 'mole']);
X('Peser pour connaître la quantité de matière', 1, r`On pèse trois échantillons : un clou en fer, un morceau d'aluminium et du saccharose $\ce{C12H22O11}$.`,
  [r`Calculer la quantité de matière de chaque échantillon.`, r`Quel échantillon contient le plus d'entités ?`],
  [r`Fer : $\dfrac{5,6}{56}$ ⇒ [[$0,10\mol$]] ; aluminium : $\dfrac{5,4}{27}$ ⇒ [[$0,20\mol$]] ; saccharose : $M=342\gmol$, $\dfrac{17,1}{342}$ ⇒ [[$0,050\mol$]]`, r`[[L'aluminium]] : il a la plus grande quantité de matière, mais pas la plus grande masse.`],
  ["Calcule d'abord M du saccharose.", "Le nombre d'entités est proportionnel à n, pas à la masse.", 'mole'], { w: 92, fig: F.SC(270, 56, [['5,6 g', 'fer', '#94a3b8'], ['5,4 g', 'aluminium', '#e2e8f0'], ['17,1 g', 'saccharose', '#fff']].map(([m, l, c], i) => F.R(38 + 90 * i, 3, 16, 9, { fill: c, sw: 1 }) + F.BAL(46 + 90 * i, 39, m) + F.CT(46 + 90 * i, 51, l, { size: 9 })).join('')) });
X("Prélever un liquide", 2, r`On veut prélever $0,50\mol$ d'acétone $\ce{C3H6O}$, un liquide de densité $d=0,79$.`,
  [r`Calculer la masse molaire de l'acétone, puis la masse nécessaire.`, r`Calculer le volume à prélever.`, r`Peut-on utiliser l'éprouvette graduée du dessin ? Donner la lecture attendue.`],
  [r`$M=3\times12+6+16=58\gmol$ ; $m=0,50\times58$ ⇒ [[$29\g$]]`, r`$\rho=0,79\gmL$ ; $V=\dfrac{m}{\rho}=\dfrac{29}{0,79}$ ⇒ [[$\approx${n(29 / .79, 2)}\mL$]]`, r`Oui : $37<50\mL$. On remplit jusqu'à [[la graduation 37]], l'œil au niveau du bas du ménisque.`],
  ["Enchaîne : n, puis m, puis V.", "V = {{m|ρ}} avec ρ en g par mL.", 'liq'], { w: 34, fig: F.SC(90, 92, F.EPR(26, 82, 74, 50, 0, F.W1, { nd: 10, ev: 2 })) });
X("Un cube de métal", 2, r`Un cube d'aluminium a une arête $a=2,0\cm$. La densité de l'aluminium est $2,7$.`,
  [r`Calculer le volume et la masse du cube.`, r`En déduire la quantité de matière, puis le nombre d'atomes.`],
  [r`$V=a^3=8,0\cmc$ ; $m=2,7\times8,0$ ⇒ [[$21,6\g$]]`, r`$n=\dfrac{21,6}{27}$ ⇒ [[$0,80\mol$]] ; $N=0,80\times6,02\times10^{23}$ ⇒ [[$\approx4,8\times10^{23}$ atomes]]`],
  ["1 cm³ = 1 mL.", "Passe par la masse volumique, puis par M.", 'liq'], { w: 28, fig: F.SC(76, 62, F.PL([[10, 22], [46, 22], [46, 58], [10, 58]], { close: true, fill: '#e2e8f0', w: 1.3 }) + F.PL([[10, 22], [22, 8], [58, 8], [46, 22]], { close: true, fill: '#f1f5f9', w: 1.3 }) + F.PL([[46, 22], [58, 8], [58, 44], [46, 58]], { close: true, fill: '#cbd5e1', w: 1.3 }) + F.CT(28, 44, 'a', { size: 11 })) });
X('Un ballon de fête', 1, r`Un ballon contient $4,8\L$ d'hélium. Dans les conditions de la fête, le volume molaire est $V_m=24\Lmol$.`,
  [r`Calculer la quantité de matière, puis la masse d'hélium.`, r`Le même ballon est rempli d'air ($M=29\gmol$) dans les mêmes conditions. Quelle est la quantité de matière d'air ? Quelle est sa masse ?`],
  [r`$n=\dfrac{V}{V_m}=\dfrac{4,8}{24}$ ⇒ [[$0,20\mol$]] ; $m=0,20\times4$ ⇒ [[$0,80\g$]]`, r`Même volume, même température, même pression ⇒ [[même quantité $0,20\mol$]] ; $m=0,20\times29$ ⇒ [[$5,8\g$]]`],
  ["n = {{V|V_{m}}}.", "Le volume molaire est le même pour tous les gaz dans les mêmes conditions.", 'vm'], { w: 64, fig: F.SC(190, 78, [['He', '#fde68a', 50], ['air', '#bfdbfe', 140]].map(([l, c, x]) => F.C(x, 30, 26, { fill: c, stroke: F.INK, w: 1.3 }) + F.PL([[x - 4, 60], [x, 55], [x + 4, 60]], { close: true, fill: c, w: 1.1 }) + F.PATH(`M${x} 60C${x - 6} 66 ${x + 6} 70 ${x} 77`, { w: 1 }) + F.CT(x, 28, l, { size: 11, bold: true }) + F.CT(x, 41, '4,8 L', { size: 8.4 })).join('')) });
X('La seringue fermée', 2, r`Une seringue contient $60\mL$ d'air à la pression $1000\hPa$. On pousse le piston jusqu'à $40\mL$. La température et la quantité d'air ne changent pas.`,
  [r`Énoncer la loi de Boyle-Mariotte.`, r`Calculer la nouvelle pression de l'air.`],
  [r`À température constante, pour une quantité de gaz donnée : [[$P\cdot V=$ constante]].`, r`$P_1V_1=P_2V_2$ ⇒ $P_2=\dfrac{1000\times60}{40}$ ⇒ [[$1500\hPa$]]`],
  ["Le produit P·V garde la même valeur.", "Isole P_{2} ; garde la même unité de volume des deux côtés.", 'boyle'], { w: 92, fig: F.SC(262, 54, F.SER(82, 25, 60, 100, '1000 hPa')) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
