const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $C=\dfrac{n}{V}$ ; $C_m=\dfrac{m}{V}=C\cdot M$ ; concentration effective : $[\ce{X}]=\dfrac{n(\ce{X})}{V}$ ; dilution : $C_0V_0=C_1V_1$. En $\gmol$ : H : 1 ; C : 12 ; O : 16 ; Na : 23 ; Al : 27 ; S : 32 ; Cl : 35,5 ; K : 39 ; Ca : 40.`;
X('De la balance à la concentration', 1, r`On dissout $11,7\g$ de chlorure de sodium pour obtenir $500\mL$ de solution.`,
  [r`Calculer la quantité de matière de $\ce{NaCl}$.`, r`Calculer la concentration $C$ de la solution, puis les concentrations $[\ce{Na+}]$ et $[\ce{Cl-}]$.`],
  [r`$n=\dfrac{11,7}{58,5}$ ⇒ [[$0,200\mol$]]`, r`$C=\dfrac{0,200}{0,500}$ ⇒ [[$0,400\molL$]] ; une mole de $\ce{NaCl}$ donne une mole de chaque ion ⇒ [[$[\ce{Na+}]=[\ce{Cl-}]=0,400\molL$]]`],
  ["Convertis le volume en litres.", "Écris l'équation de dissolution avant de parler des ions.", 'conc'], { w: 94, fig: F.SC(296, 86, F.BAL(40, 78, '11,7 g') + F.PL([[26, 50], [40, 38], [54, 50]], { close: true, fill: '#f1f5f9', w: 1 }) + F.A(80, 60, 106, 60) + F.FIO(140, 82, .98, .4, '#dbeafe') + F.A(170, 60, 196, 60) + F.FIO(228, 82, .98, 1, F.W1, { v: '500 mL', j: 1 })) });
X('Deux ions chlorure pour un ion calcium', 2, r`Une solution de chlorure de calcium $\ce{CaCl2}$ a une concentration $C=0,10\molL$ en soluté apporté.`,
  [r`Écrire l'équation de la dissolution.`, r`Calculer les concentrations effectives des deux ions.`, r`Vérifier que la solution est électriquement neutre.`],
  [r`[[$\ce{CaCl2(s) -> Ca^2+(aq) + 2 Cl-(aq)}$]]`, r`[[$[\ce{Ca^2+}]=C=0,10\molL$]] ; [[$[\ce{Cl-}]=2C=0,20\molL$]]`, r`$2[\ce{Ca^2+}]=0,20\molL$ et $[\ce{Cl-}]=0,20\molL$ ⇒ [[autant de charges $+$ que de charges $-$]]`],
  ["Les coefficients de l'équation donnent les proportions.", "Multiplie la concentration de chaque ion par sa charge.", 'eff']);
X("Le sulfate d'aluminium", 2, r`On dissout $34,2\g$ de sulfate d'aluminium $\ce{Al2(SO4)3}$ dans l'eau. Le volume de la solution est $500\mL$.`,
  [r`Calculer la masse molaire, puis la concentration $C$.`, r`Calculer $[\ce{Al^3+}]$ et $[\ce{SO4^2-}]$.`],
  [r`$M=2\times27+3\times(32+64)=342\gmol$ ; $n=0,100\mol$ ⇒ [[$C=0,200\molL$]]`, r`$\ce{Al2(SO4)3(s) -> 2 Al^3+(aq) + 3 SO4^2-(aq)}$ ⇒ [[$[\ce{Al^3+}]=0,400\molL$]] ; [[$[\ce{SO4^2-}]=0,600\molL$]]`],
  ["La parenthèse multiplie le soufre et les quatre oxygènes par 3.", "2 ions aluminium et 3 ions sulfate par formule.", 'eff']);
X('Le bon ordre de grandeur', 1, r`Une solution de glucose $\ce{C6H12O6}$ a une concentration massique $C_m=36\gL$.`,
  [r`Calculer sa concentration molaire.`, r`Contient-elle des ions ? Est-ce une solution électrolytique ?`],
  [r`$M=72+12+96=180\gmol$ ; $C=\dfrac{36}{180}$ ⇒ [[$0,20\molL$]]`, r`Le glucose reste sous forme de molécules : [[pas d'ions, ce n'est pas une solution électrolytique]].`],
  ["C = {{C_{m}|M}}.", "Le glucose est un corps moléculaire.", 'conc']);
