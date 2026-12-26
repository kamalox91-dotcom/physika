const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const D = t => .968 * (1 - Math.exp(-t / 2.4)), D2 = D(2);
const vB = v(13500, 220), vC2 = 100 + 1000 * (10 * sin(6) - .25), vC = Math.sqrt(vC2), EC = 200 * vC2, arc = 30 * Math.PI / 2, ED = EC - 100 * arc, vD = v(ED, 400), wp = 4000 * sin(10), Fb = (ED - (wp + 100) * 60) / 60, L2 = ED / (wp + 100), T = 4000 * sin(6) + 100, Mo = T * .3, P = T * 2, dr = 800 / T;
function fig() {
  const X0 = 14, yT = 26, A = [X0, yT], B = [X0 + 74, yT], C = [B[0] + 118, yT + 118 * tan(16)], D = [C[0] + 84, C[1]], E = [D[0] + 74, D[1] - 74 * tan(16)], b = C[1] + 12;
  let s = S.PL([A, B, C, D, E, [E[0], b], [A[0], b]], { c: 'none', w: 0, fill: '#eef1f5', close: true }) + S.PL([A, B, C], { w: 2.2 }) + S.PL([C, D], { w: 2.2, c: S.RED }) + S.PL([D, E], { w: 2.2 });
  const bob = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-12,-2 L-12,-9 L4,-9 Q12,-8 14,-2 Z" fill="#f59e0b" stroke="${S.INK}" stroke-width="1.1"/><path d="M-13,-1 H13" stroke="${S.INK}" stroke-width="1.6"/><circle cx="-4" cy="-11" r="2.6" fill="#fff" stroke="${S.INK}"/><circle cx="3" cy="-11" r="2.6" fill="#fff" stroke="${S.INK}"/></g>`;
  s += bob(A[0] + 30, yT, 0) + S.A(A[0] + 45, yT - 7, A[0] + 66, yT - 7, { c: S.BLUE }) + S.V(A[0] + 57, yT - 11, '2 F', { size: 8, color: S.BLUE }) + bob(B[0] + 60, yT + 60 * tan(16), 16);
  s += dash(C[0] - 48, C[1], ...C) + ang(...C, 26, 164, 180, '6°', -34, -2.5) + dash(D[0], D[1], D[0] + 46, D[1]) + ang(...D, 26, 0, 16, '10°', 36, -2.5) + S.V((C[0] + D[0]) / 2, C[1] - 5, 'virage (horizontal)', { size: 7.2, color: S.RED });
  const d = (p, l, dx, dy) => S.C(...p, 1.8) + S.P(p[0] + dx, p[1] + dy, l, { size: 8.6 });
  s += d(A, 'A', 0, 11) + d(B, 'B', 1, -5) + d(C, 'C', 0, 10) + d(D, 'D', 0, 10) + d(E, 'E', 2, -5);
  return S.SVG(E[0] + 12, b + 2, s);
}
function figV() {
  const p = (R, a) => [16 + R * sin(a), 78 - R * cos(a)], c = R => seq(0, 90).map(a => p(R, a));
  let s = S.PL([...c(68), ...c(56).reverse()], { fill: '#fde3e1', close: true, w: 1.2 }) + S.PL(c(62), { c: S.RED, w: 1, dash: '4 2.5' }) + dash(16, 78, ...p(62, 0)) + dash(16, 78, ...p(62, 90)) + S.P(10, 82, 'I') + S.C(16, 78, 1.6) + S.C(...p(62, 0), 1.8) + S.C(...p(62, 90), 1.8) + S.P(8, 19, 'C') + S.P(78, 87, 'D') + S.L(16, 70, 24, 70, { w: .8 }) + S.L(24, 70, 24, 78, { w: .8 }) + S.V(45, 74, '30 m', { size: 7.6 });
  const M = p(62, 45), t = [cos(45), sin(45)]; s += S.C(...M, 2.6, { fill: '#f59e0b', stroke: S.INK }) + S.A(M[0], M[1], M[0] + 26 * t[0], M[1] + 26 * t[1], { c: S.BLUE }) + S.M(M[0] + 25, M[1] + 14, 'v', { color: S.BLUE }) + S.A(M[0], M[1], M[0] - 16 * t[0], M[1] - 16 * t[1], { c: S.RED }) + S.M(M[0] - 13, M[1] - 15, 'f', { color: S.RED }) + S.V(80, 18, 'vue de dessus', { size: 7.4, anchor: 'start' });
  return S.SVG(136, 92, s);
}
module.exports = { meta, n: 6, titre: 'Éthylotest (ions dichromate) · pureté d’une craie par pesée · bobsleigh : poussée, descente, virage, freinage et treuil',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : C 12,0 ; O 16,0 ; Ca 40,1 ; éthanol $\ce{C2H6O}$ 46,0 ; $\ce{K2Cr2O7}$ 294. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: "L'éthylotest", pts: '3,5', page: 1, left: 1,
      intro: r`Le tube d'un éthylotest contient $m=5,88\u{mg}$ de dichromate de potassium $\ce{K2Cr2O7}$, en milieu acide. Un conducteur y souffle $V=1,5\u{L}$ d'air contenant $0,46\u{mg}$ d'éthanol par litre. Les ions dichromate, orangés, donnent des ions chrome(III), verts : $\ce{3C2H6O + 2Cr2O7^2- + 16H3O+ -> 3C2H4O2 + 4Cr^3+ + 27H2O}$. Les ions $\ce{H3O+}$ sont en excès.`,
      qs: [['0,75', r`Montrer que les quantités initiales sont $n_0(\ce{C2H6O})=15\u{\mu mol}$ et $n_0(\ce{Cr2O7^2-})=20\u{\mu mol}$.`], ['0,75', r`Dresser le tableau d'avancement (quantités en $\u{\mu mol}$).`], ['0,75', r`Déterminer $x_{max}$ et le réactif limitant.`],
        ['0,75', r`Calculer les quantités finales des ions $\ce{Cr2O7^2-}$ et $\ce{Cr^3+}$. Tout le tube est-il devenu vert ?`], ['0,5', r`Quelle est la plus grande concentration d'éthanol dans l'air, en $\u{mg\cdot L^{-1}}$, que ce tube peut mesurer avec $1,5\u{L}$ d'air ?`]],
      sol: [r`$m(\text{éthanol})=0,46\times1,5=0,69\u{mg}$ ; $n_0=\dfrac{0,69\times10^{-3}}{46,0}$ ⇒ [[$15\u{\mu mol}$]] ; $n_0(\ce{Cr2O7^2-})=n(\ce{K2Cr2O7})=\dfrac{5,88\times10^{-3}}{294}$ ⇒ [[$20\u{\mu mol}$]]`,
        '§' + avance(['\\ce{3C2H6O}', '\\ce{2Cr2O7^2-}', '\\ce{16H3O+}', '\\ce{3C2H4O2}', '\\ce{4Cr^3+}', '\\ce{27H2O}'], 2, [['État initial', '$0$', '$15$', '$20$', 'excès', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$15-3x$', '$20-2x$', 'excès', '$3x$', '$4x$', 'excès'], ['État final', '$x_{max}$', '$15-3x_{max}$', '$20-2x_{max}$', 'excès', '$3x_{max}$', '$4x_{max}$', 'excès']]).replace('(mol)', '(μmol)'),
        r`Éthanol limitant : $x_{max1}=\dfrac{15}{3}=5,0\u{\mu mol}$ ; dichromate limitant : $x_{max2}=\dfrac{20}{2}=10\u{\mu mol}$ ⇒ [[$x_{max}=5,0\u{\mu mol}$]] ; réactif limitant : **l'éthanol**.`,
        r`$n(\ce{Cr2O7^2-})=20-2\times5,0$ ⇒ [[$10\u{\mu mol}$]] ; $n(\ce{Cr^3+})=4\times5,0$ ⇒ [[$20\u{\mu mol}$]]. Il reste la moitié des ions orangés : **non**, une partie du tube reste orangée.`,
        r`Cas limite, mélange stœchiométrique : $n(\ce{C2H6O})=\dfrac32\times20=30\u{\mu mol}$, soit $30\times10^{-6}\times46,0=1,38\u{mg}$ dans $1,5\u{L}$ ⇒ [[$0,92\u{mg\cdot L^{-1}}$]]`] },
    { t: "Pureté d'une craie", pts: '3,5', page: 1,
      intro: r`On pose sur une balance un bécher contenant $V=100\u{mL}$ d'acide chlorhydrique $(\ce{H3O+}+\ce{Cl-})$ de concentration $C=0,60\u{mol\cdot L^{-1}}$. À $t=0$, on y ajoute $m_0=2,50\u{g}$ de craie. Seul le carbonate de calcium réagit : $\ce{CaCO3_{(s)} + 2H3O+_{(aq)} -> Ca^2+_{(aq)} + CO2_{(g)} + 3H2O_{(l)}}$. On trace la **diminution** $\Delta m$ de la masse affichée en fonction du temps. À la fin, $\Delta m=0,968\u{g}$.`,
      fig: plot({ W: 270, H: 116, l: 30, x: [0, 14, 2], y: [0, 1.2, .2], yd: 1, xl: 't (min)', yl: 'Δm (g)', sub: 4, curves: [{ pts: seq(0, 14, 60).map(t => [t, D(t)]) }, { pts: [[0, .968], [14, .968]], c: S.GRY, dash: '4 3' }] }), w: 90,
      qs: [['0,5', "Pourquoi la masse affichée diminue-t-elle ? Que représente $\\Delta m$ ?"], ['0,75', r`Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de $\ce{CaCO3}$).`], ['0,75', r`Exprimer $x$ en fonction de $\Delta m$. Calculer $x$ à $t=2\u{min}$, puis $x_{max}$.`],
        ['0,75', r`Montrer que l'acide est en excès. En déduire la masse de $\ce{CaCO3}$ et le pourcentage massique de la craie en $\ce{CaCO3}$.`], ['0,75', r`Calculer les concentrations des ions à l'état final et vérifier que la solution est électriquement neutre.`]],
      sol: [r`Le dioxyde de carbone, gazeux, s'échappe du bécher. $\Delta m$ est **la masse de $\ce{CO2}$ dégagée**.`,
        r`$n_0(\ce{H3O+})=CV=6,0\times10^{-2}\u{mol}$.§` + avance(['\\ce{CaCO3}', '\\ce{2H3O+}', '\\ce{Ca^2+}', '\\ce{CO2}', '\\ce{3H2O}'], 1, [['État initial', '$0$', '$n_0$', '$6,0\\cdot10^{-2}$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_0-x$', '$6,0\\cdot10^{-2}-2x$', '$x$', '$x$', 'excès'], ['État final', '$x_{max}$', '$n_0-x_{max}$', '$6,0\\cdot10^{-2}-2x_{max}$', '$x_{max}$', '$x_{max}$', 'excès']]),
        r`$x=n(\ce{CO2})$ ⇒ [[$x=\dfrac{\Delta m}{M(\ce{CO2})}$]]. À $2\u{min}$, $\Delta m\approx0,55\u{g}$ ⇒ [[$x\approx1,3\times10^{-2}\u{mol}$]] ; $x_{max}=\dfrac{0,968}{44,0}$ ⇒ [[$x_{max}=2,20\times10^{-2}\u{mol}$]]`,
        r`$2x_{max}=4,4\times10^{-2}\u{mol}<6,0\times10^{-2}\u{mol}$ : acide en excès, donc $n_0=x_{max}$. $m(\ce{CaCO3})=2,20\times10^{-2}\times100,1$ ⇒ [[$2,20\u{g}$]] ; $\dfrac{2,20}{2,50}$ ⇒ [[88 %]]`,
        r`$[\ce{Ca^2+}]=\dfrac{2,2\times10^{-2}}{0,100}=$ [[$0,22$]] ; $[\ce{H3O+}]=\dfrac{(6,0-4,4)\times10^{-2}}{0,100}=$ [[$0,16$]] ; $[\ce{Cl-}]=$ [[$0,60$]] (en $\u{mol\cdot L^{-1}}$).#$2[\ce{Ca^2+}]+[\ce{H3O+}]=0,44+0,16=0,60=[\ce{Cl-}]$ : **vérifié**.`] },
    { t: 'La piste de bobsleigh', pts: '13', page: 2,
      intro: r`Un bobsleigh, assimilé à un point matériel, suit le parcours $ABCDE$. $AB=30\u{m}$ est la zone de poussée, horizontale ; $BC=500\u{m}$ est incliné de 6° ; $CD$ est un virage **horizontal**, quart de cercle de rayon $30\u{m}$ ; $DE=60\u{m}$ est une piste montante, inclinée de 10°. Sur tout le parcours, le frottement de la glace équivaut à une force constante $f=100\u{N}$, opposée au mouvement. Le schéma n'est pas à l'échelle.`,
      fig: fig(), w: 156,
      qs: [['1', r`Le bob vide a une masse $m_1=220\u{kg}$ et part du repos. Deux athlètes le poussent chacun avec une force horizontale constante $F=275\u{N}$. Calculer le travail de chaque force exercée sur le bob entre $A$ et $B$.`, 'La poussée AB'],
        ['1', r`En déduire la vitesse du bob en $B$.`],
        ['1,5', r`Les athlètes sautent dans le bob. La masse totale devient $M=400\u{kg}$ et la vitesse $V_B=10\u{m\cdot s^{-1}}$. Montrer que $v_C=\sqrt{V_B^2+2\,BC\left(g\sin6°-\dfrac fM\right)}$.`, 'La descente BC'],
        ['0,75', r`Calculer $v_C$ en $\u{m\cdot s^{-1}}$, puis en $\u{km\cdot h^{-1}}$.`],
        ['1,25', r`Calculer la longueur du virage, puis le travail de chaque force entre $C$ et $D$. Justifier.`, 'Le virage CD', { svg: figV(), w: 46 }], ['1', r`Calculer la vitesse $v_D$.`],
        ['1,5', r`Le pilote actionne le frein en $D$ ; il ajoute une force constante $\vec F_f$, opposée au mouvement. Le bob s'arrête en $E$. Calculer $F_f$.`, 'Le freinage DE'], ['1', r`Si le frein ne fonctionne pas, quelle longueur minimale doit avoir la piste montante ?`],
        ['1', r`Un treuil remonte le bob occupé de $C$ vers $B$ à la vitesse constante $2,0\u{m\cdot s^{-1}}$, avec un câble parallèle à la piste. Calculer la tension du câble.`, 'Le retour au départ'],
        ['1,5', r`Le tambour du treuil a un rayon $r=30\u{cm}$. Calculer sa vitesse angulaire, le moment du couple moteur et sa puissance (frottements sur l'axe négligés).`],
        ['1,5', r`Le câble se rompt. Quelle distance le bob parcourt-il encore vers le haut avant de s'arrêter ? Reste-t-il ensuite immobile ? Justifier.`]],
      sol: [r`$W(\vec P)=W(\vec R_N)=0$ ; pour chaque athlète $W(\vec F)=275\times30$ ⇒ [[$8,25\times10^3\u{J}$]] ; $W(\vec f)=-100\times30$ ⇒ [[$-3,0\times10^3\u{J}$]]`,
        r`$\dfrac12m_1v_B^2=2\times8250-3000=13\,500\u{J}$ ⇒ [[$v_B\approx${n(vB, 3)}\u{m\cdot s^{-1}}$]]`,
        r`$\dfrac12Mv_C^2-\dfrac12MV_B^2=Mg\,BC\sin6°-f\,BC$. On multiplie par $\dfrac2M$ : $v_C^2=V_B^2+2\,BC\left(g\sin6°-\dfrac fM\right)$, d'où la relation.`,
        r`$v_C=\sqrt{100+1000\times(1,045-0,25)}$ ⇒ [[$v_C=${n(vC, 3)}\u{m\cdot s^{-1}}$]] ⇒ [[$v_C\approx${n(vC * 3.6, 3)}\u{km\cdot h^{-1}}$]]`,
        r`$CD=\dfrac{\pi}{2}\times30$ ⇒ [[$CD=47\u{m}$]]. Virage horizontal : $W(\vec P)=0$ ; $\vec R_N$ est perpendiculaire à la vitesse en chaque point : $W(\vec R_N)=0$ ; $\vec f$ reste opposée à la vitesse : $W(\vec f)=-f\,CD$ ⇒ [[$W(\vec f)=-4,7\times10^3\u{J}$]]`,
        r`$E_c(D)=E_c(C)-4,7\times10^3=${q(EC, 4, 'J')}-4,7\times10^3$ ⇒ $E_c(D)\approx${q(ED, 3, 'J')}$ ⇒ [[$v_D\approx${n(vD, 3)}\u{m\cdot s^{-1}}$]]`,
        r`$0-E_c(D)=-(Mg\sin10°+f+F_f)\,DE$ ⇒ $F_f=\dfrac{${n(ED, 3)}}{60}-695-100$ ⇒ [[$F_f\approx${q(Fb, 2, 'N')}$]]`,
        r`$L=\dfrac{E_c(D)}{Mg\sin10°+f}=\dfrac{${n(ED, 3)}}{795}$ ⇒ [[$L\approx${q(L2, 2, 'm')}$]]`.replace('2,2\\times10^{2}', '2,2\\times10^2'),
        r`Vitesse constante : la somme des travaux est nulle : $T=Mg\sin6°+f=418+100$ ⇒ [[$T\approx${n(T, 3)}\u{N}$]]`,
        r`$\omega=\dfrac{2,0}{0,30}$ ⇒ [[$\omega=6,7\u{rad\cdot s^{-1}}$]] ; $\mathcal M=Tr$ ⇒ [[$\mathcal M\approx${q(Mo, 2, 'N\\cdot m')}$]] ; $\mathcal P=\mathcal M\omega=TV$ ⇒ [[$\mathcal P\approx${q(P, 2, 'W')}$]]`,
        r`$0-\dfrac12M\times2,0^2=-(Mg\sin6°+f)\,d$ ⇒ $d=\dfrac{800}{518}$ ⇒ [[$d\approx${n(dr, 2)}\u{m}$]]. Ensuite $Mg\sin6°=418\u{N}>f=100\u{N}$ : **non**, il redescend.`] },
  ] };
if (require.main === module) console.log({ D2, vB, vC, EC, arc, ED, vD, wp, Fb, L2, T, Mo, P, dr });
