const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const Vo = t => 120 * (1 - Math.exp(-t / 5.77)), V8 = Vo(4);
const CDm = 18 / 13, E2 = 7 * CDm, v2 = v(E2, 2), dd = E2 / 3;
const Mt = 12 + .06 / .01, vs = Math.sqrt(2 * 12 * 10 * 8 / Mt), Er = .5 * Mt * 81, los = 960 - Er, Mf = los / 80, Tn = 120 - .5 * 12 * 81 / 8, Mm = 12 + Mf;
function figP() {
  const w = world(24, 14, 62), xd = 5 + 1.7 * cos(30);
  let s = fill(w, [[0, 0], [5, 0], [xd, .85]], 70) + track(w, [[0, 0], [5, 0], [xd, .85]], { c: S.INK }) + S.BLOCK(w.X(.2), w.Y(0) - 1, { w: 12, h: 8 });
  s += S.A(w.X(.2) + 6, w.Y(0) - 6, w.X(.2) + 6 + 13, w.Y(0) - 6 - 22.5, { c: S.BLUE }) + S.M(w.X(.2) + 26, w.Y(0) - 26, 'F', { color: S.BLUE }) + dash(w.X(.2) + 6, w.Y(0) - 6, w.X(.2) + 30, w.Y(0) - 6) + ang(w.X(.2) + 6, w.Y(0) - 6, 9, 0, 60, '60°', 19, -5);
  s += dash(w.X(5), w.Y(0), w.X(xd), w.Y(0)) + ang(...w.p(5, 0), 16, 0, 30, '30°', 24, -3) + dot(w, 0, 0, 'A', 0, 11) + dot(w, 3, 0, 'B', 0, 11) + dot(w, 5, 0, 'C', 0, 11) + dot(w, xd, .85, 'D', 5, -3);
  return S.SVG(w.X(xd) + 14, 76, s);
}
const gE = plot({ W: 250, H: 122, x: [0, 5, 1], y: [0, 30, 6], xl: 'd (m)', yl: 'Ec (J)', sub: 5, curves: [{ pts: [[0, 0], [3, 24], [5, 18]], marks: [[0, 0], [3, 24], [5, 18]] }], extra: (X, Y) => S.P(X(3), Y(24) - 6, 'B', { size: 8 }) + S.P(X(5) - 6, Y(18) + 12, 'C', { size: 8 }) });
function figW() {
  let s = '';
  s += S.PL([[14, 60], [30, 60], [30, 128], [14, 128]], { c: 'none', w: 0, fill: '#e9e3d8', close: true }) + S.PL([[96, 60], [112, 60], [112, 128], [96, 128]], { c: 'none', w: 0, fill: '#e9e3d8', close: true }) + S.L(30, 60, 30, 128) + S.L(96, 60, 96, 128) + S.L(8, 60, 30, 60) + S.L(96, 60, 118, 60);
  s += S.L(22, 60, 22, 26, { w: 2 }) + S.L(104, 60, 104, 26, { w: 2 }) + S.L(16, 26, 124, 26, { w: 1.6 }) + S.R(38, 15, 50, 22, { fill: '#e4ebf7' }) + [54, 58, 62, 66, 70].map(x => S.L(x, 15, x - 2, 37, { c: '#b9803f', w: 1.3 })).join('') + S.L(62, 37, 62, 84, { c: '#b9803f', w: 1.3 }) + S.PL([[53, 84], [71, 84], [68, 100], [56, 100]], { fill: '#fde7c4', close: true, w: 1.3 }) + S.V(80, 96, 'seau', { size: 7.4 });
  s += S.V(134, 28, '(Δ)', { size: 7.6 }) + S.V(63, 10, 'cylindre', { size: 7.4 }) + S.A(46, 88, 46, 124, { c: S.BLUE }) + S.M(41, 108, 'h', { color: S.BLUE });
  return S.SVG(142, 130, s);
}
module.exports = { meta, n: 3, titre: "Phosphate de calcium (ions) · eau oxygénée et volume de O₂ · chariot : lecture de Ec = f(d) · le puits",
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : O 16,0 ; P 31,0 ; Ca 40,1. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Précipitation du phosphate de calcium', pts: '3,5', page: 1, left: 1,
      intro: r`On mélange $V_1=60\u{mL}$ de solution de chlorure de calcium $(\ce{Ca^2+}+2\,\ce{Cl-})$, de concentration $C_1=0,10\u{mol\cdot L^{-1}}$, et $V_2=40\u{mL}$ de solution de phosphate de sodium $(3\,\ce{Na+}+\ce{PO4^3-})$, de concentration $C_2=0,15\u{mol\cdot L^{-1}}$. Il se forme un précipité blanc de phosphate de calcium : $\ce{3Ca^2+_{(aq)} + 2PO4^3-_{(aq)} -> Ca3(PO4)2_{(s)}}$.`,
      qs: [['0,75', "Calculer les quantités de matière initiales des quatre ions. Quels sont les ions spectateurs ?"], ['0,75', "Dresser le tableau d'avancement de la transformation."],
        ['0,5', r`Déterminer $x_{max}$ et le réactif limitant.`], ['0,25', "Calculer la masse du précipité."], ['0,75', "Calculer les concentrations des ions à l'état final. Vérifier que la solution est électriquement neutre."],
        ['0,5', r`Quel volume $V_2$ faut-il verser, avec le même $V_1$, pour que le mélange initial soit stœchiométrique ?`]],
      sol: [r`$n(\ce{Ca^2+})=C_1V_1=$ [[$6,0\u{mmol}$]] ; $n(\ce{Cl-})=2C_1V_1=$ [[$12\u{mmol}$]] ; $n(\ce{PO4^3-})=C_2V_2=$ [[$6,0\u{mmol}$]] ; $n(\ce{Na+})=3C_2V_2=$ [[$18\u{mmol}$]]. Spectateurs : $\ce{Cl-}$ et $\ce{Na+}$.`,
        '§' + avance(['\\ce{3Ca^2+}', '\\ce{2PO4^3-}', '\\ce{Ca3(PO4)2}'], 1, [['État initial', '$0$', '$6,0\\cdot10^{-3}$', '$6,0\\cdot10^{-3}$', '$0$'], ['En cours', '$x$', '$6,0\\cdot10^{-3}-3x$', '$6,0\\cdot10^{-3}-2x$', '$x$'], ['État final', '$x_{max}$', '$6,0\\cdot10^{-3}-3x_{max}$', '$6,0\\cdot10^{-3}-2x_{max}$', '$x_{max}$']]),
        r`$\ce{Ca^2+}$ limitant : $x_{max1}=\dfrac{6,0}{3}=2,0\u{mmol}$ ; $\ce{PO4^3-}$ limitant : $x_{max2}=\dfrac{6,0}{2}=3,0\u{mmol}$ ⇒ [[$x_{max}=2,0\times10^{-3}\u{mol}$]] ; réactif limitant : $\ce{Ca^2+}$.`,
        r`$M=3\times40,1+2\times(31,0+64,0)=310,3\u{g\cdot mol^{-1}}$ ; $m=x_{max}M$ ⇒ [[$m\approx0,62\u{g}$]]`,
        r`$V=100\u{mL}$ : $[\ce{Ca^2+}]=0$ ; $[\ce{PO4^3-}]=\dfrac{6,0-4,0}{100}=$ [[$0,020$]] ; $[\ce{Cl-}]=$ [[$0,12$]] ; $[\ce{Na+}]=$ [[$0,18$]] (en $\u{mol\cdot L^{-1}}$).#$[\ce{Na+}]=0,18$ et $[\ce{Cl-}]+3[\ce{PO4^3-}]=0,12+0,060=0,18$ : **vérifié**.`,
        r`$\dfrac{C_1V_1}{3}=\dfrac{C_2V_2}{2}$ ⇒ $V_2=\dfrac{2\times6,0\times10^{-3}}{3\times0,15}$ ⇒ [[$V_2\approx27\u{mL}$]]`] },
    { t: "Décomposition de l'eau oxygénée", pts: '3,5', page: 1,
      intro: r`L'eau oxygénée $\ce{H2O2}$ d'un flacon de pharmacie se décompose, en présence d'un catalyseur, selon : $\ce{2H2O2_{(aq)} -> 2H2O_{(l)} + O2_{(g)}}$. On prend $V=10\u{mL}$ d'eau oxygénée, de concentration $C$ inconnue, et on mesure au cours du temps le volume $V(\ce{O2})$ de dioxygène recueilli. Le volume maximal est $120\u{mL}$.`,
      fig: plot({ W: 270, H: 116, l: 32, x: [0, 28, 4], y: [0, 160, 40], xl: 't (min)', yl: 'V(O₂) (mL)', sub: 4, curves: [{ pts: seq(0, 28, 60).map(t => [t, Vo(t)]) }, { pts: [[0, 120], [28, 120]], c: S.GRY, dash: '4 3' }] }), w: 90,
      qs: [['0,75', r`Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de $\ce{H2O2}$).`], ['0,5', r`Montrer que $x=\dfrac{V(\ce{O2})}{V_m}$ à chaque instant.`],
        ['0,75', r`Calculer $x_{max}$. En déduire $n_0$, puis la concentration $C$.`], ['0,5', r`Calculer, à $t=8\u{min}$, l'avancement et la quantité de $\ce{H2O2}$ restante.`],
        ['0,5', r`À quel instant la moitié de l'eau oxygénée a-t-elle disparu ? Calculer d'abord $x$ à cet instant.`],
        ['0,5', r`Le flacon porte l'indication « 12 volumes » : 1 L de solution libère 12 L de dioxygène. Vérifier.`]],
      sol: ['§' + avance(['\\ce{2H2O2}', '\\ce{2H2O}', '\\ce{O2}'], 0, [['État initial', '$0$', '$n_0$', 'excès', '$0$'], ['En cours', '$x$', '$n_0-2x$', 'excès', '$x$'], ['État final', '$x_{max}$', '$n_0-2x_{max}$', 'excès', '$x_{max}$']]),
        r`D'après le tableau, $n(\ce{O2})=x$, et $n(\ce{O2})=\dfrac{V(\ce{O2})}{V_m}$, d'où la relation.`,
        r`$x_{max}=\dfrac{0,120}{24}$ ⇒ [[$x_{max}=5,0\times10^{-3}\u{mol}$]] ; $n_0-2x_{max}=0$ ⇒ [[$n_0=1,0\times10^{-2}\u{mol}$]] ; $C=\dfrac{n_0}{V}=\dfrac{1,0\times10^{-2}}{0,010}$ ⇒ [[$C=1,0\u{mol\cdot L^{-1}}$]]`,
        r`On lit $V(\ce{O2})\approx90\u{mL}$ ⇒ [[$x\approx3,8\times10^{-3}\u{mol}$]] ; $n(\ce{H2O2})=n_0-2x=1,0\times10^{-2}-7,5\times10^{-3}$ ⇒ [[$2,5\times10^{-3}\u{mol}$]]`,
        r`$n_0-2x=\dfrac{n_0}{2}$ ⇒ $x=\dfrac{n_0}{4}=2,5\times10^{-3}\u{mol}$, soit $V(\ce{O2})=60\u{mL}$ ⇒ [[$t\approx4\u{min}$]]`,
        r`$10\u{mL}$ libèrent $120\u{mL}$, donc $1\u{L}$ libère $100$ fois plus : $12\u{L}$. L'indication est **vérifiée**.`] },
    { t: "Lire l'énergie cinétique d'un chariot", pts: '7,5', page: 2,
      intro: r`Un chariot de masse $m=2,0\u{kg}$, assimilé à un point matériel, part de $A$ sans vitesse initiale sur la piste horizontale $ABC$. Entre $A$ et $B$ seulement, il est tiré par une force constante $\vec F$ inclinée de 60°. Il monte ensuite le plan incliné $CD$. Le frottement a la même intensité $f$ sur toute la piste. Le graphe donne $E_c$ en fonction de la distance $d$ parcourue depuis $A$.`,
      figs: [{ svg: figP(), w: 84 }, { svg: gE, w: 84 }],
      qs: [['0,75', r`À l'aide du graphe, préciser le signe de la somme des travaux des forces sur $AB$, puis sur $BC$. Comment varie la vitesse ?`, 'Exploitation du graphe'], ['0,75', r`Calculer les vitesses $v_B$ et $v_C$.`],
        ['1', r`En appliquant le théorème de l'énergie cinétique entre $B$ et $C$, montrer que $f=3,0\u{N}$.`], ['1,25', r`Montrer que $F=\dfrac{E_c(B)+f\,AB}{AB\cos60°}$. Calculer $F$.`],
        ['1,25', r`Le chariot monte sur $CD$ et s'arrête en un point $I$. Montrer que $CI=\dfrac{E_c(C)}{mg\sin30°+f}$ et calculer $CI$.`, 'Montée et retour'], ['0,5', r`Comparer $mg\sin30°$ et $f$. Le chariot peut-il rester immobile en $I$ ?`],
        ['1', r`Calculer la vitesse du chariot quand il repasse en $C$.`], ['1', r`À quelle distance de $C$ s'arrête-t-il définitivement ? Placer ce point par rapport à $B$.`]],
      sol: [r`Sur $AB$, $E_c$ augmente : $\sum W>0$, la vitesse **augmente**. Sur $BC$, $E_c$ diminue : $\sum W<0$, la vitesse **diminue**.`,
        r`$v=\sqrt{\dfrac{2E_c}{m}}$ : $v_B=\sqrt{24}$ ⇒ [[$v_B=4,9\u{m\cdot s^{-1}}$]] ; $v_C=\sqrt{18}$ ⇒ [[$v_C=4,2\u{m\cdot s^{-1}}$]]`,
        r`$W(\vec P)=W(\vec R_N)=0$ : $E_c(C)-E_c(B)=-f\,BC$ ⇒ $f=\dfrac{24-18}{2,0}$ ⇒ [[$f=3,0\u{N}$]]`,
        r`$E_c(B)-0=F\,AB\cos60°-f\,AB$, d'où la relation. $F=\dfrac{24+3,0\times3,0}{3,0\times0,50}$ ⇒ [[$F=22\u{N}$]]`,
        r`$0-E_c(C)=-mg\,CI\sin30°-f\,CI$, d'où la relation. $CI=\dfrac{18}{10+3,0}$ ⇒ [[$CI\approx1,4\u{m}$]]`,
        r`$mg\sin30°=10\u{N}>f=3,0\u{N}$ : **non**, le poids l'emporte et le chariot redescend.`,
        r`TEC de $I$ à $C$ : $E_c'(C)=(mg\sin30°-f)\,CI=7,0\times1,38=${q(E2, 2, 'J')}$ ⇒ [[$v'_C=${q(v2, 2, 'm\\cdot s^{-1}')}$]]`,
        r`$0-${n(E2, 2)}=-f\,d$ ⇒ [[$d\approx${q(dd, 2, 'm')}$]]. Comme $CB=2,0\u{m}$, il dépasse $B$ et s'arrête sur $[AB]$, à environ $1,2\u{m}$ de $B$.`] },
    { t: 'Le puits', pts: '5,5', page: 2,
      intro: r`Un seau de masse $m=12\u{kg}$ est suspendu à une corde inextensible, de masse négligeable, enroulée sur un cylindre de rayon $r=10\u{cm}$ et de moment d'inertie $J_\Delta=6,0\times10^{-2}\u{kg\cdot m^2}$ par rapport à son axe $(\Delta)$. On lâche le seau sans vitesse initiale ; il descend de $h=8,0\u{m}$.`,
      fig: figW(), w: 42,
      qs: [['1', r`Exprimer l'énergie cinétique de l'ensemble {seau + cylindre} en fonction de $m$, $J_\Delta$, $r$ et de la vitesse $v$ du seau.`], ['1,25', r`On néglige les frottements. Montrer que $v=\sqrt{\dfrac{2mgh}{m+J_\Delta/r^2}}$ et calculer $v$.`],
        ['1,25', r`En réalité $v=9,0\u{m\cdot s^{-1}}$. Calculer le moment $\mathcal M_f$, supposé constant, du couple de frottement sur l'axe.`], ['1', r`En appliquant le théorème de l'énergie cinétique au seau seul, calculer la tension $T$ de la corde pendant cette descente.`],
        ['1', r`Un moteur remonte le seau à la vitesse constante $0,50\u{m\cdot s^{-1}}$. Calculer le moment du couple moteur et sa puissance.`]],
      sol: [r`$E_c=\dfrac12mv^2+\dfrac12J_\Delta\omega^2$ avec $\omega=\dfrac vr$ ⇒ [[$E_c=\dfrac12\left(m+\dfrac{J_\Delta}{r^2}\right)v^2$]]`,
        r`TEC : $E_c-0=W(\vec P)=mgh$, d'où la relation. $v=\sqrt{\dfrac{2\times12\times10\times8,0}{12+6,0}}$ ⇒ [[$v\approx${q(vs, 2, 'm\\cdot s^{-1}')}$]]`,
        r`$E_c=\dfrac12\times18\times9,0^2=729\u{J}$ et $mgh=960\u{J}$. Le cylindre tourne de $\Delta\theta=\dfrac hr=80\u{rad}$ : $729=960-\mathcal M_f\,\Delta\theta$ ⇒ [[$\mathcal M_f\approx${q(Mf, 2, 'N\\cdot m')}$]] (en valeur absolue).`,
        r`$\dfrac12mv^2-0=mgh-Th$ ⇒ $T=mg-\dfrac{mv^2}{2h}=120-60,75$ ⇒ [[$T\approx${n(Tn, 2)}\u{N}$]]`,
        r`Vitesse constante : la tension vaut $mg$ et la somme des moments est nulle : $\mathcal M=mgr+\mathcal M_f=12+2,9$ ⇒ [[$\mathcal M\approx${n(Mm, 2)}\u{N\cdot m}$]] ; $\omega=\dfrac{0,50}{0,10}=5,0\u{rad\cdot s^{-1}}$ ; $\mathcal P=\mathcal M\omega$ ⇒ [[$\mathcal P\approx${n(Mm * 5, 2)}\u{W}$]]`] },
  ] };
if (require.main === module) console.log({ V8, CDm, E2, v2, dd, vs, Er, los, Mf, Tn, Mm, P: Mm * 5 });