X('Compléter grâce à la neutralité', 2, r`Une solution contient seulement les ions $\ce{Na+}$, $\ce{Mg^2+}$ et $\ce{Cl-}$. On donne $[\ce{Na+}]=0,15\molL$ et $[\ce{Mg^2+}]=0,10\molL$.`,
  [r`Écrire la relation de neutralité électrique.`, r`Calculer $[\ce{Cl-}]$.`],
  [r`[[$[\ce{Na+}]+2[\ce{Mg^2+}]=[\ce{Cl-}]$]]`, r`$0,15+2\times0,10$ ⇒ [[$0,35\molL$]]`],
  ["L'ion magnésium porte deux charges.", "Somme des charges positives = somme des charges négatives.", 'neutre'], { w: 58, fig: F.histo([['Na⁺', 150], ['Mg²⁺', 100]], { W: 170, H: 132, max: 200, t: 50, u: 'mmol·L⁻¹', val: 1 }) });
X('Diluer une solution', 2, r`On prélève $V_0=20,0\mL$ d'une solution de concentration $C_0=0,50\molL$ et on complète à $V_1=200\mL$ avec de l'eau distillée.`,
  [r`Quelle grandeur se conserve ?`, r`Calculer $C_1$ et le facteur de dilution.`],
  [r`[[La quantité de matière de soluté]] : $C_0V_0=C_1V_1$.`, r`$C_1=\dfrac{0,50\times20,0}{200}$ ⇒ [[$0,050\molL$]] ; $\dfrac{200}{20,0}$ ⇒ [[facteur 10]]`],
  ["On ajoute seulement de l'eau.", "C_{1} = {{C_{0}V_{0}|V_{1}}} : garde les mêmes unités de volume.", 'dilu'], { w: 74, fig: F.SC(230, 84, F.BEC(8, 78, 48, 46, .7, '#c084fc') + F.PIP(82, 78, 72, '#c084fc') + F.A(100, 48, 126, 48) + F.FIO(160, 82, 1, 1, '#f3e8ff', { v: '200 mL', j: 1 })) });
X('Mélanger deux solutions', 3, r`On mélange $100\mL$ d'une solution de $\ce{NaCl}$ à $0,10\molL$ et $100\mL$ d'une solution de $\ce{KCl}$ à $0,20\molL$. Aucune réaction n'a lieu entre les ions.`,
  [r`Quels sont les ions présents ? Quel est le volume du mélange ?`, r`Calculer la concentration effective de chaque ion.`],
  [r`[[$\ce{Na+}$, $\ce{K+}$ et $\ce{Cl-}$ ; $200\mL$]]`, r`$[\ce{Na+}]=\dfrac{0,010}{0,200}$ ⇒ [[$0,050\molL$]] ; $[\ce{K+}]=\dfrac{0,020}{0,200}$ ⇒ [[$0,10\molL$]] ; $[\ce{Cl-}]=\dfrac{0,010+0,020}{0,200}$ ⇒ [[$0,15\molL$]]`],
  ["Calcule d'abord les quantités de matière de chaque ion.", "Les ions chlorure viennent des deux solutions.", 'melange'], { w: 74, fig: F.SC(240, 76, F.BEC(8, 70, 46, 44, .6, '#dbeafe') + F.CT(31, 20, 'NaCl', { bold: true, size: 9.4 }) + F.CT(70, 52, '+', { size: 16, bold: true }) + F.BEC(86, 70, 46, 44, .6, '#fce7f3') + F.CT(109, 20, 'KCl', { bold: true, size: 9.4 }) + F.A(142, 48, 166, 48) + F.BEC(176, 70, 54, 56, .74, '#ede9fe') + F.CT(203, 8, 'mélange', { bold: true, size: 9.4 })) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
