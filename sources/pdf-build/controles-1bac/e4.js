const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const a = .8 * 0 + 1, X = t => 15 * (1 - Math.exp(-t / 3.2)), ti = -3.2 * Math.log(1 - 13.333 / 15);
const W = .18 * 10 * Math.PI, w = Math.sqrt(2 * W / .01), EA = .4 * W, vA = v(EA, .2), w2 = Math.sqrt(2 * .6 * W / .01), EB = EA - .45, vB = v(EB, .2), EC = EB - .8, vC = v(EC, .2), ED = EB, fp = (ED - .4) / 2, EF = .4 + 1.8, vF = v(EF, .2), nm = (.45 + .8) / .4 / (.18 * 2 * Math.PI);
function fig() {
  const w = world(46, 46, 62), xb = 1.5, xc = xb + .8 * cos(30), R = .8, xd = xc + R * sin(60), arc = seq(0, 60).map(t => [xc + R * sin(t), .4 - R * (1 - cos(t))]), xe = xd + 2, vx = 2, tf = Math.sqrt(.18), xf = xe + vx * tf, fl = seq(0, tf).map(t => [xe + vx * t, -5 * t * t]);
  let s = fill(w, [[0, 0], [xb, 0], [xc, .4], ...arc, [xe, 0]], w.Y(-.14)) + track(w, [[0, 0], [xb, 0]], { c: S.RED }) + track(w, [[xb, 0], [xc, .4], ...arc]) + track(w, [[xd, 0], [xe, 0]], { c: S.RED });
  s += S.L(w.X(xe), w.Y(0), w.X(xe), w.Y(-.14)) + S.L(w.X(.5), w.Y(-.14), w.X(.5), w.Y(-.9), { w: 2.4 }) + S.L(w.X(xe - .5), w.Y(-.14), w.X(xe - .5), w.Y(-.9), { w: 2.4 }) + S.G(w.X(.1), w.X(xf + .5), w.Y(-.9)) + S.PL(fl.map(p => w.p(...p)), { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  s += S.C(23, w.Y(0) - 14, 14, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(23, w.Y(0) - 14, 1.8) + S.A(23, w.Y(0) - 14, 14, w.Y(0) - 23, { c: S.GRY, w: 1 }) + S.M(12, w.Y(0) - 12, 'R') + S.PATH(`M8,${w.Y(0) - 24} A18,18 0 0 1 22,${w.Y(0) - 32}`, { c: S.BLUE, w: 1.1 }) + S.A(20, w.Y(0) - 31.8, 24, w.Y(0) - 32, { c: S.BLUE, w: 1.1 }) + S.M(8, w.Y(0) - 30, 'ω', { color: S.BLUE }) + S.C(w.X(0) + 1, w.Y(0) - 4.4, 3.6, { fill: '#f59e0b', stroke: S.INK });
  const o = [xc, .4 - R]; s += dash(...w.p(...o), ...w.p(xc, .4)) + dash(...w.p(...o), ...w.p(...arc[24])) + dash(...w.p(...o), ...w.p(...arc[40])) + S.ARC(...w.p(...o), 12, 54, 90) + S.M(w.X(xc) + 6, w.Y(o[1]) - 16, 'θ', { color: S.RED }) + S.P(w.X(xc), w.Y(o[1]) + 9, 'O') + S.M(w.X(xc) - 5, w.Y(-.26), 'r');
  s += dash(w.X(xb), w.Y(0), w.X(xc), w.Y(0)) + ang(...w.p(xb, 0), 14, 0, 30, '30°', 23, -3);
  s += S.DIMV(w.X(xe) + 14 + (xf - xe) * 46, w.Y(0), w.Y(-.9), 'H', { side: 'right', m: 1, size: 9 }) + dash(w.X(xe), w.Y(0), w.X(xf) + 16, w.Y(0));
  s += dot(w, 0, 0, 'A', 4, 11) + dot(w, xb, 0, 'B', -2, 11) + dot(w, xc, .4, 'C', 0, -5) + dot(w, ...arc[24], 'M', 5, -3) + dot(w, xd, 0, 'D', 4, -5) + dot(w, xe, 0, 'E', 0, -5) + dot(w, xf, -.9, 'F', 0, 12) + S.M(w.X(.75), w.Y(0) - 4, 'f', { color: S.RED }) + S.M(w.X(xd + 1), w.Y(0) - 4, 'f ′', { color: S.RED });
  return S.SVG(w.X(xf) + 40, 118, s);
}
module.exports = { meta, n: 4, titre: 'Fer et dioxygène (pression) · zinc et acide : deux courbes · lanceur tournant, bosse et chute (un seul parcours)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : O 16,0 ; Fe 55,8 ; Zn 65,4. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'La laine de fer', pts: '3,5', page: 1,
      intro: r`Un flacon contient $V=0,48\u{L}$ de dioxygène pur, à la pression $P_0=1,0\times10^5\u{Pa}$. On y introduit $m=1,116\u{g}$ de laine de fer portée à incandescence, puis on ferme aussitôt. Il se forme de l'oxyde magnétique, solide : $\ce{Fe_{(s)} + O2_{(g)} -> Fe3O4_{(s)}}$ (équation à équilibrer). On néglige le volume des solides.`,
      qs: [['0,5', "Équilibrer l'équation de la réaction."], ['0,5', "Calculer les quantités de matière initiales des deux réactifs."], ['0,75', "Dresser le tableau d'avancement."], ['0,5', r`Déterminer $x_{max}$ et le réactif limitant.`],
        ['0,5', "Calculer la masse d'oxyde formée."], ['0,75', r`Après refroidissement à la température initiale, montrer que la pression dans le flacon est $P_f=\dfrac{P_0}{3}$. Calculer $P_f$.`]],
      sol: [r`[[$\ce{3Fe + 2O2 -> Fe3O4}$]]`, r`$n_0(\ce{Fe})=\dfrac{1,116}{55,8}$ ⇒ [[$2,0\times10^{-2}\u{mol}$]] ; $n_0(\ce{O2})=\dfrac{0,48}{24}$ ⇒ [[$2,0\times10^{-2}\u{mol}$]]`,
        '§' + avance(['\\ce{3Fe}', '\\ce{2O2}', '\\ce{Fe3O4}'], 1, [['État initial', '$0$', '$2,0\\cdot10^{-2}$', '$2,0\\cdot10^{-2}$', '$0$'], ['En cours', '$x$', '$2,0\\cdot10^{-2}-3x$', '$2,0\\cdot10^{-2}-2x$', '$x$'], ['État final', '$x_{max}$', '$2,0\\cdot10^{-2}-3x_{max}$', '$2,0\\cdot10^{-2}-2x_{max}$', '$x_{max}$']]),
        r`$\ce{Fe}$ limitant : $x_{max1}=\dfrac{2,0\times10^{-2}}{3}=6,7\times10^{-3}\u{mol}$ ; $\ce{O2}$ limitant : $x_{max2}=\dfrac{2,0\times10^{-2}}{2}=1,0\times10^{-2}\u{mol}$ ⇒ [[$x_{max}=6,7\times10^{-3}\u{mol}$]] ; réactif limitant : **le fer**.`,
        r`$M(\ce{Fe3O4})=3\times55,8+4\times16,0=231,4\u{g\cdot mol^{-1}}$ ; $m=x_{max}M$ ⇒ [[$m\approx1,5\u{g}$]]`,
        r`$n_f(\ce{O2})=2,0\times10^{-2}-\dfrac{2\times2,0\times10^{-2}}{3}=\dfrac{n_0(\ce{O2})}{3}$. À $V$ et $T$ constants, $P$ est proportionnelle à $n(\ce{O2})$ ⇒ $P_f=\dfrac{P_0}{3}$ ⇒ [[$P_f\approx3,3\times10^4\u{Pa}$]]`] },
    { t: 'Deux courbes pour une réaction', pts: '3,5', page: 1,
      intro: r`À $t=0$, on verse $V=100\u{mL}$ d'acide chlorhydrique $(\ce{H3O+}+\ce{Cl-})$ de concentration $C$ sur une masse $m$ de poudre de zinc : $\ce{Zn_{(s)} + 2H3O+_{(aq)} -> Zn^2+_{(aq)} + H2_{(g)} + 2H2O_{(l)}}$. Les courbes (1) et (2) donnent, en fonction du temps, les quantités de matière des ions $\ce{H3O+}$ et $\ce{Zn^2+}$.`,
      fig: plot({ W: 270, H: 120, l: 30, x: [0, 18, 3], y: [0, 40, 10], xl: 't (min)', yl: 'n (mmol)', sub: 5, curves: [{ pts: seq(0, 18, 60).map(t => [t, 40 - 2 * X(t)]), lab: [2.4, 29, '(1)'] }, { pts: seq(0, 18, 60).map(t => [t, X(t)]), c: S.GRN, lab: [3.4, 5.5, '(2)'] }] }), w: 92,
      qs: [['0,5', "Associer chaque courbe à un ion, en justifiant."], ['0,75', r`Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de zinc).`], ['0,5', r`Déterminer la concentration $C$ de l'acide.`],
        ['0,75', r`Déterminer $x_{max}$ à l'aide du graphe. Montrer que le zinc est le réactif limitant et calculer $m$.`], ['0,5', r`À l'instant où les deux courbes se coupent, montrer que $x=\dfrac{CV}{3}$. Vérifier sur le graphe.`], ['0,5', r`Calculer le volume de dihydrogène dégagé à la fin.`]],
      sol: [r`$\ce{H3O+}$ est un réactif : sa quantité diminue, courbe **(1)**. $\ce{Zn^2+}$ est un produit : sa quantité augmente à partir de zéro, courbe **(2)**.`,
        '§' + avance(['\\ce{Zn}', '\\ce{2H3O+}', '\\ce{Zn^2+}', '\\ce{H2}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$n_0$', '$CV$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_0-x$', '$CV-2x$', '$x$', '$x$', 'excès'], ['État final', '$x_{max}$', '$n_0-x_{max}$', '$CV-2x_{max}$', '$x_{max}$', '$x_{max}$', 'excès']]),
        r`À $t=0$ : $n(\ce{H3O+})=CV=40\u{mmol}$ ⇒ $C=\dfrac{40\times10^{-3}}{0,100}$ ⇒ [[$C=0,40\u{mol\cdot L^{-1}}$]]`,
        r`$n(\ce{Zn^2+})$ tend vers $15\u{mmol}$ ⇒ [[$x_{max}=1,5\times10^{-2}\u{mol}$]]. Il reste $40-30=10\u{mmol}$ de $\ce{H3O+}$ : l'acide est en excès, le zinc est limitant. $n_0=x_{max}$ ⇒ $m=1,5\times10^{-2}\times65,4$ ⇒ [[$m\approx0,98\u{g}$]]`,
        r`$n(\ce{H3O+})=n(\ce{Zn^2+})$ ⇒ $CV-2x=x$ ⇒ $x=\dfrac{CV}{3}=\dfrac{40}{3}$ ⇒ [[$x\approx13\u{mmol}$]] : c'est bien l'ordonnée du point d'intersection.`,
        r`$V(\ce{H2})=x_{max}V_m=1,5\times10^{-2}\times24$ ⇒ [[$V(\ce{H2})=0,36\u{L}$]]`] },
    { t: 'Le lanceur de billes', pts: '13', page: 2,
      intro: r`Un moteur met en rotation un disque homogène, de masse $M=2,0\u{kg}$ et de rayon $R=10\u{cm}$. Le disque lance ensuite, en $A$, une bille de masse $m=200\u{g}$, assimilée à un point matériel. La bille parcourt : $AB=1,5\u{m}$, horizontal (frottement $f=0,30\u{N}$) ; $BC=0,80\u{m}$, lisse, incliné de 30° ; l'arc lisse $CD$, de centre $O$ et de rayon $r=0,80\u{m}$, $(OC)$ étant verticale ; $DE=2,0\u{m}$, horizontal, au même niveau que $AB$ (frottement $f'$). En $E$, elle quitte la table et tombe au sol en $F$ ; la table est à la hauteur $H=0,90\u{m}$. L'air est négligé.`,
      fig: fig(), w: 146,
      qs: [['0,75', r`Le moment d'inertie du disque est $J_\Delta=\dfrac12MR^2$. Calculer $J_\Delta$.`, 'Le lanceur'],
        ['1,25', r`Partant du repos, le disque effectue 5 tours sous l'action du couple moteur, de moment $0,20\u{N\cdot m}$, et d'un couple de frottement de moment $-0,020\u{N\cdot m}$. Calculer son énergie cinétique, puis sa vitesse angulaire ω.`],
        ['1,25', r`Le disque cède à la bille 40 % de son énergie cinétique. Calculer la vitesse $v_A$ de la bille et la nouvelle vitesse angulaire du disque.`],
        ['1', r`Calculer la vitesse $v_B$.`, 'Les pistes AB et BC'], ['1,25', r`Montrer que $v_C=\sqrt{v_B^2-2g\,BC\sin30°}$ et calculer $v_C$.`],
        ['1,25', r`Combien de tours, au minimum, le disque doit-il faire pour que la bille atteigne $C$ ?`],
        ['1,5', r`Un point $M$ de l'arc est repéré par $\theta=\widehat{COM}$. On admet que la bille reste sur la piste. Montrer que $v_M=\sqrt{v_C^2+2gr(1-\cos\theta)}$.`, "L'arc CD et la piste DE"],
        ['1', r`Montrer que $\widehat{COD}=60°$. En déduire $v_D$ et la comparer à $v_B$.`], ['1', r`La bille arrive en $E$ à la vitesse $v_E=2,0\u{m\cdot s^{-1}}$. Calculer $f'$.`],
        ['1,25', r`Calculer la vitesse $v_F$ de la bille juste avant de toucher le sol.`, 'La chute'],
        ['1,5', r`Calculer le travail total du poids, puis le travail total des frottements de $A$ à $F$. Vérifier le théorème de l'énergie cinétique entre $A$ et $F$.`]],
      sol: [r`$J_\Delta=\dfrac12\times2,0\times0,10^2$ ⇒ [[$J_\Delta=1,0\times10^{-2}\u{kg\cdot m^2}$]]`,
        r`$\Delta\theta=5\times2\pi=31,4\u{rad}$. TEC : $E_c-0=(0,20-0,020)\times31,4$ ⇒ [[$E_c=${q(W, 3, 'J')}$]] ; $\omega=\sqrt{\dfrac{2E_c}{J_\Delta}}$ ⇒ [[$\omega=${q(w, 3, 'rad\\cdot s^{-1}')}$]]`,
        r`$\dfrac12mv_A^2=0,40\times${n(W, 3)}=${q(EA, 3, 'J')}$ ⇒ [[$v_A=${q(vA, 3, 'm\\cdot s^{-1}')}$]] ; $\dfrac12J_\Delta\omega'^2=0,60\times${n(W, 3)}$ ⇒ [[$\omega'=${q(w2, 3, 'rad\\cdot s^{-1}')}$]]`,
        r`$E_c(B)=${n(EA, 3)}-0,30\times1,5=${q(EB, 3, 'J')}$ ⇒ [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]]`,
        r`Piste lisse : $\dfrac12mv_C^2-\dfrac12mv_B^2=-mg\,BC\sin30°$, d'où la relation. $v_C=\sqrt{${n(vB * vB, 3)}-8,0}$ ⇒ [[$v_C=${q(vC, 3, 'm\\cdot s^{-1}')}$]]`,
        r`Cas limite $v_C=0$ : $E_c(A)=f\,AB+mg\,BC\sin30°=0,45+0,80=1,25\u{J}$. Le disque doit avoir $\dfrac{1,25}{0,40}=3,13\u{J}$ : $0,18\times2\pi n=3,13$ ⇒ [[$n\approx${n(nm, 2)}\text{ tours}$]]`,
        r`De $C$ à $M$, la bille descend de $r-r\cos\theta$ : $W(\vec P)=mgr(1-\cos\theta)$ ; arc lisse : $W(\vec R)=0$. TEC : $\dfrac12mv_M^2-\dfrac12mv_C^2=mgr(1-\cos\theta)$, d'où la relation.`,
        r`$C$ est à la hauteur $BC\sin30°=0,40\u{m}$ au-dessus de $D$ : $r(1-\cos\widehat{COD})=0,40$ ⇒ $\cos\widehat{COD}=0,50$ ⇒ $60°$.#$v_D=\sqrt{v_C^2+gr}=\sqrt{${n(vC * vC, 3)}+8,0}$ ⇒ [[$v_D=${q(vB, 3, 'm\\cdot s^{-1}')}=v_B$]] : même niveau et pistes lisses.`,
        r`$\dfrac12mv_E^2=0,40\u{J}$ ; $0,40-${n(ED, 3)}=-f'\times2,0$ ⇒ [[$f'\approx${q(fp, 2, 'N')}$]]`,
        r`Seul le poids travaille : $\dfrac12mv_F^2=0,40+mgH=0,40+1,8=2,2\u{J}$ ⇒ [[$v_F=${q(vF, 2, 'm\\cdot s^{-1}')}$]]`,
        r`$W(\vec P)=mgH$ ($A$ est à la hauteur $H$ du sol) ⇒ [[$W(\vec P)=1,8\u{J}$]] ; $W(\vec f)=-0,45-${n(ED - .4, 3)}$ ⇒ [[$${n(-(.45 + ED - .4), 3)}\u{J}$]].#$\sum W=1,8-${n(.05 + ED, 3)}=${n(1.8 - .05 - ED, 2)}\u{J}$ et $E_c(F)-E_c(A)=2,2-${n(EA, 3)}=${n(EF - EA, 2)}\u{J}$ : **vérifié**.`] },
  ] };
if (require.main === module) console.log({ W, w, EA, vA, w2, EB, vB, EC, vC, nm, fp, vF, ti, x10: X(10) });
