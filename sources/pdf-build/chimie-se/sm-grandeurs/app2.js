const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $PV=nRT$ avec $P$ en Pa, $V$ en $\mc$, $T=\theta+273$ en K, $R=8,314\Rgp$ ; $V_m=\dfrac{RT}{P}$ ; $d=\dfrac{M}{29}$ pour un gaz. $1\atm=1,013\times10^5\Pa$. Masses molaires en $\gmol$ : H : 1 ; C : 12 ; N : 14 ; O : 16 ; S : 32.`;
X('Vrai ou faux, avec justification', 1, r`Les gaz sont considérés comme parfaits.`,
  [r`« À volume constant, la pression double quand on passe de $20\dC$ à $40\dC$. »`, r`« Dans les mêmes conditions, $1\L$ de $\ce{H2}$ et $1\L$ de $\ce{CO2}$ ont la même masse. »`, r`« Si $P$ et $T$ doublent toutes les deux, $V$ ne change pas pour une quantité donnée. »`],
  [r`[[Faux]] : $\dfrac{313}{293}\approx1,07$ seulement, car $P$ est proportionnelle à $T$ en kelvins.`, r`[[Faux]] : même quantité de matière, mais $2\g$ et $44\g$ par mole.`, r`[[Vrai]] : $V=\dfrac{nRT}{P}$ et le rapport $\dfrac{T}{P}$ ne change pas.`],
  ["Les rapports de température se font en kelvins.", "Écris V = {{nRT|P}}.", 'etats']);
X('Un graphe presque vide', 2, r`On comprime la même quantité de gaz à deux températures. Le graphe donne le produit $P\cdot V$ en fonction de $P$.`,
  [r`Pourquoi obtient-on des droites horizontales ? Quelle est la température la plus élevée ?`, r`$T_1=300\Kk$. Calculer la quantité de gaz, puis $T_2$.`],
  [r`À $T$ constante, [[$PV=nRT$ est constant]] ; [[$T_2>T_1$]]`, r`$n=\dfrac{50}{8,314\times300}$ ⇒ [[$\approx0,020\mol$]] ; $T_2=300\times\dfrac{60}{50}$ ⇒ [[$360\Kk$, soit $87\dC$]]`],
  ["Le produit P·V ne dépend que de n et de T.", "Lis les ordonnées : elles sont en Pa·m^{3}.", 'boyle'], { w: 72, fig: F.gr({ xmax: 400, ymax: 80, xt: 100, yt: 20, mx: 20, my: 4, xlab: 'P (kPa)', ylab: 'P·V (Pa·m³)', se: [{ p: [[50, 50], [400, 50]], l: [340, 40, 'T₁'] }, { p: [[50, 60], [400, 60]], c: F.RED, l: [340, 65, 'T₂'] }] }) });
X('Le volume molaire n’est pas toujours 24 L', 2, r`Un gaz parfait est à la température $T$ et à la pression $P$.`,
  [r`Démontrer que $V_m=\dfrac{RT}{P}$ et que $V_m$ ne dépend pas de la nature du gaz.`, r`Calculer $V_m$ à $100\dC$ sous $1,013\times10^5\Pa$. Quelle masse d'eau contient $1,00\L$ de vapeur d'eau dans ces conditions ?`],
  [r`Pour $n=1\mol$, $V=V_m$ ⇒ [[$V_m=\dfrac{RT}{P}$]] ; ni $M$ ni la formule n'interviennent.`, r`$\dfrac{8,314\times373}{1,013\times10^5}$ ⇒ [[$\approx30,6\Lmol$]] ; $\dfrac{1,00}{30,6}\times18$ ⇒ [[$\approx0,59\g$]]`],
  ["Le volume molaire : volume d'une mole.", "m = n·M avec n = {{V|V_{m}}}.", 'vm']);
