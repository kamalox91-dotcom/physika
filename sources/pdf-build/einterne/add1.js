const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const ex = [];
// 6 parcours isotherme + isochore
{ const n = 1e5 * 6e-3 / (R * 300), P3 = 3e5 * 450 / 300;
ex.push({ t: 'Compression puis chauffage', s: 3,
  fig: F.clap({ vmax: 8, pmax: 5, vt: 1, pt: 1, curves: [{ pts: F.iso(6, 2, 6), c: '#2563eb', arrow: true }, { pts: [[2, 3], [2, 4.5]], c: '#f58220', arrow: true }], points: [{ n: '1', v: 6, p: 1 }, { n: '2', v: 2, p: 3 }, { n: '3', v: 2, p: 4.5, dx: -12 }] }), w: 80, cap: 'Transformations 1→2 (isotherme) puis 2→3',
  intro: r`Un gaz parfait, dans l'état 1 ($P_1=1{,}0\,\mathrm{bar}$, $V_1=6{,}0\,\mathrm L$, $T_1=300\,\K$), est d'abord comprimé lentement à température constante jusqu'à $V_2=2{,}0\,\mathrm L$ : il reçoit alors le travail $W_{12}=+660\,\J$. Puis, à volume constant, il reçoit le transfert thermique $Q_{23}=+450\,\J$ ; sa capacité thermique est $C=3{,}0\,\JK$.`,
  parts: [{ h: 'Partie A – Transformation 1 → 2', qs: [
    r`Calculer $P_2$. Donner $\Delta U_{12}$ et $Q_{12}$.`] }, { h: 'Partie B – Transformation 2 → 3', qs: [
    r`Donner $W_{23}$ puis $\Delta U_{23}$.`,
    r`Calculer $\Delta T_{23}$ avec $\Delta U=C\,\Delta T$ puis la température $T_3$.`,
    r`Calculer la pression $P_3$ à l'aide de $PV=nRT$ (avec $\dfrac{P_3V_3}{T_3}=\dfrac{P_1V_1}{T_1}$).`] }, { h: 'Partie C – Bilan', qs: [
    r`Calculer $W_{tot}$, $Q_{tot}$ et $\Delta U_{tot}$ entre 1 et 3 ; vérifier $\Delta U_{tot}=W_{tot}+Q_{tot}$.`] }],
  sol: [
    r`@Partie A`,
    r`**1.** Boyle : $P_2=P_1\dfrac{V_1}{V_2}=1{,}0\times\dfrac{6{,}0}{2{,}0}=$ [[$P_2=3{,}0\,\mathrm{bar}$]] ; isotherme d'un gaz parfait : [[$\Delta U_{12}=0$]] donc $Q_{12}=-W_{12}=$ [[$-660\,\J$]].`,
    r`@Partie B`,
    r`**2.** Volume constant : [[$W_{23}=0$]] ; $\Delta U_{23}=Q_{23}=$ [[$+450\,\J$]].`,
    r`**3.** $\Delta T_{23}=\dfrac{450}{3{,}0}=$ [[$150\,\K$]] ; $T_3=300+150=$ [[$450\,\K$]].`,
    r`**4.** $P_3=P_1\dfrac{V_1}{V_3}\dfrac{T_3}{T_1}=1{,}0\times\dfrac{6{,}0}{2{,}0}\times\dfrac{450}{300}=$ [[$P_3=4{,}5\,\mathrm{bar}$]]`,
    r`@Partie C`,
    r`**5.** $W_{tot}=660+0=660\,\J$ ; $Q_{tot}=-660+450=-210\,\J$ ; $\Delta U_{tot}=0+450=450\,\J$ ; $W_{tot}+Q_{tot}=660-210=450\,\J$ [[$=\Delta U_{tot}$]] ✔`],
  aide: ["Compression puis chauffage", "Isotherme : ΔU = 0 donc Q = −W ; isochore : W = 0 donc ΔU = Q.", "ΔT = ΔU / C puis P₃V₃/T₃ = P₁V₁/T₁.", 'transf'] }); }
