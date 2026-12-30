const { F, n, r, serie } = require('../h'); const { ex, X } = serie(); const R = 8.314;
const data = r`**À retenir.** $PV=nRT$ avec $P$ en Pa, $V$ en $\mathrm{m^3}$, $n$ en mol, $T$ en K et $R=8,314\Rgp$. $T(\mathrm{K})=\theta(^\circ\mathrm{C})+273$. Densité d'un gaz par rapport à l'air : $d=\dfrac{M}{29}$. $M$ en $\gmol$ : H : 1 ; C : 12 ; N : 14 ; O : 16.`;
X('Convertir avant de calculer', 1, r`L'équation des gaz parfaits demande des unités précises.`,
  [r`Convertir en pascal : $1013\hPa$ ; $2,5\bar$.`, r`Convertir en mètre cube : $5,0\L$ ; $250\mL$.`, r`Convertir en kelvin : $20\dC$ ; $-40\dC$.`, r`Convertir en degré Celsius : $300\Kk$ ; $77\Kk$.`],
  [r`[[$1,013\times10^5\Pa$]] ; [[$2,5\times10^5\Pa$]]`, r`[[$5,0\times10^{-3}\mc$]] ; [[$2,5\times10^{-4}\mc$]]`, r`[[$293\Kk$]] ; [[$233\Kk$]]`, r`[[$27\dC$]] ; [[$-196\dC$]]`],
  ["1 hPa = 100 Pa ; 1 bar = 10^{5} Pa ; 1 L = 10^{−3} m³.", "T = θ + 273, donc θ = T − 273.", 'unit'], { cols: 1 });
X('Vérifier la loi de Boyle-Mariotte', 2, r`Des élèves compriment l'air d'une seringue à température constante et relèvent les mesures ci-dessous.`,
  [r`Calculer $P\cdot V$ pour chaque mesure. La loi est-elle vérifiée ?`, r`Quelle serait la pression pour $V=25\mL$ ?`],
  [r`$48\,000$ ; $48\,000$ ; $47\,840$ ; $48\,000$ (en $\mathrm{hPa\cdot mL}$) : produit presque constant ⇒ [[la loi est vérifiée]].`, r`$P=\dfrac{48\,000}{25}$ ⇒ [[$1920\hPa$]]`],
  ["Multiplie colonne par colonne.", "Utilise la valeur moyenne du produit.", 'boyle'], { table: [[r`$V$ (mL)`, '48', '40', '32', '30'], [r`$P$ (hPa)`, '1000', '1200', '1495', '1600']] });
X('Air enfermé dans un flacon', 2, r`Un flacon fermé de $1,5\L$ contient de l'air à $20\dC$ sous la pression $1,0\times10^5\Pa$.`,
  [r`Nommer les quatre variables d'état du gaz.`, r`Calculer la quantité de matière d'air dans le flacon.`],
  [r`[[la pression $P$, le volume $V$, la température $T$ et la quantité de matière $n$]].`, r`$n=\dfrac{PV}{RT}=\dfrac{1,0\times10^5\times1,5\times10^{-3}}{8,314\times293}$ ⇒ [[$\approx${n(150 / (R * 293), 2)}\mol$]]`],
  ["Elles figurent toutes dans PV = nRT.", "Volume en m³ et température en kelvin.", 'pvnrt'], { w: 60, fig: F.SC(170, 78, F.ERL(50, 72, 1.25, 0) + F.R(41, 9, 18, 9, { fill: '#a16207' }) + F.CT(50, 58, 'air', { size: 9 }) + F.THE(116, 66, 54, .5, '20 °C')) });
X('Le volume molaire', 2, r`On cherche le volume occupé par une mole de gaz parfait sous $P=1,013\times10^5\Pa$.`,
  [r`Établir la relation $V_m=\dfrac{RT}{P}$.`, r`Calculer $V_m$ à $0\dC$, puis à $20\dC$.`, r`Pourquoi ne précise-t-on pas la nature du gaz ?`],
  [r`$PV=nRT$ avec $n=1\mol$ et $V=V_m$ ⇒ [[$V_m=\dfrac{RT}{P}$]]`, r`$\dfrac{8,314\times273}{1,013\times10^5}=0,0224\mc$ ⇒ [[$22,4\Lmol$]] ; à $293\Kk$ ⇒ [[$24,0\Lmol$]]`, r`$R$, $T$ et $P$ ne dépendent pas du gaz : [[tous les gaz parfaits ont le même volume molaire]] dans les mêmes conditions.`],
  ["Le volume molaire est le volume de 1 mol.", "Le résultat est en m³ par mol : multiplie par 1000.", 'vm'], { w: 104, fig: F.SC(310, 66, [['H_{2}', '2 g'], ['O_{2}', '32 g'], ['CO_{2}', '44 g']].map(([l, m], i) => F.R(16 + 100 * i, 6, 46, 46, { fill: '#f0fdfa', sw: 1.3 }) + F.CT(39 + 100 * i, 26, l, { size: 11, bold: true }) + F.CT(39 + 100 * i, 41, '1 mol ; ' + m, { size: 7.6 }) + F.CT(39 + 100 * i, 63, 'même volume V_{m}', { size: 8.4 })).join('')) });
