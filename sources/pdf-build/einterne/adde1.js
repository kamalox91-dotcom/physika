const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const ex = [];
// 10 escalier
ex.push({ t: 'Travail sur une transformation en escalier', s: 4,
  fig: F.clap({ vmax: 10, pmax: 4, vt: 1, pt: 1, curves: [{ pts: [[2, 3], [4, 3], [4, 1.5], [8, 1.5]], c: '#2563eb', arrow: true }], shade: [{ pts: [[2, 0], [2, 3], [4, 3], [4, 1.5], [8, 1.5], [8, 0]] }], points: [{ n: 'A', v: 2, p: 3, dx: -12, dy: -5 }, { n: 'B', v: 4, p: 3 }, { n: 'C', v: 4, p: 1.5, dy: -6, dx: 4 }, { n: 'D', v: 8, p: 1.5, dy: -6 }] }), w: 84, cap: 'Transformation ABCD',
  intro: r`Un gaz parfait passe de l'état $A$ à l'état $D$ par les transformations $AB$, $BC$, $CD$ représentées ci-contre. Pour ce gaz, $U=\dfrac32PV$ et la température en $A$ est $T_A=300\,\K$.`,
  parts: [{ qs: [
    r`Lire les coordonnées de $A$, $B$, $C$, $D$. Nommer chaque transformation.`,
    r`Calculer le travail reçu par le gaz pour chacune des trois transformations.`,
    r`Vérifier que $W_{AD}$ est égal, au signe près, à l'aire grisée.`,
    r`Calculer $U_A$, $U_D$ et $\Delta U_{AD}$.`,
    r`En déduire le transfert thermique total $Q_{AD}$ reçu par le gaz.`,
    r`Calculer la température $T_D$ à l'aide de $\dfrac{PV}T=\text{cte}$.`] }],
  sol: [
    r`**1.** $A(2{,}0\,\mathrm L ;\,3{,}0\,\mathrm{bar})$, $B(4{,}0\,\mathrm L ;\,3{,}0\,\mathrm{bar})$, $C(4{,}0\,\mathrm L ;\,1{,}5\,\mathrm{bar})$, $D(8{,}0\,\mathrm L ;\,1{,}5\,\mathrm{bar})$. $AB$ : isobare ; $BC$ : isochore ; $CD$ : isobare.`,
    r`**2.** $W_{AB}=-3{,}0\times10^5\times2{,}0\times10^{-3}=$ [[$-600\,\J$]] ; $W_{BC}=$ [[$0$]] ; $W_{CD}=-1{,}5\times10^5\times4{,}0\times10^{-3}=$ [[$-600\,\J$]] ; $W_{AD}=$ [[$-1200\,\J$]]`,
    r`**3.** Aire $=3\times10^5\times2\times10^{-3}+1{,}5\times10^5\times4\times10^{-3}=600+600=1200\,\J$ ✔ (détente : $W<0$).`,
    r`**4.** $U_A=\tfrac32\times3\times10^5\times2\times10^{-3}=900\,\J$ ; $U_D=\tfrac32\times1{,}5\times10^5\times8\times10^{-3}=1800\,\J$ ; [[$\Delta U_{AD}=+900\,\J$]]`,
    r`**5.** $Q_{AD}=\Delta U-W=900+1200=$ [[$+2100\,\J$]] (reçu).`,
    r`**6.** $T_D=T_A\dfrac{P_DV_D}{P_AV_A}=300\times\dfrac{1{,}5\times8}{3\times2}=$ [[$600\,\K$]]`],
  aide: ["Travail sur une transformation en escalier", "Isobare : W = −PΔV ; isochore : W = 0.", "|W| = aire sous la courbe ; Q = ΔU − W ; T_D = T_A·(P_DV_D)/(P_AV_A).", 'clap'] });
