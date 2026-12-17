const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const ex = [];
// 6 ballon isobare
{ const V1 = 2.0e-3, T1 = 293, T2 = 278, V2 = V1 * T2 / T1, W = -1.0e5 * (V2 - V1);
ex.push({ t: 'Ballon refroidi', s: 2,
  intro: r`Un ballon de baudruche contient $V_1=2{,}0\,\mathrm L$ d'air à $20^\circ\mathrm C$. On le place dehors où la température est $5^\circ\mathrm C$. La pression de l'air dans le ballon reste égale à $P_0=1{,}0\times10^5\,\Pa$.`,
  parts: [{ qs: [
    r`Quelle est la nature de la transformation ? Exprimer $\dfrac{V}{T}$ avec $PV=nRT$.`,
    r`Calculer le volume final $V_2$ du ballon.`,
    r`Calculer le travail $W$ reçu par l'air. Est-il moteur ou résistant pour l'air du ballon ?`,
    r`L'air cède $Q=-12{,}0\,\J$. Calculer $\Delta U$ et conclure.`] }],
  sol: [
    r`**1.** $P$ constante : transformation **isobare**. $PV=nRT$ donne $\dfrac VT=\dfrac{nR}P=\text{cte}$.`,
    r`**2.** $T_1=293\,\K$ ; $T_2=278\,\K$ ; $V_2=V_1\dfrac{T_2}{T_1}=2{,}0\times\dfrac{278}{293}=$ [[$V_2\approx${sig(V2 * 1e3, 3)}\,\mathrm L$]]`,
    r`**3.** $W=-P_0(V_2-V_1)=-1{,}0\times10^5\times(${sig(V2 * 1e3, 3)}-2{,}0)\times10^{-3}=$ [[$W\approx+${sig(W, 2)}\,\J$]] : l'air **reçoit** du travail (travail moteur pour lui : l'atmosphère comprime le ballon).`,
    r`**4.** $\Delta U=W+Q\approx${sig(W, 2)}-12{,}0=$ [[$\Delta U\approx${sig(W - 12, 2)}\,\J$]] $<0$ : l'énergie interne de l'air diminue, sa température baisse.`],
  aide: ["Ballon refroidi", "P constante : V/T = constante (T en kelvin).", "W = −P(V₂ − V₁) ; ΔU = W + Q.", 'wpress'] }); }
// 7 isotherme vs adiabatique
{ ex.push({ t: 'Compression isotherme ou adiabatique', s: 3,
  fig: F.clap({ vmax: 8, pmax: 8, vt: 1, pt: 1, curves: [{ pts: F.iso(6, 2, 6), c: '#2563eb', arrow: true }, { pts: Array.from({ length: 25 }, (_, i) => { const v = 6 - 4 * i / 24; return [v, Math.pow(6 / v, 5 / 3)]; }), c: '#f58220', arrow: true }], points: [{ n: '1', v: 6, p: 1 }, { n: '2', v: 2, p: 3 }, { n: "2'", v: 2, p: 6.2 }] }), w: 80, cap: 'Compression 1→2 (isotherme) et 1→2\' (adiabatique)',
  intro: r`Un gaz parfait est dans l'état 1 ($P_1=1{,}0\,\mathrm{bar}$, $V_1=6{,}0\,\mathrm L$, $T_1=300\,\K$). On le comprime jusqu'à $V=2{,}0\,\mathrm L$ de deux façons : lentement à $T$ constante (état 2, $P_2=3{,}0\,\mathrm{bar}$) ou très rapidement dans un cylindre calorifugé (état 2', $P_{2'}=6{,}2\,\mathrm{bar}$). Pour ce gaz, $U=\dfrac32PV$.`,
  parts: [{ qs: [
    r`Calculer $U_1$, $U_2$ et $U_{2'}$. En déduire $\Delta U_{12}$ et $\Delta U_{12'}$.`,
    r`Pour la compression adiabatique, donner $Q$ puis $W_{12'}$.`,
    r`Pour la compression isotherme, le travail reçu est $W_{12}=+660\,\J$. Calculer $Q_{12}$.`,
    r`Calculer la température $T_{2'}$ en utilisant $\dfrac{PV}{T}=\text{cte}$.`,
    r`Laquelle des deux compressions nécessite le plus de travail ? Comparer les deux courbes sur le diagramme et justifier.`] }],
  sol: [
    r`**1.** $U_1=\tfrac32\times10^5\times6\times10^{-3}=900\,\J$ ; $U_2=\tfrac32\times3\times10^5\times2\times10^{-3}=900\,\J$ ; $U_{2'}=\tfrac32\times6{,}2\times10^5\times2\times10^{-3}=1860\,\J$. [[$\Delta U_{12}=0$]] ; [[$\Delta U_{12'}=+960\,\J$]]`,
    r`**2.** Adiabatique : [[$Q=0$]] ; $W_{12'}=\Delta U-Q=$ [[$+960\,\J$]].`,
    r`**3.** $\Delta U_{12}=0$ donc $Q_{12}=-W_{12}=$ [[$-660\,\J$]] (chaleur cédée).`,
    r`**4.** $T_{2'}=T_1\dfrac{P_{2'}V_{2'}}{P_1V_1}=300\times\dfrac{6{,}2\times2{,}0}{1{,}0\times6{,}0}=$ [[$T_{2'}\approx620\,\K$]]`,
    r`**5.** La compression adiabatique : $960\,\J>660\,\J$. Sur le diagramme, la courbe adiabatique est **au-dessus** de l'isotherme (la pression finale est plus grande), l'aire sous la courbe est plus grande : il faut fournir plus de travail, car le gaz ne peut pas céder de chaleur et sa température monte.`],
  aide: ["Compression isotherme ou adiabatique", "U = 3/2 PV ; adiabatique : Q = 0 donc W = ΔU.", "Isotherme : ΔU = 0 donc Q = −W. Compare ensuite les aires.", 'clap'] }); }