X("Monter ou descendre dans l'air", 2, r`On étudie trois gaz : l'ammoniac $\ce{NH3}$, le dioxyde de soufre $\ce{SO2}$ et l'éthylène $\ce{C2H4}$.`,
  [r`Démontrer que la densité d'un gaz par rapport à l'air est $d=\dfrac{M}{29}$.`, r`Calculer la densité des trois gaz. Lequel s'accumule au sol ?`],
  [r`Mêmes $V$, $P$ et $T$ ⇒ même $n$ ⇒ $d=\dfrac{m}{m_{air}}=\dfrac{n\cdot M}{n\cdot29}$ ⇒ [[$d=\dfrac{M}{29}$]]`, r`[[$0,59$]] ; [[$2,2$]] ; [[$0,97$]] ; au sol : [[$\ce{SO2}$]]`],
  ["Des volumes égaux contiennent la même quantité de matière.", "29 g : masse d'une mole d'air.", 'dgaz']);
X("L'ampoule qui chauffe", 2, r`Une ampoule de verre fermée contient de l'argon à $20\dC$ sous $0,80\bar$. En fonctionnement, le gaz est à $200\dC$.`,
  [r`Établir la relation entre $P_1$, $T_1$, $P_2$ et $T_2$.`, r`Calculer $P_2$. Pourquoi remplit-on l'ampoule à une pression inférieure à la pression atmosphérique ?`],
  [r`$n$ et $V$ constants ⇒ $\dfrac{P}{T}=\dfrac{nR}{V}$ constant ⇒ [[$\dfrac{P_1}{T_1}=\dfrac{P_2}{T_2}$]]`, r`$0,80\times\dfrac{473}{293}$ ⇒ [[$\approx1,29\bar$]] ; ainsi [[la pression reste modérée]] à chaud et le verre résiste.`],
  ["Cherche les grandeurs qui ne changent pas.", "Convertis les deux températures en kelvins.", 'etats']);
X('Un vide qui n’est pas vide', 2, r`Dans un tube de laboratoire de $1,0\L$, la pression est abaissée à $1,0\times10^{-5}\Pa$ à $20\dC$.`,
  [r`Calculer la quantité de gaz restante.`, r`Combien de molécules reste-t-il dans le tube ? Commenter.`],
  [r`$n=\dfrac{1,0\times10^{-5}\times1,0\times10^{-3}}{8,314\times293}$ ⇒ [[$\approx4,1\times10^{-12}\mol$]]`, r`$N=n\cdot\mathcal{N}_A$ ⇒ [[$\approx2,5\times10^{12}$ molécules]] : le vide parfait n'existe pas.`],
  ["1,0 L = 1,0 × 10^{−3} m^{3}.", "Multiplie par N_{A} = 6,02 × 10^{23}.", 'pvnrt']);
X('Un piston libre', 2, r`Un cylindre fermé par un piston mobile sans frottement contient $40\mL$ d'air à $15\dC$. On chauffe l'air ; la pression reste constante.`,
  [r`Calculer le volume à $60\dC$.`, r`À quelle température le volume est-il $50\mL$ ?`],
  [r`$\dfrac{V_1}{T_1}=\dfrac{V_2}{T_2}$ ⇒ $V_2=40\times\dfrac{333}{288}$ ⇒ [[$\approx46\mL$]]`, r`$T=288\times\dfrac{50}{40}=360\Kk$ ⇒ [[$87\dC$]]`],
  ["P et n sont constantes : V est proportionnel à T.", "Reviens en degrés Celsius à la fin.", 'etats'], { w: 72, fig: F.SC(230, 96, F.PIS(24, 84, 54, 40, 9, { H: 66 }) + F.CT(51, 95, '15 °C', { size: 9.4, bold: true }) + F.A(92, 56, 128, 56) + F.CT(110, 48, 'chauffer', { size: 9 }) + F.PIS(142, 84, 54, 50, 9, { H: 66, c: '#fee2e2', m: F.RED }) + F.CT(169, 95, '60 °C', { size: 9.4, bold: true })) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
