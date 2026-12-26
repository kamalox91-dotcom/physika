const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const Mq = 103, EB = 70 * 40, vB = v(EB, Mq), F1 = 70 + (.5 * Mq * 25 - EB) / 60, EC = .5 * Mq * 25, ED = EC + 60 * 150, vD = v(ED, Mq), Lm = (.5 * Mq * 156.25 - EC) / 60, Mfr = (ED - 500) / (25 / .35), ph = Mfr / 2 / .32, dd = ED / (Mfr / .35 + 20 - 80), Ew = .5 * .18375 * 1600, Ma = Ew / (60 * Math.PI);
function fig() {
  const A = [14, 78], B = [66, 78], C = [174, 40], D = [276, 78], E = [326, 78], b = 88, wh = (x, y) => S.C(x, y, 5, { fill: '#fff', stroke: S.INK, w: 1.3 }) + S.C(x, y, 1);
  let s = S.PL([A, B, C, D, E, [E[0] + 8, 78], [E[0] + 8, b], [6, b], [6, 78]], { c: 'none', w: 0, fill: '#eef1f5', close: true }) + S.PL([[6, 78], B, C, D, [E[0] + 8, 78]], { w: 2.2 }) + S.PL([D, E], { w: 2.2, c: S.RED });
  const bike = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">` + wh(-9, -6) + wh(9, -6) + S.PL([[-9, -6], [-3, -14], [6, -14], [0, -6], [-9, -6]], { w: 1.1 }) + S.L(0, -6, -4, -17, { w: 1.1 }) + S.L(9, -6, 5, -18, { w: 1.1 }) + S.L(5, -18, 8, -18.5, { w: 1.1 }) + S.PL([[-4, -18], [0, -27], [6, -18]], { c: S.BLUE, w: 2 }) + S.PL([[-4, -18], [2, -13], [0, -6]], { c: S.BLUE, w: 1.8 }) + S.C(1.5, -31, 3.2, { fill: '#fde7c4', stroke: S.INK }) + '</g>';
  s += bike(32, 77, 0) + S.A(48, 64, 64, 64, { c: S.BLUE }) + S.M(56, 60, 'F', { color: S.BLUE }) + bike(214, 53.5, 20.4);
  s += dash(...B, B[0] + 60, 78) + S.V(116, 74, 'pente 5 %', { size: 7.2, color: S.RED }) + dash(D[0] - 62, 78, ...D) + S.V(D[0] - 48, 74, 'pente 8 %', { size: 7.2, color: S.RED }) + S.V((D[0] + E[0]) / 2, 73, 'freinage', { size: 7.2, color: S.RED });
  const d = (p, l, dx, dy) => S.C(...p, 1.8) + S.P(p[0] + dx, p[1] + dy, l, { size: 8.6 });
  s += d(A, 'A', 0, 11) + d(B, 'B', 0, 11) + d(C, 'C', 0, -6) + d(D, 'D', 0, 11) + d(E, 'E', 0, 11);
  return S.SVG(340, 92, s);
}
function figW() {
  let s = S.C(44, 44, 36, { fill: '#4b5563' }) + S.C(44, 44, 32, { fill: '#fff', stroke: S.INK, w: 1.2 }) + S.C(44, 44, 3); for (let a = 0; a < 360; a += 30) s += S.L(44, 44, 44 + 32 * cos(a), 44 - 32 * sin(a), { c: S.GRY, w: .6 });
  s += S.R(64, 7, 16, 8, { fill: '#fde7c4', rot: 45 }) + S.R(55, 16, 14, 7, { fill: '#fde7c4', rot: 45 }) + S.V(86, 10, 'patins', { size: 7.4, anchor: 'start' }) + S.A(44, 44, 8, 44, { c: S.BLUE }) + S.M(24, 40, 'r', { color: S.BLUE }) + S.A(44, 44, 44 + 32 * cos(-30), 44 + 32 * sin(30), { c: S.RED }) + S.M(62, 50, 'r′', { color: S.RED }) + S.V(86, 48, 'r = 35 cm', { size: 7.4, anchor: 'start' }) + S.V(86, 60, 'r′ = 32 cm', { size: 7.4, anchor: 'start' });
  return S.SVG(130, 84, s);
}
function figCu() {
  let s = S.PATH('M16,14 V80 Q16,86 22,86 H54 Q60,86 60,80 V14', { fill: 'none', w: 1.4 }) + S.PATH('M17,40 V80 Q17,85 22,85 H54 Q59,85 59,80 V40 Z', { fill: '#d6ecfb', w: .5 }) + S.PL([[24, 82], [28, 74], [36, 78], [42, 72], [50, 76], [53, 82]], { fill: '#c9703a', close: true, w: .9 }) + [[30, 66], [38, 60], [46, 66], [34, 52], [44, 48]].map(p => S.C(...p, 1.8, { fill: '#fff', stroke: S.GRY, w: .7 })).join('');
  s += S.R(14, 6, 48, 8, { fill: '#8a5a2b', rx: 2 }) + S.R(80, 54, 62, 32, { fill: '#e2effc' }) + S.R(104, 14, 18, 60, { fill: '#cfe3fb' }) + S.R(104, 14, 18, 26, { fill: '#fdf0d5' }) + S.PL([[38, 10], [38, 0], [90, 0], [90, 80], [113, 80], [113, 68]], { w: 1.6, c: S.GRY }) + S.V(128, 28, 'NO', { size: 8.4, anchor: 'start' }) + S.V(68, 60, '', {}) + S.V(6, 62, '', {}) + S.V(-3, 58, 'acide', { size: 7.4 }) + S.V(-3, 67, 'nitrique', { size: 7.4 }) + S.V(-3, 80, 'cuivre', { size: 7.4 });
  return S.SVG(150, 92, s);
}
const gE = plot({ W: 290, H: 112, l: 32, x: [0, 420, 60], y: [0, 12, 2], xl: 'd (m)', yl: 'Ec (kJ)', sub: 4, curves: [{ pts: [[0, 0], [40, 2.8], [100, 1.2875], [240, 1.2875], [390, 10.2875], [415, 0]], marks: [[40, 2.8], [100, 1.2875], [240, 1.2875], [390, 10.2875], [415, 0]] }], extra: (X, Y) => [['A', 0, 0, 5, -5], ['B', 40, 2.8, 0, -5], ['C', 240, 1.29, 0, -5], ['D', 390, 10.29, -7, -1], ['E', 415, 0, 5, -5]].map(a => S.P(X(a[1]) + a[3], Y(a[2]) + a[4], a[0], { size: 8 })).join('') });
module.exports = { meta, n: 4, titre: 'Sel de déneigement (mélange de deux chlorures) · cuivre et acide nitrique : trois réactifs · une étape à vélo électrique : puissance, côte, descente et freinage (un seul parcours)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : Na 23,0 ; Cl 35,5 ; Ca 40,0 ; Cu 63,5. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Le sel de déneigement', pts: '3,5', page: 1,
      intro: r`Un sel de déneigement est un mélange solide de chlorure de sodium et de chlorure de calcium. On en dissout totalement $m=3,39\u{g}$ dans l'eau distillée pour obtenir $V=500\u{mL}$ de solution $(S)$. Une analyse donne $[\ce{Cl-}]=0,12\u{mol\cdot L^{-1}}$.`,
      qs: [['0,5', "Écrire les équations des deux dissolutions."], ['0,5', r`On note $n_1$ la quantité de $\ce{NaCl}$ et $n_2$ celle de $\ce{CaCl2}$. Établir deux relations entre $n_1$ et $n_2$.`], ['0,75', r`Calculer $n_1$ et $n_2$, puis le pourcentage massique de $\ce{CaCl2}$ dans le mélange.`],
        ['0,75', r`On prélève $20,0\u{mL}$ de $(S)$, que l'on complète à $100\u{mL}$. Calculer les concentrations des trois ions et vérifier l'électroneutralité.`], ['1', r`Dans les $480\u{mL}$ restants, on veut porter $[\ce{Cl-}]$ à $0,20\u{mol\cdot L^{-1}}$ sans changer $[\ce{Na+}]$ ni le volume. Quel solide ajouter, et quelle masse ? Même question si l'on veut garder $[\ce{Ca^2+}]$ constante.`]],
      sol: [r`$\ce{NaCl_{(s)} -> Na+_{(aq)} + Cl-_{(aq)}}$ ; $\ce{CaCl2_{(s)} -> Ca^2+_{(aq)} + 2Cl-_{(aq)}}$`,
        r`Ions chlorure : [[$n_1+2n_2=0,12\times0,500=0,060$]] ; masse : [[$58,5\,n_1+111\,n_2=3,39$]]`,
        r`$58,5(0,060-2n_2)+111n_2=3,39$ ⇒ $6,0\,n_2=0,12$ ⇒ [[$n_2=0,020\u{mol}$]] et [[$n_1=0,020\u{mol}$]] ; $\dfrac{0,020\times111}{3,39}$ ⇒ [[65,5 %]]`,
        r`Dilution 5 fois : $[\ce{Na+}]=\dfrac{0,040}5=$ [[$8,0\times10^{-3}$]] ; $[\ce{Ca^2+}]=$ [[$8,0\times10^{-3}$]] ; $[\ce{Cl-}]=\dfrac{0,12}5=$ [[$2,4\times10^{-2}$]] (en $\u{mol\cdot L^{-1}}$).#$[\ce{Na+}]+2[\ce{Ca^2+}]=8,0\times10^{-3}+16\times10^{-3}=2,4\times10^{-2}=[\ce{Cl-}]$ : **vérifié**.`,
        r`Il faut ajouter $0,080\times0,480=3,84\times10^{-2}\u{mol}$ de $\ce{Cl-}$. $[\ce{Na+}]$ constante : **chlorure de calcium**, $m=\dfrac{3,84\times10^{-2}}2\times111$ ⇒ [[$m\approx2,1\u{g}$]].#$[\ce{Ca^2+}]$ constante : **chlorure de sodium**, $m=3,84\times10^{-2}\times58,5$ ⇒ [[$m\approx2,2\u{g}$]]`] },
    { t: "Le cuivre et l'acide nitrique", pts: '3,5', page: 1, left: 1,
      intro: r`On verse $V=100\u{mL}$ d'acide nitrique dilué $(\ce{H3O+}+\ce{NO3-})$, de concentration $C=1,0\u{mol\cdot L^{-1}}$, sur $m=3,81\u{g}$ de tournure de cuivre. Il se dégage du monoxyde d'azote : $\ce{3Cu_{(s)} + 8H3O+_{(aq)} + 2NO3-_{(aq)} -> 3Cu^2+_{(aq)} + 2NO_{(g)} + 12H2O_{(l)}}$.`,
      fig: figCu(), w: 62,
      qs: [['0,5', "Calculer les quantités de matière initiales des **trois** réactifs."], ['0,75', "Dresser le tableau d'avancement."], ['0,75', r`Déterminer $x_{max}$ et le réactif limitant en comparant trois hypothèses.`], ['0,75', r`Calculer le volume de $\ce{NO}$ dégagé, la masse de cuivre restante et $[\ce{Cu^2+}]$.`],
        ['0,75', r`La réaction s'arrête, mais elle reprend si l'on ajoute de l'acide **chlorhydrique**. Expliquer. Quel volume minimal d'acide chlorhydrique à $2,0\u{mol\cdot L^{-1}}$ faut-il pour dissoudre tout le cuivre ?`]],
      sol: [r`$n(\ce{Cu})=\dfrac{3,81}{63,5}$ ⇒ [[$0,060\u{mol}$]] ; $n(\ce{H3O+})=n(\ce{NO3-})=CV$ ⇒ [[$0,10\u{mol}$]]`,
        '§' + avance(['\\ce{3Cu}', '\\ce{8H3O+}', '\\ce{2NO3-}', '\\ce{3Cu^2+}', '\\ce{2NO}', '\\ce{12H2O}'], 2, [['État initial', '$0$', '$0,060$', '$0,10$', '$0,10$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$0,060-3x$', '$0,10-8x$', '$0,10-2x$', '$3x$', '$2x$', 'excès'], ['État final', '$x_m$', '$0,060-3x_m$', '$0,10-8x_m$', '$0,10-2x_m$', '$3x_m$', '$2x_m$', 'excès']]).replace(/x_m\b/g, 'x_m'),
        r`$\ce{Cu}$ : $x_{max1}=0,020\u{mol}$ ; $\ce{H3O+}$ : $x_{max2}=\dfrac{0,10}8=0,0125\u{mol}$ ; $\ce{NO3-}$ : $x_{max3}=0,050\u{mol}$ ⇒ [[$x_{max}=1,25\times10^{-2}\u{mol}$]] ; réactif limitant : $\ce{H3O+}$.`,
        r`$V(\ce{NO})=2x_{max}V_m$ ⇒ [[$0,60\u{L}$]] ; $n(\ce{Cu})=0,060-0,0375=0,0225\u{mol}$ ⇒ [[$m\approx1,43\u{g}$]] ; $[\ce{Cu^2+}]=\dfrac{0,0375}{0,100}$ ⇒ [[$0,375\u{mol\cdot L^{-1}}$]]`,
        r`Il reste du cuivre et $0,075\u{mol}$ de $\ce{NO3-}$ ; il ne manque que $\ce{H3O+}$, apporté par l'acide chlorhydrique. Pour $0,0225\u{mol}$ de cuivre : $n(\ce{H3O+})=\dfrac83\times0,0225=0,060\u{mol}$ (et $0,015\u{mol}$ de $\ce{NO3-}<0,075$) ⇒ $V=\dfrac{0,060}{2,0}$ ⇒ [[$V=30\u{mL}$]]`] },
    { t: 'Une étape à vélo électrique', pts: '13', page: 2,
      intro: r`Un cycliste et son vélo ont une masse totale $M=100\u{kg}$, roues comprises. Chacune des deux roues est assimilée à un cerceau de masse $\mu=1,5\u{kg}$ et de rayon $r=35\u{cm}$ ; elle roule sans glisser. L'action du moteur équivaut à une force $\vec F$ parallèle à la route. Tout au long du trajet, les frottements (air et route) équivalent à une force constante $f=20\u{N}$. $AB=40\u{m}$ et $DE=25\u{m}$ sont horizontaux ; $BC=200\u{m}$ monte avec $\sin\alpha=0,050$ ; $CD=150\u{m}$ descend avec $\sin\beta=0,080$.`,
      fig: fig(), w: 140,
      qs: [['1,25', r`Montrer que l'énergie cinétique totale s'écrit $E_c=\left(\dfrac M2+\mu\right)v^2$, où $v$ est la vitesse du vélo.`, 'Le départ et la côte'], ['1', r`Départ arrêté en $A$, avec $F=90\u{N}$. Calculer $v_B$.`], ['1,25', r`Sur les 60 premiers mètres de la côte, la vitesse passe de $v_B$ à $5,0\u{m\cdot s^{-1}}$. Calculer la force motrice $F_1$, supposée constante.`],
        ['1', r`Ensuite la vitesse reste constante jusqu'en $C$. Calculer la force motrice et sa puissance.`], ['1,25', r`De $C$ à $D$, le moteur est coupé. Établir l'expression de $v_D$ et la calculer.`, 'La descente en roue libre'], ['1', r`Quelle longueur de descente ne faut-il pas dépasser pour que la vitesse reste inférieure à $45\u{km\cdot h^{-1}}$ ?`],
        ['1,5', r`Sur $DE$, le vélo s'arrête grâce à des patins qui frottent sur les jantes, à la distance $r'$ de l'axe. Calculer le moment total du couple de freinage, puis la force de frottement totale des patins sur **chaque** roue (freinage également réparti).`, 'Le freinage', { svg: figW(), w: 42 }],
        ['1,25', r`Avec le même couple de freinage, quelle serait la distance d'arrêt si le vélo, à la vitesse $v_D$, freinait sur la pente $CD$ ?`], ['1', r`Un freinage récupératif rendrait à la batterie 40 % de $E_c(D)$. Quelle distance horizontale à vitesse constante cette énergie permettrait-elle ?`],
        ['1', r`À l'atelier, une roue soulevée est lancée à $40\u{rad\cdot s^{-1}}$ ; elle s'arrête après 30 tours. Calculer le moment du couple de frottement sur son axe.`], ['1,5', r`Tracer $E_c$ en fonction de la distance parcourue de $A$ à $E$, avec les valeurs remarquables.`]],
      sol: [r`Translation de l'ensemble : $\dfrac12Mv^2$ ; rotation des roues : $2\times\dfrac12J_\Delta\omega^2$ avec $J_\Delta=\mu r^2$ et $\omega=\dfrac vr$, soit $\mu v^2$. Somme : $E_c=\left(\dfrac M2+\mu\right)v^2=51,5\,v^2$.`,
        r`$E_c(B)=(90-20)\times40=2800\u{J}$ ⇒ $v_B=\sqrt{\dfrac{2800}{51,5}}$ ⇒ [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$51,5\times5,0^2-2800=(F_1-Mg\sin\alpha-f)\times60$ ⇒ $F_1=70-\dfrac{1512,5}{60}$ ⇒ [[$F_1\approx${q(F1, 2, 'N')}$]]`,
        r`Vitesse constante : $F_2=Mg\sin\alpha+f$ ⇒ [[$F_2=70\u{N}$]] ; $\mathcal P=F_2v=70\times5,0$ ⇒ [[$\mathcal P=350\u{W}$]]`,
        r`$51,5(v_D^2-v_C^2)=(Mg\sin\beta-f)\,CD$ ⇒ [[$v_D=\sqrt{v_C^2+\dfrac{(Mg\sin\beta-f)\,CD}{M/2+\mu}}$]] $=\sqrt{25+\dfrac{9000}{51,5}}$ ⇒ [[$v_D=${q(vD, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$45\u{km\cdot h^{-1}}=12,5\u{m\cdot s^{-1}}$ : $51,5\times(156,25-25)=60\,L$ ⇒ [[$L\approx${n(Lm, 3)}\u{m}$]]`,
        r`$E_c(D)=1287,5+9000=${n(ED, 5)}\u{J}$ ; $\Delta\theta=\dfrac{25}{0,35}=71,4\u{rad}$. $0-E_c(D)=-f\times25-\mathcal M\,\Delta\theta$ ⇒ $\mathcal M=\dfrac{9787,5}{71,4}$ ⇒ [[$\mathcal M\approx${n(Mfr, 3)}\u{N\cdot m}$]].#Par roue : $\dfrac{\mathcal M}2=F_p\,r'$ ⇒ [[$F_p\approx${q(ph, 2, 'N')}$]]`,
        r`Pour une distance $d$, le couple travaille de $-\mathcal M\dfrac dr$ : $0-E_c(D)=\left(Mg\sin\beta-f-\dfrac{\mathcal M}r\right)d$ ⇒ $d=\dfrac{${n(ED, 5)}}{391,5-60}$ ⇒ [[$d\approx${n(dd, 2)}\u{m}$]]`,
        r`$0,40\times${n(ED, 5)}=4115\u{J}$. À vitesse constante, il suffit de compenser $f$ : $\ell=\dfrac{4115}{20}$ ⇒ [[$\ell\approx2,1\times10^2\u{m}$]] (rendement de 100 % au retour).`,
        r`$J_\Delta=1,5\times0,35^2=0,184\u{kg\cdot m^2}$ ; $0-\dfrac12J_\Delta\omega^2=-\mathcal M_f\times60\pi$ ⇒ $\mathcal M_f=\dfrac{147}{188,5}$ ⇒ [[$\mathcal M_f\approx${q(Ma, 2, 'N\\cdot m')}$]]`,
        r`Forces constantes sur chaque tronçon : **segments de droite** ; palier quand $v$ est constante.§` + box(92, gE)] },
  ] };
if (require.main === module) console.log({ vB, F1, ED, vD, Lm, Mfr, ph, dd, Ma });