// 8 comptage de carreaux
{ ex.push({ t: 'Estimer un travail par comptage de carreaux', s: 3,
  fig: F.clap({ vmax: 5, pmax: 5, vt: 1, pt: 1, curves: [{ pts: F.iso(4, 1, 4), c: '#2563eb', arrow: true }], shade: [{ pts: [[1, 0], ...F.iso(4, 1, 4), [4, 0]] }], points: [{ n: 'A', v: 1, p: 4 }, { n: 'B', v: 4, p: 1 }], W: 230, H: 150 }), w: 84, cap: 'Détente isotherme AB',
  intro: r`Un gaz parfait subit la détente isotherme $AB$ représentée ci-contre (chaque carreau correspond à $1\,\mathrm{bar}$ en ordonnée et à $1\,\mathrm L$ en abscisse).`,
  parts: [{ qs: [
    r`Quelle est l'énergie représentée par un carreau, en joule ?`,
    r`En comptant les carreaux sous la courbe entre $A$ et $B$ (on compte pour un carreau les morceaux supérieurs à la moitié), estimer l'aire en nombre de carreaux puis en joule.`,
    r`En déduire le travail $W_{AB}$ reçu par le gaz, en précisant son signe.`,
    r`Donner $\Delta U_{AB}$ puis le transfert thermique $Q_{AB}$ et son sens.`,
    r`Un calcul numérique précis donne $|W|\approx554\,\J$. Calculer l'écart relatif avec votre estimation.`] }],
  sol: [
    r`**1.** $1\,\mathrm{bar}\times1\,\mathrm L=10^5\times10^{-3}=$ [[$100\,\J$]] par carreau.`,
    r`**2.** On compte environ $5{,}5$ carreaux (colonne de $1$ à $2$ : $\approx2{,}8$ ; de $2$ à $3$ : $\approx1{,}6$ ; de $3$ à $4$ : $\approx1{,}2$) ; l'aire est donc [[$\approx550\,\J$]].`,
    r`**3.** Détente : le gaz cède du travail : [[$W_{AB}\approx-5{,}5\times10^{2}\,\J$]].`,
    r`**4.** Isotherme d'un gaz parfait : [[$\Delta U_{AB}=0$]] donc $Q_{AB}=-W_{AB}\approx$ [[$+5{,}5\times10^{2}\,\J$]] : le gaz **reçoit** de la chaleur.`,
    r`**5.** Écart relatif $=\dfrac{|550-554|}{554}\approx$ [[$0{,}7\,\%$]] (le résultat dépend du comptage : l'ordre de grandeur est correct).`],
  aide: ["Estimer un travail par comptage de carreaux", "1 carreau = 1 bar × 1 L = 100 J.", "Détente → W < 0 ; isotherme → ΔU = 0 donc Q = −W.", 'clap'] }); }
module.exports = ex;