// 11 masse volumique
{ const P = 1e5, M = 29e-3, T1 = 293, T2 = 303, rho = P * M / (R * T1), Vp = 4.0 * 5.0 * 2.5, m1 = rho * Vp, m2 = P * M / (R * T2) * Vp;
ex.push({ t: 'L\'air d\'une salle de classe', s: 3,
  intro: r`Une salle de classe de dimensions $4{,}0\,\m\times5{,}0\,\m\times2{,}5\,\m$ contient de l'air assimilé à un gaz parfait de masse molaire $M=29\,\mathrm{g\cdot mol^{-1}}$, à la pression $P=1{,}0\times10^5\,\Pa$ (les fenêtres sont ouvertes : la pression est celle de l'extérieur).`,
  parts: [{ qs: [
    r`Calculer le volume de la salle puis la quantité de matière d'air à $20^\circ\mathrm C$.`,
    r`En déduire la masse d'air contenue dans la salle et la masse volumique $\rho$ de l'air.`,
    r`Montrer que $\rho=\dfrac{PM}{RT}$ et retrouver la valeur précédente.`,
    r`La température monte à $30^\circ\mathrm C$ (même pression) : calculer la nouvelle masse d'air dans la salle. Quelle masse d'air est sortie de la salle ?`] }],
  sol: [
    r`**1.** $V=4{,}0\times5{,}0\times2{,}5=$ [[$50\,\mathrm{m^3}$]] ; $n=\dfrac{PV}{RT}=\dfrac{1{,}0\times10^5\times50}{8{,}31\times293}=$ [[$n\approx${sig(P * Vp / (R * T1), 3)}\,\mol$]]`,
    r`**2.** $m=nM=${sig(P * Vp / (R * T1), 3)}\times29\times10^{-3}=$ [[$m\approx${sig(m1, 3)}\,\kg$]] ; $\rho=\dfrac mV=$ [[$\rho\approx${sig(rho, 3)}\,\mathrm{kg\cdot m^{-3}}$]]`,
    r`**3.** $n=\dfrac mM$ et $PV=nRT=\dfrac mMRT$ donc $\rho=\dfrac mV=\dfrac{PM}{RT}=\dfrac{1{,}0\times10^5\times29\times10^{-3}}{8{,}31\times293}\approx${sig(rho, 3)}\,\mathrm{kg\cdot m^{-3}}$ ✔`,
    r`**4.** $m'=\dfrac{PMV}{RT'}=\dfrac{1{,}0\times10^5\times29\times10^{-3}\times50}{8{,}31\times303}\approx$ [[$${sig(m2, 3)}\,\kg$]] ; masse sortie : $${sig(m1, 3)}-${sig(m2, 3)}\approx$ [[$${sig(m1 - m2, 2)}\,\kg$]]`],
  aide: ["L'air d'une salle de classe", "n = PV/(RT) ; m = n·M avec M en kg/mol.", "ρ = m/V = PM/(RT) ; même P : m inversement proportionnelle à T.", 'gp'] }); }
// 12 volume molaire
{ const Vm0 = R * 273 / 1.013e5, Vm25 = R * 298 / 1e5, n = 3.0 / 32, V = n * R * 293 / 1e5;
ex.push({ t: 'Volume molaire d\'un gaz', s: 2,
  intro: r`Le volume molaire d'un gaz parfait est le volume occupé par une mole de gaz dans des conditions de température et de pression données.`,
  parts: [{ qs: [
    r`Établir l'expression du volume molaire $V_m$ en fonction de $R$, $T$ et $P$.`,
    r`Calculer $V_m$ à $0^\circ\mathrm C$ sous $1{,}013\times10^5\,\Pa$, puis à $25^\circ\mathrm C$ sous $1{,}00\times10^5\,\Pa$.`,
    r`Un ballon contient $3{,}0\,\mathrm g$ de dioxygène ($M=32\,\mathrm{g\cdot mol^{-1}}$) à $20^\circ\mathrm C$ sous $1{,}0\times10^5\,\Pa$. Calculer la quantité de matière puis le volume du ballon.`] }],
  sol: [
    r`**1.** $V=\dfrac{nRT}P$ donc $V_m=\dfrac Vn=$ [[$\dfrac{RT}{P}$]].`,
    r`**2.** À $0^\circ\mathrm C$ : $V_m=\dfrac{8{,}31\times273}{1{,}013\times10^5}=$ [[$${sig(Vm0 * 1e3, 3)}\,\mathrm{L\cdot mol^{-1}}$]] ; à $25^\circ\mathrm C$ : $V_m=\dfrac{8{,}31\times298}{1{,}00\times10^5}=$ [[$${sig(Vm25 * 1e3, 3)}\,\mathrm{L\cdot mol^{-1}}$]]`,
    r`**3.** $n=\dfrac mM=\dfrac{3{,}0}{32}=$ [[$n\approx${sig(n, 3)}\,\mol$]] ; $V=nV_m=\dfrac{nRT}{P}=$ [[$V\approx${sig(V * 1e3, 3)}\,\mathrm L$]]`],
  aide: ["Volume molaire d'un gaz", "PV = nRT donne V/n = RT/P.", "n = m/M ; V = n·Vm.", 'gp'] }); }
