const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const P0 = .1 * 8.31 * 380 / .01, F = 100 * sin(20), EE = 140 + 200 * (1 - cos(30)), EF = EE - 90, vD = v(140, 10), vE = v(EE, 10), vF = v(EF, 10), om = 2 / .15, Mt = 6 * F * .15, Pm = 6 * F * 2, De = 2 * Math.PI / 6;
function fig() {
  const w = world(21, 14, 62), y0 = .75, B = [3.4, y0], C = [B[0] + 4.2 * cos(20), y0 + 4.2 * sin(20)], D = [C[0] + 3.6 * cos(30), C[1] - 3.6 * sin(30)], R = 2.6, O = [D[0] + R * sin(30), D[1] + R * cos(30)], arc = seq(30, 0).map(t => [O[0] - R * sin(t), O[1] - R * cos(t)]), E = arc[40], Fp = [E[0] + 2.9, E[1]];
  let s = '';
  const drum = (x, z) => S.C(w.X(x), w.Y(z) + 4.6, 4.6, { fill: '#e4ebf7', stroke: S.INK, w: 1.1 }) + S.C(w.X(x), w.Y(z) + 4.6, 1);
  s += track(w, [[0, y0], B, C], { w: 1.8 }) + S.L(w.X(0), w.Y(y0) + 9.2, w.X(B[0]), w.Y(y0) + 9.2, { w: 1 }) + S.L(w.X(B[0]), w.Y(y0) + 9.2, w.X(C[0]) + 1, w.Y(C[1]) + 9.4, { w: 1 }) + drum(0, y0) + drum(B[0], y0) + drum(C[0], C[1]) + S.V(w.X(C[0]) + 4, w.Y(C[1]) + 40, 'tambour', { size: 6.8 }) + S.L(w.X(C[0]) + 3, w.Y(C[1]) + 32, w.X(C[0]) + 1, w.Y(C[1]) + 10, { c: S.GRY, w: .7 });
  s += track(w, [C, D], { c: S.RED }) + track(w, arc) + track(w, [E, [Fp[0], Fp[1]]], { c: S.RED });
  s += S.BLOCK(w.X(.35), w.Y(y0) - 1, { w: 11, h: 9 }) + S.A(w.X(1.3), w.Y(y0) - 6, w.X(2.4), w.Y(y0) - 6, { c: S.BLUE }) + S.M(w.X(1.85), w.Y(y0) - 10, 'V', { color: S.BLUE });
  for (const k of [.25, .55, .85]) s += S.BLOCK(w.X(B[0] + k * 4 * cos(20)), w.Y(y0 + k * 4 * sin(20)) - 1, { rot: -20, w: 9, h: 7 });
  s += dash(...w.p(...B), w.X(B[0]) + 58, w.Y(y0)) + ang(...w.p(...B), 26, 0, 20, '20°', 37, -4) + dash(...w.p(...D), w.X(D[0]) - 34, w.Y(D[1])) + ang(...w.p(...D), 17, 150, 180, '30°', -26, -3);
  s += dash(...w.p(...O), ...w.p(...D)) + dash(...w.p(...O), ...w.p(...E)) + dash(...w.p(...O), ...w.p(...arc[18])) + S.ARC(...w.p(...O), 24, 253.5, 270) + S.M(w.X(O[0]) - 5, w.Y(O[1]) + 33, 'θ', { color: S.RED }) + S.M(w.X(O[0]) + 5, w.Y(O[1]) + 24, 'r');
  s += S.R(w.X(Fp[0]), w.Y(Fp[1]) - 12, 6, 16, { fill: '#8a94a6', rx: .6 }) + S.V(w.X(Fp[0]) + 4, w.Y(Fp[1]) - 16, 'butée', { size: 7 });
  s += dot(w, .35, y0, 'A', -9, -6) + dot(w, ...B, 'B', -1, -5) + dot(w, ...C, 'C', 0, -5) + dot(w, ...D, 'D', -5, 9) + dot(w, ...arc[18], 'M', -2, 10) + dot(w, ...E, 'E', 2, 10) + dot(w, Fp[0] - .02, Fp[1], 'F', -2, 11) + S.P(w.X(O[0]) + 6, w.Y(O[1]) + 1, 'O');
  return S.SVG(w.X(Fp[0]) + 14, 92, s);
}
function figB() {
  let s = S.R(6, 24, 40, 62, { fill: '#8a5a2b', rx: 5 }) + S.R(18, 10, 16, 14, { fill: '#c62828', rx: 1 }) + S.R(9, 38, 34, 34, { fill: '#fff', rx: 1 }) + S.T(26, 47, 'HCl', { bold: 1, size: 9 }) + S.V(26, 57, 'd = 1,18', { size: 7 }) + S.V(26, 67, '37 %', { size: 7 });
  s += S.A(56, 56, 96, 56, { c: S.ORG }) + S.V(76, 51, 'dilution', { size: 7.4 }) + S.V(76, 66, 'V₀ = ?', { size: 7.4 });
  s += S.PATH('M124,8 V38 Q102,46 102,68 Q102,86 128,86 Q154,86 154,68 Q154,46 132,38 V8', { fill: '#e2effc', w: 1.3 }) + S.L(122.5, 24, 133.5, 24, { c: S.RED, w: 1 }) + S.V(128, 66, '500 mL', { size: 8 }) + S.V(128, 77, '(S₁)', { size: 8 }) + S.V(137, 26, 'trait de jauge', { size: 6.8, anchor: 'start' });
  return S.SVG(190, 90, s);
}
const gE = plot({ W: 270, H: 110, l: 32, x: [0, 9, 1], y: [0, 200, 40], xl: 'd (m)', yl: 'Ec (J)', sub: 4, curves: [{ pts: [[0, 20], [4, 140]] }, { pts: seq(30, 0).map(t => [4 + 2 * (30 - t) * Math.PI / 180, 140 + 200 * (cos(t) - cos(30))]) }, { pts: [[4 + De, EE], [7 + De, EF]] }, { only: 1, marks: [[0, 20], [4, 140], [4 + De, EE], [7 + De, EF]] }], extra: (X, Y) => [['C', 0, 20, 7, -4], ['D', 4, 140, -6, -4], ['E', 4 + De, EE, 2, -5], ['F', 7 + De, EF, 7, -2]].map(a => S.P(X(a[1]) + a[3], Y(a[2]) + a[4], a[0], { size: 8 })).join('') });
module.exports = { meta, n: 2, titre: 'Acide chlorhydrique commercial (densité, dilution, mélange) · procédé Claus : pression et avancement · chaîne de tri : tapis, tambour, toboggan et butée (un seul parcours)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; S 32,0 ; Cl 35,5. $V_m=24\u{L\cdot mol^{-1}}$ ; $R=8,31\u{Pa\cdot m^3\cdot mol^{-1}\cdot K^{-1}}$ ; masse volumique de l'eau : $1,00\u{kg\cdot L^{-1}}$ ; $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: "L'acide chlorhydrique commercial", pts: '3,5', page: 1,
      intro: r`Une solution commerciale $(S_0)$ d'acide chlorhydrique est obtenue en dissolvant du chlorure d'hydrogène gazeux $\ce{HCl}$ dans l'eau. Son étiquette indique : densité $d=1,18$ ; pourcentage massique en $\ce{HCl}$ : 37 %.`,
      fig: figB(), w: 72,
      qs: [['0,5', r`La molécule $\ce{HCl}$ est polaire. Expliquer pourquoi et écrire l'équation de sa dissolution dans l'eau.`], ['0,75', r`Montrer que la concentration de $(S_0)$ s'écrit $C_0=\dfrac{0,37\,d\,\rho_{eau}}{M(\ce{HCl})}$ et vaut environ $12\u{mol\cdot L^{-1}}$.`], ['0,5', r`Quel volume de gaz $\ce{HCl}$ faut-il dissoudre pour préparer $1,0\u{L}$ de $(S_0)$ ?`],
        ['0,75', r`On prépare $500\u{mL}$ de solution $(S_1)$ à $C_1=0,60\u{mol\cdot L^{-1}}$. Calculer le volume $V_0$ à prélever et décrire le protocole.`], ['1', r`À $100\u{mL}$ de $(S_1)$, on ajoute un volume $V_2$ de solution de chlorure de calcium à $C_2=0,20\u{mol\cdot L^{-1}}$. Trouver $V_2$ pour que $[\ce{Cl-}]=0,50\u{mol\cdot L^{-1}}$. Calculer alors $[\ce{H3O+}]$ et $[\ce{Ca^2+}]$.`]],
      sol: [r`Le chlore est plus électronégatif que l'hydrogène : le doublet est attiré vers $\ce{Cl}$, qui porte une charge $-\delta$, et $\ce{H}$ une charge $+\delta$. [[$\ce{HCl_{(g)} + H2O_{(l)} -> H3O+_{(aq)} + Cl-_{(aq)}}$]]`,
        r`Un litre de $(S_0)$ a la masse $d\,\rho_{eau}\times1\u{L}$, dont 37 % de $\ce{HCl}$, d'où la relation. $C_0=\dfrac{0,37\times1180}{36,5}$ ⇒ [[$C_0\approx12\u{mol\cdot L^{-1}}$]]`,
        r`$V=C_0\times1,0\times V_m=12\times24$ ⇒ [[$V\approx2,9\times10^2\u{L}$]]`,
        r`$C_0V_0=C_1V_1$ ⇒ $V_0=\dfrac{0,60\times500}{12}$ ⇒ [[$V_0=25\u{mL}$]].#Avec gants et lunettes, prélever $25\u{mL}$ à la pipette jaugée, verser dans une fiole de $500\u{mL}$ contenant déjà de l'eau, agiter, compléter jusqu'au trait de jauge, homogénéiser.`,
        r`$[\ce{Cl-}]=\dfrac{C_1V_1+2C_2V_2}{V_1+V_2}$ ⇒ $0,060+0,40V_2=0,50(0,100+V_2)$ ⇒ [[$V_2=0,10\u{L}$]].#$[\ce{H3O+}]=\dfrac{0,060}{0,200}=$ [[$0,30$]] ; $[\ce{Ca^2+}]=\dfrac{0,020}{0,200}=$ [[$0,10$]] (en $\u{mol\cdot L^{-1}}$). Contrôle : $0,30+2\times0,10=0,50$.`] },
    { t: 'Le procédé Claus', pts: '3,5', page: 1,
      intro: r`On élimine le sulfure d'hydrogène, toxique, par la réaction $\ce{H2S_{(g)} + SO2_{(g)} -> S_{(s)} + H2O_{(g)}}$ (équation à équilibrer). Dans un réacteur vide, de volume constant $V=10\u{L}$, maintenu à $T=380\u{K}$, on introduit $n_1=0,060\u{mol}$ de $\ce{H2S}$ et $n_2=0,040\u{mol}$ de $\ce{SO2}$. À cette température, **l'eau est gazeuse** et le soufre solide. Les gaz sont parfaits.`,
      qs: [['0,5', "Équilibrer l'équation avec les plus petits nombres entiers."], ['0,75', "Dresser le tableau d'avancement."], ['0,75', r`Déterminer $x_{max}$ et le réactif limitant. En déduire la masse de soufre obtenue.`],
        ['0,75', r`Montrer que la pression s'écrit $P=P_0\left(1-\dfrac{x}{n_1+n_2}\right)$. Calculer $P_0$ et la pression finale.`], ['0,75', r`On garde $n_1+n_2=0,10\u{mol}$. Quelles valeurs de $n_1$ et $n_2$ rendent la pression finale minimale ? Justifier et calculer cette pression.`]],
      sol: [r`[[$\ce{2H2S + SO2 -> 3S + 2H2O}$]]`,
        '§' + avance(['\\ce{2H2S}', '\\ce{SO2}', '\\ce{3S}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$0,060$', '$0,040$', '$0$', '$0$'], ['En cours', '$x$', '$0,060-2x$', '$0,040-x$', '$3x$', '$2x$'], ['État final', '$x_{max}$', '$0,060-2x_{max}$', '$0,040-x_{max}$', '$3x_{max}$', '$2x_{max}$']]),
        r`$\ce{H2S}$ limitant : $x_{max1}=0,030\u{mol}$ ; $\ce{SO2}$ limitant : $x_{max2}=0,040\u{mol}$ ⇒ [[$x_{max}=0,030\u{mol}$]] ; réactif limitant : $\ce{H2S}$. $m(\ce S)=3x_{max}\times32,0$ ⇒ [[$m\approx2,9\u{g}$]]`,
        r`$n_{gaz}=(n_1-2x)+(n_2-x)+2x=n_1+n_2-x$. À $V$ et $T$ constants, $\dfrac P{P_0}=\dfrac{n_{gaz}}{n_1+n_2}$, d'où la relation. $P_0=\dfrac{0,10\times8,31\times380}{10\times10^{-3}}$ ⇒ [[$P_0\approx${q(P0, 3, 'Pa')}$]] ; $P_f=0,70\,P_0$ ⇒ [[$P_f\approx${q(.7 * P0, 3, 'Pa')}$]]`,
        r`$P_f$ est minimale quand $x_{max}$ est le plus grand. $x_{max}$ est le plus petit des nombres $\dfrac{n_1}2$ et $0,10-n_1$ : il est maximal quand ils sont égaux (mélange stœchiométrique) ⇒ [[$n_1=0,067\u{mol}$]], [[$n_2=0,033\u{mol}$]]. Alors $P_f=\dfrac23P_0$ ⇒ [[$P_f\approx${q(2 * P0 / 3, 2, 'Pa')}$]]`] },
    { t: 'La chaîne de tri', pts: '13', page: 2,
      intro: r`Un colis ponctuel, de masse $m=10\u{kg}$, est posé **sans vitesse** en $A$ sur un tapis roulant qui avance à la vitesse constante $V=2,0\u{m\cdot s^{-1}}$. Il glisse d'abord sur le tapis (frottement $f=16\u{N}$), puis il est entraîné sans glisser jusqu'en $C$ ; $BC=5,0\u{m}$ est incliné de 20°. Il quitte le tapis en $C$ à la vitesse $V$ et suit : $CD=4,0\u{m}$, incliné de 30° ($f_1=20\u{N}$) ; l'arc lisse $DE$ de centre $O$ et de rayon $r=2,0\u{m}$ ; $EF=3,0\u{m}$, horizontal ($f_2=30\u{N}$) ; une butée en $F$.`,
      fig: fig(), w: 142,
      qs: [['1', r`Quelle force met le colis en mouvement ? Montrer que le colis glisse sur la distance $d=\dfrac{mV^2}{2f}$, puis la calculer.`, 'Le tapis roulant'], ['1', r`Pendant ce glissement, le tapis avance de $2,5\u{m}$. Calculer l'énergie fournie par le tapis et la part transformée en chaleur.`],
        ['1,25', r`Sur $BC$, calculer l'intensité du frottement exercé par le tapis sur le colis, puis son travail.`], ['1,5', r`Six colis se trouvent en même temps sur $BC$. Le tambour a un rayon de $15\u{cm}$. Calculer sa vitesse angulaire, le moment du couple moteur et la puissance électrique absorbée si le rendement du moteur est 75 %.`],
        ['1,25', r`Montrer que $v_D=\sqrt{V^2+2\,CD\left(g\sin30°-\dfrac{f_1}m\right)}$ et calculer $v_D$.`, 'Le toboggan'], ['1,25', r`Un point $M$ de l'arc est repéré par $\theta=\widehat{EOM}$. Exprimer $v_M$ en fonction de $v_D$, $g$, $r$ et θ.`], ['0,75', r`En déduire $v_E$.`], ['1', r`Calculer $v_F$.`],
        ['1,25', r`La butée arrête le colis en s'écrasant de $4,0\u{cm}$. Calculer la force moyenne qu'elle exerce (on néglige alors le frottement).`, 'La butée et les réglages'], ['1,25', r`On admet que $f_1$ et $f_2$ sont proportionnelles à la masse du colis. Montrer que $v_F$ est la même pour tous les colis. Est-ce vrai pour la force sur la butée ?`],
        ['1,5', r`Tracer l'allure de $E_c$ en fonction de la distance $d$ parcourue de $C$ à $F$, avec les valeurs remarquables. Sur quel tronçon la courbe n'est-elle pas une droite ? Pourquoi ?`]],
      sol: [r`Le **frottement du tapis**, dirigé vers l'avant (force motrice). TEC : $\dfrac12mV^2-0=f\,d$ ⇒ $d=\dfrac{mV^2}{2f}=\dfrac{10\times4,0}{32}$ ⇒ [[$d=1,25\u{m}$]]`,
        r`Le tapis fournit $f\times2,5$ ⇒ [[$40\u{J}$]]. Le colis reçoit $f\,d=20\u{J}$ (son énergie cinétique) ⇒ chaleur : [[$20\u{J}$]]`,
        r`Vitesse constante : $0=F\,BC-mg\,BC\sin20°$ ⇒ $F=mg\sin20°$ ⇒ [[$F\approx34\u{N}$]] ; $W=F\,BC$ ⇒ [[$W\approx1,7\times10^2\u{J}$]]`,
        r`$\omega=\dfrac{V}{0,15}$ ⇒ [[$\omega\approx13\u{rad\cdot s^{-1}}$]] ; $\mathcal M=6F\times0,15$ ⇒ [[$\mathcal M\approx${n(Mt, 2)}\u{N\cdot m}$]] ; $\mathcal P=6FV=${n(Pm, 3)}\u{W}$ ; $\mathcal P_{el}=\dfrac{${n(Pm, 3)}}{0,75}$ ⇒ [[$\mathcal P_{el}\approx${q(Pm / .75, 2, 'W')}$]]`,
        r`$\dfrac12mv_D^2-\dfrac12mV^2=mg\,CD\sin30°-f_1\,CD$, d'où la relation. $v_D=\sqrt{4,0+8,0\times3,0}=\sqrt{28}$ ⇒ [[$v_D=${q(vD, 3, 'm\\cdot s^{-1}')}$]]`,
        r`De $D$ à $M$, la descente vaut $r\cos\theta-r\cos30°$ ; arc lisse : $W(\vec R)=0$. TEC ⇒ [[$v_M=\sqrt{v_D^2+2gr(\cos\theta-\cos30°)}$]]`,
        r`$\theta=0$ : $v_E=\sqrt{28+40\times0,134}$ ⇒ [[$v_E=${q(vE, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$E_c(E)=${n(EE, 3)}\u{J}$ ; $E_c(F)=${n(EE, 3)}-30\times3,0=${n(EF, 3)}\u{J}$ ⇒ [[$v_F=${q(vF, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$0-E_c(F)=-F_m\times0,040$ ⇒ [[$F_m\approx${q(EF / .04, 2, 'N')}$]]`,
        r`Posons $f_1=k_1m$ et $f_2=k_2m$. $v_F^2=V^2+2\,CD(g\sin30°-k_1)+2gr(1-\cos30°)-2k_2\,EF$ : la masse n'apparaît plus, **même $v_F$**. Mais $F_m=\dfrac{mv_F^2}{2\times0,040}$ est proportionnelle à $m$ : **non**.`,
        r`Droites sur $CD$ et $EF$ (forces de travail proportionnel à $d$). Sur l'arc $DE$, le travail du poids n'est pas proportionnel à la distance (la pente varie) : **portion courbe**.§` + box(84, gE)] },
  ] };
if (require.main === module) console.log({ P0, F, EE, EF, vD, vE, vF, om, Mt, Pm, el: Pm / .75, Fb: EF / .04 });
