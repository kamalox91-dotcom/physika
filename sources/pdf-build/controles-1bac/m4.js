const { n, q, lam: l, sin, cos, acos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10, G = 1.064, sg = G * 1e-3 / 1e-2, C = sg / ((l.Mg + l.SO4) * 1e-3), Mm = .493 / (C / 1000 * .5), s2 = .493 / 120.4 / .5 * 1000 * (l.Mg + l.SO4) / 1000;
const si = (l.Mg * 6 + l.Cl * 12 + l.Na * 8 + l.OH * 8) / 1000, sf = (l.Mg * 2 + l.Cl * 12 + l.Na * 8) / 1000;
const m1 = .3, L = 1.25, E0 = m1 * g * L * .5, v0 = Math.sqrt(2 * g * L * .5), v30 = Math.sqrt(2 * g * L * (cos(30) - .5)), m = .12, EB = .8 * E0, vB = Math.sqrt(2 * EB / m), EC = EB - .3, vC = Math.sqrt(2 * EC / m), tm = acos(1 - .3 / (.8 * m1 * g * L));
const r = .7, zD = r * (1 - cos(35)), zE = r * (1 - cos(45)), zC = zD + .8 * sin(35), Em = EC + m * g * zC, vK = Math.sqrt(2 * Em / m), EE = Em - m * g * zE, vE = Math.sqrt(2 * EE / m), vS = vE * cos(45), ES = .5 * m * vS * vS, dz = (EE - ES) / (m * g), EG = EE + m * g * .3, vG = Math.sqrt(2 * EG / m), J = .0808, R = .4, Jt = J + m * R * R, Er = .4 * EG, w0 = Math.sqrt(2 * Er / Jt), th = Er / .02, tot = E0 + m * g * (zC - zE + .3);
function fig() {
  const w = world(50, 74, 108), h0 = zC + .06; // niveau de BC
  const xb = 0, xc = 1.2, xd = xc + .8 * cos(35), xk = xd + r * sin(35), arc = seq(-35, 45).map(t => [xk + r * sin(t), r * (1 - cos(t))]), xe = arc[40][0];
  const vx = vS, tG = (vx + Math.sqrt(vx * vx + 2 * g * .3)) / g, zG = zE - .3, fl = seq(0, tG).map(t => [xe + vx * t, zE + vx * t - 5 * t * t]), xg = fl[40][0];
  let s = fill(w, [[xb - .9, zC], [xc, zC], [xd, zD], ...arc], w.Y(-.18)) + track(w, [[xb - .9, zC], [xb, zC]]) + track(w, [[xb, zC], [xc, zC]], { c: S.RED }) + track(w, [[xc, zC], [xd, zD], ...arc]) + S.L(...w.p(xe, zE), w.X(xe), w.Y(-.18), { w: 1.4 });
  // pendule : bille en position basse en B
  const px = xb - .12, pz = zC + .09 + L, bx = px - L * sin(60), bz = pz - L * cos(60);
  s += S.G(w.X(px) - 18, w.X(px) + 18, w.Y(pz)).replace(/y2="([\d.]+)" stroke="#8a94a6"/g, (_, a) => `y2="${2 * w.Y(pz) - a}" stroke="#8a94a6"`) + S.L(...w.p(px, pz), ...w.p(px, zC + .09), { c: S.GRY, w: .9, dash: '3 2' }) + S.L(...w.p(px, pz), ...w.p(bx, bz), { w: 1.2 }) + S.C(...w.p(bx, bz), 4.4, { fill: '#cfe3fb', stroke: S.INK, w: 1.1 }) + S.C(...w.p(px, zC + .09), 4.2, { fill: 'none', stroke: S.GRY, w: .9 }) + S.ARC(...w.p(px, pz), 15, 210, 270) + S.T(w.X(px) - 12, w.Y(pz) + 23, 'θ_0', { m: 1, size: 9.5, color: S.RED }) + S.M(w.X((px + bx) / 2) - 5, w.Y((pz + bz) / 2) - 3, 'ℓ') + S.T(w.X(bx) - 9, w.Y(bz) + 9, 'm_1', { m: 1, size: 9.5 });
  s += S.BLOCK(w.X(xb) + 4, w.Y(zC) - .8, { w: 11, h: 8 }) + S.P(w.X(xb) + 4, w.Y(zC) - 12, '(S)', { size: 7.8 });
  s += S.L(...w.p(xk, r), ...w.p(...arc[0]), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(...w.p(xk, r), ...w.p(xk, 0), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(...w.p(xk, r), ...w.p(xe, zE), { c: S.GRY, w: .8, dash: '3 2' }) + S.P(w.X(xk), w.Y(r) - 4, 'O') + S.ARC(...w.p(xk, r), 11, 235, 270) + S.ARC(...w.p(xk, r), 9, 270, 315) + S.V(w.X(xk) - 9, w.Y(r) + 20, '35°', { size: 6.8, color: S.RED }) + S.V(w.X(xk) + 10, w.Y(r) + 18, '45°', { size: 6.8, color: S.RED });
  s += S.PL(fl.map(p => w.p(...p)), { c: S.BLUE, w: 1.2, dash: '4 2.5' }) + dot(w, xe + vx * vx / g, zE + dz, 'H', 0, -5) + dot(w, xb, zC, 'B', 0, 10) + dot(w, xc, zC, 'C', 4, -4) + dot(w, xd, zD, 'D', -6, 7) + dot(w, xk, 0, 'K', 0, 9) + dot(w, xe, zE, 'E', 1, -6);
  s += S.M(w.X(.75), w.Y(zC) - 4, 'f', { color: S.RED });
  // plateau
  const cx = w.X(xg) + R * w.k, cy = w.Y(zG); s += `<ellipse cx="${cx}" cy="${cy}" rx="${R * w.k}" ry="4.2" fill="#e4ebf7" stroke="${S.INK}" stroke-width="1.2"/>` + S.L(cx, cy + 4, cx, w.Y(-.55), { w: 2.4 }) + S.L(cx, cy - 13, cx, cy, { c: S.GRY, w: .8, dash: '3 2' }) + S.V(cx + 3, cy - 13, '(Δ)', { size: 7.4, anchor: 'start' }) + S.P(w.X(xg) - 2, cy + 12, 'G') + S.C(w.X(xg) + 1, cy, 1.8) + S.G(cx - 16, cx + 16, w.Y(-.55));
  s += S.PATH(`M${cx + 6},${cy + 9} a9,3 0 0 1 -14,-1`, { c: S.BLUE, w: 1.1 }) + S.M(cx + 12, cy + 13, 'ω', { color: S.BLUE });
  return S.SVG(cx + 40, 150, s);
}
module.exports = {
  n: 4, titre: "Sel d'Epsom (I = f(U), hydrate) · précipitation de Mg(OH)₂ · machine infernale : pendule, pistes, vol et plateau tournant",
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{Mg^2+})=10,6$ ; $\\lambda(\\ce{SO4^2-})=16,0$ ; $\\lambda(\\ce{Cl-})=7,63$ ; $\\lambda(\\ce{Na+})=5,01$ ; $\\lambda(\\ce{HO-})=19,9$. Masses molaires (en $\\u{g\\cdot mol^{-1}}$) : $\\ce{MgSO4}$ 120,4 ; $\\ce{H2O}$ 18,0 ; $\\ce{Mg(OH)2}$ 58,3.",
  ex: [
    { dom: 'Chimie', t: "Le sel d'Epsom", pts: '3,5', page: 1,
      intro: "Le sel d'Epsom est du sulfate de magnésium hydraté, de formule $\\ce{MgSO4,\\,}n\\,\\ce{H2O}$ ($n$ entier). On dissout $m=0,493\\u{g}$ de ce sel dans l'eau distillée pour obtenir $V=500\\u{mL}$ de solution $(S)$. Une cellule conductimétrique plongée dans $(S)$, à 25 °C, est alimentée par un GBF ; on relève l'intensité efficace $I$ pour différentes valeurs de la tension efficace $U$.",
      fig: plot({ W: 270, H: 112, x: [0, 5, 1], y: [0, 6, 2], xl: 'U (V)', yl: 'I (mA)', sub: 5, curves: [{ pts: [[0, 0], [5, 5 * G]], marks: [1, 2, 3, 4, 5].map(v => [v, G * v]) }] }), w: 92,
      qs: [
        ['0,5', "Pourquoi règle-t-on le GBF sur une tension alternative sinusoïdale ? Citer deux facteurs, autres que la concentration, dont dépend la conductance."],
        ['0,5', "La même cellule, plongée dans une solution étalon de conductivité $\\sigma_0=0,141\\u{S\\cdot m^{-1}}$, a une conductance $G_0=1,41\\u{mS}$. Calculer la constante $k$ de la cellule."],
        ['0,75', "Pour $U=5,0\\u{V}$, on relève $I=5,32\\u{mA}$. Déduire du graphe la conductance $G$, puis la conductivité σ de $(S)$."],
        ['0,75', "Écrire l'équation de dissolution du sel. Montrer que $\\sigma=(\\lambda_{\\ce{Mg^2+}}+\\lambda_{\\ce{SO4^2-}})\\,C$ et calculer $C$."],
        ['0,75', "Calculer la masse molaire du sel d'Epsom et en déduire la valeur de $n$."],
        ['0,25', "Avec la même masse de sulfate de magnésium **anhydre**, la conductivité serait-elle plus grande ou plus petite ? Justifier."],
      ],
      sol: [
        "Pour éviter l'électrolyse de la solution et la polarisation des plaques. Facteurs : la surface $S$ des plaques immergées, la distance $L$, la température, la nature des ions (deux suffisent).",
        "$k=\\dfrac{G_0}{\\sigma_0}=\\dfrac{1,41\\times10^{-3}}{0,141}$ ⇒ [[$k=1,00\\times10^{-2}\\u{m}$]]",
        `$I=G\\,U$ : $G$ est la pente de la droite, $G=\\dfrac{5,32\\times10^{-3}}{5,0}$ ⇒ [[$G=1,06\\u{mS}$]] ; $\\sigma=\\dfrac Gk$ ⇒ [[$\\sigma=0,106\\u{S\\cdot m^{-1}}$]]`,
        "$\\ce{MgSO4,\\,}n\\,\\ce{H2O_{(s)}}\\longrightarrow\\ce{Mg^2+_{(aq)} + SO4^2-_{(aq)}}+n\\,\\ce{H2O}$ : $[\\ce{Mg^2+}]=[\\ce{SO4^2-}]=C$, donc $\\sigma=(\\lambda_{\\ce{Mg^2+}}+\\lambda_{\\ce{SO4^2-}})\\,C$.#$C=\\dfrac{0,1064}{26,6\\times10^{-3}}=4,00\\u{mol\\cdot m^{-3}}$ ⇒ [[$C=4,00\\times10^{-3}\\u{mol\\cdot L^{-1}}$]]",
        "$M=\\dfrac{m}{CV}=\\dfrac{0,493}{4,00\\times10^{-3}\\times0,500}$ ⇒ [[$M=246,5\\u{g\\cdot mol^{-1}}$]] ; $n=\\dfrac{246,5-120,4}{18,0}\\approx7,0$ ⇒ [[$n=7$]]",
        `**Plus grande** : $M(\\ce{MgSO4})<M(\\text{hydrate})$, donc pour une même masse, $C$ et σ sont plus grandes ($\\sigma\\approx${q(s2, 2, 'S\\cdot m^{-1}')}$).`,
      ] },
    { dom: 'Chimie', left: 1, t: "Précipitation de l'hydroxyde de magnésium", pts: '3,5', page: 1,
      intro: "On mélange $V_1=60\\u{mL}$ de solution de chlorure de magnésium $(\\ce{Mg^2+}+2\\,\\ce{Cl-})$ de concentration $C_1=1,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$ et $V_2=40\\u{mL}$ de soude $(\\ce{Na+}+\\ce{HO-})$ de concentration $C_2=2,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$. Il se forme un précipité blanc : $\\ce{Mg^2+_{(aq)} + 2HO-_{(aq)} -> Mg(OH)2_{(s)}}$. On admet que le précipité ne participe pas à la conduction.",
      qs: [
        ['0,75', "Calculer les quantités de matière initiales des quatre ions, puis dresser le tableau d'avancement."],
        ['0,5', "Déterminer $x_{max}$ et le réactif limitant."],
        ['0,75', "Calculer les concentrations des ions présents à l'état final. Vérifier que la solution est électriquement neutre."],
        ['0,75', "Calculer la conductivité $\\sigma_i$ qu'aurait le mélange s'il n'y avait pas de réaction, puis sa conductivité réelle $\\sigma_1$ à l'état final."],
        ['0,5', "Montrer que $\\sigma_i-\\sigma_1=\\dfrac{(\\lambda_{\\ce{Mg^2+}}+2\\lambda_{\\ce{HO-}})\\,x_{max}}{V_1+V_2}$. Retrouver sa valeur numérique."],
        ['0,25', "Calculer la masse du précipité."],
      ],
      sol: [
        "$n(\\ce{Mg^2+})=C_1V_1=6,0\\times10^{-4}\\u{mol}$ ; $n(\\ce{Cl-})=2C_1V_1=1,2\\times10^{-3}\\u{mol}$ ; $n(\\ce{HO-})=n(\\ce{Na+})=C_2V_2=8,0\\times10^{-4}\\u{mol}$.§" + avance(['\\ce{Mg^2+}', '\\ce{2HO-}', '\\ce{Mg(OH)2}'], 1, [['État initial', '$0$', '$6,0\\cdot10^{-4}$', '$8,0\\cdot10^{-4}$', '$0$'], ['En cours', '$x$', '$6,0\\cdot10^{-4}-x$', '$8,0\\cdot10^{-4}-2x$', '$x$'], ['État final', '$x_{max}$', '$6,0\\cdot10^{-4}-x_{max}$', '$8,0\\cdot10^{-4}-2x_{max}$', '$x_{max}$']]),
        "$\\ce{Mg^2+}$ limitant : $x_{max1}=6,0\\times10^{-4}\\u{mol}$ ; $\\ce{HO-}$ limitant : $x_{max2}=4,0\\times10^{-4}\\u{mol}$. $x_{max2}<x_{max1}$ ⇒ [[$x_{max}=4,0\\times10^{-4}\\u{mol}$]] ; réactif limitant : $\\ce{HO-}$.",
        "$V=100\\u{mL}$ : $[\\ce{Mg^2+}]=\\dfrac{2,0\\times10^{-4}}{1,0\\times10^{-4}}=$ [[$2,0$]] ; $[\\ce{Cl-}]=$ [[$12$]] ; $[\\ce{Na+}]=$ [[$8,0$]] (en $\\u{mol\\cdot m^{-3}}$) ; $\\ce{HO-}$ a disparu.#Neutralité : $2[\\ce{Mg^2+}]+[\\ce{Na+}]=4,0+8,0=12=[\\ce{Cl-}]$ : **vérifiée**.",
        `$\\sigma_i=(10,6\\times6,0+7,63\\times12+5,01\\times8,0+19,9\\times8,0)\\times10^{-3}$ ⇒ [[$\\sigma_i=${q(si, 3, 'S\\cdot m^{-1}')}$]]#$\\sigma_1=(10,6\\times2,0+7,63\\times12+5,01\\times8,0)\\times10^{-3}$ ⇒ [[$\\sigma_1=${q(sf, 3, 'S\\cdot m^{-1}')}$]]`,
        "$\\ce{Na+}$ et $\\ce{Cl-}$ sont spectateurs : leurs termes s'éliminent. $[\\ce{Mg^2+}]$ diminue de $\\dfrac{x_{max}}{V}$ et $[\\ce{HO-}]$ de $\\dfrac{2x_{max}}{V}$, d'où la relation. A.N. : $50,4\\times10^{-3}\\times4,0$ ⇒ [[$0,202\\u{S\\cdot m^{-1}}$]] $=0,354-0,153$ (aux arrondis près).",
        `$m=x_{max}M=4,0\\times10^{-4}\\times58,3$ ⇒ [[$m\\approx23\\u{mg}$]]`,
      ] },
    { dom: 'Physique', t: 'La machine infernale', pts: '13', page: 2,
      intro: "Une bille de masse $m_1=300\\u{g}$, suspendue à un fil inextensible de longueur $\\ell=1,25\\u{m}$, est écartée de $\\theta_0=60°$ et lâchée sans vitesse. À la verticale, elle heurte un solide $(S)$ ponctuel, de masse $m=120\\u{g}$, posé en $B$. $(S)$ parcourt alors, dans un plan vertical : $BC=1,2\\u{m}$, horizontal (frottement $f=0,25\\u{N}$) ; $CD=0,80\\u{m}$, lisse, incliné de 35° ; un arc lisse $DKE$ de centre $O$, de rayon $r=0,70\\u{m}$ et de point le plus bas $K$ ; un vol de $E$ à $G$. $G$ est situé $0,30\\u{m}$ plus bas que $E$, au bord d'un plateau horizontal de rayon $R=0,40\\u{m}$, mobile autour de son axe vertical $(\\Delta)$. Référence de $E_{pp}$ : le niveau de $K$. $g=10\\u{N\\cdot kg^{-1}}$ ; l'air est négligé.",
      fig: fig(), w: 150,
      qs: [
        ['1,25', "Montrer que la vitesse de la bille, quand le fil fait l'angle θ avec la verticale, est $v=\\sqrt{2g\\ell(\\cos\\theta-\\cos\\theta_0)}$. Calculer $v$ juste avant le choc.", 'Le pendule et le choc'],
        ['1', "Lors du choc, la bille s'immobilise et transmet à $(S)$ 80 % de son énergie cinétique. Calculer la vitesse $v_B$ de $(S)$."],
        ['1', "Calculer la vitesse $v_C$.", 'Les pistes BC et CD'],
        ['1,25', "Quel est l'angle minimal d'écart du pendule pour que $(S)$ atteigne $C$ ?"],
        ['1,25', "Montrer que l'altitude de $C$ est $z_C=r(1-\\cos35°)+CD\\sin35°$. En déduire l'énergie mécanique de $(S)$ en $C$, puis la vitesse $v_K$."],
        ['1', "Calculer l'altitude de $E$, puis la vitesse $v_E$.", "L'arc DKE et le vol"],
        ['1,25', "En $E$, la vitesse est inclinée de 45° sur l'horizontale. On admet qu'au sommet $H$ de la trajectoire $v_H=v_E\\cos45°$. Calculer la hauteur de $H$ au-dessus de $E$."],
        ['1', "Calculer l'énergie cinétique, puis la vitesse de $(S)$ à son arrivée en $G$."],
        ['1,75', "$(S)$ se fixe au bord du plateau, initialement immobile. L'ensemble {plateau + $(S)$} reçoit, sous forme d'énergie cinétique de rotation, 40 % de l'énergie cinétique de $(S)$ en $G$. Le moment d'inertie du plateau seul est $J_\\Delta=8,08\\times10^{-2}\\u{kg\\cdot m^2}$. Calculer le moment d'inertie de l'ensemble et sa vitesse angulaire $\\omega_0$.", 'Le plateau tournant'],
        ['1', "Un couple de frottement de moment constant, de valeur absolue $2,0\\times10^{-2}\\u{N\\cdot m}$, arrête le plateau. Combien de tours a-t-il effectués ?"],
        ['1,25', "Calculer, à l'aide des seules variations d'énergie potentielle, l'énergie totale dissipée du lâcher de la bille à l'arrêt du plateau."],
      ],
      sol: [
        `La tension est perpendiculaire à la vitesse : $W(\\vec T)=0$ et $E_m$ se conserve. $\\dfrac12m_1v^2=m_1g\\ell(\\cos\\theta-\\cos\\theta_0)$, d'où la relation. Pour $\\theta=0$ : $v=\\sqrt{2\\times10\\times1,25\\times0,50}$ ⇒ [[$v=${q(v0, 2, 'm\\cdot s^{-1}')}$]]`,
        `$E_c=m_1g\\ell(1-\\cos60°)=${n(E0, 3)}\\u{J}$ ; $E_c(B)=0,80\\times${n(E0, 3)}=1,5\\u{J}$ ⇒ $v_B=\\sqrt{\\dfrac{2\\times1,5}{0,12}}$ ⇒ [[$v_B=5,0\\u{m\\cdot s^{-1}}$]]`,
        `TEC : $E_c(C)=1,5-f\\,BC=1,5-0,30=1,2\\u{J}$ ⇒ [[$v_C=${q(vC, 2, 'm\\cdot s^{-1}')}$]]`,
        `Il faut $0,80\\,m_1g\\ell(1-\\cos\\theta_m)=f\\,BC=0,30\\u{J}$ ⇒ $1-\\cos\\theta_m=\\dfrac{0,30}{3,0}=0,10$ ⇒ [[$\\theta_m\\approx${n(tm, 2)}°$]]`,
        `$z_D=r-r\\cos35°$ et $z_C-z_D=CD\\sin35°$, d'où la relation : $z_C=${n(zD, 4)}+${n(.8 * sin(35), 4)}$ ⇒ [[$z_C=${q(zC, 3, 'm')}$]].#$E_m(C)=1,2+mgz_C$ ⇒ [[$E_m=${q(Em, 3, 'J')}$]] ; pistes lisses et $z_K=0$ : $\\dfrac12mv_K^2=E_m$ ⇒ [[$v_K=${q(vK, 2, 'm\\cdot s^{-1}')}$]]`,
        `$z_E=r(1-\\cos45°)$ ⇒ [[$z_E=${q(zE, 3, 'm')}$]] ; $E_c(E)=E_m-mgz_E=${n(EE, 3)}\\u{J}$ ⇒ [[$v_E=${q(vE, 2, 'm\\cdot s^{-1}')}$]]`,
        `$v_H=${n(vS, 3)}\\u{m\\cdot s^{-1}}$ ; $E_c(H)=${n(ES, 3)}\\u{J}$. $E_m$ se conserve : $mg(z_H-z_E)=${n(EE, 3)}-${n(ES, 3)}$ ⇒ [[$z_H-z_E=${q(dz, 2, 'm')}$]]`,
        `$E_c(G)=E_c(E)+mg\\times0,30=${n(EE, 3)}+0,36$ ⇒ [[$E_c(G)=${q(EG, 3, 'J')}$]] ⇒ [[$v_G=${q(vG, 2, 'm\\cdot s^{-1}')}$]]`,
        `$J=J_\\Delta+mR^2=8,08\\times10^{-2}+1,92\\times10^{-2}$ ⇒ [[$J=0,100\\u{kg\\cdot m^2}$]] ; $\\dfrac12J\\omega_0^2=0,40\\times${n(EG, 3)}=${n(Er, 3)}\\u{J}$ ⇒ [[$\\omega_0=${q(w0, 2, 'rad\\cdot s^{-1}')}$]]`,
        `TEC (le poids ne travaille pas, plateau horizontal) : $0-${n(Er, 3)}=-2,0\\times10^{-2}\\,\\Delta\\theta$ ⇒ $\\Delta\\theta=${q(th, 2, 'rad')}$ ⇒ [[environ ${(th / 2 / Math.PI).toFixed(1).replace('.', ',')} tours]]`,
        `Tout est immobile au début et à la fin : l'énergie dissipée est égale à la perte d'énergie potentielle. $Q=m_1g\\ell(1-\\cos60°)+mg(z_C-z_G)$ avec $z_G=z_E-0,30=${n(zE - .3, 2).replace('-', '-')}\\u{m}$.#$Q=${n(E0, 3)}+0,12\\times10\\times${n(zC - zE + .3, 3)}$ ⇒ [[$Q\\approx${q(tot, 2, 'J')}$]]`,
      ] },
  ],
};
if (require.main === module) console.log({ G, sg, C, Mm, n: (Mm - 120.4) / 18, s2, si, sf, E0, v0, vB, vC, tm, zC, Em, vK, zE, EE, vE, dz, EG, vG, Jt, w0, th, tot, chk: .2 * E0 + .3 + .6 * EG + Er });
