const { n, q, lam: l, sin, cos, acos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10, sl2 = (l.Li + l.Cl), sl1 = l.K + l.Cl;
const s0 = (l.Na + l.OH) * 10 / 1000, cf = (l.OH - l.HCOO) * 1e-3 / 2e-4, xm = 1.5e-3, sf = s0 - cf * xm, X = t => xm * (1 - Math.exp(-t / 14)), tb = [0, 5, 10, 20, 40, 90].map(t => [t, s0 - cf * X(t)]), x10 = (s0 - +tb[2][1].toFixed(3)) / cf;
const m = .5, vB = Math.sqrt(2 * 8 / m), vC = Math.sqrt(2 * 6 / m), vD = Math.sqrt(2 * .6 / m), vH = vD * cos(30), zH = (5.6 - .5 * m * vH * vH) / 5, vE = Math.sqrt(2 * 5.6 / m);
const M = .6, L = 1, J = M * L * L / 3, w1 = Math.sqrt(3 * g / L), E1 = .5 * J * 25, Mf = .5 / (Math.PI / 2), ph = 1.265, w60 = Math.sqrt(3 * g * sin(30)), wm = Math.sqrt(6 * g / L);
let phi = 1; for (let i = 0; i < 60; i++) phi = phi + (2.5 - 3 * (1 - Math.cos(phi)) - Mf * phi) / 3.3;
function figProf() {
  const w = world(33, 22, 72), xb = 3.2 * cos(30), xc = xb + 2, xd = xc + 2 * cos(30);
  const t = (vD * .5 + Math.sqrt(vD * vD / 4 + 20)) / g, fl = seq(0, t).map(a => [xd + vH * a, 1 + vD * .5 * a - 5 * a * a]);
  let s = fill(w, [[0, 1.6], [xb, 0], [xc, 0], [xd, 1]], 78) + track(w, [[0, 1.6], [xb, 0], [xc, 0], [xd, 1]]) + S.L(...w.p(xd, 1), w.X(xd), w.Y(0), { w: 1.4 }) + S.G(w.X(xd), w.X(xd) + 40, w.Y(0)) + S.PL(fl.map(p => w.p(...p)), { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  s += S.BLOCK(w.X(.12), w.Y(1.6 - .07), { rot: 30, w: 11, h: 7 }) + dot(w, 0, 1.6, 'A', -7, 2) + dot(w, xb, 0, 'B', 0, 10) + dot(w, xc, 0, 'C', 0, 10) + dot(w, xd, 1, 'D', -2, -5) + dot(w, fl[40][0], 0, 'E', 3, 11);
  s += S.ARC(...w.p(xb, 0), 22, 150, 180) + S.M(w.X(xb) - 29, w.Y(0) - 4, 'α', { color: S.RED }) + S.L(w.X(xb) - 36, w.Y(0), w.X(xb), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' }) + S.ARC(...w.p(xc, 0), 20, 0, 30) + S.M(w.X(xc) + 26, w.Y(0) - 4, 'β', { color: S.RED });
  return S.SVG(w.X(xd) + 44, 84, s);
}
function figRod() {
  const x = 30, y = 14, k = 62; let s = S.C(x, y, 0) ;
  const A2 = [x + k * cos(35), y + k * sin(35)];
  s += S.L(x, y, x + k + 10, y, { c: S.GRY, w: .8, dash: '3 2' }) + S.L(x, y, x, y + k + 6, { c: S.GRY, w: .8, dash: '3 2' }) + S.L(x, y, x + k, y, { w: 5, c: '#c9d3e6' }) + S.L(x, y, ...A2, { w: 5, c: S.INK }) + S.C(x, y, 3.2, { fill: '#fff', stroke: S.INK, w: 1.4 }) + S.C((x + A2[0]) / 2, (y + A2[1]) / 2, 2.2, { fill: '#f59e0b' }) + S.P((x + A2[0]) / 2 - 7, (y + A2[1]) / 2 + 9, 'G') + S.P(A2[0] + 7, A2[1] + 5, 'A') + S.P(x + k + 5, y - 4, 'A_0') + S.P(x - 9, y + 1, 'O');
  s += S.ARC(x, y, 26, 0, -35) + S.M(x + 33, y + 14, 'θ', { color: S.RED }) + S.PATH(`M${x + k},${y} A${k},${k} 0 0 1 ${x},${y + k}`, { c: S.BLUE, w: .9, dash: '3 2' }) + S.P(x + 9, y + k + 8, 'A_1') + S.C(x, y + k, 1.8);
  return S.SVG(110, 90, s);
}
const gE = plot({ W: 290, H: 122, x: [0, 7.2, .8], y: [0, 10, 2], xd: 1, xl: 's (m)', yl: 'énergie (J)', sub: 4, curves: [{ pts: [[0, 8], [3.2, 0], [5.2, 0], [7.2, 5]], c: S.GRN, lab: [1.35, 3.2, '(1)'] }, { pts: [[0, 8], [3.2, 8], [5.2, 6], [7.2, 5.6]], c: S.RED, lab: [4.6, 7.4, '(2)'] }],
  extra: (X, Y) => ['A', 'B', 'C', 'D'].map((c, i) => S.P(X([0, 3.2, 5.2, 7.2][i]) + (i ? 0 : 6), Y(10) + 7, c, { size: 8, color: S.GRY }) + (i ? S.L(X([0, 3.2, 5.2, 7.2][i]), Y(8.9), X([0, 3.2, 5.2, 7.2][i]), Y(0), { c: S.GRY, w: .7, dash: '3 2' }) : '')).join('') });
module.exports = {
  n: 5, titre: "Identifier un sel d'alcalin (deux droites) · méthanoate d'éthyle et soude · énergies le long d'un parcours (graphe) · tige en rotation",
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{Li+})=3,87$ ; $\\lambda(\\ce{Na+})=5,01$ ; $\\lambda(\\ce{K+})=7,35$ ; $\\lambda(\\ce{HO-})=19,9$ ; $\\lambda(\\ce{HCOO-})=5,46$. Masses molaires (en $\\u{g\\cdot mol^{-1}}$) : H 1,0 ; Li 6,9 ; C 12,0 ; O 16,0 ; Na 23,0 ; Cl 35,5 ; K 39,1.",
  ex: [
    { dom: 'Chimie', t: "Quel est ce métal alcalin ?", pts: '3,5', page: 1,
      intro: "Un flacon sans étiquette contient un chlorure $\\ce{MCl}$, où $\\ce{M+}$ est l'un des ions $\\ce{Li+}$, $\\ce{Na+}$ ou $\\ce{K+}$. Pour l'identifier, on mesure la conductivité de solutions de chlorure de potassium, droite (1), et de solutions du sel inconnu, droite (2), à la même température.",
      fig: plot({ W: 270, H: 118, x: [0, 10, 2], y: [0, 160, 40], xl: 'C (mol·m⁻³)', yl: 'σ (mS·m⁻¹)', sub: 4, l: 34, curves: [{ pts: [[0, 0], [10, 10 * sl1]], marks: [2, 4, 6, 8, 10].map(c => [c, c * sl1]), lab: [6.5, 118, '(1)'] }, { pts: [[0, 0], [10, 10 * sl2]], marks: [2, 4, 6, 8, 10].map(c => [c, c * sl2]), c: S.GRN, lab: [8.6, 80, '(2)'] }] }), w: 94,
      qs: [
        ['0,5', "Montrer que la conductivité d'une solution de $\\ce{MCl}$ s'écrit $\\sigma=(\\lambda_{\\ce{M+}}+\\lambda_{\\ce{Cl-}})\\,C$. Que représente la pente de chaque droite ?"],
        ['0,5', "Pour $C=10\\u{mol\\cdot m^{-3}}$, on lit $150\\u{mS\\cdot m^{-1}}$ sur (1) et $115\\u{mS\\cdot m^{-1}}$ sur (2). Calculer les deux pentes."],
        ['0,75', "Déduire de la droite (1) la valeur de $\\lambda(\\ce{Cl-})$, puis de la droite (2) celle de $\\lambda(\\ce{M+})$. Identifier $\\ce{M+}$."],
        ['0,75', "On dissout $0,212\\u{g}$ du sel dans l'eau pour obtenir $500\\u{mL}$ de solution. Sa conductivité est $\\sigma=115\\u{mS\\cdot m^{-1}}$. Calculer la masse molaire de $\\ce{MCl}$ et vérifier l'identification."],
        ['1', "On mélange un volume $V$ de la solution (1) et un volume $V$ de la solution (2), de même concentration $C$. Montrer que $\\sigma_{\\text{mél}}=\\dfrac{\\sigma_1+\\sigma_2}{2}$. Calculer $\\sigma_{\\text{mél}}$ pour $C=8,0\\u{mol\\cdot m^{-3}}$."],
      ],
      sol: [
        "$[\\ce{M+}]=[\\ce{Cl-}]=C$ ⇒ $\\sigma=\\lambda_{\\ce{M+}}C+\\lambda_{\\ce{Cl-}}C=(\\lambda_{\\ce{M+}}+\\lambda_{\\ce{Cl-}})C$. La pente est la **somme des conductivités molaires ioniques** des deux ions.",
        "$p_1=\\dfrac{150}{10}$ ⇒ [[$p_1=15,0\\u{mS\\cdot m^2\\cdot mol^{-1}}$]] ; $p_2=\\dfrac{115}{10}$ ⇒ [[$p_2=11,5\\u{mS\\cdot m^2\\cdot mol^{-1}}$]]",
        "$\\lambda(\\ce{Cl-})=15,0-7,35$ ⇒ [[$\\lambda(\\ce{Cl-})\\approx7,65$]] ; $\\lambda(\\ce{M+})=11,5-7,65$ ⇒ [[$\\lambda(\\ce{M+})\\approx3,85$]] (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : c'est l'ion **lithium** $\\ce{Li+}$.",
        "$C=\\dfrac{115}{11,5}=10\\u{mol\\cdot m^{-3}}=1,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$ ; $M=\\dfrac{m}{CV}=\\dfrac{0,212}{1,0\\times10^{-2}\\times0,500}$ ⇒ [[$M\\approx42,4\\u{g\\cdot mol^{-1}}$]]. $M(\\ce{LiCl})=6,9+35,5=42,4\\u{g\\cdot mol^{-1}}$ : **confirmé**.",
        `Volume total $2V$ : $[\\ce{K+}]=[\\ce{Li+}]=\\dfrac C2$ et $[\\ce{Cl-}]=\\dfrac{CV+CV}{2V}=C$. $\\sigma_{\\text{mél}}=\\dfrac C2(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Li+}}+2\\lambda_{\\ce{Cl-}})=\\dfrac{\\sigma_1+\\sigma_2}{2}$.#$\\sigma_1=120$ et $\\sigma_2=92\\u{mS\\cdot m^{-1}}$ ⇒ [[$\\sigma_{\\text{mél}}=106\\u{mS\\cdot m^{-1}}$]]`,
      ] },
    { dom: 'Chimie', left: 1, t: "Action de la soude sur le méthanoate d'éthyle", pts: '3,5', page: 1,
      intro: "À $t=0$, on ajoute $n_1=1,5\\times10^{-3}\\u{mol}$ de méthanoate d'éthyle à $V=200\\u{mL}$ de soude $(\\ce{Na+}+\\ce{HO-})$ de concentration $C=1,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$ (volume constant, 25 °C). Il se produit : $\\ce{HCOOC2H5 + HO-_{(aq)} -> HCOO-_{(aq)} + C2H5OH}$. On relève la conductivité :",
      table: [['$t$ (min)', ...tb.map(a => String(a[0]))], ['$\\sigma$ ($\\u{S\\cdot m^{-1}}$)', ...tb.map(a => a[1].toFixed(3).replace('.', ','))]],
      qs: [
        ['0,75', "Dresser le tableau d'avancement de la transformation."],
        ['0,5', "Déterminer $x_{max}$ et le réactif limitant."],
        ['0,5', "Quels sont les ions qui participent à la conduction ? Pourquoi σ diminue-t-elle au cours du temps ?"],
        ['0,75', "Montrer que $x=\\dfrac{V(\\sigma_0-\\sigma)}{\\lambda_{\\ce{HO-}}-\\lambda_{\\ce{HCOO-}}}$, où $\\sigma_0$ est la conductivité à $t=0$. Vérifier par le calcul la valeur de $\\sigma_0$ donnée par le tableau."],
        ['0,5', "Calculer $x$ à $t=10\\u{min}$, puis les concentrations des ions à cet instant."],
        ['0,5', "Calculer σ pour $x=x_{max}$. La transformation est-elle achevée à $t=90\\u{min}$ ?"],
      ],
      sol: [
        '§' + avance(['\\ce{HCOOC2H5}', '\\ce{HO-}', '\\ce{HCOO-}', '\\ce{C2H5OH}'], 1, [['État initial', '$0$', '$1,5\\cdot10^{-3}$', '$2,0\\cdot10^{-3}$', '$0$', '$0$'], ['En cours', '$x$', '$1,5\\cdot10^{-3}-x$', '$2,0\\cdot10^{-3}-x$', '$x$', '$x$'], ['État final', '$x_{max}$', '$1,5\\cdot10^{-3}-x_{max}$', '$2,0\\cdot10^{-3}-x_{max}$', '$x_{max}$', '$x_{max}$']]),
        "Ester limitant : $x_{max1}=1,5\\times10^{-3}\\u{mol}$ ; $\\ce{HO-}$ limitant : $x_{max2}=CV=2,0\\times10^{-3}\\u{mol}$. $x_{max1}<x_{max2}$ ⇒ [[$x_{max}=1,5\\times10^{-3}\\u{mol}$]] ; réactif limitant : **le méthanoate d'éthyle**.",
        "Ions : $\\ce{Na+}$ (spectateur), $\\ce{HO-}$ et $\\ce{HCOO-}$. Un ion $\\ce{HO-}$ ($\\lambda=19,9$) est remplacé par un ion $\\ce{HCOO-}$ ($\\lambda=5,46$), moins conducteur : σ **diminue**.",
        `$\\sigma=\\lambda_{\\ce{Na+}}C+\\lambda_{\\ce{HO-}}\\left(C-\\dfrac xV\\right)+\\lambda_{\\ce{HCOO-}}\\dfrac xV=\\sigma_0-\\dfrac{\\lambda_{\\ce{HO-}}-\\lambda_{\\ce{HCOO-}}}{V}\\,x$, d'où l'expression de $x$.#$\\sigma_0=(5,01+19,9)\\times10^{-3}\\times10$ ⇒ [[$\\sigma_0=${q(s0, 3, 'S\\cdot m^{-1}')}$]] : conforme au tableau.`,
        `$x=\\dfrac{2,0\\times10^{-4}\\times(0,249-${tb[2][1].toFixed(3).replace('.', ',')})}{14,44\\times10^{-3}}$ ⇒ [[$x\\approx${q(x10, 2, 'mol')}$]].#$[\\ce{HCOO-}]=\\dfrac xV\\approx${n(x10 / 2e-4, 2)}$ ; $[\\ce{HO-}]=C-\\dfrac xV\\approx${n(10 - x10 / 2e-4, 2)}$ ; $[\\ce{Na+}]=10$ (en $\\u{mol\\cdot m^{-3}}$).`,
        `$\\sigma=0,249-\\dfrac{14,44\\times10^{-3}\\times1,5\\times10^{-3}}{2,0\\times10^{-4}}$ ⇒ [[$\\sigma=${q(sf, 3, 'S\\cdot m^{-1}')}$]] : c'est la valeur du tableau à $90\\u{min}$, la transformation est **achevée**.`,
      ] },
    { dom: 'Physique', t: "Énergies le long d'un parcours", pts: '7,5', page: 2,
      intro: "Un solide $(S)$ ponctuel, de masse $m=0,50\\u{kg}$, est lâché sans vitesse en $A$. Il suit la piste $ABCD$ : $AB$ et $CD$ sont inclinés, $BC$ est horizontal. En $D$ il quitte la piste et retombe en $E$, au niveau de $BC$. Le graphe donne $E_{pp}$ et $E_m$ de $(S)$ en fonction de la distance $s$ parcourue sur la piste depuis $A$. Les frottements éventuels sont constants sur chaque tronçon. $g=10\\u{N\\cdot kg^{-1}}$.",
      figs: [{ svg: figProf(), w: 80 }, { svg: gE, w: 92 }],
      qs: [
        ['0,75', "Associer chaque courbe à une énergie, en justifiant. Quel est l'état de référence de $E_{pp}$ ?", 'Lecture du graphe'],
        ['0,75', "Sur quel(s) tronçon(s) les frottements sont-ils négligeables ? Justifier."],
        ['1', "Déterminer l'altitude de $A$, puis les angles α et β."],
        ['1', "Déterminer l'intensité des forces de frottement $f$ sur $BC$ et $f'$ sur $CD$.", 'Exploitation'],
        ['1,25', "Calculer $v_B$, $v_C$ et $v_D$, puis tracer l'allure de $E_c=g(s)$ entre $A$ et $D$ en précisant les valeurs remarquables."],
        ['1,25', "On admet qu'au sommet $H$ du vol $v_H=v_D\\cos\\beta$. Calculer l'altitude de $H$ et la vitesse $v_E$ au sol (air négligé)."],
        ['1,5', "On lâche $(S)$ sans vitesse d'un point $A'$ de $AB$. Montrer que $(S)$ n'atteint $D$ que si $mgBA'\\sin\\alpha\\ge f\\,BC+f'\\,CD+mgz_D$. Calculer la distance minimale $BA'$."],
      ],
      sol: [
        "Sur $BC$, horizontal, $E_{pp}$ est constante : (1) est $E_{pp}$. (2) est $E_m$ : elle ne peut que rester constante ou diminuer et $E_m\\ge E_{pp}$. $E_{pp}=0$ sur $BC$ : la référence est [[le plan $BC$]].",
        "$E_m$ est constante entre $A$ et $B$ seulement : les frottements sont négligeables sur [[$AB$]]. Elle diminue sur $BC$ et sur $CD$ : pistes rugueuses.",
        "$z_A=\\dfrac{8,0}{5,0}$ ⇒ [[$z_A=1,6\\u{m}$]] ; $\\sin\\alpha=\\dfrac{1,6}{3,2}=0,50$ ⇒ [[$\\alpha=30°$]] ; $z_D=\\dfrac{5,0}{5,0}=1,0\\u{m}$ et $CD=2,0\\u{m}$ ⇒ [[$\\beta=30°$]]",
        "$\\Delta E_m=-f\\,BC$ ⇒ $f=\\dfrac{8,0-6,0}{2,0}$ ⇒ [[$f=1,0\\u{N}$]] ; $f'=\\dfrac{6,0-5,6}{2,0}$ ⇒ [[$f'=0,20\\u{N}$]]",
        `$E_c=E_m-E_{pp}$ : $0$ en $A$ ; $8,0\\u{J}$ en $B$ ; $6,0\\u{J}$ en $C$ ; $0,6\\u{J}$ en $D$. [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]] ; [[$v_C=${q(vC, 3, 'm\\cdot s^{-1}')}$]] ; [[$v_D=${q(vD, 3, 'm\\cdot s^{-1}')}$]].#Allure : trois segments de droite, croissant de 0 à 8 J, puis décroissant de 8 à 6 J, puis de 6 à 0,6 J.§<div class="cf"><div style="width:80mm">${plot({ W: 260, H: 104, x: [0, 7.2, .8], y: [0, 10, 2], xd: 1, xl: 's (m)', yl: 'Ec (J)', sub: 4, curves: [{ pts: [[0, 0], [3.2, 8], [5.2, 6], [7.2, .6]], marks: [[0, 0], [3.2, 8], [5.2, 6], [7.2, .6]] }] })}</div></div><!--/-->`,
        `$v_H=${n(vD, 3)}\\times\\cos30°=${n(vH, 2)}\\u{m\\cdot s^{-1}}$ ; $mgz_H=5,6-\\dfrac12mv_H^2=5,6-0,45$ ⇒ [[$z_H=${q(zH, 3, 'm')}$]] ; $\\dfrac12mv_E^2=5,6\\u{J}$ ⇒ [[$v_E=${q(vE, 3, 'm\\cdot s^{-1}')}$]]`,
        "$E_m(D)=mgBA'\\sin\\alpha-f\\,BC-f'\\,CD$ et il faut $E_c(D)\\ge0$, soit $E_m(D)\\ge mgz_D$, d'où la condition.#$2,5\\,BA'\\ge2,0+0,40+5,0=7,4$ ⇒ [[$BA'_{min}=2,96\\u{m}$]]",
      ] },
    { dom: 'Physique', t: 'Tige en rotation', pts: '5,5', page: 2,
      intro: "Une tige homogène $OA$, de masse $M=0,60\\u{kg}$ et de longueur $\\ell=1,0\\u{m}$, tourne dans un plan vertical autour d'un axe horizontal $(\\Delta)$ passant par $O$. Son moment d'inertie est $J_\\Delta=\\dfrac13M\\ell^2$. On la lâche sans vitesse de la position horizontale $OA_0$. $g=10\\u{N\\cdot kg^{-1}}$.",
      fig: figRod(), w: 44,
      qs: [
        ['1,5', "On néglige les frottements. Exprimer $\\Delta E_{pp}$ entre $OA_0$ et la position repérée par θ, puis montrer que $\\omega^2=\\dfrac{3g\\sin\\theta}{\\ell}$."],
        ['0,75', "Calculer ω et la vitesse du point $A$ au passage par la verticale $OA_1$."],
        ['1,25', "En réalité, on mesure $\\omega_1=5,0\\u{rad\\cdot s^{-1}}$ à la verticale. Calculer le moment $\\mathcal M_f$, supposé constant, du couple de frottement."],
        ['1', "La tige remonte de l'autre côté et s'arrête quand elle fait l'angle φ avec la verticale. Établir l'équation vérifiée par φ et vérifier que $\\varphi\\approx1,27\\u{rad}$ convient."],
        ['1', "Sans frottement, quelle vitesse angulaire minimale faut-il donner à la tige, à partir de sa position verticale basse, pour qu'elle fasse un tour complet ?"],
      ],
      sol: [
        "$G$, milieu de la tige, descend de $\\dfrac{\\ell}{2}\\sin\\theta$ ⇒ [[$\\Delta E_{pp}=-Mg\\dfrac{\\ell}{2}\\sin\\theta$]]. $E_m$ se conserve : $\\dfrac12J_\\Delta\\omega^2=Mg\\dfrac\\ell2\\sin\\theta$ ⇒ $\\dfrac16M\\ell^2\\omega^2=\\dfrac12Mg\\ell\\sin\\theta$ ⇒ $\\omega^2=\\dfrac{3g\\sin\\theta}{\\ell}$.",
        `$\\theta=90°$ : $\\omega=\\sqrt{30}$ ⇒ [[$\\omega=${q(w1, 2, 'rad\\cdot s^{-1}')}$]] ; $v_A=\\ell\\omega$ ⇒ [[$v_A=${q(w1, 2, 'm\\cdot s^{-1}')}$]]`,
        `$J_\\Delta=0,20\\u{kg\\cdot m^2}$ ; $E_c=\\dfrac12\\times0,20\\times25=2,5\\u{J}$. TEC : $2,5-0=Mg\\dfrac\\ell2-\\mathcal M_f\\dfrac\\pi2=3,0-\\mathcal M_f\\dfrac\\pi2$ ⇒ [[$\\mathcal M_f\\approx${q(Mf, 2, 'N\\cdot m')}$]] (en valeur absolue).`,
        `TEC de la verticale à l'arrêt : $0-2,5=-Mg\\dfrac\\ell2(1-\\cos\\varphi)-\\mathcal M_f\\varphi$ ⇒ [[$3,0(1-\\cos\\varphi)+0,32\\varphi=2,5$]].#Pour $\\varphi=1,27\\u{rad}$ : $3,0\\times(1-0,296)+0,32\\times1,27=2,11+0,41\\approx2,5$ : **vérifié** ($\\varphi\\approx73°$).`,
        `$G$ doit monter de $\\ell$ : $\\dfrac12J_\\Delta\\omega_m^2=Mg\\ell$ ⇒ $\\omega_m=\\sqrt{\\dfrac{6g}{\\ell}}$ ⇒ [[$\\omega_m\\approx${q(wm, 2, 'rad\\cdot s^{-1}')}$]]`,
      ] },
  ],
};
if (require.main === module) console.log({ sl1, sl2, s0, cf, sf, tb, x10, vB, vC, vD, vH, zH, vE, w1, Mf, phi, wm });
