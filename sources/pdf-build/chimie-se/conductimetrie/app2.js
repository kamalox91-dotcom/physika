const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $G=\sigma\cdot k$ avec $k=\dfrac{S}{L}$ ; $\sigma$ est la somme des produits $\lambda_i\cdot[\ce{X_i}]$. À $25\dC$, en $\mSmm$ : $\ce{Na+}$ : 5,01 ; $\ce{K+}$ : 7,35 ; $\ce{Ca^2+}$ : 11,9 ; $\ce{Cl-}$ : 7,63 ; $\ce{HO-}$ : 19,9 ; $\ce{H3O+}$ : 35,0.`;
X("La loi d'Ohm dans une solution", 1, r`On fait varier la tension $U$ entre les plaques d'une cellule et on mesure l'intensité $I$.`,
  [r`La solution suit-elle la loi d'Ohm ? Justifier.`, r`Déterminer la conductance $G$ à partir du graphe.`],
  [r`La droite passe par l'origine ⇒ [[oui]] : $I$ est proportionnelle à $U$.`, r`$G$ est la pente : $\dfrac{6,0}{2,0}$ ⇒ [[$3,0\mS$]]`],
  ["Regarde la forme du graphe.", "I = G·U : la pente vaut G.", 'gui'], { w: 82, fig: F.gr({ xmax: 2.5, ymax: 8, xt: .5, yt: 2, mx: .1, my: .4, xdec: 1, xlab: 'U (V)', ylab: 'I (mA)', se: [{ p: [[0, 0], [2.4, 7.2]] }, { p: [[.5, 1.5], [1, 3], [1.5, 4.5], [2, 6]], x: 1, line: false }] }) });
X('Changer la cellule', 1, r`Une cellule donne $G=1,2\mS$ dans une solution. On garde la même solution et la même température.`,
  [r`Que devient $G$ si on double seulement la surface immergée ?`, r`Que devient $G$ si on double seulement la distance entre les plaques ?`, r`Et si on double les deux ?`],
  [r`[[$2,4\mS$]]`, r`[[$0,60\mS$]]`, r`$\dfrac{2S}{2L}=\dfrac{S}{L}$ ⇒ [[$1,2\mS$, inchangée]]`],
  ["G est proportionnelle à S.", "G est inversement proportionnelle à L.", 'fact']);
X('Retrouver la conductivité', 2, r`Une cellule de surface $S=1,5\cmq$ et de distance $L=1,0\cm$ donne une conductance $G=1,8\mS$.`,
  [r`Calculer la constante de cellule $k=\dfrac{S}{L}$.`, r`En déduire la conductivité $\sigma$ de la solution.`],
  [r`$k=\dfrac{1,5\times10^{-4}}{1,0\times10^{-2}}$ ⇒ [[$1,5\times10^{-2}\m$]]`, r`$\sigma=\dfrac{G}{k}=\dfrac{1,8\times10^{-3}}{1,5\times10^{-2}}$ ⇒ [[$0,12\Sm$]]`],
  ["Convertis S en m^{2} et L en m.", "σ = {{G|k}}.", 'cell']);
X('Une solution de chlorure de calcium', 2, r`Une solution de chlorure de calcium $\ce{CaCl2}$ a une concentration $C=2,0\mmolL$ en soluté apporté.`,
  [r`Écrire l'équation de la dissolution et donner $[\ce{Ca^2+}]$ et $[\ce{Cl-}]$ en $\molmc$.`, r`Calculer la conductivité $\sigma$.`],
  [r`[[$\ce{CaCl2(s) -> Ca^2+(aq) + 2 Cl-(aq)}$]] ; [[$[\ce{Ca^2+}]=2,0$ ; $[\ce{Cl-}]=4,0\molmc$]]`, r`$\sigma=11,9\times10^{-3}\times2,0+7,63\times10^{-3}\times4,0$ ⇒ [[$\approx5,4\times10^{-2}\Sm$]]`],
  ["Un ion calcium pour deux ions chlorure.", "Multiplie chaque λ par la concentration de son ion.", 'sig']);
X('Quel ion conduit le mieux ?', 1, r`Le graphe compare les conductivités molaires de cinq ions à $25\dC$.`,
  [r`Quels sont les deux ions qui conduisent le mieux ?`, r`Classer trois solutions de même concentration, de la moins à la plus conductrice : $\ce{NaCl}$ ; acide chlorhydrique ($\ce{H3O+}+\ce{Cl-}$) ; soude ($\ce{Na+}+\ce{HO-}$).`],
  [r`[[$\ce{H3O+}$, puis $\ce{HO-}$]]`, r`Sommes : $12,6$ ; $42,6$ ; $24,9\mSmm$ ⇒ [[$\ce{NaCl}$ < soude < acide chlorhydrique]]`],
  ["Compare les hauteurs des barres.", "Ajoute les λ des deux ions de chaque solution.", 'ident'], { w: 78, fig: F.histo([['Na⁺', 5.01], ['K⁺', 7.35], ['Cl⁻', 7.63], ['HO⁻', 19.9], ['H₃O⁺', 35]], { W: 230, H: 130, max: 40, t: 10, u: 'mS·m²·mol⁻¹', val: 1 }) });
X('Trouver une concentration', 2, r`Une solution de chlorure de potassium $\ce{KCl}$ a une conductivité $\sigma=7,49\times10^{-2}\Sm$ à $25\dC$.`,
  [r`Exprimer $\sigma$ en fonction de $C$, $\lambda_{\ce{K+}}$ et $\lambda_{\ce{Cl-}}$.`, r`Calculer $C$ en $\molmc$, puis en $\molL$.`],
  [r`$[\ce{K+}]=[\ce{Cl-}]=C$ ⇒ [[$\sigma=(\lambda_{\ce{K+}}+\lambda_{\ce{Cl-}})\,C$]]`, r`$C=\dfrac{7,49\times10^{-2}}{14,98\times10^{-3}}$ ⇒ [[$5,00\molmc=5,00\times10^{-3}\molL$]]`],
  ["Les deux ions ont la même concentration.", "Divise σ par la somme des λ en S·m^{2}·mol^{−1}.", 'csig']);
X('Diluer avant de mesurer', 2, r`On dilue 10 fois une solution $S_0$ de chlorure de sodium. La solution $S_1$ obtenue a une concentration $C_1=1,5\mmolL$, trouvée avec une courbe d'étalonnage.`,
  [r`Calculer la concentration $C_0$ de $S_0$.`, r`Quel volume de $S_0$ a-t-on prélevé pour préparer $100\mL$ de $S_1$ ?`],
  [r`$C_0=10\times1,5$ ⇒ [[$15\mmolL$]]`, r`$V_0=\dfrac{100}{10}$ ⇒ [[$10\mL$]]`],
  ["La dilution divise la concentration par 10.", "C_{0}V_{0} = C_{1}V_{1}.", 'dilu'], { w: 72, fig: F.SC(240, 88, F.BEC(14, 80, 48, 44, .66, '#93c5fd') + F.CT(38, 24, 'S_{0}', { bold: true, size: 10 }) + F.PIP(94, 82, 72, '#93c5fd') + F.A(116, 56, 142, 56) + F.FIO(176, 84, 1, 1, '#dbeafe', { v: '100 mL', j: 1 }) + F.CT(204, 62, 'S_{1}', { bold: true, size: 10 })) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
