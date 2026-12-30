const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $G=\dfrac{I}{U}=\dfrac{1}{R}$ ; $G=\sigma\cdot\dfrac{S}{L}$ ; $\sigma=\lambda_1[\ce{X1}]+\lambda_2[\ce{X2}]$ ; $1\mmolL=1\molmc$. À $25\dC$, en $\mSmm$ : $\ce{Na+}$ : 5,01 ; $\ce{K+}$ : 7,35 ; $\ce{Cl-}$ : 7,63.`;
X('Le courant dans une solution', 1, r`Deux plaques reliées à un générateur plongent dans une solution de sulfate de cuivre, qui contient des ions $\ce{Cu^2+}$ et $\ce{SO4^2-}$.`,
  [r`Quelles particules transportent le courant dans la solution ? et dans les fils ?`, r`Vers quelle plaque se déplacent les ions $\ce{Cu^2+}$ ? et les ions $\ce{SO4^2-}$ ?`],
  [r`Dans la solution : [[les ions]] ; dans les fils : [[les électrons]].`, r`$\ce{Cu^2+}$ : vers la [[plaque reliée à la borne $-$]] ; $\ce{SO4^2-}$ : vers la [[plaque reliée à la borne $+$]].`],
  ["Une solution ne contient pas d'électrons libres.", "Des charges de signes contraires s'attirent.", 'migr'], { w: 60, fig: F.SC(180, 96, F.BEC(34, 90, 112, 56, .74, '#bfdbfe', { ng: 1 }) + F.R(56, 30, 7, 52, { fill: '#94a3b8', rx: 0 }) + F.R(117, 30, 7, 52, { fill: '#94a3b8', rx: 0 }) + F.PATH('M59 30V14H82M98 14H121V30', { w: 1.3 }) + F.L(82, 4, 82, 24, { w: 1.6 }) + F.L(98, 9, 98, 19, { w: 3 }) + F.CT(74, 9, '+', { bold: true, size: 11, color: F.RED }) + F.CT(107, 9, '−', { bold: true, size: 11, color: F.BLUE }) + F.ION(82, 60, 7, '#60a5fa', '2+', { s: 6.4 }) + F.ION(100, 74, 7, '#fbbf24', '2−', { s: 6.4 })) });
X('Calculer une conductance', 1, r`Entre les plaques d'une cellule, la tension vaut $U=2,0\V$ et l'intensité $I=5,0\mA$.`,
  [r`Calculer la conductance $G$ de la portion de solution.`, r`Calculer sa résistance $R$.`],
  [r`$G=\dfrac{I}{U}=\dfrac{5,0\times10^{-3}}{2,0}$ ⇒ [[$2,5\times10^{-3}\Sie=2,5\mS$]]`, r`$R=\dfrac{1}{G}$ ⇒ [[$400\Om$]]`],
  ["Mets l'intensité en ampères.", "R est l'inverse de G.", 'gui']);
X('Augmente ou diminue ?', 1, r`On modifie un seul facteur à la fois. Compléter le tableau par « augmente », « diminue » ou « ne change pas ».`,
  [r`Compléter la ligne de la conductance $G$.`, r`Compléter la ligne de la conductivité $\sigma$.`],
  [r`$G$ : [[augmente ; diminue ; augmente ; diminue]]`, r`$\sigma$ : [[ne change pas ; ne change pas ; augmente ; diminue]]`],
  ["G dépend de la cellule et de la solution.", "σ dépend seulement de la solution et de la température.", 'fact'], { table: [['Modification', r`surface $S$ plus grande`, r`distance $L$ plus grande`, 'solution chauffée', 'solution diluée'], [r`$G$`, '…', '…', '…', '…'], [r`$\sigma$`, '…', '…', '…', '…']] });
X('De la conductivité à la conductance', 2, r`Une cellule a des plaques de surface $S=2,0\cmq$, distantes de $L=1,0\cm$. Elle plonge dans une solution de conductivité $\sigma=0,15\Sm$.`,
  [r`Calculer la constante de cellule $k=\dfrac{S}{L}$ en mètres.`, r`Calculer la conductance $G$.`],
  [r`$k=\dfrac{2,0\times10^{-4}}{1,0\times10^{-2}}$ ⇒ [[$2,0\times10^{-2}\m$]]`, r`$G=\sigma\cdot k=0,15\times2,0\times10^{-2}$ ⇒ [[$3,0\times10^{-3}\Sie=3,0\mS$]]`],
  ["1 cm^{2} = 10^{−4} m^{2} et 1 cm = 10^{−2} m.", "G = σ·k.", 'cell'], { w: 74, fig: F.CELL() });
X('Convertir', 1, r`En conductimétrie, les unités sont importantes.`,
  [r`Convertir $1,4\mScm$ et $250\uScm$ en $\Sm$.`, r`Convertir $5,0\mmolL$ et $0,020\molL$ en $\molmc$.`],
  [r`[[$0,14\Sm$]] ; [[$0,025\Sm$]]`, r`[[$5,0\molmc$]] ; [[$20\molmc$]]`],
  ["1 mS·cm^{−1} = 0,1 S·m^{−1}.", "1 mol·L^{−1} = 1000 mol·m^{−3}.", 'unit']);
X("La conductivité de l'eau salée", 2, r`Une solution de chlorure de sodium a une concentration $C=10\mmolL$, à $25\dC$.`,
  [r`Donner $[\ce{Na+}]$ et $[\ce{Cl-}]$ en $\molmc$.`, r`Calculer la conductivité $\sigma$.`],
  [r`[[$[\ce{Na+}]=[\ce{Cl-}]=10\molmc$]]`, r`$\sigma=(5,01+7,63)\times10^{-3}\times10$ ⇒ [[$\approx0,126\Sm$]]`],
  ["1 mmol·L^{−1} = 1 mol·m^{−3}.", "Ajoute les contributions des deux ions.", 'sig']);
X("Lire une courbe d'étalonnage", 2, r`Avec la même cellule, on a mesuré la conductance de solutions de chlorure de sodium de concentrations connues.`,
  [r`Que montre la forme du graphe ?`, r`Une solution inconnue de $\ce{NaCl}$ donne $G=1,0\mS$. Lire sa concentration.`],
  [r`Droite qui passe par l'origine ⇒ [[$G$ est proportionnelle à $C$]]`, r`[[$C\approx4,0\mmolL$]]`],
  ["Une droite par l'origine traduit une proportionnalité.", "Pars de 1,0 mS sur l'axe vertical.", 'etal'], { w: 86, fig: F.gr({ xmax: 10, ymax: 3, xt: 2, yt: .5, mx: .4, my: .1, ydec: 1, xlab: 'C (mmol·L⁻¹)', ylab: 'G (mS)', se: [{ p: [[0, 0], [10, 2.528]] }] }) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