// 7 plongée
{ const V = 12e-3, P = 200e5, T = 288, n = P * V / (R * T), V1 = n * R * T / 1e5, Vu = (200 - 50) * 12, t = Vu / 15;
ex.push({ t: 'Bouteille de plongée', s: 2,
  intro: r`Une bouteille de plongée de volume $V=12\,\mathrm L$ contient de l'air (gaz parfait) sous la pression $P=200\,\mathrm{bar}$ à $15^\circ\mathrm C$. Un plongeur consomme $15\,\mathrm L$ d'air par minute, volume mesuré sous la pression de $1{,}0\,\mathrm{bar}$ à la même température ; il doit garder une réserve : la pression dans la bouteille ne doit pas descendre sous $50\,\mathrm{bar}$.`,
  parts: [{ qs: [
    r`Calculer la quantité de matière d'air contenue dans la bouteille pleine.`,
    r`Quel volume occuperait cet air à $1{,}0\,\mathrm{bar}$ et $15^\circ\mathrm C$ ?`,
    r`Quel volume d'air (à $1{,}0\,\mathrm{bar}$) peut-on utiliser, en respectant la réserve ?`,
    r`En déduire la durée maximale de la plongée dans ces conditions.`] }],
  sol: [
    r`**1.** $T=288\,\K$ ; $n=\dfrac{PV}{RT}=\dfrac{2{,}0\times10^7\times12\times10^{-3}}{8{,}31\times288}=$ [[$n\approx${sig(n, 3)}\,\mol$]]`,
    r`**2.** $V'=\dfrac{nRT}{P'}=\dfrac{PV}{P'}=200\times12=$ [[$${sig(V1 * 1e3, 3)}\,\mathrm L$]] à $1{,}0\,\mathrm{bar}$ (loi de Boyle-Mariotte, $T$ constante).`,
    r`**3.** Il reste $50\,\mathrm{bar}$ : volume utilisable $=(200-50)\times12=$ [[$${Vu}\,\mathrm L$]] à $1{,}0\,\mathrm{bar}$.`,
    r`**4.** $t=\dfrac{${Vu}}{15}=$ [[$${t}\,\mathrm{min}$]] soit $2\,\mathrm h$.`],
  aide: ["Bouteille de plongée", "n = PV/(RT) avec P en Pa, V en m³.", "À T constante : P₁V₁ = P₂V₂ ; volume utilisable = (200 − 50)×12 L à 1 bar.", 'iso'] }); }
// 8 graphe lineaire
{ const m = 10, h = 2.0, C = 2100, d = m * g * h / C, pts = [5, 10, 15, 20, 25].map(N => [N, +(N * d).toFixed(2)]);
ex.push({ t: 'Mesurer une capacité thermique', s: 3,
  fig: F.clap({ vmax: 25, pmax: 2.5, vt: 5, pt: 0.5, xl: 'N', yl: 'ΔT (K)', curves: [{ pts: [[0, 0], [25, 25 * d]], c: '#2563eb' }], points: pts.map(q => ({ n: '', v: q[0], p: q[1] })), W: 220, H: 140 }), w: 74, cap: 'Élévation de température en fonction du nombre de descentes',
  intro: r`Dans une expérience de type Joule, une masse $m=10\,\kg$ tombe $N$ fois d'une hauteur $h=2{,}0\,\m$ en entraînant des pales dans l'eau d'un calorimètre isolé. Après $N$ descentes, on mesure l'élévation de température $\Delta T$ de l'ensemble.`,
  table: [[r`$N$`, '5', '10', '15', '20', '25'], [r`$\Delta T$ (K)`, '0,48', '0,95', '1,43', '1,90', '2,38']],
  parts: [{ qs: [
    r`Exprimer le travail reçu par le système après $N$ descentes en fonction de $m$, $g$, $h$ et $N$.`,
    r`Montrer que $\Delta T=\dfrac{mgh}{C}\,N$. Quelle est la nature de la courbe $\Delta T=f(N)$ ?`,
    r`Calculer la pente $a$ de la droite tracée (à partir de deux points) et en déduire la capacité thermique $C$.`,
    r`Combien de descentes faudrait-il pour élever la température de $5{,}0\,\K$ ?`] }],
  sol: [
    r`**1.** Une descente : $mgh$ ; pour $N$ descentes : [[$W=N\,mgh$]].`,
    r`**2.** $Q=0$ donc $\Delta U=W=Nmgh$ ; or $\Delta U=C\Delta T$ donc [[$\Delta T=\dfrac{mgh}{C}N$]] : $\Delta T$ est **proportionnelle** à $N$ : droite passant par l'origine.`,
    r`**3.** Avec les points $(0\,;0)$ et $(25\,;2{,}38)$ : $a=\dfrac{2{,}38}{25}=9{,}5\times10^{-2}\,\mathrm{K}$ par descente ; $a=\dfrac{mgh}C$ donc $C=\dfrac{10\times10\times2{,}0}{9{,}5\times10^{-2}}=$ [[$C\approx2{,}1\times10^{3}\,\JK$]]`,
    r`**4.** $N=\dfrac{\Delta T}a=\dfrac{5{,}0}{9{,}5\times10^{-2}}\approx$ [[$53$ descentes]]`],
  aide: ["Mesurer une capacité thermique", "W = N·m·g·h ; Q = 0 donc ΔU = W = C·ΔT.", "ΔT = (mgh/C)·N : pente a = mgh/C.", 'joule'] }); }
module.exports = ex;
