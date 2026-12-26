const { tx, n, q, lam: l, sin, cos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10;
// --- Chimie 1
const a = 1.0e-2 * (l.K + l.Cl); // mS par mol/m3
const k = 1.0e-2, Sq = 1.5e-4, Lc = Sq / k, Gx = 1.00, Cx = Gx / 0.15, C0 = Cx * 200, m0 = C0 * 1e-3 * 0.020 * 74.6;
// --- Chimie 2
const s0 = (l.H + l.Cl) * 60 / 1000, nA = 1.5e-3, nH = 6e-3, x1m = nA / 2, x2m = nH / 6, xm = x1m, V = 1e-4, coef = (6 * l.H - 2 * l.Al) * 1e-3 / V, sm = s0 - coef * xm, s1 = 1.86, xx = (s0 - s1) / coef;
// --- Parcours
const m = 0.50, AB = 2.4, zA = AB * sin(30), vA = 2, f1 = 0.5, EmA = m * g * zA + .5 * m * vA * vA, EB = EmA - f1 * AB, vB = Math.sqrt(2 * EB / m), vC = 4.4, EC = .5 * m * vC * vC, f2 = (EB - EC) / 1.5, r = .80, zD = r * (1 - cos(60)), ED = EC - m * g * zD, vD = Math.sqrt(2 * ED / m), vS = vD * cos(60), ES = .5 * m * vS * vS, zS = (EC - ES) / (m * g), zE = .50, EE = EC - m * g * zE, vE = Math.sqrt(2 * EE / m), EE2 = .6 * EE, d3 = EE2 / .78;
// --- Poulie
const m1 = .6, m2 = .4, J = 2e-3, R = .1, h = 1.2, Mt = m1 + m2 + J / R / R, v = Math.sqrt(2 * (m1 - m2) * g * h / Mt), vr = 1.8, Ecr = .5 * Mt * vr * vr, dis = (m1 - m2) * g * h - Ecr, th = h / R, Mf = dis / th, hs = vr * vr / 2 / g, Ep = .5 * J * (vr / R) ** 2, tp = Ep / Mf;
function figP() {
  const w = world(62, 34, 104), c30 = cos(30);
  const xb = AB * c30, xc = xb + 1.5, arc = seq(0, 60).map(t => [xc + r * sin(t), r * (1 - cos(t))]), xd = arc[40][0];
  const vx = vS, vz = vD * sin(60), tE = (vz + Math.sqrt(vz * vz - 2 * g * (zE - zD))) / g, fl = seq(0, tE).map(t => [xd + vx * t, zD + vz * t - 5 * t * t]), xe = xd + vx * tE;
  let s = fill(w, [[0, zA], [xb, 0], [xc, 0], ...arc], 112) + fill(w, [[xe - .22, zE], [xe + 1.9, zE]], 112);
  s += track(w, [[0, zA], [xb, 0]], { c: S.RED }) + track(w, [[xb, 0], [xc, 0]], { c: S.RED }) + track(w, arc) + track(w, [[xe - .22, zE], [xe + 1.9, zE]], { c: S.RED });
  s += S.PL(fl.map(p => w.p(...p)), { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  s += S.L(...w.p(xc, 0), ...w.p(xc, r), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(...w.p(xc, r), ...w.p(xd, zD), { c: S.GRY, w: .8, dash: '3 2' }) + S.ARC(w.X(xc), w.Y(r), 14, 270, 330) + S.V(w.X(xc) + 11, w.Y(r) + 24, '60°', { color: S.RED, size: 7.4 });
  s += S.P(w.X(xc) - 6, w.Y(r) + 2, 'O') + S.M(w.X(xc) - 6, w.Y(r / 2), 'r');
  s += S.ARC(...w.p(xb, 0), 22, 150, 180) + S.V(w.X(xb) - 31, w.Y(0) - 4.5, '30°', { color: S.RED, size: 7.4 }) + S.L(w.X(xb) - 40, w.Y(0), w.X(xb), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' });
  s += S.BLOCK(...w.p(.05, zA - .03), { rot: 30, w: 12, h: 7 }) + S.A(w.X(.05) + 9, w.Y(zA) - 6, w.X(.05) + 31, w.Y(zA) + 6.7, { c: S.BLUE }) + S.M(w.X(.05) + 33, w.Y(zA) - 1, 'v_A', { color: S.BLUE });
  s += dot(w, 0, zA, 'A', -8, 3) + dot(w, xb, 0, 'B', -1, 11) + dot(w, xc, 0, 'C', 0, 11) + dot(w, xd, zD, 'D', 8, 8) + dot(w, xe, zE, 'E', -1, 11) + dot(w, xe + d3, zE, 'F', 0, 11);
  const is = fl.reduce((b, p, i) => p[1] > fl[b][1] ? i : b, 0); s += dot(w, ...fl[is], 'S', 0, -5);
  s += S.T(w.X(.62 * xb) - 2, w.Y(.45 * zA) - 6, 'f_1', { m: 1, color: S.RED, size: 9.5 }) + S.M(w.X(xb + .75), w.Y(0) - 5, 'f_2', { color: S.RED }) + S.M(w.X(xe + .9), w.Y(zE) - 5, 'f_3', { color: S.RED });
  s += S.DIMV(w.X(xe + 2.02), w.Y(zE), w.Y(0), '0,50 m', { side: 'right', size: 7 }) + S.L(w.X(xc), w.Y(0), w.X(xe + 2.1), w.Y(0), { c: S.GRY, w: .7, dash: '2 2' }) + S.V(w.X(xe) - 32, w.Y(0) - 3, 'z = 0', { size: 7, color: S.GRY });
  return S.SVG(w.X(xe + 2.6), 120, s);
}
function figA() {
  let s = S.G(40, 110, 10).replace(/<line[^>]*stroke="#8a94a6"[^>]*>/g, '') + S.L(75, 10, 75, 34, { w: 2 }) + S.C(75, 34, 20, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(75, 34, 2.2) + S.A(75, 34, 91, 23, { c: S.GRY, w: 1 }) + S.M(80, 24, 'r') + S.L(55, 34, 55, 74) + S.L(95, 34, 95, 100) + S.R(46, 74, 18, 17, { fill: '#fde7c4' }) + S.R(88, 100, 14, 12, { fill: '#cfe3fb' }) + S.T(55, 86, 'S_1', { bold: 1, size: 8 }) + S.T(95, 109, 'S_2', { bold: 1, size: 8 });
  s += S.G(20, 130, 124) + S.DIMV(34, 91, 124, 'h', { m: 1, size: 9 }) + S.P(110, 32, '(Δ)', { size: 7.6 });
  return S.SVG(140, 131, s);
}
const T = a => a; // lisibilite
// figures de la correction
function figMes() {
  const o = { w: 1.3 }; let s = S.PL([[60, 18], [16, 18], [16, 92], [46, 92]], o) + S.PL([[76, 18], [128, 18]], o) + S.PL([[146, 18], [172, 18], [172, 92], [116, 92]], o);
  s += S.C(68, 18, 9, { fill: '#fff', stroke: S.INK, w: 1.3 }) + S.PATH('M62,18 q3,-6 6,0 t6,0', { w: 1.1 }) + S.V(68, 6, 'GBF', { size: 8 }) + S.C(137, 18, 9, { fill: '#fff', stroke: S.INK, w: 1.3 }) + S.P(137, 21.5, 'A');
  s += S.PL([[46, 92], [66, 92], [66, 70]], o) + S.PL([[116, 92], [96, 92], [96, 70]], o) + S.PATH('M52,58 V84 M110,58 V84', { w: 0 });
  s = s + S.R(54, 50, 54, 34, { fill: '#cfe8f7', stroke: S.INK, sw: 1.1, rx: 2 }) + S.L(66, 92, 66, 58, { w: 3 }) + S.L(96, 92, 96, 58, { w: 3 }) + S.V(81, 46, 'solution', { size: 7.6, color: S.BLUE });
  s += S.PL([[40, 92], [40, 116], [72, 116]], o) + S.PL([[90, 116], [122, 116], [122, 92]], o) + S.C(81, 116, 9, { fill: '#fff', stroke: S.INK, w: 1.3 }) + S.P(81, 119.5, 'V') + S.C(40, 92, 1.8) + S.C(122, 92, 1.8);
  return S.SVG(190, 128, s, 0);
}
const figSx = () => plot({ W: 230, H: 100, x: [0, 8, 2], y: [0, 3, 1], xl: 'x (10⁻⁴ mol)', yl: 'σ (S·m⁻¹)', sub: 4, curves: [{ pts: [[0, 2.558], [7.5, 1.258]], marks: [[0, 2.558], [7.5, 1.258]] }] });
module.exports = {
  n: 1, titre: 'Ampoule de KCl (étalonnage) · aluminium et acide · parcours à cinq pistes · poulie et deux charges',
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{H3O+})=35,0$ ; $\\lambda(\\ce{K+})=7,35$ ; $\\lambda(\\ce{Na+})=5,01$ ; $\\lambda(\\ce{Al^3+})=18,3$ ; $\\lambda(\\ce{Cl-})=7,63$. Masses molaires (en $\\u{g\\cdot mol^{-1}}$) : KCl 74,6 ; Al 27,0. Volume molaire : $V_m=24\\u{L\\cdot mol^{-1}}$.",
  ex: [
    { dom: 'Chimie', t: "Contrôle d'une ampoule de chlorure de potassium", pts: '3,5', page: 1,
      intro: "Une ampoule injectable de volume $V_0=20\\u{mL}$ porte l'indication « KCl : 2,0 g ». Pour la contrôler, on étalonne une cellule conductimétrique, formée de deux plaques parallèles de surface $S=1,5\\u{cm^2}$ distantes de $L$, avec des solutions diluées de chlorure de potassium à 25 °C. On obtient la droite $G=f(C)$ ci-dessous.",
      fig: plot({ W: 270, H: 118, x: [0, 10, 2], y: [0, 1.5, .5], xl: 'C (mmol·L⁻¹)', yl: 'G (mS)', yd: 1, curves: [{ pts: [[0, 0], [10, 1.5]], marks: [[2, .3], [4, .6], [6, .9], [8, 1.2], [10, 1.5]] }] }), w: 98,
      qs: [
        ['0,5', "Faire le schéma légendé du montage qui permet de mesurer $G$. Pourquoi alimente-t-on la cellule par une tension alternative ?"],
        ['0,75', "Déterminer le coefficient directeur $a$ de la droite. Montrer que $a=k\\,(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})$, puis en déduire la constante $k=\\dfrac{S}{L}$ de la cellule."],
        ['0,5', "Calculer la distance $L$ qui sépare les plaques."],
        ['0,5', "Le contenu de l'ampoule est dilué 200 fois. Justifier cette dilution, puis proposer un protocole en deux étapes (pipettes jaugées de 5,0 et 10,0 mL ; fioles jaugées de 100 mL)."],
        ['0,75', "La solution diluée donne $G_x=1,00\\u{mS}$. Calculer sa concentration $C_x$, puis la masse de KCl contenue dans l'ampoule. L'indication est-elle correcte ?"],
        ['0,5', "On remplace la solution diluée par une solution de NaCl de même concentration. Sans calculer de concentration, exprimer puis calculer le rapport $\\dfrac{G(\\ce{NaCl})}{G(\\ce{KCl})}$."],
      ],
      sol: [
        "Un GBF alimente la cellule plongée dans la solution ; l'ampèremètre est en série avec la cellule, le voltmètre est branché en dérivation aux bornes des plaques : $G=\\dfrac{I}{U}$. La tension alternative évite l'électrolyse de la solution et la polarisation des plaques.§<div class=\"cf\"><div style=\"width:62mm\">" + figMes() + "</div></div><!--/-->",
        `$a=\\dfrac{1,5-0}{10-0}$ ⇒ [[$a=0,15\\u{mS\\cdot L\\cdot mmol^{-1}}$]], soit $1,5\\times10^{-4}\\u{S\\cdot m^3\\cdot mol^{-1}}$ (car $1\\u{mmol\\cdot L^{-1}}=1\\u{mol\\cdot m^{-3}}$).#Or $G=k\\sigma$ et $\\sigma=\\lambda_{\\ce{K+}}[\\ce{K+}]+\\lambda_{\\ce{Cl-}}[\\ce{Cl-}]=(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})\\,C$, donc $G=k(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})\\,C$ : par identification $a=k(\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}})$.#$k=\\dfrac{a}{\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}}}=\\dfrac{1,5\\times10^{-4}}{(7,35+7,63)\\times10^{-3}}$ ⇒ [[$k=1,0\\times10^{-2}\\u{m}$]]`,
        "$L=\\dfrac{S}{k}=\\dfrac{1,5\\times10^{-4}}{1,0\\times10^{-2}}=1,5\\times10^{-2}\\u{m}$ ⇒ [[$L=1,5\\u{cm}$]]",
        "La solution de l'ampoule est très concentrée : la relation $G=aC$ n'est valable que pour les solutions diluées, et $C$ doit rester dans le domaine de l'étalonnage. Facteur $200=10\\times20$ : on prélève $10,0\\u{mL}$ de l'ampoule dans une fiole de $100\\u{mL}$, on complète et on agite (dilution 10) ; puis on prélève $5,0\\u{mL}$ de cette solution dans une autre fiole de $100\\u{mL}$ (dilution 20).",
        `$C_x=\\dfrac{G_x}{a}=\\dfrac{1,00}{0,15}$ ⇒ [[$C_x=${q(Cx, 2, 'mmol\\cdot L^{-1}')}$]] ; $C_0=200\\,C_x=${q(C0 / 1000, 3, 'mol\\cdot L^{-1}')}$.#$m=C_0V_0M=${n(C0 / 1000, 3)}\\times0,020\\times74,6$ ⇒ [[$m\\approx${q(m0, 2, 'g')}$]] : l'indication est **correcte** (écart inférieur à 1 %).`,
        `Même cellule et même $C$ : $\\dfrac{G(\\ce{NaCl})}{G(\\ce{KCl})}=\\dfrac{\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}}}{\\lambda_{\\ce{K+}}+\\lambda_{\\ce{Cl-}}}=\\dfrac{12,64}{14,98}$ ⇒ [[$${n((l.Na + l.Cl) / (l.K + l.Cl), 2)}$]]`,
      ] },
    { dom: 'Chimie', t: "Action de l'acide chlorhydrique sur l'aluminium", pts: '3,5', page: 1,
      intro: "On introduit une masse $m=40,5\\u{mg}$ d'aluminium dans $V=100\\u{mL}$ d'acide chlorhydrique $(\\ce{H3O+}+\\ce{Cl-})$ de concentration $C=6,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$. On suit par conductimétrie, à 25 °C et à volume constant, la transformation d'équation : $\\ce{2Al_{(s)} + 6H3O+_{(aq)} -> 2Al^3+_{(aq)} + 3H2_{(g)} + 6H2O_{(l)}}$.",
      qs: [
        ['0,75', "Calculer les quantités de matière initiales, puis dresser le tableau d'avancement de la transformation."],
        ['0,5', "Déterminer l'avancement maximal $x_{max}$ et le réactif limitant."],
        ['1', "Montrer que la conductivité du mélange s'écrit $\\sigma(x)=(\\lambda_{\\ce{H3O+}}+\\lambda_{\\ce{Cl-}})\\,C-\\dfrac{6\\lambda_{\\ce{H3O+}}-2\\lambda_{\\ce{Al^3+}}}{V}\\,x$. Faire l'application numérique (σ en $\\u{S\\cdot m^{-1}}$ et $x$ en mol)."],
        ['0,75', "À un instant $t_1$, on mesure $\\sigma_1=1,86\\u{S\\cdot m^{-1}}$. Calculer $x_1$, la masse d'aluminium restante et le volume de dihydrogène dégagé."],
        ['0,5', "Calculer σ quand $x=x_{max}$, puis tracer l'allure de $\\sigma=f(x)$ en précisant les coordonnées des points extrêmes."],
      ],
      sol: [
        `$n(\\ce{Al})=\\dfrac{40,5\\times10^{-3}}{27,0}=1,5\\times10^{-3}\\u{mol}$ ; $n(\\ce{H3O+})=CV=6,0\\times10^{-3}\\u{mol}$.` + '§' + avance(['\\ce{2Al}', '\\ce{6H3O+}', '\\ce{2Al^3+}', '\\ce{3H2}', '\\ce{6H2O}'], 1, [['État initial', '$0$', '$1,5\\cdot10^{-3}$', '$6,0\\cdot10^{-3}$', '$0$', '$0$', 'excès'], ['En cours', '$x$', '$1,5\\cdot10^{-3}-2x$', '$6,0\\cdot10^{-3}-6x$', '$2x$', '$3x$', 'excès'], ['État final', '$x_{max}$', '$1,5\\cdot10^{-3}-2x_{max}$', '$6,0\\cdot10^{-3}-6x_{max}$', '$2x_{max}$', '$3x_{max}$', 'excès']]),
        "Si Al est limitant : $1,5\\times10^{-3}-2x_{max1}=0$ ⇒ $x_{max1}=7,5\\times10^{-4}\\u{mol}$. Si $\\ce{H3O+}$ est limitant : $6,0\\times10^{-3}-6x_{max2}=0$ ⇒ $x_{max2}=1,0\\times10^{-3}\\u{mol}$.#$x_{max1}<x_{max2}$ ⇒ [[$x_{max}=7,5\\times10^{-4}\\u{mol}$]] ; le réactif limitant est **l'aluminium**.",
        `$\\sigma=\\lambda_{\\ce{H3O+}}[\\ce{H3O+}]+\\lambda_{\\ce{Al^3+}}[\\ce{Al^3+}]+\\lambda_{\\ce{Cl-}}[\\ce{Cl-}]$ avec $[\\ce{H3O+}]=C-\\dfrac{6x}{V}$ ; $[\\ce{Al^3+}]=\\dfrac{2x}{V}$ ; $[\\ce{Cl-}]=C$ (ion spectateur). En remplaçant et en regroupant les termes en $x$, on trouve la relation demandée.#A.N. : $C=60\\u{mol\\cdot m^{-3}}$ ; $V=1,0\\times10^{-4}\\u{m^3}$ ; $\\dfrac{(210-36,6)\\times10^{-3}}{1,0\\times10^{-4}}=1734$ ⇒ [[$\\sigma(x)=${n(s0, 3)}-1734\\,x$]]`,
        `$x_1=\\dfrac{${n(s0, 3)}-1,86}{1734}$ ⇒ [[$x_1=${q(xx, 2, 'mol')}$]] ; $m(\\ce{Al})=(1,5\\times10^{-3}-2x_1)\\times27,0$ ⇒ [[$m\\approx${n((nA - 2 * xx) * 27000, 2)}\\u{mg}$]] ; $V(\\ce{H2})=3x_1V_m$ ⇒ [[$V\\approx${n(3 * xx * 24000, 2)}\\u{mL}$]]`,
        `$\\sigma(x_{max})=${n(s0, 3)}-1734\\times7,5\\times10^{-4}$ ⇒ [[$${q(sm, 3, 'S\\cdot m^{-1}')}$]]. L'allure est un **segment de droite décroissant** qui joint $(0\\,;\\,${n(s0, 3)})$ à $(7,5\\times10^{-4}\\u{mol}\\,;\\,${n(sm, 3)})$ : σ diminue car les ions $\\ce{H3O+}$, très conducteurs, sont consommés.§<div class="cf"><div style="width:74mm">${figSx()}</div></div><!--/-->`,
      ] },
    { dom: 'Physique', t: 'Parcours à cinq pistes', pts: '8', page: 2,
      intro: "Un solide $(S)$, assimilé à un point matériel de masse $m=0,50\\u{kg}$, est lancé en $A$ avec la vitesse $v_A=2,0\\u{m\\cdot s^{-1}}$ vers le bas. Le trajet est situé dans un plan vertical : $AB=2,4\\u{m}$, rectiligne, incliné de $\\alpha=30°$ (frottement $f_1=0,50\\u{N}$) ; $BC=1,5\\u{m}$, horizontal (frottement $f_2$) ; $CD$, arc de cercle lisse de centre $O$ et de rayon $r=0,80\\u{m}$ ; un vol de $D$ à $E$ ; $EF$, plateforme horizontale rugueuse ($f_3=0,78\\u{N}$). L'état de référence de l'énergie potentielle est le plan horizontal $BC$ ($z=0$). $g=10\\u{N\\cdot kg^{-1}}$.",
      fig: figP(), w: 158,
      qs: [
        ['0,75', "Exprimer puis calculer l'énergie mécanique de $(S)$ en $A$.", 'Piste AB'],
        ['1', "Montrer que $v_B^2=v_A^2+2\\,AB\\left(g\\sin\\alpha-\\dfrac{f_1}{m}\\right)$. Calculer $v_B$."],
        ['0,75', "$(S)$ arrive en $C$ avec $v_C=4,4\\u{m\\cdot s^{-1}}$. Déterminer l'intensité $f_2$.", 'Piste BC'],
        ['1,5', "Un point $M$ de l'arc est repéré par $\\theta=\\widehat{COM}$. Établir que $v_M=\\sqrt{v_C^2-2gr(1-\\cos\\theta)}$. En déduire $v_D$.", 'Piste CD'],
        ['0,75', "Si l'arc était prolongé jusqu'au quart de cercle ($\\theta=90°$), $(S)$ en atteindrait-il l'extrémité ? Justifier par un calcul."],
        ['1', "En $D$, la vitesse est inclinée de 60° sur l'horizontale. On admet qu'au sommet $S$ de la trajectoire $v_S=v_D\\cos60°$ (air négligé). Calculer l'altitude $z_S$.", 'Vol DE'],
        ['0,5', "Calculer la vitesse $v_E$ de $(S)$ juste avant de toucher la plateforme."],
        ['0,75', "Le choc en $E$ fait perdre à $(S)$ 40 % de son énergie cinétique ; il glisse ensuite et s'arrête en $F$. Calculer $EF$.", 'Piste EF'],
        ['1', "Calculer l'énergie dissipée dans chaque étape du trajet, puis vérifier le résultat à l'aide de $E_m(A)$ et $E_m(F)$."],
      ],
      sol: [
        `$z_A=AB\\sin\\alpha=1,2\\u{m}$ ; $E_m(A)=\\dfrac12mv_A^2+mgAB\\sin\\alpha=1,0+6,0$ ⇒ [[$E_m(A)=7,0\\u{J}$]]`,
        `TEC entre $A$ et $B$ : $\\dfrac12mv_B^2-\\dfrac12mv_A^2=W(\\vec P)+W(\\vec R_N)+W(\\vec f_1)=mgAB\\sin\\alpha+0-f_1AB$#On multiplie par $\\dfrac2m$ : la relation est démontrée.#$v_B=\\sqrt{4,0+2\\times2,4\\times(5,0-1,0)}=\\sqrt{23,2}$ ⇒ [[$v_B=${q(vB, 2, 'm\\cdot s^{-1}')}$]]`,
        `TEC entre $B$ et $C$ : $\\dfrac12m(v_C^2-v_B^2)=-f_2\\,BC$ ⇒ $f_2=\\dfrac{${n(EB, 3)}-${n(EC, 3)}}{1,5}$ ⇒ [[$f_2=${q(f2, 2, 'N')}$]]`,
        `$z_M=r-r\\cos\\theta=r(1-\\cos\\theta)$. L'arc est lisse ($\\vec R\\perp$ piste) : $E_m$ se conserve, $\\dfrac12mv_M^2+mgr(1-\\cos\\theta)=\\dfrac12mv_C^2$, d'où la relation.#En $D$, $\\theta=60°$ : $v_D=\\sqrt{19,36-8,0}$ ⇒ [[$v_D=${q(vD, 2, 'm\\cdot s^{-1}')}$]]`,
        `Il faudrait $E_m\\ge mgr=0,50\\times10\\times0,80=4,0\\u{J}$. Or $E_m(C)=${n(EC, 3)}\\u{J}>4,0\\u{J}$ ⇒ [[oui, il l'atteint]] avec $E_c=0,84\\u{J}$.`,
        `$v_S=${n(vD, 3)}\\times0,50=${n(vS, 3)}\\u{m\\cdot s^{-1}}$. En vol $E_m$ se conserve : $mgz_S=${n(EC, 3)}-\\dfrac12mv_S^2=${n(EC, 3)}-${n(ES, 2)}=${n(EC - ES, 3)}\\u{J}$ ⇒ [[$z_S=${q(zS, 2, 'm')}$]]`,
        `$\\dfrac12mv_E^2=E_m-mgz_E=${n(EC, 3)}-2,5=${n(EE, 3)}\\u{J}$ ⇒ [[$v_E=${q(vE, 2, 'm\\cdot s^{-1}')}$]]`,
        `Après le choc : $E_c=0,60\\times${n(EE, 3)}=${n(EE2, 3)}\\u{J}$. TEC : $0-${n(EE2, 3)}=-f_3\\,EF$ ⇒ [[$EF=${q(d3, 2, 'm')}$]]`,
        `$AB$ : $f_1AB=1,2\\u{J}$ ; $BC$ : $${n(EB - EC, 2)}\\u{J}$ ; $CD$ et vol : 0 ; choc : $${n(.4 * EE, 2)}\\u{J}$ ; $EF$ : $${n(EE2, 2)}\\u{J}$. Total : [[$4,5\\u{J}$]].#$E_m(F)=mgz_E=2,5\\u{J}$ et $E_m(A)-E_m(F)=7,0-2,5=4,5\\u{J}$ : le bilan est **vérifié**.`,
      ] },
    { dom: 'Physique', t: 'Poulie et deux charges', pts: '5', page: 2,
      intro: "Un fil inextensible, de masse négligeable, passe sans glisser sur une poulie de rayon $r=10\\u{cm}$ et de moment d'inertie $J_\\Delta=2,0\\times10^{-3}\\u{kg\\cdot m^2}$. Il porte à ses extrémités $(S_1)$, de masse $m_1=600\\u{g}$, et $(S_2)$, de masse $m_2=400\\u{g}$. On abandonne le système sans vitesse, $(S_1)$ étant à la hauteur $h=1,2\\u{m}$ du sol.",
      fig: figA(), w: 40, side: true,
      qs: [
        ['0,75', "Exprimer la variation d'énergie potentielle du système quand $(S_1)$ descend de $h$."],
        ['1,5', "On néglige les frottements. Montrer que $(S_1)$ touche le sol avec la vitesse $v=\\sqrt{\\dfrac{2(m_1-m_2)gh}{m_1+m_2+J_\\Delta/r^2}}$. Calculer $v$ et la vitesse angulaire ω de la poulie."],
        ['1,25', "En réalité $v'=1,8\\u{m\\cdot s^{-1}}$. Calculer l'énergie dissipée, puis le moment $\\mathcal M_f$, supposé constant, du couple de frottement sur l'axe."],
        ['0,75', "$(S_1)$ étant arrêté au sol, le fil se détend. De quelle hauteur supplémentaire $(S_2)$ monte-t-il ?"],
        ['0,75', "La poulie, désormais libre, n'est soumise qu'au couple de frottement. Combien de tours fait-elle avant de s'arrêter ?"],
      ],
      sol: [
        "$(S_1)$ descend de $h$ et $(S_2)$ monte de $h$ ; l'énergie potentielle de la poulie ne change pas : $\\Delta E_{pp}=-m_1gh+m_2gh$ ⇒ [[$\\Delta E_{pp}=-(m_1-m_2)gh=-2,4\\u{J}$]]",
        `Sans frottement, $\\Delta E_c=-\\Delta E_{pp}$, avec $E_c=\\dfrac12m_1v^2+\\dfrac12m_2v^2+\\dfrac12J_\\Delta\\omega^2$ et $\\omega=\\dfrac vr$ : $\\dfrac12\\left(m_1+m_2+\\dfrac{J_\\Delta}{r^2}\\right)v^2=(m_1-m_2)gh$, d'où la relation.#$v=\\sqrt{\\dfrac{4,8}{1,2}}$ ⇒ [[$v=${q(v, 2, 'm\\cdot s^{-1}')}$]] ; $\\omega=\\dfrac vr$ ⇒ [[$\\omega=20\\u{rad\\cdot s^{-1}}$]]`,
        `$E_c'=\\dfrac12\\times1,2\\times1,8^2=${n(Ecr, 3)}\\u{J}$ ; énergie dissipée : $2,4-${n(Ecr, 3)}$ ⇒ [[$${q(dis, 2, 'J')}$]].#La poulie tourne de $\\Delta\\theta=\\dfrac hr=12\\u{rad}$ ; $\\mathcal M_f\\,\\Delta\\theta=${n(dis, 2)}$ ⇒ [[$\\mathcal M_f=${q(Mf, 2, 'N\\cdot m')}$]] (en valeur absolue).`,
        `$(S_2)$ n'est plus soumis qu'à son poids : $m_2gh'=\\dfrac12m_2v'^2$ ⇒ $h'=\\dfrac{1,8^2}{20}$ ⇒ [[$h'=${n(hs * 100, 2)}\\u{cm}$]]`,
        `$\\omega'=18\\u{rad\\cdot s^{-1}}$. TEC : $0-\\dfrac12J_\\Delta\\omega'^2=-\\mathcal M_f\\,\\theta$ ⇒ $\\theta=\\dfrac{${n(Ep, 3)}}{${n(Mf, 2)}}=${q(tp, 2, 'rad')}$ ⇒ [[environ ${(tp / 2 / Math.PI).toFixed(1).replace('.', ',')} tour]]`,
      ] },
  ],
};
if (require.main === module) console.log({ a, Lc, Cx, m0, s0, coef, sm, xx, EB, vB, f2, vD, zS, vE, d3, v, dis, Mf, hs, tp });
