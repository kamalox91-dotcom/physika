const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const gF = plot({ W: 270, H: 108, l: 28, x: [0, 80, 10], y: [0, 6, 1], xl: 'V₂ (mL)', yl: 'n(Fe³⁺) (mmol)', sub: 5, curves: [{ pts: [[0, 0], [50, 5], [80, 5]], marks: [[10, 1], [20, 2], [30, 3], [40, 4], [60, 5], [70, 5]] }] });
const ss = [.2, .3, .4, .5, .6], gA = plot({ W: 240, H: 128, l: 28, x: [0, .7, .1], y: [0, 14, 2], xd: 1, xl: 'sin α', yl: 'v²/d (m·s⁻²)', sub: 5, curves: [{ pts: [[.0510, 0], [.7, 12.72]], marks: ss.map(s => [s, 2 * (9.8 * s - .5)]) }] });
function figB() {
  const w = world(48, 10, 74), h = 1.5 * .5, xb = 1.5 * cos(30), xc = xb + 1.35, a = seq(0, 90).map(t => [xc + .5 * sin(t), .5 - .5 * cos(t)]);
  let s = fill(w, [[0, h], [xb, 0], [xc, 0], ...a, [xc + .62, .5]], 82) + track(w, [[0, h], [xb, 0]], { c: S.RED }) + track(w, [[xb, 0], [xc, 0]], { c: S.RED }) + track(w, a) + track(w, [[xc + .5, .5], [xc + .62, .5]], { w: 1.2 });
  s += S.BLOCK(w.X(.09), w.Y(h - .05) - .5, { rot: 30, w: 11, h: 7 }) + dash(...w.p(xb, 0), w.X(xb) - 36, w.Y(0)) + ang(...w.p(xb, 0), 18, 150, 180, 'α', -24, -3.5) + dash(...w.p(xc, .5), ...w.p(xc, 0)) + dash(...w.p(xc, .5), ...w.p(xc + .5, .5)) + S.M(w.X(xc) - 5, w.Y(.25), 'r') + S.A(w.X(xc + .5), w.Y(.52) - 2, w.X(xc + .5), w.Y(.52) - 22, { c: S.BLUE, dash: '3 2' });
  s += dot(w, 0, h, 'A', 1, -10) + dot(w, xb, 0, 'B', 0, 11) + dot(w, xc, 0, 'C', 0, 11) + dot(w, xc, .5, 'O', -5, -3) + dot(w, xc + .5, .5, 'D', 8, -3);
  return S.SVG(w.X(xc + .62) + 12, 88, s);
}
function figT() {
  let s = S.G(10, 104, 8) + S.L(76, 8, 76, 26, { w: 1.4 }) + S.C(76, 26, 14, { fill: '#e4ebf7', stroke: S.INK, w: 1.5 }) + S.C(76, 26, 1.8) + S.A(76, 26, 86, 16.4, { c: S.GRY, w: 1 }) + S.M(84, 28, 'r') + S.V(103, 27, 'tambour', { size: 7, anchor: 'start' }) + S.L(62, 26, 62, 66, { w: 1.2 }) + S.R(50, 66, 24, 20, { fill: '#fde7c4' }) + S.M(62, 80, 'M') + S.L(46, 48, 46, 104, { w: 2, c: S.GRY }) + S.L(78, 48, 78, 104, { w: 2, c: S.GRY }) + S.V(84, 78, 'rails', { size: 7, anchor: 'start' }) + S.G(36, 90, 104);
  s += S.A(62, 64, 62, 46, { c: S.BLUE }) + S.M(55, 54, 'T', { color: S.BLUE }) + S.PATH('M92,12 A22,22 0 0 1 98,24', { c: S.RED, w: 1.1 });
  const z = [[104, 97, '①', '0,80 m'], [97, 46, '②', '10 m'], [46, 40, '③', '0,64 m']];
  s += S.L(24, 104, 24, 38, { w: 1.1 }) + [104, 94, 48, 38].map(y => S.L(21, y, 27, y, { w: 1.1 })).join('') + S.V(17, 101.5, '① 0,80 m', { size: 6.8, anchor: 'end' }) + S.V(17, 73.5, '② 10 m', { size: 6.8, anchor: 'end' }) + S.V(17, 45.5, '③ 0,64 m', { size: 6.8, anchor: 'end' });
  return `<svg class="fsvg" viewBox="-34 0 170 112"` + S.SVG(136, 112, s).slice(S.SVG(136, 112, s).indexOf(' xmlns'));
}
module.exports = { meta, n: 3, titre: 'Eau minérale (ion manquant, dureté) · ions fer(II) et permanganate : n(Fe³⁺) = f(V₂) · mesurer g sur un banc incliné (graphe) · monte-charge en trois phases',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; O 16,0 ; Na 23,0 ; Mg 24,3 ; S 32,0 ; Cl 35,5 ; K 39,1 ; Ca 40,1.`,
  ex: [
    { t: "L'étiquette d'une eau minérale", pts: '3,5', page: 1,
      intro: r`L'étiquette d'une eau minérale donne les concentrations massiques de ses ions. Celle des ions hydrogénocarbonate $\ce{HCO3-}$ est effacée.`,
      table: [['Ion', '$\\ce{Ca^2+}$', '$\\ce{Mg^2+}$', '$\\ce{Na+}$', '$\\ce{K+}$', '$\\ce{SO4^2-}$', '$\\ce{Cl-}$', '$\\ce{HCO3-}$'], ['$C_m$ ($\\u{mg\\cdot L^{-1}}$)', '80,2', '24,3', '11,5', '3,91', '48,0', '17,75', '?']],
      qs: [['1', r`Calculer, en $\u{mmol\cdot L^{-1}}$, les concentrations effectives des six ions connus.`], ['0,75', r`En écrivant que l'eau est électriquement neutre, déterminer $[\ce{HCO3-}]$, puis la valeur effacée.`], ['0,5', r`La dureté d'une eau vaut $1\u{°f}$ quand $[\ce{Ca^2+}]+[\ce{Mg^2+}]=0,10\u{mmol\cdot L^{-1}}$. Calculer la dureté de cette eau. Quel volume d'eau distillée faut-il ajouter à $1,0\u{L}$ pour la ramener à $20\u{°f}$ ?`],
        ['0,75', r`On veut porter $[\ce{Mg^2+}]$ à $3,0\u{mmol\cdot L^{-1}}$ dans une bouteille de $1,5\u{L}$. Quelle masse de $\ce{MgCl2},\;6\,\ce{H2O}$ faut-il dissoudre (volume constant) ?`], ['0,5', r`Quelle est alors la nouvelle concentration $[\ce{Cl-}]$ ? L'électroneutralité est-elle conservée ? Justifier.`]],
      sol: [r`$[X]=\dfrac{C_m}{M}$ : $[\ce{Ca^2+}]=\dfrac{80,2}{40,1}=$ [[$2,00$]] ; $[\ce{Mg^2+}]=$ [[$1,00$]] ; $[\ce{Na+}]=$ [[$0,500$]] ; $[\ce{K+}]=$ [[$0,100$]] ; $[\ce{SO4^2-}]=\dfrac{48,0}{96,0}=$ [[$0,500$]] ; $[\ce{Cl-}]=$ [[$0,500$]] (en $\u{mmol\cdot L^{-1}}$).`,
        r`$2[\ce{Ca^2+}]+2[\ce{Mg^2+}]+[\ce{Na+}]+[\ce{K+}]=[\ce{HCO3-}]+2[\ce{SO4^2-}]+[\ce{Cl-}]$ ⇒ $6,60=[\ce{HCO3-}]+1,50$ ⇒ [[$[\ce{HCO3-}]=5,10\u{mmol\cdot L^{-1}}$]] ; $5,10\times61,0$ ⇒ [[$C_m\approx311\u{mg\cdot L^{-1}}$]]`,
        r`$\dfrac{3,00}{0,10}$ ⇒ [[$30\u{°f}$]]. Il faut diviser par $1,5$ : le volume final est $1,5\u{L}$ ⇒ ajouter [[$0,50\u{L}$]]`,
        r`Il manque $2,0\u{mmol\cdot L^{-1}}$, soit $2,0\times1,5=3,0\u{mmol}$. $M=24,3+71,0+108=203,3\u{g\cdot mol^{-1}}$ ⇒ [[$m\approx0,61\u{g}$]]`,
        r`$[\ce{Cl-}]=0,50+2\times2,0$ ⇒ [[$4,5\u{mmol\cdot L^{-1}}$]]. **Oui** : on ajoute $2\times2,0=4,0\u{mmol\cdot L^{-1}}$ de charges positives et autant de négatives ; le solide est neutre.`] },
    { t: 'Ions fer(II) et permanganate', pts: '3,5', page: 1, left: 1,
      intro: r`À $V_1=50\u{mL}$ de solution de sulfate de fer(II), de concentration $C_1$ inconnue, on ajoute un volume $V_2$ de solution de permanganate de potassium à $C_2=2,0\times10^{-2}\u{mol\cdot L^{-1}}$ : $\ce{MnO4-_{(aq)} + 5Fe^2+_{(aq)} + 8H3O+_{(aq)} -> Mn^2+_{(aq)} + 5Fe^3+_{(aq)} + 12H2O_{(l)}}$. Les ions $\ce{H3O+}$ sont en excès ; $\ce{MnO4-}$ est violet. On recommence avec plusieurs volumes $V_2$ et on mesure la quantité finale de $\ce{Fe^3+}$.`,
      fig: gF, w: 90,
      qs: [['0,75', r`Dresser le tableau d'avancement (quantités initiales $n_1$ de $\ce{Fe^2+}$ et $n_2$ de $\ce{MnO4-}$).`], ['0,5', r`Interpréter les deux parties du graphe : quel est le réactif limitant dans chacune ?`], ['0,75', r`Lire le volume $V_2$ qui donne le mélange stœchiométrique. Montrer que $C_1=\dfrac{5C_2V_2}{V_1}$ et calculer $C_1$.`],
        ['0,75', r`Pour $V_2=20\u{mL}$, calculer les quantités finales de $\ce{Fe^2+}$, $\ce{Fe^3+}$ et $\ce{Mn^2+}$. Le mélange est-il violet ?`], ['0,75', r`Pour $V_2=70\u{mL}$, calculer les concentrations finales de $\ce{MnO4-}$, $\ce{Mn^2+}$ et $\ce{Fe^3+}$.`]],
      sol: ['§' + avance(['\\ce{MnO4-}', '\\ce{5Fe^2+}', '\\ce{8H3O+}', '\\ce{Mn^2+}', '\\ce{5Fe^3+}', '\\ce{12H2O}'], 2, [['État initial', '$0$', '$n_2$', '$n_1$', 'excès', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_2-x$', '$n_1-5x$', 'excès', '$x$', '$5x$', 'excès'], ['État final', '$x_{max}$', '$n_2-x_{max}$', '$n_1-5x_{max}$', 'excès', '$x_{max}$', '$5x_{max}$', 'excès']]),
        r`Partie croissante : $n(\ce{Fe^3+})=5C_2V_2$ augmente avec $V_2$ : $\ce{MnO4-}$ est limitant. Palier : tout le fer(II) a réagi, $\ce{Fe^2+}$ est limitant.`,
        r`On lit [[$V_2=50\u{mL}$]]. Les deux réactifs s'épuisent ensemble : $x_{max}=C_2V_2=\dfrac{C_1V_1}5$, d'où la relation. $C_1=\dfrac{5\times2,0\times10^{-2}\times50}{50}$ ⇒ [[$C_1=0,10\u{mol\cdot L^{-1}}$]]`,
        r`$x_{max}=C_2V_2=0,40\u{mmol}$ ; $n(\ce{Fe^2+})=5,0-2,0$ ⇒ [[$3,0\u{mmol}$]] ; $n(\ce{Fe^3+})=$ [[$2,0\u{mmol}$]] ; $n(\ce{Mn^2+})=$ [[$0,40\u{mmol}$]]. **Non** : tout $\ce{MnO4-}$ a disparu.`,
        r`$n_2=1,4\u{mmol}$ ; $x_{max}=1,0\u{mmol}$ ; $V=120\u{mL}$. $[\ce{MnO4-}]=\dfrac{0,40}{120}=$ [[$3,3\times10^{-3}$]] ; $[\ce{Mn^2+}]=\dfrac{1,0}{120}=$ [[$8,3\times10^{-3}$]] ; $[\ce{Fe^3+}]=\dfrac{5,0}{120}=$ [[$4,2\times10^{-2}$]] (en $\u{mol\cdot L^{-1}}$).`] },
    { t: "Mesurer g avec un banc incliné", pts: '7,5', page: 2,
      intro: r`Un mobile ponctuel, de masse $m=200\u{g}$, est lâché sans vitesse en $A$ sur un banc $AB$ incliné d'un angle α réglable. Le frottement a la même intensité $f$ pour tous les angles. Un capteur donne la vitesse $v$ après un parcours $d$. Le graphe représente $\dfrac{v^2}{d}$ en fonction de $\sin\alpha$. **Dans cet exercice, $g$ est inconnue.**`,
      figs: [{ svg: gA, w: 78 }, { svg: figB(), w: 82 }],
      qs: [['1', r`Montrer que $\dfrac{v^2}d=2g\sin\alpha-\dfrac{2f}m$.`, 'Exploitation du graphe'], ['1,5', r`Déterminer graphiquement $g$ et $f$. Expliquer la méthode.`], ['1', r`Que représente le point où la droite coupe l'axe des abscisses ? En déduire l'angle au-dessous duquel le mobile ne démarre pas.`],
        ['0,75', r`On fixe $\alpha=30°$ et $AB=1,5\u{m}$. Calculer $v_B$.`, 'Le parcours ABCD'], ['0,75', r`Le mobile parcourt ensuite $BC=2,0\u{m}$, horizontal, avec le même frottement $f$. Calculer $v_C$.`], ['1,25', r`Il aborde un quart de cercle lisse $CD$ de rayon $r=0,50\u{m}$. Montrer qu'il quitte la piste en $D$ et calculer $v_D$.`],
        ['1,25', r`Jusqu'à quelle hauteur monte-t-il au-dessus de $D$ ? Pour quelle valeur de $BC$ s'arrêterait-il juste en $D$ ?`]],
      sol: [r`TEC : $\dfrac12mv^2-0=mg\,d\sin\alpha-f\,d$. On divise par $\dfrac{md}2$ : $\dfrac{v^2}d=2g\sin\alpha-\dfrac{2f}m$.`,
        r`Droite de coefficient directeur $2g$ : entre $\sin\alpha=0,20$ et $0,60$, $\dfrac{10,8-2,9}{0,40}=19,7$ ⇒ [[$g\approx9,8\u{N\cdot kg^{-1}}$]].#Avec $\sin\alpha=0,50$ : $8,8=9,8-\dfrac{2f}m$ ⇒ $\dfrac{2f}m=1,0\u{m\cdot s^{-2}}$ ⇒ [[$f=0,10\u{N}$]]`,
        r`Là, $v=0$ quel que soit $d$ : le poids compense juste le frottement, $mg\sin\alpha=f$. $\sin\alpha=\dfrac{0,10}{0,20\times9,8}=0,051$ ⇒ [[$\alpha\approx2,9°$]]`,
        r`$v_B^2=8,8\times1,5=13,2$ ⇒ [[$v_B=3,6\u{m\cdot s^{-1}}$]]`,
        r`$\dfrac12mv_C^2-\dfrac12mv_B^2=-f\,BC$ ⇒ $v_C^2=13,2-1,0\times2,0=11,2$ ⇒ [[$v_C=3,3\u{m\cdot s^{-1}}$]]`,
        r`Pour atteindre $D$, il faut $v_C^2>2gr=9,8$ : or $11,2>9,8$, **il quitte la piste en $D$**. $v_D^2=11,2-9,8=1,4$ ⇒ [[$v_D\approx1,2\u{m\cdot s^{-1}}$]]`,
        r`Seul le poids travaille : $h=\dfrac{v_D^2}{2g}=\dfrac{1,4}{19,6}$ ⇒ [[$h\approx7,1\u{cm}$]].#Arrêt juste en $D$ : $13,2-1,0\times BC=9,8$ ⇒ [[$BC=3,4\u{m}$]]`] },
    { t: 'Le monte-charge en trois phases', pts: '5,5', page: 2,
      intro: r`Un moteur fait tourner un tambour de rayon $r=20\u{cm}$ et de moment d'inertie $J_\Delta=4,0\u{kg\cdot m^2}$. Le câble, inextensible et de masse négligeable, soulève une charge de masse $M=200\u{kg}$ ; les rails exercent un frottement $f=100\u{N}$. Phase ① : la charge part du repos et atteint $v=1,6\u{m\cdot s^{-1}}$ après $0,80\u{m}$ ; phase ② : vitesse constante sur $10\u{m}$ ; phase ③ : elle s'arrête sur $0,64\u{m}$. On prend ici $g=10\u{N\cdot kg^{-1}}$.`,
      fig: figT(), w: 60,
      qs: [['1,5', r`En étudiant la charge, calculer les tensions $T_1$, $T_2$ et $T_3$ du câble dans les trois phases.`], ['1,75', r`Calculer l'angle de rotation du tambour dans chaque phase, puis, en étudiant le tambour, les moments $\mathcal M_1$, $\mathcal M_2$ et $\mathcal M_3$ du couple moteur.`], ['0,75', r`Calculer la puissance du moteur pendant la phase ②.`], ['1,5', r`Calculer le travail total du moteur. Retrouver ce résultat en appliquant le théorème de l'énergie cinétique à l'ensemble, du départ à l'arrêt.`]],
      sol: [r`TEC pour la charge. ① : $\dfrac12Mv^2=(T_1-Mg-f)\times0,80$ ⇒ $T_1=2100+\dfrac{256}{0,80}$ ⇒ [[$T_1=2420\u{N}$]] ; ② : [[$T_2=2100\u{N}$]] ; ③ : $-256=(T_3-2100)\times0,64$ ⇒ [[$T_3=1700\u{N}$]]`,
        r`$\Delta\theta=\dfrac hr$ : [[$4,0$]] ; [[$50$]] ; [[$3,2\u{rad}$]]. $\omega=\dfrac vr=8,0\u{rad\cdot s^{-1}}$, $\dfrac12J_\Delta\omega^2=128\u{J}$.#① : $128=(\mathcal M_1-T_1r)\times4,0$ ⇒ [[$\mathcal M_1=516\u{N\cdot m}$]] ; ② : $\mathcal M_2=T_2r$ ⇒ [[$420\u{N\cdot m}$]] ; ③ : $-128=(\mathcal M_3-T_3r)\times3,2$ ⇒ [[$\mathcal M_3=300\u{N\cdot m}$]]`,
        r`$\mathcal P=\mathcal M_2\,\omega=420\times8,0$ ⇒ [[$\mathcal P=3,36\u{kW}$]]`,
        r`$W=516\times4,0+420\times50+300\times3,2$ ⇒ [[$W=24\,024\u{J}$]].#Ensemble, du repos au repos : $0=W-(Mg+f)H$ avec $H=11,44\u{m}$ ⇒ $W=2100\times11,44=24\,024\u{J}$ : **même résultat**.`] },
  ] };