X('Plus lourd ou plus léger que l’air ?', 1, r`On considère le méthane $\ce{CH4}$ (gaz naturel) et le propane $\ce{C3H8}$ (gaz en bouteille).`,
  [r`Calculer la densité de chaque gaz par rapport à l'air.`, r`En cas de fuite, où chaque gaz s'accumule-t-il ?`],
  [r`$d(\ce{CH4})=\dfrac{16}{29}$ ⇒ [[$0,55$]] ; $d(\ce{C3H8})=\dfrac{44}{29}$ ⇒ [[$1,52$]]`, r`Le méthane [[monte vers le plafond]] ($d<1$) ; le propane [[reste près du sol]] ($d>1$).`],
  ["Calcule d'abord les deux masses molaires.", "Compare d à 1.", 'dgaz'], { w: 72, fig: F.SC(210, 70, F.PATH('M8 66V8H92V66Z', { fill: '#f8fafc' }) + F.PATH('M118 66V8H202V66Z', { fill: '#f8fafc' }) + [[20, 16], [34, 14], [48, 17], [62, 14], [78, 16], [28, 24], [56, 25], [70, 23]].map(p => F.C(p[0], p[1], 2.4, { fill: F.BLUE })).join('') + [[130, 60], [144, 58], [158, 61], [172, 59], [188, 60], [138, 51], [166, 52], [181, 50]].map(p => F.C(p[0], p[1], 2.4, { fill: F.RED })).join('') + F.CT(50, 44, 'CH_{4}', { size: 10, bold: true }) + F.CT(160, 34, 'C_{3}H_{8}', { size: 10, bold: true })) });
X("La bombe aérosol au soleil", 2, r`Une bombe métallique presque vide contient un gaz à $3,0\bar$ et $20\dC$. On la laisse au soleil : sa température atteint $60\dC$. Son volume ne change pas.`,
  [r`Montrer que $\dfrac{P}{T}$ reste constant.`, r`Calculer la nouvelle pression.`, r`Pourquoi écrit-on « ne pas chauffer » sur la bombe ?`],
  [r`$\dfrac{P}{T}=\dfrac{nR}{V}$ : $n$, $R$ et $V$ sont constants ⇒ [[$\dfrac{P}{T}=$ constante]]`, r`$P_2=P_1\times\dfrac{T_2}{T_1}=3,0\times\dfrac{333}{293}$ ⇒ [[$\approx3,4\bar$]]`, r`La pression augmente avec la température : [[risque d'explosion]].`],
  ["Isole {{P|T}} dans PV = nRT.", "Les températures doivent être en kelvin.", 'etats']);
X("Trouver la masse d'un gaz", 2, r`Une bouteille de $10\L$ contient du dioxygène $\ce{O2}$ à $27\dC$ sous $5,0\times10^5\Pa$.`,
  [r`Calculer la quantité de matière de dioxygène.`, r`En déduire sa masse.`],
  [r`$n=\dfrac{5,0\times10^5\times10\times10^{-3}}{8,314\times300}$ ⇒ [[$\approx${n(5000 / R / 300, 3)}\mol$]]`, r`$m=n\cdot M=2,00\times32$ ⇒ [[$\approx64\g$]]`],
  ["Écris n = {{PV|RT}} avec les unités du Système international.", "M(O_{2}) = 32 g·mol^{−1}.", 'pvnrt'], { w: 60, fig: F.SC(180, 74, F.R(24, 14, 34, 56, { fill: '#e2e8f0', rx: 9 }) + F.R(36, 5, 10, 9, { fill: '#94a3b8', sw: 1 }) + F.CT(41, 46, 'O_{2}', { size: 12, bold: true }) + F.CT(72, 30, 'V = 10 L', { anchor: 'start' }) + F.CT(72, 46, 'P = 5,0 × 10^{5} Pa', { anchor: 'start' }) + F.CT(72, 62, 'θ = 27 °C', { anchor: 'start' })) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
