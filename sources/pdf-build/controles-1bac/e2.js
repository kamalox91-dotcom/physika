const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const Vg = 7000 * 8.314 * 900 / 2e5, dP = x => x * 8.314 * 298 / 5e-4, P = t => 1000 + dP(2e-3 * (1 - Math.exp(-t / 55))) / 100, P60 = Math.round(P(60)), x60 = (P60 - 1000) * 100 * 5e-4 / 8.314 / 298, Pf = 1000 + dP(2e-3) / 100;
const m = 80, T = (800 * sin(15) + 50) / cos(20), Tp = T * cos(20), Pw = Tp * 2, Mc = 20 * Tp * 1.2, ED = (800 * sin(25) - 60) * 100, vD = v(ED, m), EE = ED - 12000, vE = v(EE, m), hF = 12 * (1 - cos(40)), EF = EE - 800 * hF, vF = v(EF, m), EG = EF + 6400, vG = v(EG, m), E2 = .7 * EG, GH = E2 / 350;
function fig() {
  // schema : proportions adaptees pour rester lisible, angles conserves
  const X0 = 14, y0 = 92, a = [X0, y0], c = [X0 + 118, y0 - 118 * tan(15)], xD = c[0] + 24 + 78, yD = c[1] + 78 * tan(25);
  const C2 = [c[0] + 24, c[1]], D = [xD, yD], Ee = [xD + 62, yD], R = 46, arc = seq(0, 40).map(t => [Ee[0] + R * sin(t), Ee[1] - R * (1 - cos(t))]), F = arc[40], yG = y0 + 34, G = [F[0] + 78, yG], fl = seq(0, 1).map(t => [F[0] + 78 * t, F[1] - 78 * tan(40) * t + (yG - F[1] + 78 * tan(40)) * t * t]), H = [G[0] + 62, yG];
  let s = S.PL([a, c, C2, D, Ee, ...arc, [F[0], yG + 8], [a[0], yG + 8]], { c: 'none', w: 0, fill: '#eef1f5', close: true }) + S.PL([[F[0], yG], [H[0] + 8, yG], [H[0] + 8, yG + 8], [F[0], yG + 8]], { c: 'none', w: 0, fill: '#eef1f5', close: true });
  s += S.PL([a, c, C2, D], { w: 2.2 }) + S.PL([D, Ee], { w: 2.2, c: S.RED }) + S.PL(arc, { w: 2.2 }) + S.L(...F, F[0], yG, { w: 1.6 }) + S.PL([[F[0], yG], [H[0] + 8, yG]], { w: 2.2, c: S.RED }) + S.PL(fl, { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  // skieur et cable
  const sk = [a[0] + 46, a[1] - 46 * tan(15)], u = [cos(15), -sin(15)], t = [cos(35), -sin(35)];
  s += S.L(sk[0] - 8 * u[0], sk[1] - 8 * u[1] - 1.5, sk[0] + 8 * u[0], sk[1] + 8 * u[1] - 1.5, { c: S.BLUE, w: 1.6 }) + S.L(sk[0], sk[1] - 2, sk[0] - 2, sk[1] - 12, { w: 2 }) + S.C(sk[0] - 2, sk[1] - 15, 2.6, { fill: '#f59e0b', stroke: S.INK }) + S.A(sk[0] - 1, sk[1] - 9, sk[0] + 25 * t[0], sk[1] - 8 + 25 * t[1], { c: S.BLUE }) + S.M(sk[0] + 27, sk[1] - 24, 'T', { color: S.BLUE }) + S.L(a[0] + 5, a[1] - 34, c[0] - 8, c[1] - 24, { c: S.GRY, w: 1 }) + S.C(c[0] - 4, c[1] - 23, 5.5, { fill: '#e4ebf7', stroke: S.INK, w: 1.2 }) + S.V(c[0] + 4, c[1] - 24, 'poulie motrice', { size: 6.8, anchor: 'start' });
  s += dash(a[0], a[1], a[0] + 44, a[1]) + ang(...a, 30, 0, 15, '15°', 39, -2.5) + dash(D[0] - 40, D[1], ...D) + ang(...D, 22, 155, 180, '25°', -31, -3.5);
  const O = [Ee[0], Ee[1] - R]; s += dash(...O, ...Ee) + dash(...O, ...F) + S.ARC(...O, 12, 270, 310) + S.V(O[0] + 9, O[1] + 20, '40°', { size: 7, color: S.RED }) + S.P(O[0], O[1] - 4, 'O') + S.M(O[0] - 5, O[1] + 26, 'r');
  s += dash(F[0], F[1], G[0] + 22, F[1]) + S.DIMV(G[0] + 18, F[1], yG, '8,0 m', { side: 'right', size: 7 });
  const d = (p, l, dx, dy) => S.C(...p, 1.8) + S.P(p[0] + dx, p[1] + dy, l, { size: 8.6 });
  s += d(a, 'A', -4, 11) + d(c, 'B', -2, -5) + d(C2, 'C', 4, -4) + d(D, 'D', 0, 11) + d(Ee, 'E', 0, 11) + d(F, 'F', 9, 9) + d(G, 'G', 0, 11) + d(H, 'H', 0, 11);
  return S.SVG(H[0] + 14, 140, s);
}
module.exports = { meta, n: 2, titre: 'Moteur-fusée (gaz parfait) · magnésium et pression · station de ski : téléski, pistes, tremplin et réception',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; N 14,0 ; O 16,0 ; Mg 24,3. Constante des gaz parfaits : $R=8,314\u{Pa\cdot m^3\cdot mol^{-1}\cdot K^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Les ergols d’une fusée', pts: '3,5', page: 1,
      intro: r`Le moteur d'une fusée utilise la réaction de l'hydrazine $\ce{N2H4}$ avec le tétraoxyde de diazote $\ce{N2O4}$ : $\ce{N2H4_{(l)} + N2O4_{(l)} -> N2_{(g)} + H2O_{(g)}}$ (équation à équilibrer). Au départ, les réservoirs contiennent $m_1=64\u{kg}$ d'hydrazine et $m_2=138\u{kg}$ de tétraoxyde de diazote.`,
      qs: [['0,5', "Équilibrer l'équation de la réaction."], ['0,5', "Calculer les quantités de matière initiales des deux réactifs."], ['0,75', "Dresser le tableau d'avancement."],
        ['0,5', r`Déterminer $x_{max}$ et le réactif limitant.`], ['0,75', r`Calculer la quantité totale de gaz formée, puis le volume qu'elle occupe à 627 °C sous la pression $P=2,0\times10^5\u{Pa}$.`],
        ['0,5', "Quelle masse d'hydrazine faut-il ajouter au départ pour que les deux réservoirs se vident en même temps ?"]],
      sol: [r`[[$\ce{2N2H4 + N2O4 -> 3N2 + 4H2O}$]]`, r`$M(\ce{N2H4})=32$ et $M(\ce{N2O4})=92\u{g\cdot mol^{-1}}$ : $n_1=\dfrac{64\times10^3}{32}$ ⇒ [[$n_1=2,0\times10^3\u{mol}$]] ; $n_2=\dfrac{138\times10^3}{92}$ ⇒ [[$n_2=1,5\times10^3\u{mol}$]]`,
        '§' + avance(['\\ce{2N2H4}', '\\ce{N2O4}', '\\ce{3N2}', '\\ce{4H2O}'], 1, [['État initial', '$0$', '$2000$', '$1500$', '$0$', '$0$'], ['En cours', '$x$', '$2000-2x$', '$1500-x$', '$3x$', '$4x$'], ['État final', '$x_{max}$', '$2000-2x_{max}$', '$1500-x_{max}$', '$3x_{max}$', '$4x_{max}$']]),
        r`$\ce{N2H4}$ limitant : $x_{max1}=1000\u{mol}$ ; $\ce{N2O4}$ limitant : $x_{max2}=1500\u{mol}$ ⇒ [[$x_{max}=1,0\times10^3\u{mol}$]] ; réactif limitant : **l'hydrazine**.`,
        r`$n_{gaz}=3x_{max}+4x_{max}=7x_{max}$ ⇒ [[$7,0\times10^3\u{mol}$]]. $T=627+273=900\u{K}$ : $V=\dfrac{nRT}{P}=\dfrac{7000\times8,314\times900}{2,0\times10^5}$ ⇒ [[$V\approx${n(Vg, 3)}\u{m^3}$]]`,
        r`Mélange stœchiométrique : $n_1=2n_2=3000\u{mol}$. Il faut ajouter $1000\u{mol}$, soit $1000\times32\u{g}$ ⇒ [[$32\u{kg}$]]`] },
    { left: 1, t: 'Suivi par mesure de pression', pts: '3,5', page: 1,
      intro: r`Dans un flacon, on introduit un ruban de magnésium de masse $m$ inconnue et $V_s=50\u{mL}$ d'acide chlorhydrique $(\ce{H3O+}+\ce{Cl-})$ de concentration $C=0,50\u{mol\cdot L^{-1}}$. On ferme aussitôt : le gaz occupe le volume constant $V_g=500\u{mL}$. Un capteur mesure la pression $P$ à 25 °C : $\ce{Mg_{(s)} + 2H3O+_{(aq)} -> Mg^2+_{(aq)} + H2_{(g)} + 2H2O_{(l)}}$. À $t=0$, $P_0=1000\u{hPa}$. À la fin, $P_{max}=1099\u{hPa}$.`,
      fig: plot({ W: 270, H: 116, l: 34, x: [0, 420, 60], y: [1000, 1120, 20], xl: 't (s)', yl: 'P (hPa)', sub: 4, curves: [{ pts: seq(0, 420, 60).map(t => [t, P(t)]) }, { pts: [[0, Pf], [420, Pf]], c: S.GRY, dash: '4 3' }] }), w: 92,
      qs: [['0,75', r`Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de magnésium).`],
        ['0,75', r`Montrer que l'avancement s'écrit $x=\dfrac{(P-P_0)\,V_g}{RT}$.`],
        ['0,75', r`Calculer $x_{max}$, puis l'avancement à $t=60\u{s}$ en utilisant le graphe.`],
        ['0,5', r`Montrer que $\ce{H3O+}$ est en excès. En déduire la masse $m$ du ruban.`],
        ['0,75', r`Calculer les concentrations des ions présents dans la solution à l'état final.`]],
      sol: ['$n_0(\\ce{H3O+})=CV_s=2,5\\times10^{-2}\\u{mol}$.§' + avance(['\\ce{Mg}', '\\ce{2H3O+}', '\\ce{Mg^2+}', '\\ce{H2}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$n_0$', '$2,5\\cdot10^{-2}$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_0-x$', '$2,5\\cdot10^{-2}-2x$', '$x$', '$x$', 'excès'], ['État final', '$x_{max}$', '$n_0-x_{max}$', '$2,5\\cdot10^{-2}-2x_{max}$', '$x_{max}$', '$x_{max}$', 'excès']]),
        r`À $t=0$ : $P_0V_g=n(\text{air})RT$. À l'instant $t$ : $PV_g=(n(\text{air})+n(\ce{H2}))RT$ avec $n(\ce{H2})=x$. Par différence : $(P-P_0)V_g=xRT$, d'où la relation.`,
        r`$x_{max}=\dfrac{99\times10^2\times5,0\times10^{-4}}{8,314\times298}$ ⇒ [[$x_{max}=2,0\times10^{-3}\u{mol}$]]. À $60\u{s}$, $P\approx${P60}\u{hPa}$ ⇒ [[$x\approx${q(x60, 2, 'mol')}$]]`,
        r`$2x_{max}=4,0\times10^{-3}\u{mol}<2,5\times10^{-2}\u{mol}$ : $\ce{H3O+}$ est en excès, le magnésium est limitant. $n_0=x_{max}$ ; $m=2,0\times10^{-3}\times24,3$ ⇒ [[$m\approx49\u{mg}$]]`,
        r`$[\ce{Mg^2+}]=\dfrac{2,0\times10^{-3}}{0,050}=$ [[$0,040$]] ; $[\ce{H3O+}]=\dfrac{(25-4,0)\times10^{-3}}{0,050}=$ [[$0,42$]] ; $[\ce{Cl-}]=C=$ [[$0,50$]] (en $\u{mol\cdot L^{-1}}$).`] },
    { t: 'Une journée à la station de ski', pts: '13', page: 2,
      intro: r`Un skieur et son équipement, de masse $m=80\u{kg}$, sont assimilés à un point matériel. Un téléski le tire de $A$ à $B$. Il part ensuite de $C$ sans vitesse initiale et parcourt : $CD=100\u{m}$, incliné de 25° (frottement $f=60\u{N}$) ; $DE=40\u{m}$, horizontal, où il freine (force résistante totale $f_1=300\u{N}$) ; le tremplin $EF$, arc de cercle lisse de centre $O$, de rayon $r=12\u{m}$ et d'angle 40°, $(OE)$ étant verticale ; un saut de $F$ à $G$, sans frottement ; enfin la piste horizontale $GH$. Le schéma n'est pas à l'échelle.`,
      fig: fig(), w: 150,
      qs: [['0,75', r`Sur $AB$, incliné de 15°, la vitesse est constante, $V=2,0\u{m\cdot s^{-1}}$. La perche exerce une force $\vec T$ inclinée de 20° par rapport à la piste ; le frottement vaut $50\u{N}$. Faire le bilan des forces et donner le signe du travail de chacune.`, 'Montée AB'],
        ['1,25', r`En appliquant le théorème de l'énergie cinétique, montrer que $T=\dfrac{mg\sin15°+50}{\cos20°}$. Calculer $T$.`],
        ['1', r`Calculer la puissance de la force $\vec T$, puis son travail pour $AB=200\u{m}$.`],
        ['1,25', r`Le câble, parallèle à la piste, passe sur une poulie motrice de rayon $1,2\u{m}$. Il tire 20 skieurs identiques, donc avec une force totale $20\,T\cos20°$. Calculer la vitesse angulaire de la poulie, puis le moment et la puissance du couple moteur.`],
        ['1,5', r`Établir l'expression de $v_D$ en fonction de $g$, $f$, $m$ et $CD$. Calculer $v_D$ en $\u{km\cdot h^{-1}}$.`, 'Descente CD et freinage DE'],
        ['1', r`Calculer la vitesse $v_E$.`],
        ['1', r`Tracer l'allure de $E_c$ en fonction de la distance parcourue entre $C$ et $E$, en précisant les valeurs remarquables.`],
        ['1,5', r`Un point $M$ du tremplin est repéré par $\theta=\widehat{EOM}$. Montrer que $v_M=\sqrt{v_E^2-2gr(1-\cos\theta)}$.`, 'Tremplin, saut et réception'],
        ['0,75', r`En déduire la vitesse $v_F$.`],
        ['1,25', r`$G$ est situé $8,0\u{m}$ plus bas que $F$. Calculer la vitesse $v_G$ juste avant de toucher le sol.`],
        ['1,25', r`À la réception, le skieur perd 30 % de son énergie cinétique, puis il freine avec une force résistante constante de $350\u{N}$ jusqu'à l'arrêt en $H$. Calculer $GH$.`],
        ['0,5', r`Comment varie $GH$ si la force de freinage double ? Justifier.`]],
      sol: [r`$\vec P$ : travail résistant (négatif) ; $\vec R_N$, perpendiculaire à la piste : travail nul ; frottement $\vec f$ : travail négatif ; $\vec T$ : travail moteur (positif).`,
        r`Vitesse constante : $0=T\,AB\cos20°-mg\,AB\sin15°-50\,AB$, d'où la relation. $T=\dfrac{207+50}{0,940}$ ⇒ [[$T\approx${n(T, 3)}\u{N}$]]`,
        r`$\mathcal P=TV\cos20°=257\times2,0$ ⇒ [[$\mathcal P\approx${n(Pw, 3)}\u{W}$]] ; $W(\vec T)=T\,AB\cos20°=257\times200$ ⇒ [[$W\approx${q(Tp * 200, 3, 'J')}$]]`,
        r`$\omega=\dfrac{V}{R}=\dfrac{2,0}{1,2}$ ⇒ [[$\omega=1,7\u{rad\cdot s^{-1}}$]] ; $\mathcal M=20\,T\cos20°\times R$ ⇒ [[$\mathcal M\approx${q(Mc, 2, 'N\\cdot m')}$]] ; $\mathcal P=\mathcal M\omega$ ⇒ [[$\mathcal P\approx${q(Pw * 20, 2, 'W')}$]]`,
        r`$\dfrac12mv_D^2-0=mg\,CD\sin25°-f\,CD$ ⇒ [[$v_D=\sqrt{2\,CD\left(g\sin25°-\dfrac fm\right)}$]] ⇒ $v_D=${q(vD, 3, 'm\\cdot s^{-1}')}$ ⇒ [[$v_D\approx${n(vD * 3.6, 2)}\u{km\cdot h^{-1}}$]]`,
        r`$E_c(D)=${q(ED, 3, 'J')}$ ; $E_c(E)=E_c(D)-300\times40=${q(EE, 3, 'J')}$ ⇒ [[$v_E=${q(vE, 3, 'm\\cdot s^{-1}')}$]]`,
        r`Les forces sont constantes : $E_c$ est une fonction affine de la distance sur chaque tronçon (deux segments).§` + box(78, plot({ W: 250, H: 100, x: [0, 140, 20], y: [0, 30, 10], xl: 'd (m)', yl: 'Ec (kJ)', sub: 4, curves: [{ pts: [[0, 0], [100, ED / 1000], [140, EE / 1000]], marks: [[0, 0], [100, ED / 1000], [140, EE / 1000]] }] })),
        r`De $E$ à $M$, il monte de $r-r\cos\theta$ : $W(\vec P)=-mgr(1-\cos\theta)$ ; piste lisse : $W(\vec R)=0$. TEC : $\dfrac12mv_M^2-\dfrac12mv_E^2=-mgr(1-\cos\theta)$, d'où la relation.`,
        r`$\theta=40°$ : $v_F=\sqrt{${n(vE * vE, 3)}-${n(20 * hF, 3)}}$ ⇒ [[$v_F=${q(vF, 3, 'm\\cdot s^{-1}')}$]]`,
        r`Seul le poids travaille : $\dfrac12mv_G^2=\dfrac12mv_F^2+mg\times8,0$ ⇒ $v_G=\sqrt{${n(vF * vF, 3)}+160}$ ⇒ [[$v_G=${q(vG, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$E_c'=0,70\times${n(EG, 3)}=${q(E2, 3, 'J')}$ ; $0-E_c'=-350\,GH$ ⇒ [[$GH\approx${n(GH, 2)}\u{m}$]]`,
        r`$GH=\dfrac{E_c'}{f}$ : si $f$ double, $GH$ est **divisée par 2**.`] },
  ] };
if (require.main === module) console.log({ Vg, Pf, P60, x60, T, Tp, Pw, Mc, ED, vD, EE, vE, hF, EF, vF, EG, vG, GH });
