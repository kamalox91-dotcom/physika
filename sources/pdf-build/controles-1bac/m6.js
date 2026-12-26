const { n, q, lam: l, sin, cos, tan, acos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10, a = (74.6 * 80.52 - 14.98 * 383.2) / (12.64 * 74.6 - 14.98 * 58.5), b = (383.2 - 58.5 * a) / 74.6;
const s0 = (l.H + l.Cl) * 100 / 1000, cf = (2 * l.H - l.Fe) * 1e-3 / 1.5e-4, bb = cf / 24, xm = .125 / 24, s1 = s0 - cf * xm, mFe = xm * 55.8;
const M = 400, T = M * g * .5 + 200, Mo = T * .25, P = T * 1.5, Pe = P / .75, EA = .5 * M * 2.25, EB = EA + M * g * 18 - 150 * 50, vB = Math.sqrt(2 * EB / M), EC = EB - M * g * 10, vC = Math.sqrt(2 * EC / M), rho = 15, v15 = Math.sqrt(vC * vC + 2 * g * rho * (1 - cos(15))), EE = EC + M * g * 8 - 150 * 60, vE = Math.sqrt(2 * EE / M), F = EE / 30, J = 25, Er = .6 * EE, w1 = Math.sqrt(2 * (5000 + Er) / J), Wh = T * 40, pc = Er / Wh * 100, dg = EE / (M * g * sin(15));
function fig() {
  const w = world(3.05, 16, 96);
  const xa = 34.6, pts = [[0, 0], [xa - 1.5, 19.6], [xa, 20.1], [xa + 2, 20]];
  // lissage de Catmull-Rom monotone par cosinus
  const j = (x1, z1, x2, z2) => seq(0, 1, 24).map(t => [x1 + (x2 - x1) * t, z1 + (z2 - z1) * (1 - Math.cos(Math.PI * t)) / 2]);
  const xA = xa, xB = 72, xC = 92, xD = 112, xE = 128, xF = 150, xG = 172;
  const mid = [...j(xA, 20, xB, 2), ...j(xB, 2, xC, 12), ...j(xC, 12, xD, 0), ...j(xD, 0, xE, 4)];
  let s = fill(w, [[0, 0], [xA, 20], ...mid, [xF, 4], [xG, 4 + 22 * tan(15)]], 101) + track(w, [[0, 0], [xA, 20]]) + track(w, mid) + track(w, [[xE, 4], [xF, 4]], { c: S.RED }) + track(w, [[xF, 4], [xG, 4 + 22 * tan(15)]]);
  const wag = (x, z, rot) => `<g transform="translate(${w.X(x)} ${w.Y(z)}) rotate(${rot})"><rect x="-8" y="-10" width="16" height="7" rx="1.6" fill="#f59e0b" stroke="${S.INK}" stroke-width="1"/><circle cx="-4.5" cy="-2" r="2" fill="${S.INK}"/><circle cx="4.5" cy="-2" r="2" fill="${S.INK}"/></g>`;
  s += wag(15, 15 * tan(30), -30) + S.L(w.X(15) + 5, w.Y(15 * tan(30)) - 9.5, w.X(xA) - 5, w.Y(20) - 12, { w: 1.1 }) + S.C(w.X(xA), w.Y(20) - 14, 6.5, { fill: '#e4ebf7', stroke: S.INK, w: 1.3 }) + S.C(w.X(xA), w.Y(20) - 14, 1.3) + S.V(w.X(xA) + 10, w.Y(20) - 14, 'treuil', { size: 7.4, anchor: 'start' });
  s += S.L(w.X(0), w.Y(0), w.X(xG), w.Y(0), { c: S.GRY, w: .7, dash: '3 2' }) + S.V(w.X(xG) - 1, w.Y(0) - 3, 'z = 0', { size: 6.8, anchor: 'end', color: S.GRY });
  s += dot(w, 0, 0, 'O', -6, 2) + dot(w, xA, 20, 'A', 12, 2) + dot(w, xB, 2, 'B', 0, -6) + dot(w, xC, 12, 'C', 0, -5) + dot(w, xD, 0, 'D', 0, -6) + dot(w, xE, 4, 'E', -2, -6) + dot(w, xF, 4, 'F', -2, -6) + S.P(w.X(xG) + 4, w.Y(4 + 22 * tan(15)) - 2, 'G');
  const h = (x, z, t, dx = 0) => S.DIMV(w.X(x) + dx, w.Y(z), w.Y(0), t, { side: 'right', size: 7 });
  s += h(xA, 20, '20 m') + h(xC, 12, '12 m') + S.V(w.X(xB) + 3, w.Y(0) - 0 + 8, '2 m', { size: 7, anchor: 'start' }) + S.V(w.X(xE) + 8, w.Y(1.6), '4 m', { size: 7 }) + S.ARC(...w.p(0, 0), 22, 0, 30) + S.V(w.X(0) + 31, w.Y(0) - 4, '30°', { size: 7.2, color: S.RED }) + S.V(w.X((xE + xF) / 2), w.Y(4) + 9, 'freinage', { size: 7.2, color: S.RED });
  return S.SVG(w.X(xG) + 14, 106, s);
}
function figArc() {
  const r = 120, x = 90, y = 130, P = a => [x + r * sin(a), y - r * cos(a)];
  const a = seq(-38, 38).map(P); let s = S.PL([...a, [a[40][0], y - 76], [a[0][0], y - 76]], { fill: '#eef1f6', stroke: 'none', close: 1, w: 0 }) + S.PL(a, { w: 2.2 });
  s += S.L(x, y, ...P(0), { c: S.GRY, w: .9, dash: '3 2' }) + S.L(x, y, ...P(24), { c: S.GRY, w: .9, dash: '3 2' }) + S.ARC(x, y, 40, 66, 90) + S.M(x + 9, y - 45, 'θ', { color: S.RED }) + S.M(x - 6, y - 56, 'ρ') + S.P(x, y + 9, 'I') + S.C(x, y, 1.6) + S.C(...P(0), 2) + S.P(x, y - r - 5, 'C') + S.C(...P(24), 2) + S.P(P(24)[0] + 5, P(24)[1] - 5, 'N');
  return S.SVG(180, 145, s);
}
module.exports = {
  n: 6, titre: 'Sel de régime (mélange NaCl–KCl) · acier et acide, σ = f(V(H₂)) · montagnes russes : treuil, bosse, freinage et volant',
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{H3O+})=35,0$ ; $\\lambda(\\ce{Fe^2+})=10,8$ ; $\\lambda(\\ce{Na+})=5,01$ ; $\\lambda(\\ce{K+})=7,35$ ; $\\lambda(\\ce{Cl-})=7,63$. Masses molaires (en $\\u{g\\cdot mol^{-1}}$) : NaCl 58,5 ; KCl 74,6 ; Fe 55,8. Volume molaire : $V_m=24\\u{L\\cdot mol^{-1}}$.",
  ex: [
    { dom: 'Chimie', t: 'Composition d’un sel de régime', pts: '3,5', page: 1,
      intro: "Un « sel de régime » est un mélange solide de chlorure de sodium et de chlorure de potassium. On en dissout exactement $m=191,6\\u{mg}$ dans l'eau distillée pour obtenir $V=500\\u{mL}$ de solution $(S)$. À 25 °C, la conductivité de $(S)$ est $\\sigma=80,52\\u{mS\\cdot m^{-1}}$. On note $C_1$ et $C_2$ les concentrations apportées en NaCl et en KCl.",
      qs: [
        ['0,5', "Écrire les équations de dissolution des deux sels. Exprimer $[\\ce{Na+}]$, $[\\ce{K+}]$ et $[\\ce{Cl-}]$ en fonction de $C_1$ et $C_2$."],
        ['0,75', "Montrer que $\\sigma=(\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}})\\,C_1+(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})\\,C_2$, puis exprimer $\\dfrac mV$ en fonction de $C_1$, $C_2$ et des masses molaires."],
        ['1', "Écrire le système numérique vérifié par $C_1$ et $C_2$ (en $\\u{mol\\cdot m^{-3}}$) et le résoudre."],
        ['0,75', "Calculer la masse de KCl dans l'échantillon et son pourcentage massique. L'étiquette annonce « KCl : 40 % » : calculer l'écart relatif."],
        ['0,5', "Sans calcul, dire comment varierait σ si l'échantillon, de même masse, ne contenait que du NaCl, sachant que $\\dfrac{\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}}}{M(\\ce{NaCl})}>\\dfrac{\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}}}{M(\\ce{KCl})}$. Justifier."],
      ],
      sol: [
        "$\\ce{NaCl_{(s)} -> Na+_{(aq)} + Cl-_{(aq)}}$ ; $\\ce{KCl_{(s)} -> K+_{(aq)} + Cl-_{(aq)}}$. [[$[\\ce{Na+}]=C_1$]] ; [[$[\\ce{K+}]=C_2$]] ; [[$[\\ce{Cl-}]=C_1+C_2$]]",
        "$\\sigma=\\lambda_{\\ce{Na+}}C_1+\\lambda_{\\ce{K+}}C_2+\\lambda_{\\ce{Cl-}}(C_1+C_2)$ : on regroupe les termes en $C_1$ et en $C_2$. $m=m(\\ce{NaCl})+m(\\ce{KCl})$ ⇒ [[$\\dfrac mV=M(\\ce{NaCl})\\,C_1+M(\\ce{KCl})\\,C_2$]]",
        "$\\dfrac mV=\\dfrac{0,1916}{5,00\\times10^{-4}}=383,2\\u{g\\cdot m^{-3}}$. Système : $12,64\\,C_1+14,98\\,C_2=80,52$ et $58,5\\,C_1+74,6\\,C_2=383,2$.#$C_1=\\dfrac{80,52\\times74,6-14,98\\times383,2}{12,64\\times74,6-14,98\\times58,5}$ ⇒ [[$C_1\\approx4,0\\u{mol\\cdot m^{-3}}$]] ; $C_2=\\dfrac{80,52-12,64\\,C_1}{14,98}$ ⇒ [[$C_2\\approx2,0\\u{mol\\cdot m^{-3}}$]]",
        "$m(\\ce{KCl})=C_2VM=2,0\\times5,00\\times10^{-4}\\times74,6$ ⇒ [[$m(\\ce{KCl})\\approx75\\u{mg}$]] ; $\\dfrac{74,6}{191,6}$ ⇒ [[environ 39 %]]. Écart relatif : $\\dfrac{40-38,9}{40}\\approx$ [[3 %]] : l'étiquette est acceptable.",
        "La contribution d'un sel par unité de masse est $\\dfrac{\\lambda_++\\lambda_-}{M}$. Elle est plus grande pour NaCl : à masse égale, σ serait **plus grande** avec NaCl pur.",
      ] },
    { dom: 'Chimie', t: "Pourcentage de fer dans un acier", pts: '3,5', page: 1,
      intro: "On attaque $m_0=300\\u{mg}$ de limaille d'acier par $V=150\\u{mL}$ d'acide chlorhydrique $(\\ce{H3O+}+\\ce{Cl-})$ de concentration $C=0,10\\u{mol\\cdot L^{-1}}$. Seul le fer réagit : $\\ce{Fe_{(s)} + 2H3O+_{(aq)} -> Fe^2+_{(aq)} + H2_{(g)} + 2H2O_{(l)}}$. On mesure simultanément la conductivité σ de la solution et le volume $V(\\ce{H2})$ de gaz dégagé, jusqu'à la fin du dégagement (point $F$). La température et le volume $V$ restent constants.",
      fig: plot({ W: 270, H: 118, x: [0, 150, 25], y: [0, 5, 1], xl: 'V(H₂) (mL)', yl: 'σ (S·m⁻¹)', sub: 5, curves: [{ pts: [[0, s0], [125, s1]], marks: [25, 50, 75, 100].map(v => [v, s0 - bb * v / 1000]) }], extra: (X, Y) => S.C(X(125), Y(s1), 2.6, { fill: S.RED }) + S.P(X(125) + 9, Y(s1) + 1, 'F', { color: S.RED }) }), w: 94,
      qs: [
        ['0,75', "Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de fer)."],
        ['0,75', "Montrer que $\\sigma(x)=(\\lambda_{\\ce{H3O+}}+\\lambda_{\\ce{Cl-}})\\,C-\\dfrac{2\\lambda_{\\ce{H3O+}}-\\lambda_{\\ce{Fe^2+}}}{V}\\,x$."],
        ['0,75', "En déduire que σ est une fonction affine de $V(\\ce{H2})$. Calculer les valeurs théoriques de l'ordonnée à l'origine et du coefficient directeur (en $\\u{S\\cdot m^{-1}\\cdot L^{-1}}$)."],
        ['0,5', "Le point $F$ a pour abscisse $125\\u{mL}$. Calculer $x_{max}$ et vérifier que $\\ce{H3O+}$ est en excès."],
        ['0,75', "Calculer le pourcentage massique de fer dans l'acier et la concentration des ions $\\ce{Fe^2+}$ à l'état final."],
      ],
      sol: [
        '§' + avance(['\\ce{Fe}', '\\ce{2H3O+}', '\\ce{Fe^2+}', '\\ce{H2}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$n_0$', '$1,5\\cdot10^{-2}$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_0-x$', '$1,5\\cdot10^{-2}-2x$', '$x$', '$x$', 'excès'], ['État final', '$x_{max}$', '$n_0-x_{max}$', '$1,5\\cdot10^{-2}-2x_{max}$', '$x_{max}$', '$x_{max}$', 'excès']]),
        "$[\\ce{H3O+}]=C-\\dfrac{2x}{V}$ ; $[\\ce{Fe^2+}]=\\dfrac xV$ ; $[\\ce{Cl-}]=C$. On remplace dans $\\sigma=\\lambda_{\\ce{H3O+}}[\\ce{H3O+}]+\\lambda_{\\ce{Fe^2+}}[\\ce{Fe^2+}]+\\lambda_{\\ce{Cl-}}[\\ce{Cl-}]$ et on regroupe les termes en $x$.",
        `$x=n(\\ce{H2})=\\dfrac{V(\\ce{H2})}{V_m}$ ⇒ $\\sigma=\\sigma_0-\\dfrac{2\\lambda_{\\ce{H3O+}}-\\lambda_{\\ce{Fe^2+}}}{V\\,V_m}\\,V(\\ce{H2})$ : fonction affine.#$\\sigma_0=42,63\\times10^{-3}\\times100$ ⇒ [[$\\sigma_0=${q(s0, 3, 'S\\cdot m^{-1}')}$]] ; coefficient : $-\\dfrac{59,2\\times10^{-3}}{1,5\\times10^{-4}\\times24}$ ⇒ [[$-${n(bb, 3)}\\u{S\\cdot m^{-1}\\cdot L^{-1}}$]]`,
        `$x_{max}=\\dfrac{0,125}{24}$ ⇒ [[$x_{max}=${q(xm, 3, 'mol')}$]] ; $n(\\ce{H3O+})$ restant $=1,5\\times10^{-2}-2x_{max}=${q(.015 - 2 * xm, 2, 'mol')}>0$ : en excès, donc le fer est limitant.`,
        `$m(\\ce{Fe})=x_{max}M=${n(mFe, 3)}\\u{g}$ ; $\\dfrac{${n(mFe, 3)}}{0,300}$ ⇒ [[environ ${Math.round(mFe / .3 * 100)} %]] ; $[\\ce{Fe^2+}]=\\dfrac{x_{max}}{V}$ ⇒ [[$${q(xm / .15, 2, 'mol\\cdot L^{-1}')}$]]`,
      ] },
    { dom: 'Physique', t: 'Un tour de montagnes russes', pts: '13', page: 2,
      intro: "Un wagon, de masse totale $M=400\\u{kg}$ et assimilé à un point matériel, suit le parcours $OABCDEFG$ situé dans un plan vertical. $OA=40\\u{m}$ est incliné de 30° ; les altitudes sont $z_O=0$, $z_A=20\\u{m}$, $z_B=2,0\\u{m}$, $z_C=12\\u{m}$, $z_D=0$ et $z_E=z_F=4,0\\u{m}$. Longueurs des rails : $AB=50\\u{m}$ et $CDE=60\\u{m}$. Sur $AB$ et sur $CDE$, les frottements équivalent à une force d'intensité constante $f=150\\u{N}$ ; $BC$ est lisse. $EF=30\\u{m}$ est la zone de freinage. Référence de $E_{pp}$ : $z=0$. $g=10\\u{N\\cdot kg^{-1}}$.",
      fig: fig(), w: 168,
      qs: [
        ['1', "Le wagon est tiré de $O$ à $A$ à la vitesse constante $V=1,5\\u{m\\cdot s^{-1}}$ par un câble parallèle aux rails ; le frottement y vaut $200\\u{N}$. Calculer la tension $T$ du câble.", 'Montée OA : le treuil'],
        ['1,5', "Le câble s'enroule sur un tambour de rayon $R=25\\u{cm}$. Calculer le moment du couple moteur, la vitesse angulaire du tambour, la puissance mécanique, puis la puissance électrique du moteur, de rendement 75 %."],
        ['1,5', "Le wagon quitte $A$ à la vitesse $V$, câble détaché. Établir l'expression de $v_B$ en fonction de $V$, $g$, $z_A$, $z_B$, $f$, $M$ et $AB$. La calculer.", 'Descente AB et bosse BC'],
        ['1', "Calculer $v_C$. Le wagon passerait-il la bosse s'il partait de $A$ avec une vitesse presque nulle ?"],
        ['1,25', "Près de $C$, la piste est un arc de cercle de centre $I$ et de rayon $\\rho=15\\u{m}$. On admet que le wagon reste sur les rails en $C$ si $v_C^2\\le g\\rho$. Vérifier. Exprimer la vitesse au point $N$ tel que $\\widehat{CIN}=\\theta$, puis la calculer pour $\\theta=15°$ (rails lisses sur l'arc).", null, { svg: figArc(), w: 44 }],
        ['1', "Calculer l'énergie cinétique et la vitesse du wagon en $E$.", 'Vallée CDE et freinage EF'],
        ['0,75', "Calculer l'énergie dissipée entre $A$ et $E$ et vérifier qu'elle est égale à $E_m(A)-E_m(E)$."],
        ['1', "Le wagon doit s'arrêter en $F$. Calculer l'intensité de la force de freinage, supposée constante."],
        ['1,25', "En cas de panne des freins ($EF$ lisse), le wagon s'engage sur la rampe lisse $FG$, inclinée de 15°. Quelle longueur minimale faut-il lui donner ?"],
        ['1,75', "Pendant le freinage, 60 % de $E_c(E)$ est transférée à un volant : cylindre plein de masse $m_v=200\\u{kg}$ et de rayon $r_v=50\\u{cm}$, avec $J_\\Delta=\\dfrac12m_vr_v^2$, qui tournait déjà à $\\omega_0=20\\u{rad\\cdot s^{-1}}$. Calculer $J_\\Delta$ et la nouvelle vitesse angulaire $\\omega_1$.", "Récupération de l'énergie"],
        ['1', "Le volant aide ensuite à hisser le wagon suivant en revenant à $\\omega_0$. Quel pourcentage du travail du câble sur $OA$ peut-il fournir (pertes négligées) ?"],
      ],
      sol: [
        "TEC à vitesse constante : $0=T\\,OA-MgOA\\sin30°-200\\,OA$ ⇒ $T=2000+200$ ⇒ [[$T=2,2\\times10^3\\u{N}$]]",
        "$\\mathcal M=T\\,R$ ⇒ [[$\\mathcal M=550\\u{N\\cdot m}$]] ; $\\omega=\\dfrac VR$ ⇒ [[$\\omega=6,0\\u{rad\\cdot s^{-1}}$]] ; $\\mathcal P=\\mathcal M\\omega$ ⇒ [[$\\mathcal P=3,3\\u{kW}$]] ; $\\mathcal P_e=\\dfrac{\\mathcal P}{0,75}$ ⇒ [[$\\mathcal P_e=4,4\\u{kW}$]]",
        `TEC : $\\dfrac12Mv_B^2-\\dfrac12MV^2=Mg(z_A-z_B)-f\\,AB$ ⇒ [[$v_B=\\sqrt{V^2+2g(z_A-z_B)-\\dfrac{2f\\,AB}{M}}$]]#$v_B=\\sqrt{2,25+360-37,5}$ ⇒ [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]]`,
        `$BC$ lisse : $v_C^2=v_B^2-2g(z_C-z_B)=324,75-200=124,75$ ⇒ [[$v_C=${q(vC, 3, 'm\\cdot s^{-1}')}$]]. Si $V\\approx0$ : $v_C^2=122,5>0$ ⇒ **oui**, il passe la bosse.`,
        `$g\\rho=150\\u{m^2\\cdot s^{-2}}>124,75$ : le wagon **reste sur les rails**. $z_C-z_N=\\rho(1-\\cos\\theta)$ ⇒ [[$v_N=\\sqrt{v_C^2+2g\\rho(1-\\cos\\theta)}$]] ; $\\theta=15°$ : [[$v_N=${q(v15, 3, 'm\\cdot s^{-1}')}$]]`,
        `$E_c(E)=\\dfrac12Mv_C^2+Mg(z_C-z_E)-f\\,CDE=${n(EC, 5)}+32\\,000-9\\,000$ ⇒ [[$E_c(E)\\approx${q(EE, 3, 'J')}$]] ⇒ [[$v_E=${q(vE, 3, 'm\\cdot s^{-1}')}$]]`.replace(n(EC, 5), '24\\,950'),
        "$Q=f(AB+CDE)=150\\times110$ ⇒ [[$Q=1,65\\times10^4\\u{J}$]]. $E_m(A)=450+80\\,000=80\\,450\\u{J}$ ; $E_m(E)=47\\,950+16\\,000=63\\,950\\u{J}$ ; différence : $16\\,500\\u{J}$ : **vérifié**.",
        `TEC entre $E$ et $F$ : $0-47\\,950=-F\\times30$ ⇒ [[$F\\approx${q(F, 2, 'N')}$]]`,
        `$0-E_c(E)=-MgL\\sin15°$ ⇒ $L=\\dfrac{47\\,950}{4000\\times0,259}$ ⇒ [[$L_{min}\\approx${n(dg, 2)}\\u{m}$]]`,
        `$J_\\Delta=\\dfrac12\\times200\\times0,50^2$ ⇒ [[$J_\\Delta=25\\u{kg\\cdot m^2}$]]. $\\dfrac12J_\\Delta\\omega_1^2=\\dfrac12J_\\Delta\\omega_0^2+0,60\\,E_c(E)=5\\,000+28\\,770=33\\,770\\u{J}$ ⇒ [[$\\omega_1=${q(w1, 3, 'rad\\cdot s^{-1}')}$]]`,
        `Énergie cédée : $28\\,770\\u{J}$ ; travail du câble : $T\\,OA=2200\\times40=88\\,000\\u{J}$ ⇒ [[environ ${Math.round(pc)} %]]`,
      ] },
  ],
};
if (require.main === module) console.log({ a, b, s0, bb, s1, xm, mFe, EB, vB, vC, v15, EE, vE, F, dg, w1, pc });
