const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $C=\dfrac{n}{V}$ (soluté apporté) ; $[\ce{X}]=\dfrac{n(\ce{X})}{V}$ (ion présent) ; $C_m=C\cdot M$ ; dilution : $C_0V_0=C_1V_1$. Masses molaires en $\gmol$ : H : 1 ; N : 14 ; O : 16 ; Na : 23 ; P : 31 ; Cl : 35,5 ; K : 39 ; Ca : 40 ; Fe : 56.`;
X("Une solution de chlorure de fer (III)", 1, r`Une solution contient $0,40\mol$ de $\ce{FeCl3}$ par litre.`,
  [r`Calculer la concentration massique en soluté.`, r`Écrire l'équation de dissolution et donner les concentrations effectives des ions.`],
  [r`$M=56+3\times35,5=162,5\gmol$ ⇒ $C_m=0,40\times162,5$ ⇒ [[$65\gL$]]`, r`$\ce{FeCl3(s) -> Fe^3+(aq) + 3 Cl-(aq)}$ ⇒ [[$[\ce{Fe^3+}]=0,40\molL$ ; $[\ce{Cl-}]=1,2\molL$]]`],
  ["C_{m} = C·M.", "Une mole de FeCl_{3} donne trois moles de Cl^{−}.", 'eff']);
X('Le phosphate de potassium', 2, r`On dissout $10,6\g$ de $\ce{K3PO4}$ dans l'eau pour obtenir $250\mL$ de solution.`,
  [r`Établir l'expression de $C$ en fonction de $m$, $M$ et $V$, puis la calculer.`, r`Calculer $[\ce{K+}]$ et $[\ce{PO4^3-}]$, puis vérifier la neutralité.`],
  [r`[[$C=\dfrac{m}{M\cdot V}$]] $=\dfrac{10,6}{212\times0,250}$ ⇒ [[$0,200\molL$]]`, r`[[$[\ce{K+}]=3C=0,600\molL$ ; $[\ce{PO4^3-}]=C=0,200\molL$]] ; $0,600=3\times0,200$`],
  ["M = 3 × 39 + 31 + 4 × 16.", "Multiplie chaque concentration par la charge de l'ion.", 'eff']);
X("Deux fois plus d'ions que de soluté", 1, r`On dissout $8,0\g$ de nitrate d'ammonium $\ce{NH4NO3}$ pour obtenir $500\mL$ de solution.`,
  [r`Calculer la concentration en soluté apporté.`, r`Calculer la quantité totale d'ions dans la solution.`],
  [r`$n=\dfrac{8,0}{80}=0,10\mol$ ⇒ [[$C=0,20\molL$]]`, r`$\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$ ⇒ [[$0,20\mol$ d'ions]]`],
  ["V en litres : 0,500 L.", "Compte les deux ions formés.", 'conc'], { w: 74, fig: F.SC(240, 80, F.BAL(40, 66, '8,0 g') + F.A(80, 46, 104, 46) + F.FIO(140, 72, .98, 1, F.W1, { j: 1 }) + F.CT(166, 64, '500 mL', { size: 9, bold: true, anchor: 'start' })) });
X('Combien de soluté dans un prélèvement ?', 2, r`On prélève $30\mL$ d'une solution de chlorure de calcium à $C=2,0\times10^{-2}\molL$.`,
  [r`Quelle masse de $\ce{CaCl2}$ faut-il dissoudre pour obtenir ces $30\mL$ ?`, r`Combien d'ions chlorure ce prélèvement contient-il ? La concentration du prélèvement est-elle plus petite que celle du flacon ?`],
  [r`$m=C\cdot V\cdot M=2,0\times10^{-2}\times0,030\times111$ ⇒ [[$\approx67\mg$]]`, r`$N=2CV\mathcal{N}_A=1,2\times10^{-3}\times6,02\times10^{23}$ ⇒ [[$\approx7,2\times10^{20}$]] ; [[non]], prélever ne change pas la concentration.`],
  ["m = C·V·M.", "n(Cl^{−}) = 2·C·V.", 'conc']);
X('Un ion manquant', 2, r`Une solution contient seulement des ions $\ce{Fe^2+}$, $\ce{K+}$ et $\ce{Cl-}$. On sait que $[\ce{Fe^2+}]=0,15\molL$ et $[\ce{K+}]=0,10\molL$.`,
  [r`Écrire la relation de neutralité électrique de cette solution.`, r`Calculer $[\ce{Cl-}]$. Avec quels deux solides peut-on préparer cette solution ?`],
  [r`[[$2[\ce{Fe^2+}]+[\ce{K+}]=[\ce{Cl-}]$]]`, r`$2\times0,15+0,10$ ⇒ [[$0,40\molL$]] ; [[$\ce{FeCl2}$ et $\ce{KCl}$]]`],
  ["Chaque concentration est multipliée par la charge.", "Associe chaque cation à l'ion chlorure.", 'neutre']);
X('Diluer du nitrate de sodium', 2, r`On dispose d'une solution mère de $\ce{NaNO3}$ à $0,50\molL$. On veut $200\mL$ de solution à $8,5\gL$.`,
  [r`Calculer la concentration molaire de la solution fille.`, r`Établir l'expression du volume à prélever et le calculer. Quelle verrerie choisir ?`],
  [r`$M=85\gmol$ ⇒ $C_1=\dfrac{8,5}{85}$ ⇒ [[$0,10\molL$]]`, r`[[$V_0=\dfrac{C_1V_1}{C_0}$]] $=\dfrac{0,10\times200}{0,50}$ ⇒ [[$40\mL$]] : pipettes jaugées (deux fois $20\mL$) et fiole jaugée de $200\mL$.`],
  ["Passe d'abord en mol·L^{−1}.", "La quantité de soluté ne change pas.", 'dilu'], { w: 78, fig: F.SC(250, 88, F.BEC(14, 78, 48, 44, .66, '#bfdbfe') + F.CT(38, 22, 'mère', { bold: true }) + F.PIP(92, 80, 74, '#bfdbfe') + F.CT(106, 50, 'V_{0} ?', { bold: true, anchor: 'start' }) + F.A(134, 54, 158, 54) + F.FIO(190, 82, 1.02, 1, '#dbeafe', { j: 1 }) + F.CT(214, 74, '200 mL', { bold: true, anchor: 'start', size: 9 })) });
X('Le même soluté, deux concentrations', 2, r`On mélange $V_1=100\mL$ de solution de bromure de potassium à $C_1=0,10\molL$ et $V_2=50\mL$ à $C_2=0,40\molL$.`,
  [r`Démontrer que la concentration du mélange est $C=\dfrac{C_1V_1+C_2V_2}{V_1+V_2}$ et la calculer.`, r`Montrer que $C$ est toujours comprise entre $C_1$ et $C_2$.`],
  [r`$n=C_1V_1+C_2V_2$ dans $V_1+V_2$ ⇒ relation ; $\dfrac{10+20}{150}$ ⇒ [[$0,20\molL$]]`, r`$C-C_1=\dfrac{(C_2-C_1)V_2}{V_1+V_2}>0$ et $C_2-C=\dfrac{(C_2-C_1)V_1}{V_1+V_2}>0$ ⇒ [[$C_1<C<C_2$]]`],
  ["Ajoute les quantités de matière, jamais les concentrations.", "Calcule C − C_{1}, puis C_{2} − C.", 'melange']);
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
