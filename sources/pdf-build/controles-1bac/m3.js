const { n, q, lam: l, sin, cos, acos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10;
const s = { a: (l.Na + l.Cl) * 5, b: (l.K + l.Cl) * 5, c: (l.Na + l.NO3) * 5 };
const M6 = 40.1 + 71 + 108, mh = .438, sh = (l.Ca + 2 * l.Cl) * 2e-3;
const s0 = (l.H + l.Cl) * 50 / 1000, cf = (2 * l.H - l.Ca) * 1e-3 / 2e-4, sf = 1.46, xm = (s0 - sf) / cf, t0 = 57, st = t => s0 - (s0 - sf) * (1 - Math.exp(-t / t0)), x60 = (s0 - 1.70) / cf;
const m = .4, R1 = 1.25, vB = Math.sqrt(2 * g * R1), EC = m * g * R1 - 2, vC = Math.sqrt(2 * EC / m), CD = 1.45, zD = CD * sin(25), vmin = Math.sqrt(2 * g * zD), ED = EC - m * g * zD, vD = Math.sqrt(2 * ED / m), r = .6, t1 = 35, vN = Math.sqrt(vD * vD + 2 * g * r * (1 - cos(t1))), zN = zD - r * (1 - cos(t1)), dN = vN * vN / (g * r);
const M = 50, f = 60, a = 20, Tn = M * g * sin(a) + f, rt = .15, P = Tn * .6, We = Tn * 8 / .7, x = .5 * M * .36 / Tn, Me = M + .9 / rt / rt, W = (M * g * sin(a) - f) * 8, v = Math.sqrt(2 * W / Me), Mb = W / (2 / rt);
function fig() {
  const w = world(56, 26, 98); const q1 = seq(0, 90).map(t => [R1 * (1 - cos(t)), R1 * (1 - sin(t))]), xb = R1, xc = xb + 2, xd = xc + CD * cos(25), xe = xd + .55, d = seq(0, t1).map(t => [xe + r * sin(t), zD - r * (1 - cos(t))]);
  const vx = vN * cos(t1), vz = -vN * sin(t1), T = (vz + Math.sqrt(vz * vz + 2 * g * zN)) / g, fl = seq(0, T).map(t => [d[40][0] + vx * t, zN + vz * t - 5 * t * t]), xf = fl[40][0];
  const dq = seq(t1, 90).map(t => [xe + r * sin(t), zD - r * (1 - cos(t))]);
  let s = fill(w, [...q1, [xc, 0], [xd, zD], [xe, zD], ...d, ...dq, [xe + r, 0]], 106) + S.G(w.X(xe + r), w.X(xf) + 26, w.Y(0));
  s += track(w, q1) + track(w, [[xb, 0], [xc, 0]], { c: S.RED }) + track(w, [[xc, 0], [xd, zD], [xe, zD], ...d, ...dq]) + S.L(w.X(xe + r), w.Y(zD - r), w.X(xe + r), w.Y(0), { w: 2.2 });
  s += S.PL(fl.map(p => w.p(...p)), { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  const O = [xe, zD - r]; s += S.L(...w.p(...O), w.X(xe), w.Y(zD), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(...w.p(...O), ...w.p(...d[40]), { c: S.GRY, w: .8, dash: '3 2' }) + S.ARC(...w.p(...O), 13, 55, 90) + S.M(w.X(xe) + 7, w.Y(zD - r) - 16, 'θ', { color: S.RED }) + S.P(w.X(xe) - 6, w.Y(zD - r) - 1, 'O');
  s += S.L(w.X(0), w.Y(R1), w.X(R1), w.Y(R1), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(w.X(R1), w.Y(R1), w.X(R1), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' }) + S.T(w.X(.6), w.Y(R1) - 3, 'R', { m: 1, size: 9.5 }) + S.P(w.X(R1) + 6, w.Y(R1) + 1, 'O′');
  s += S.C(w.X(.06), w.Y(R1 - .02), 4.2, { fill: '#f59e0b', stroke: S.INK }) + dot(w, 0, R1, 'A', -7, 3) + dot(w, xb, 0, 'B', 0, -5) + dot(w, xc, 0, 'C', -4, -5) + dot(w, xd, zD, 'D', -1, -5) + dot(w, xe, zD, 'E', 0, -5) + dot(w, ...d[40], 'N', 6, -4) + dot(w, xf, 0, 'F', 6, -4);
  s += S.M(w.X(xb + 1), w.Y(0) - 5, 'f', { color: S.RED }) + S.ARC(...w.p(xc, 0), 22, 0, 25) + S.V(w.X(xc) + 31, w.Y(0) - 4, '25°', { color: S.RED, size: 7.4 }) + S.L(w.X(xc), w.Y(0), w.X(xd) - 8, w.Y(0), { c: S.GRY, w: .8, dash: '3 2' }) ;
  return S.SVG(w.X(xf) + 32, 108, s);
}
function figT() {
  const al = 20, x0 = 14, y0 = 62, Lg = 176, X = d => x0 + d * cos(al), Y = d => y0 - d * sin(al), nx = -sin(al), ny = -cos(al);
  let s = S.PL([[x0, y0], [X(Lg), Y(Lg)], [X(Lg), y0]], { fill: '#eef1f5', close: 1, w: 1.4 });
  const cx = X(Lg) - 6 + nx * 0, cy = Y(Lg) - 15; s += S.L(cx, cy, X(Lg) - 8, Y(Lg) + 2, { w: 2 }) + S.L(cx, cy, X(Lg) - 1, Y(Lg), { w: 2 }) + S.C(cx, cy, 9.5, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(cx, cy, 1.8);
  s += S.R(0, 0, 0, 0) + `<g transform="translate(${X(62)} ${Y(62)}) rotate(${-al})"><rect x="-13" y="-15" width="26" height="15" fill="#f1c27d" stroke="${S.INK}" stroke-width="1.1"/><path d="M-13,-15 L13,0 M13,-15 L-13,0" stroke="${S.INK}" stroke-width=".6"/></g>`;
  s += S.L(X(75) + nx * 8, Y(75) + ny * 8, cx - 4 , cy + 8.6 , { w: 1.2 }) + S.A(cx + 14, cy + 5, cx + 11, cy - 9, { c: S.BLUE }) + S.M(cx + 18, cy - 2, 'ω', { color: S.BLUE });
  s += S.ARC(x0, y0, 34, 0, 20) + S.V(x0 + 44, y0 - 5, '20°', { color: S.RED, size: 7.6 }) + S.V(cx - 14, cy - 5, 'tambour', { size: 7.6, anchor: 'end' }) + S.V(X(62) - 6, Y(62) - 24, 'caisse', { size: 7.6 });
  return S.SVG(cx + 26, 66, s.replace(/<rect x="0" y="0" width="0"[^>]*>/, ''));
}
module.exports = {
  n: 3, titre: 'Additivité et hydrate de CaCl₂ · coquillage et σ(t) · parcours avec dôme · treuil et caisse',
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{H3O+})=35,0$ ; $\\lambda(\\ce{Ca^2+})=11,9$ ; $\\lambda(\\ce{Cl-})=7,63$. Masses molaires (en $\\u{g\\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; O 16,0 ; Cl 35,5 ; Ca 40,1.",
  ex: [
    { dom: 'Chimie', t: "Additivité des conductivités et formule d'un hydrate", pts: '3,5', page: 1,
      intro: "Trois solutions de même concentration $C=5,0\\times10^{-3}\\u{mol\\cdot L^{-1}}$ sont étudiées à 25 °C : $(S_1)$ chlorure de sodium, $\\sigma_1=63,2\\u{mS\\cdot m^{-1}}$ ; $(S_2)$ chlorure de potassium, $\\sigma_2=74,9\\u{mS\\cdot m^{-1}}$ ; $(S_3)$ nitrate de sodium $(\\ce{Na+}+\\ce{NO3-})$, $\\sigma_3=60,8\\u{mS\\cdot m^{-1}}$. On dispose aussi d'un produit déshydratant : le chlorure de calcium hydraté $\\ce{CaCl2,\\,}n\\,\\ce{H2O}$.",
      qs: [
        ['0,5', "Rappeler l'expression de la conductivité d'une solution ionique diluée en fonction des $\\lambda_i$ et des $[X_i]$, avec les unités. L'écrire pour $(S_1)$, $(S_2)$ et $(S_3)$."],
        ['0,75', "Montrer, sans utiliser aucune valeur de λ, qu'une solution $(S_4)$ de nitrate de potassium $(\\ce{K+}+\\ce{NO3-})$ de même concentration $C$ a pour conductivité $\\sigma_4=\\sigma_2+\\sigma_3-\\sigma_1$. La calculer."],
        ['0,75', "À l'aide de la seule valeur $\\lambda(\\ce{Cl-})$, calculer $\\lambda(\\ce{Na+})$, $\\lambda(\\ce{K+})$ et $\\lambda(\\ce{NO3-})$."],
        ['0,75', "On dissout $m=0,438\\u{g}$ du produit déshydratant dans l'eau pour obtenir $1,00\\u{L}$ de solution, de conductivité $\\sigma=54,3\\u{mS\\cdot m^{-1}}$. Écrire l'équation de dissolution, exprimer σ en fonction de la concentration $C'$, puis calculer $C'$."],
        ['0,75', "En déduire la masse molaire de l'hydrate, puis la valeur de l'entier $n$."],
      ],
      sol: [
        "$\\sigma=\\sum\\lambda_i[X_i]$ avec σ en $\\u{S\\cdot m^{-1}}$, $\\lambda_i$ en $\\u{S\\cdot m^2\\cdot mol^{-1}}$ et $[X_i]$ en $\\u{mol\\cdot m^{-3}}$.#$\\sigma_1=(\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}})C$ ; $\\sigma_2=(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})C$ ; $\\sigma_3=(\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{NO3-}})C$.",
        `$\\sigma_2+\\sigma_3-\\sigma_1=(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}}+\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{NO3-}}-\\lambda_{\\ce{Na+}}-\\lambda_{\\ce{Cl-}})C=(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{NO3-}})C=\\sigma_4$.#$\\sigma_4=74,9+60,8-63,2$ ⇒ [[$\\sigma_4=72,5\\u{mS\\cdot m^{-1}}$]]`,
        `$C=5,0\\u{mol\\cdot m^{-3}}$. $\\lambda(\\ce{Na+})=\\dfrac{63,2}{5,0}-7,63$ ⇒ [[$5,01$]] ; $\\lambda(\\ce{K+})=\\dfrac{74,9}{5,0}-7,63$ ⇒ [[$7,35$]] ; $\\lambda(\\ce{NO3-})=\\dfrac{60,8}{5,0}-5,01$ ⇒ [[$7,15$]] (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$).`,
        "$\\ce{CaCl2,\\,}n\\,\\ce{H2O_{(s)}}\\longrightarrow\\ce{Ca^2+_{(aq)} + 2Cl-_{(aq)}}+n\\,\\ce{H2O}$ : $[\\ce{Ca^2+}]=C'$ et $[\\ce{Cl-}]=2C'$ ⇒ $\\sigma=(\\lambda_{\\ce{Ca^2+}}+2\\lambda_{\\ce{Cl-}})\\,C'$.#$C'=\\dfrac{54,3}{11,9+15,26}=2,00\\u{mol\\cdot m^{-3}}$ ⇒ [[$C'=2,00\\times10^{-3}\\u{mol\\cdot L^{-1}}$]]",
        "$M=\\dfrac{m}{C'V}=\\dfrac{0,438}{2,00\\times10^{-3}}$ ⇒ [[$M=219\\u{g\\cdot mol^{-1}}$]]. Or $M=40,1+2\\times35,5+18n=111,1+18n$ ⇒ $n=\\dfrac{219-111,1}{18}$ ⇒ [[$n=6$]]",
      ] },
    { dom: 'Chimie', t: "Teneur d'un coquillage en carbonate de calcium", pts: '3,5', page: 1,
      intro: "On plonge un fragment de coquillage, de masse $m_0=250\\u{mg}$, dans $V=200\\u{mL}$ d'acide chlorhydrique $(\\ce{H3O+}+\\ce{Cl-})$ de concentration $C=5,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$. Seul le carbonate de calcium réagit : $\\ce{CaCO3_{(s)} + 2H3O+_{(aq)} -> Ca^2+_{(aq)} + CO2_{(g)} + 3H2O_{(l)}}$. Un conductimètre permet de tracer $\\sigma=f(t)$ ; le volume et la température restent constants.",
      fig: plot({ W: 280, H: 116, x: [0, 360, 60], y: [1.4, 2.2, .2], yd: 1, l: 30, xl: 't (s)', yl: 'σ (S·m⁻¹)', sub: 5, curves: [{ pts: seq(0, 360, 90).map(t => [t, st(t)]) }, { pts: [[0, sf], [360, sf]], c: S.GRY, dash: '4 3' }] }), w: 98,
      qs: [
        ['0,75', "Dresser le tableau d'avancement (on note $n_0$ la quantité initiale de $\\ce{CaCO3}$)."],
        ['0,5', "Pourquoi la conductivité diminue-t-elle alors que des ions $\\ce{Ca^2+}$ apparaissent ?"],
        ['0,75', "Montrer que $\\sigma(x)=\\sigma_0-\\dfrac{2\\lambda_{\\ce{H3O+}}-\\lambda_{\\ce{Ca^2+}}}{V}\\,x$. Calculer $\\sigma_0$ et le coefficient de $x$."],
        ['0,75', "Déterminer graphiquement l'avancement à $t=60\\u{s}$, puis l'avancement maximal $x_{max}$. Vérifier que les ions $\\ce{H3O+}$ sont en excès."],
        ['0,75', "Calculer la masse de $\\ce{CaCO3}$ du fragment et son pourcentage massique dans le coquillage."],
      ],
      sol: [
        '§' + avance(['\\ce{CaCO3}', '\\ce{2H3O+}', '\\ce{Ca^2+}', '\\ce{CO2}', '\\ce{3H2O}'], 1, [['État initial', '$0$', '$n_0$', '$1,0\\cdot10^{-2}$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$n_0-x$', '$1,0\\cdot10^{-2}-2x$', '$x$', '$x$', 'excès'], ['État final', '$x_{max}$', '$n_0-x_{max}$', '$1,0\\cdot10^{-2}-2x_{max}$', '$x_{max}$', '$x_{max}$', 'excès']]),
        "Chaque fois qu'un ion $\\ce{Ca^2+}$ ($\\lambda=11,9$) apparaît, **deux ions** $\\ce{H3O+}$ ($2\\times35,0=70,0$) disparaissent : le bilan est négatif. $\\ce{Cl-}$ est spectateur.",
        `$[\\ce{H3O+}]=C-\\dfrac{2x}{V}$ ; $[\\ce{Ca^2+}]=\\dfrac xV$ ; $[\\ce{Cl-}]=C$. Donc $\\sigma=(\\lambda_{\\ce{H3O+}}+\\lambda_{\\ce{Cl-}})C-\\dfrac{2\\lambda_{\\ce{H3O+}}-\\lambda_{\\ce{Ca^2+}}}{V}x$.#$\\sigma_0=42,63\\times10^{-3}\\times50$ ⇒ [[$\\sigma_0=${q(s0, 3, 'S\\cdot m^{-1}')}$]] ; coefficient : $\\dfrac{58,1\\times10^{-3}}{2,0\\times10^{-4}}$ ⇒ [[$${n(cf, 3)}\\u{S\\cdot m^{-1}\\cdot mol^{-1}}$]]`,
        `À $t=60\\u{s}$, $\\sigma\\approx1,70\\u{S\\cdot m^{-1}}$ : $x=\\dfrac{2,13-1,70}{${n(cf, 3)}}$ ⇒ [[$x\\approx${q(x60, 2, 'mol')}$]]. Palier : $\\sigma\\approx1,46\\u{S\\cdot m^{-1}}$ ⇒ [[$x_{max}\\approx${q(xm, 2, 'mol')}$]].#$n(\\ce{H3O+})$ restant $=1,0\\times10^{-2}-2x_{max}\\approx${q(.01 - 2 * xm, 2, 'mol')}>0$ : $\\ce{H3O+}$ est bien en excès, $\\ce{CaCO3}$ est limitant.`,
        `$n_0=x_{max}$ et $M(\\ce{CaCO3})=100,1\\u{g\\cdot mol^{-1}}$ : $m=${n(xm, 2)}\\times100,1$ ⇒ [[$m\\approx${n(xm * 100.1, 2)}\\u{g}$]] ; $\\dfrac{${n(xm * 100.1, 2)}}{0,250}$ ⇒ [[environ $${n(Math.round(+(xm * 100.1).toPrecision(2) / .25 * 100), 2)}$ %]]`,
      ] },
    { dom: 'Physique', t: 'De la rampe circulaire au dôme', pts: '7', page: 2,
      intro: "Une bille assimilée à un point matériel de masse $m=0,40\\u{kg}$ est lâchée sans vitesse en $A$. Elle parcourt, dans un plan vertical : un quart de cercle lisse $AB$ de rayon $R=1,25\\u{m}$ ; une piste horizontale rugueuse $BC=2,0\\u{m}$ (frottement $f=1,0\\u{N}$) ; un plan incliné lisse $CD=1,45\\u{m}$ faisant 25° avec l'horizontale ; un palier lisse $DE$ ; un dôme circulaire lisse de sommet $E$, de centre $O$ et de rayon $r=0,60\\u{m}$. Elle quitte le dôme en $N$ et tombe au sol en $F$. Référence de $E_{pp}$ : plan $BC$, au même niveau que le sol. $g=10\\u{N\\cdot kg^{-1}}$. Les rotations de la bille sur elle-même sont négligées.",
      fig: fig(), w: 160,
      qs: [
        ['1', "Établir l'expression de la vitesse $v_B$ en fonction de $g$ et $R$. La calculer.", 'Pistes AB et BC'],
        ['1', "Calculer la vitesse $v_C$ et l'énergie dissipée sur $BC$."],
        ['1,25', "Montrer que la bille n'atteint $D$ que si $v_C\\ge\\sqrt{2g\\,CD\\sin25°}$. Vérifier que cette condition est remplie, puis calculer $v_D$.", 'Pistes CD et DE'],
        ['1,25', "Un point $M$ du dôme est repéré par $\\theta=\\widehat{EOM}$. Montrer que $v_M^2=v_E^2+2gr(1-\\cos\\theta)$.", 'Dôme et chute'],
        ['1', "On admet que la bille quitte le dôme dès que $v_M^2=g\\,r\\cos\\theta$. Montrer que $\\cos\\theta_N=\\dfrac23+\\dfrac{v_E^2}{3gr}$, puis calculer $\\theta_N$."],
        ['0,75', "Sans calculer $v_N$, montrer que la vitesse d'arrivée au sol vérifie $v_F=v_C$."],
        ['0,75', "On allonge la piste rugueuse $BC$. Pour quelle longueur maximale la bille atteint-elle encore $D$ ?"],
      ],
      sol: [
        "$AB$ lisse : $E_m(A)=E_m(B)$ ⇒ $mgR=\\dfrac12mv_B^2$ ⇒ $v_B=\\sqrt{2gR}$ ⇒ [[$v_B=5,0\\u{m\\cdot s^{-1}}$]]",
        `$Q=f\\,BC$ ⇒ [[$Q=2,0\\u{J}$]] ; $E_c(C)=mgR-Q=5,0-2,0=3,0\\u{J}$ ⇒ $v_C=\\sqrt{\\dfrac{2\\times3,0}{0,40}}$ ⇒ [[$v_C=${q(vC, 2, 'm\\cdot s^{-1}')}$]]`,
        `$CD$ lisse : $\\dfrac12mv_D^2=\\dfrac12mv_C^2-mgCD\\sin25°\\ge0$ ⇒ $v_C\\ge\\sqrt{2gCD\\sin25°}=${q(vmin, 2, 'm\\cdot s^{-1}')}$ ; or $v_C=${n(vC, 2)}\\u{m\\cdot s^{-1}}$ : condition **remplie**.#$v_D^2=15,0-20\\times${n(zD, 3)}=${n(vD * vD, 3)}$ ⇒ [[$v_D=${q(vD, 2, 'm\\cdot s^{-1}')}$]] (et $v_E=v_D$, palier lisse).`,
        "$z_E-z_M=r-r\\cos\\theta=r(1-\\cos\\theta)$. Dôme lisse : $\\dfrac12mv_M^2-\\dfrac12mv_E^2=W(\\vec P)=mgr(1-\\cos\\theta)$, d'où $v_M^2=v_E^2+2gr(1-\\cos\\theta)$.",
        `En $N$ : $gr\\cos\\theta_N=v_E^2+2gr-2gr\\cos\\theta_N$ ⇒ $3gr\\cos\\theta_N=2gr+v_E^2$, d'où la relation.#$\\cos\\theta_N=0,667+\\dfrac{${n(vD * vD, 3)}}{18}=${n(2 / 3 + vD * vD / 18, 3)}$ ⇒ [[$\\theta_N\\approx${n(acos(2 / 3 + vD * vD / 18), 2)}°$]]`,
        "De $C$ à $F$, seul le poids travaille (pistes et dôme lisses, air négligé) : $E_m(C)=E_m(F)$. Or $z_C=z_F=0$ ⇒ $\\dfrac12mv_C^2=\\dfrac12mv_F^2$ ⇒ [[$v_F=v_C$]]",
        `Cas limite : $v_D=0$ : $mgR-f\\,L_{max}=mg\\,CD\\sin25°$ ⇒ $L_{max}=\\dfrac{5,0-${n(m * g * zD, 3)}}{1,0}$ ⇒ [[$L_{max}\\approx${q(5 - m * g * zD, 2, 'm')}$]]`,
      ] },
    { dom: 'Physique', t: "Treuil et caisse sur un plan incliné", pts: '6', page: 2,
      intro: "Un moteur entraîne un tambour de rayon $r_t=15\\u{cm}$ et de moment d'inertie $J_\\Delta=0,90\\u{kg\\cdot m^2}$, sur lequel s'enroule un câble inextensible et de masse négligeable. Il tire une caisse de masse $M=50\\u{kg}$ sur un plan incliné de $\\alpha=20°$, sur une distance $d=8,0\\u{m}$, à la vitesse constante $V=0,60\\u{m\\cdot s^{-1}}$. Le frottement du plan équivaut à une force $f=60\\u{N}$ ; l'axe du tambour tourne sans frottement.",
      fig: figT(), w: 74,
      qs: [
        ['1', "Établir l'expression de la tension $T$ du câble pendant la montée. La calculer."],
        ['1', "Calculer la vitesse angulaire ω du tambour, le moment $\\mathcal M$ du couple moteur et sa puissance."],
        ['0,75', "Le rendement du moteur est de 70 %. Quelle énergie électrique consomme-t-il pendant la montée ?"],
        ['1', "Arrivé en haut, le câble se détache accidentellement. Quelle distance la caisse parcourt-elle encore vers le haut avant de s'arrêter ?"],
        ['1,25', "On rattache la caisse. Le moteur est débrayé et la caisse, lâchée sans vitesse, descend de $d=8,0\\u{m}$ en déroulant le câble. Montrer que $v=\\sqrt{\\dfrac{2(Mg\\sin\\alpha-f)\\,d}{M+J_\\Delta/r_t^2}}$ et calculer $v$."],
        ['1', "On veut que la caisse arrive en bas avec une vitesse nulle, grâce à un couple de freinage constant exercé sur le tambour pendant les $2,0$ derniers mètres. Calculer son moment."],
      ],
      sol: [
        `TEC à vitesse constante : $0=T\\,d-Mgd\\sin\\alpha-f\\,d$ ⇒ $T=Mg\\sin\\alpha+f$ ⇒ [[$T\\approx${n(Tn, 3)}\\u{N}$]]`,
        `$\\omega=\\dfrac{V}{r_t}$ ⇒ [[$\\omega=4,0\\u{rad\\cdot s^{-1}}$]] ; rotation uniforme : $\\mathcal M=T\\,r_t$ ⇒ [[$\\mathcal M\\approx${n(Tn * rt, 2)}\\u{N\\cdot m}$]] ; $\\mathcal P=\\mathcal M\\,\\omega=T\\,V$ ⇒ [[$\\mathcal P\\approx${n(P, 3)}\\u{W}$]]`,
        `$W_m=T\\,d=${n(Tn * 8, 3)}\\u{J}$ ; $W_e=\\dfrac{W_m}{0,70}$ ⇒ [[$W_e\\approx${q(We, 2, 'J')}$]]`,
        `Caisse seule : $0-\\dfrac12MV^2=-(Mg\\sin\\alpha+f)\\,x$ ⇒ $x=\\dfrac{9,0}{${n(Tn, 3)}}$ ⇒ [[$x\\approx${n(x * 100, 2)}\\u{cm}$]]`,
        `Système {caisse + tambour}, $\\omega=\\dfrac{v}{r_t}$ : $\\dfrac12Mv^2+\\dfrac12J_\\Delta\\dfrac{v^2}{r_t^2}=(Mg\\sin\\alpha-f)\\,d$, d'où la relation.#$\\dfrac{J_\\Delta}{r_t^2}=40\\u{kg}$ ; $v=\\sqrt{\\dfrac{2\\times${n(W / 8, 3)}\\times8,0}{90}}$ ⇒ [[$v\\approx${q(v, 2, 'm\\cdot s^{-1}')}$]]`,
        `Entre le départ et l'arrivée, $\\Delta E_c=0=(Mg\\sin\\alpha-f)\\,d-\\mathcal M_{fr}\\,\\Delta\\theta$ avec $\\Delta\\theta=\\dfrac{2,0}{0,15}=13,3\\u{rad}$ ⇒ [[$\\mathcal M_{fr}\\approx${n(Mb, 2)}\\u{N\\cdot m}$]]`,
      ] },
  ],
};
if (require.main === module) console.log({ s, M6, sh, s0, cf, xm, x60, st60: st(60), pct: xm * 100.1 / .25, vC, zD, vmin, vD, th: acos(2 / 3 + vD * vD / 18), vN, dN, cosT: cos(35), Tn, P, We, x, v, Mb });