// 13 bilan de signes
ex.push({ t: 'Bilan de signes', s: 3,
  intro: r`Pour chaque situation, indiquer le signe de $W$, de $Q$ et de $\Delta U$ (« $+$ », « $-$ » ou « $0$ ») reçu par le système indiqué, et dire si sa température augmente, diminue ou reste constante (système gaz parfait pour a–d).`,
  table: [[r`Situation`, r`$W$`, r`$Q$`, r`$\Delta U$`, r`$T$`], ['a. Gaz comprimé très rapidement dans une pompe calorifugée', '?', '?', '?', '?'], ['b. Gaz qui se détend lentement en repoussant un piston, en restant à la température du thermostat', '?', '?', '?', '?'], ['c. Gaz chauffé dans une enceinte rigide', '?', '?', '?', '?'], ['d. Gaz refroidi sous un piston libre à pression constante', '?', '?', '?', '?'], ['e. Palet qui glisse jusqu\'à l\'arrêt (système isolé {palet + table})', '?', '?', '?', '?']],
  parts: [{ qs: [
    r`Compléter le tableau en justifiant chaque ligne par une relation (premier principe, $W=-P\Delta V$, etc.).`,
    r`Pour la situation $b$, citer l'énergie qui est cédée au milieu extérieur et celle qui est reçue.`] }],
  sol: [
    r`**1.** (a) $W>0$ (compression), $Q=0$ (calorifugée) : $\Delta U=W>0$, $T$ **augmente**. (b) $W<0$ (détente), isotherme : $\Delta U=0$, donc $Q=-W>0$ ; $T$ **constante**. (c) $\Delta V=0$ donc $W=0$ ; $Q>0$ : $\Delta U=Q>0$, $T$ **augmente**. (d) $Q<0$ ; $V$ diminue donc $W>0$ ; $\Delta U=W+Q<0$ (car $T$ diminue) ; $T$ **diminue**. (e) Système isolé : $W=0$, $Q=0$ donc $\Delta U=0$ au total ; mais l'énergie cinétique du palet diminue et son énergie interne augmente : $T$ du palet et de la table **augmente** légèrement.`,
    r`**2.** Le gaz **cède** du travail à l'extérieur (il repousse le piston) et **reçoit** de la chaleur du thermostat, en quantité égale : $Q=-W$.`],
  aide: ["Bilan de signes", "Reçu : signe + ; cédé : signe − ; ΔU = W + Q.", "Isotherme : ΔU = 0 ; adiabatique : Q = 0 ; isochore : W = 0.", 'premier'] });
// 14 agitateur
{ const P = 40, t = 600, W = P * t, C = 8.4e3, dT = 2.5, dU = C * dT, eta = dU / W;
ex.push({ t: 'L\'agitateur motorisé', s: 3,
  intro: r`Un moteur entraîne une hélice qui brasse de l'eau dans un récipient calorifugé. La puissance moyenne du moteur transmise à l'eau est $\mathcal P=40\,\mathrm W$ pendant $t=10\,\mathrm{min}$. L'ensemble {eau + récipient + hélice} a une capacité thermique $C=8{,}4\times10^3\,\JK$ ; la température augmente de $\Delta T=2{,}5\,\K$.`,
  parts: [{ qs: [
    r`Calculer le travail $W$ fourni à l'ensemble pendant $10\,\mathrm{min}$ ($W=\mathcal P\,t$).`,
    r`Calculer la variation d'énergie interne mesurée $\Delta U=C\Delta T$.`,
    r`Calculer le rendement $\eta=\dfrac{\Delta U}{W}$ et donner deux causes de la différence.`,
    r`Quelle serait l'élévation de température si $\eta=100\,\%$ ?`] }],
  sol: [
    r`**1.** $t=10\times60=600\,\mathrm s$ ; $W=\mathcal Pt=40\times600=$ [[$W=${sig(W, 3)}\,\J$]]`,
    r`**2.** $\Delta U=C\Delta T=8{,}4\times10^3\times2{,}5=$ [[$\Delta U=${sig(dU, 3)}\,\J$]]`,
    r`**3.** $\eta=\dfrac{${sig(dU, 3)}}{${sig(W, 3)}}=$ [[$\eta=${sig(eta * 100, 3)}\,\%$]] ; pertes : fuites thermiques à travers les parois, énergie cinétique du liquide, vibrations et bruit.`,
    r`**4.** $\Delta T'=\dfrac{W}{C}=\dfrac{${sig(W, 3)}}{8{,}4\times10^3}=$ [[$\Delta T'\approx${sig(W / C, 3)}\,\K$]]`],
  aide: ["L'agitateur motorisé", "W = P·t avec t en secondes.", "ΔU = C·ΔT ; η = ΔU / W.", 'joule'] }); }
module.exports = ex;
