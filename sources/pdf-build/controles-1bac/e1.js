const { meta, r, n, q, sin, cos, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const m = .5, WF = 4 * 2 * cos(30), EB = WF, EC = EB - 3, ED = EC - 1.8, EE = ED + 3, vB = v(EB, m), vC = v(EC, m), vD = v(ED, m), vE = v(EE, m), f2 = EE / 2.5, Fm = 3 / (2 * cos(30));
const J = .5 * 20 * .04, W = 7 * 20 * Math.PI, w = Math.sqrt(2 * W / J), N = w * 60 / 2 / Math.PI, fr = (W / (10 * Math.PI) - 1) / .2;
function fig() {
  const w = world(42, 16, 62), xb = 2, xc = xb + 1.2 * cos(30), xd = xc + 1.5, R = 1.2, xo = xd + R * sin(60), arc = seq(60, 0).map(t => [xo - R * sin(t), R * (1 - cos(t))]), xf = xo + 2.5;
  let s = fill(w, [[0, 0], [xb, 0], [xc, .6], [xd, .6], ...arc, [xf + .15, 0]], 72);
  s += track(w, [[0, 0], [xb, 0], [xc, .6]]) + track(w, [[xc, .6], [xd, .6]], { c: S.RED }) + track(w, arc) + track(w, [[xo, 0], [xf + .15, 0]], { c: S.RED });
  s += S.BLOCK(w.X(.12), w.Y(0) - 1, { w: 12, h: 8 }) + S.A(w.X(.12) + 6, w.Y(0) - 5, w.X(.12) + 6 + 26 * cos(30), w.Y(0) - 5 - 13, { c: S.BLUE }) + S.M(w.X(.12) + 33, w.Y(0) - 20, 'F', { color: S.BLUE }) + dash(w.X(.12) + 6, w.Y(0) - 5, w.X(.12) + 40, w.Y(0) - 5) + ang(w.X(.12) + 6, w.Y(0) - 5, 14, 0, 30, '30°', 25, -3);
  s += dash(w.X(xb), w.Y(0), w.X(xc), w.Y(0)) + ang(...w.p(xb, 0), 15, 0, 30, '30°', 24, -3);
  s += dash(...w.p(xo, R), ...w.p(xo, 0)) + dash(...w.p(xo, R), ...w.p(...arc[0])) + dash(...w.p(xo, R), ...w.p(...arc[22])) + S.P(w.X(xo) + 6, w.Y(R) + 2, 'O') + S.ARC(...w.p(xo, R), 16, 270 - 27, 270) + S.M(w.X(xo) - 5, w.Y(R) + 25, 'θ', { color: S.RED }) + S.ARC(...w.p(xo, R), 9, 210, 270) + S.V(w.X(xo) - 13, w.Y(R) + 14, '60°', { size: 6.6, color: S.RED }) + S.M(w.X(xo) + 5, w.Y(R / 2), 'r');
  s += dot(w, 0, 0, 'A', -5, 9) + dot(w, xb, 0, 'B', 0, 10) + dot(w, xc, .6, 'C', -1, -5) + dot(w, xd, .6, 'D', 0, -5) + dot(w, ...arc[22], 'M', -3, 11) + dot(w, xo, 0, 'E', 0, 10) + dot(w, xf, 0, 'F', 0, 10) + S.M(w.X((xc + xd) / 2), w.Y(.6) - 4, 'f', { color: S.RED }) + S.M(w.X(xo + 1.3), w.Y(0) - 4, 'f ′', { color: S.RED });
  return S.SVG(w.X(xf) + 14, 76, s);
}
function figD() {
  let s = S.C(50, 42, 32, { fill: '#e4ebf7', stroke: S.INK, w: 1.6 }) + S.C(50, 42, 3) + S.A(50, 42, 27, 19.5, { c: S.GRY, w: 1 }) + S.M(41, 26, 'R') + S.V(50, 56, '(Δ)', { size: 7.4 });
  s += S.R(83, 32, 9, 20, { fill: '#fde7c4' }) + S.A(120, 42, 94, 42, { c: S.INK }) + S.V(108, 30, 'patin', { size: 7.6 }) + S.A(82, 42, 82, 66, { c: S.RED }) + S.M(89, 66, 'f', { color: S.RED });
  s += S.PATH('M20,14 A41,41 0 0 1 50,1', { c: S.BLUE }) + S.A(48, 1.1, 52, 1, { c: S.BLUE }) + S.M(28, 3, 'ω', { color: S.BLUE });
  return S.SVG(124, 76, s);
}
module.exports = { meta, n: 1, titre: 'Combustion du butane · précipité de Cu(OH)₂ (graphe) · parcours à cinq pistes · volant et patin de frein',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; O 16,0 ; Cu 63,5. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: "Le réchaud à butane", pts: '3,5', page: 1,
      intro: r`Un réchaud de camping brûle une masse $m=2,9\u{g}$ de butane $\ce{C4H10}$ dans une enceinte fermée contenant $V_{air}=48\u{L}$ d'air. L'air contient 20 % de dioxygène en volume. La combustion donne du dioxyde de carbone et de l'eau : $\ce{C4H10_{(g)} + O2_{(g)} -> CO2_{(g)} + H2O_{(l)}}$ (équation à équilibrer).`,
      qs: [['0,5', "Équilibrer l'équation de la réaction avec les plus petits nombres entiers."],
        ['0,75', "Calculer les quantités de matière initiales du butane et du dioxygène."],
        ['0,75', "Dresser le tableau d'avancement de la transformation."],
        ['0,5', r`Déterminer l'avancement maximal $x_{max}$ et le réactif limitant.`],
        ['0,5', "Calculer, à l'état final, la masse d'eau formée et le volume de dioxyde de carbone."],
        ['0,5', "Quel volume minimal d'air faut-il pour brûler tout le butane ? Commenter."]],
      sol: [r`[[$\ce{2C4H10 + 13O2 -> 8CO2 + 10H2O}$]] (C : 8 ; H : 20 ; O : 26 de chaque côté).`,
        r`$M(\ce{C4H10})=58\u{g\cdot mol^{-1}}$ ; $n_0(\ce{C4H10})=\dfrac{2,9}{58}$ ⇒ [[$5,0\times10^{-2}\u{mol}$]] ; $V(\ce{O2})=0,20\times48=9,6\u{L}$ ; $n_0(\ce{O2})=\dfrac{9,6}{24}$ ⇒ [[$0,40\u{mol}$]]`,
        '§' + avance(['\\ce{2C4H10}', '\\ce{13O2}', '\\ce{8CO2}', '\\ce{10H2O}'], 1, [['État initial', '$0$', '$0,050$', '$0,40$', '$0$', '$0$'], ['En cours', '$x$', '$0,050-2x$', '$0,40-13x$', '$8x$', '$10x$'], ['État final', '$x_{max}$', '$0,050-2x_{max}$', '$0,40-13x_{max}$', '$8x_{max}$', '$10x_{max}$']]),
        r`Butane limitant : $x_{max1}=\dfrac{0,050}{2}=0,025\u{mol}$ ; $\ce{O2}$ limitant : $x_{max2}=\dfrac{0,40}{13}=0,031\u{mol}$. $x_{max1}<x_{max2}$ ⇒ [[$x_{max}=0,025\u{mol}$]] ; réactif limitant : **le butane**.`,
        r`$m(\ce{H2O})=10x_{max}M=0,25\times18$ ⇒ [[$4,5\u{g}$]] ; $V(\ce{CO2})=8x_{max}V_m=0,20\times24$ ⇒ [[$4,8\u{L}$]]`,
        r`Il faut $n(\ce{O2})=13x_{max}=0,325\u{mol}$, soit $7,8\u{L}$ de $\ce{O2}$ ; $V_{air}=\dfrac{7,8}{0,20}$ ⇒ [[$39\u{L}$]]. Or $39\u{L}<48\u{L}$ : l'air est bien en excès.`] },
    { t: "Précipitation de l'hydroxyde de cuivre(II)", pts: '3,5', page: 1,
      intro: r`Dans un bécher, on verse $V_1=20\u{mL}$ de solution bleue de sulfate de cuivre(II) $(\ce{Cu^2+}+\ce{SO4^2-})$, de concentration $C_1$ inconnue. On ajoute un volume $V_2$ de soude $(\ce{Na+}+\ce{HO-})$ de concentration $C_2=0,10\u{mol\cdot L^{-1}}$. Il se forme un précipité : $\ce{Cu^2+_{(aq)} + 2HO-_{(aq)} -> Cu(OH)2_{(s)}}$. On recommence avec plusieurs valeurs de $V_2$ et on pèse chaque fois le précipité sec.`,
      fig: plot({ W: 270, H: 116, l: 34, x: [0, 80, 10], y: [0, 250, 50], xl: 'V₂ (mL)', yl: 'm (mg)', sub: 5, curves: [{ pts: [[0, 0], [40, 195], [80, 195]], marks: [[10, 48.75], [20, 97.5], [30, 146.25], [50, 195], [60, 195], [70, 195]] }] }), w: 92,
      qs: [['0,75', r`Déterminer graphiquement le volume $V_2$ pour lequel les deux réactifs sont dans les proportions stœchiométriques. En déduire la concentration $C_1$.`],
        ['0,75', r`Dresser le tableau d'avancement pour $V_2=10\u{mL}$.`],
        ['0,5', r`Pour $V_2=10\u{mL}$, calculer $x_{max}$ et la masse du précipité. Comparer avec le graphe.`],
        ['0,5', r`Quelle est la couleur de la solution à la fin pour $V_2=30\u{mL}$, puis pour $V_2=60\u{mL}$ ? Justifier.`],
        ['1', r`Pour $V_2=60\u{mL}$, calculer les concentrations de tous les ions à l'état final. Vérifier que la solution est électriquement neutre.`]],
      sol: [r`Le précipité n'augmente plus à partir de [[$V_2=40\u{mL}$]]. Alors $\dfrac{C_1V_1}{1}=\dfrac{C_2V_2}{2}$ ⇒ $C_1=\dfrac{0,10\times40}{2\times20}$ ⇒ [[$C_1=0,10\u{mol\cdot L^{-1}}$]]`,
        r`$n_0(\ce{Cu^2+})=C_1V_1=2,0\times10^{-3}\u{mol}$ ; $n_0(\ce{HO-})=C_2V_2=1,0\times10^{-3}\u{mol}$.§` + avance(['\\ce{Cu^2+}', '\\ce{2HO-}', '\\ce{Cu(OH)2}'], 1, [['État initial', '$0$', '$2,0\\cdot10^{-3}$', '$1,0\\cdot10^{-3}$', '$0$'], ['En cours', '$x$', '$2,0\\cdot10^{-3}-x$', '$1,0\\cdot10^{-3}-2x$', '$x$'], ['État final', '$x_{max}$', '$2,0\\cdot10^{-3}-x_{max}$', '$1,0\\cdot10^{-3}-2x_{max}$', '$x_{max}$']]),
        r`$x_{max1}=2,0\times10^{-3}\u{mol}$ ($\ce{Cu^2+}$) ; $x_{max2}=5,0\times10^{-4}\u{mol}$ ($\ce{HO-}$) ⇒ [[$x_{max}=5,0\times10^{-4}\u{mol}$]] ; $m=x_{max}M=5,0\times10^{-4}\times97,5$ ⇒ [[$m\approx49\u{mg}$]] : conforme au graphe.`,
        r`$V_2=30\u{mL}<40\u{mL}$ : il reste des ions $\ce{Cu^2+}$, la solution est **bleue**. $V_2=60\u{mL}>40\u{mL}$ : tous les ions $\ce{Cu^2+}$ ont réagi, la solution est **incolore**.`,
        r`$V=80\u{mL}$ et $x_{max}=2,0\times10^{-3}\u{mol}$. $[\ce{Cu^2+}]=0$ ; $[\ce{HO-}]=\dfrac{(6,0-4,0)\times10^{-3}}{0,080}=$ [[$0,025$]] ; $[\ce{Na+}]=\dfrac{6,0\times10^{-3}}{0,080}=$ [[$0,075$]] ; $[\ce{SO4^2-}]=\dfrac{2,0\times10^{-3}}{0,080}=$ [[$0,025$]] (en $\u{mol\cdot L^{-1}}$).#$[\ce{Na+}]=0,075$ et $[\ce{HO-}]+2[\ce{SO4^2-}]=0,025+0,050=0,075$ : **neutralité vérifiée**.`] },
    { t: 'Parcours à cinq pistes', pts: '8', page: 2,
      intro: r`Un palet $(S)$ de masse $m=0,50\u{kg}$, assimilé à un point matériel, part de $A$ sans vitesse initiale. Sur $AB=2,0\u{m}$, horizontal et lisse, il est tiré par une force constante $\vec F$ d'intensité $F=4,0\u{N}$, inclinée de 30° ; cette force est supprimée en $B$. Il parcourt ensuite : $BC=1,2\u{m}$, lisse, incliné de 30° ; $CD=1,5\u{m}$, horizontal et rugueux (frottement $f=1,2\u{N}$) ; l'arc lisse $DE$, de centre $O$ et de rayon $r=1,2\u{m}$, avec $\widehat{DOE}=60°$ et $(OE)$ verticale ; enfin la piste horizontale rugueuse $EF$.`,
      fig: fig(), w: 150,
      qs: [['1', r`Faire le bilan des forces exercées sur $(S)$ entre $A$ et $B$, puis calculer le travail de chacune.`, 'Piste AB'],
        ['1', r`Énoncer le théorème de l'énergie cinétique. En déduire la vitesse $v_B$.`],
        ['1,25', r`Montrer que $v_C=\sqrt{v_B^2-2g\,BC\sin30°}$ et calculer $v_C$.`, 'Pistes BC et CD'],
        ['1', r`Calculer le travail de la force de frottement sur $CD$, puis la vitesse $v_D$.`],
        ['1,5', r`Un point $M$ de l'arc est repéré par $\theta=\widehat{MOE}$. Montrer que $v_M=\sqrt{v_D^2+2gr(\cos\theta-\cos60°)}$.`, 'Pistes DE et EF'],
        ['0,75', r`En déduire la vitesse $v_E$.`],
        ['0,75', r`$(S)$ s'arrête en $F$ tel que $EF=2,5\u{m}$. Calculer l'intensité $f'$ du frottement sur $EF$.`],
        ['0,75', r`Quelle est la plus petite valeur de $F$ qui permet à $(S)$ d'atteindre $C$ ?`]],
      sol: [r`Forces : le poids $\vec P$, la réaction $\vec R$ (piste lisse, donc perpendiculaire à $AB$) et $\vec F$. $W(\vec P)=0$ ; $W(\vec R)=0$ ; $W(\vec F)=F\,AB\cos30°=4,0\times2,0\times0,866$ ⇒ [[$W(\vec F)=${q(WF, 3, 'J')}$]]`,
        r`Dans un référentiel galiléen, la variation de l'énergie cinétique d'un solide entre deux instants est égale à la somme des travaux des forces extérieures entre ces instants.#$\dfrac12mv_B^2-0=${n(WF, 3)}$ ⇒ [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$\dfrac12mv_C^2-\dfrac12mv_B^2=W(\vec P)=-mg\,BC\sin30°$, d'où la relation. $v_C=\sqrt{${n(vB * vB, 3)}-12}$ ⇒ [[$v_C=${q(vC, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$W(\vec f)=-f\,CD=-1,2\times1,5$ ⇒ [[$W(\vec f)=-1,8\u{J}$]] ; $E_c(D)=${n(EC, 3)}-1,8=${n(ED, 3)}\u{J}$ ⇒ [[$v_D=${q(vD, 3, 'm\\cdot s^{-1}')}$]]`,
        r`Arc lisse : $W(\vec R)=0$. De $D$ à $M$, $(S)$ descend de $r\cos\theta-r\cos60°$ : $W(\vec P)=mgr(\cos\theta-\cos60°)$. TEC : $\dfrac12mv_M^2-\dfrac12mv_D^2=mgr(\cos\theta-\cos60°)$, d'où la relation.`,
        r`En $E$, $\theta=0$ : $v_E=\sqrt{v_D^2+gr}=\sqrt{${n(vD * vD, 3)}+12}$ ⇒ [[$v_E=${q(vE, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$0-\dfrac12mv_E^2=-f'\,EF$ ⇒ $f'=\dfrac{${n(EE, 3)}}{2,5}$ ⇒ [[$f'\approx${q(f2, 2, 'N')}$]]`,
        r`Cas limite $v_C=0$ : $F_{min}\,AB\cos30°=mg\,BC\sin30°=3,0\u{J}$ ⇒ [[$F_{min}\approx${q(Fm, 2, 'N')}$]]`] },
    { t: "Volant d'inertie et patin de frein", pts: '5', page: 2,
      intro: r`Un volant est un disque homogène de masse $M=20\u{kg}$ et de rayon $R=20\u{cm}$, mobile autour de son axe $(\Delta)$. Son moment d'inertie est $J_\Delta=\dfrac12MR^2$. Un moteur exerce sur lui un couple de moment constant $\mathcal M=8,0\u{N\cdot m}$. Les frottements sur l'axe équivalent à un couple résistant de moment constant, de valeur absolue $\mathcal M_f=1,0\u{N\cdot m}$. Le volant part du repos.`,
      fig: figD(), w: 50,
      qs: [['0,75', r`Calculer $J_\Delta$.`],
        ['1,25', r`Montrer qu'après $n$ tours la vitesse angulaire est $\omega=\sqrt{\dfrac{4\pi n(\mathcal M-\mathcal M_f)}{J_\Delta}}$. Calculer ω pour $n=10$.`],
        ['0,75', r`Exprimer cette vitesse en $\u{tr\cdot min^{-1}}$, puis calculer la vitesse d'un point du bord du disque.`],
        ['1', r`On règle le moteur pour que ω reste constante. Quel est alors le moment de son couple ? Calculer sa puissance.`],
        ['1,25', r`On coupe le moteur et on appuie un patin sur le bord du disque ; il exerce une force de frottement tangentielle $\vec f$, d'intensité constante. Le volant s'arrête après 5 tours. Calculer $f$.`]],
      sol: [r`$J_\Delta=\dfrac12\times20\times0,20^2$ ⇒ [[$J_\Delta=0,40\u{kg\cdot m^2}$]]`,
        r`TEC, avec $\Delta\theta=2\pi n$ : $\dfrac12J_\Delta\omega^2-0=(\mathcal M-\mathcal M_f)\,2\pi n$, d'où la relation. $\omega=\sqrt{\dfrac{4\pi\times10\times7,0}{0,40}}$ ⇒ [[$\omega=${q(w, 3, 'rad\\cdot s^{-1}')}$]]`,
        r`$N=\dfrac{60\,\omega}{2\pi}$ ⇒ [[$N\approx${n(N, 3)}\u{tr\cdot min^{-1}}$]] ; $v=R\omega$ ⇒ [[$v=${q(w * .2, 2, 'm\\cdot s^{-1}')}$]]`,
        r`ω constante ⇒ $\Delta E_c=0$ ⇒ la somme des moments est nulle : [[$\mathcal M'=1,0\u{N\cdot m}$]] ; $\mathcal P=\mathcal M'\omega$ ⇒ [[$\mathcal P\approx${q(w, 2, 'W')}$]]`,
        r`$0-\dfrac12J_\Delta\omega^2=-(\mathcal M_f+fR)\times10\pi$ ⇒ $\mathcal M_f+fR=\dfrac{${n(W, 3)}}{31,4}=14\u{N\cdot m}$ ⇒ $f=\dfrac{13}{0,20}$ ⇒ [[$f=${q(fr, 2, 'N')}$]]`] },
  ] };
if (require.main === module) console.log({ WF, vB, EC, vC, ED, vD, EE, vE, f2, Fm, J, W, w, N, fr });
