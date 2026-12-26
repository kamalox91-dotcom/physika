const { n, q, lam: l, sin, cos, acos, plot, world, seq, track, fill, dot, avance, S } = require('./lib');
const g = 10;
const sig = 0.101 / 2, C = sig / ((l.Na + l.Cl) * 1e-3), I = .101 * .03 * 2;
const sB = v => { const u = v / 100; return (u <= .5 ? (l.H * (1 - 2 * u) + l.Cl * (1 - u) + l.Na * u) : (l.OH * (2 * u - 1) + l.Cl * (1 - u) + l.Na * u)) * 10 / 1000; };
const u1 = (l.H + l.Cl - 15) / (2 * l.H + l.Cl - l.Na), u2 = (15 + l.OH - l.Cl) / (2 * l.OH + l.Na - l.Cl);
const m = .2, h = 1.6, r = .5, Tn = m * g * sin(40), Mo = Tn * .05, P = Tn * .4, vC = Math.sqrt(2 * g * h), vD = Math.sqrt(2 * g * (h - 2 * r)), Q = .8, vE = Math.sqrt(2 * 2.4 / m), x = 2.4 / (1 + .2), vE2 = Math.sqrt(2 * (.8 * x) / m), zr = (.8 * x - Q) / (m * g), th = acos(1 - zr / r);
function fig() {
  const w = world(62, 34, 112), AB = h / sin(40), xb = AB * cos(40), xc = xb + .75, xe = xc + 1.6, xf = xe + 2.35 * cos(30), zf = 2.35 * sin(30);
  let s = fill(w, [[0, h], [xb, 0], [xe, 0], [xf, zf]], 120);
  s += track(w, [[0, h], [xb, 0], [xc, 0]]) + track(w, [[xc, 0], [xe, 0], [xf, zf]], { c: S.RED }) + S.C(w.X(xc), w.Y(r), r * w.k, { fill: 'none', stroke: S.INK, w: 2.2 });
  s += S.C(w.X(xc), w.Y(r), 1.4) + S.P(w.X(xc) - 6, w.Y(r) + 2, 'O') + S.A(w.X(xc), w.Y(r), w.X(xc) + r * w.k * cos(150), w.Y(r) - r * w.k * .5, { c: S.GRY, w: .9 }) + S.M(w.X(xc) - 11, w.Y(r) - 11, 'r');
  const M = [xc + r * sin(65), r * (1 - cos(65))]; s += S.L(w.X(xc), w.Y(r), w.X(xc), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' }) + S.L(w.X(xc), w.Y(r), ...w.p(...M), { c: S.GRY, w: .8, dash: '3 2' }) + S.ARC(w.X(xc), w.Y(r), 10, 270, 335) + S.M(w.X(xc) + 9, w.Y(r) + 15, 'θ', { color: S.RED }) + dot(w, ...M, 'M', 8, 2);
  s += dot(w, 0, h, 'A', 1, -10) + dot(w, xb, 0, 'B', 0, 11) + dot(w, xc, 0, 'C', 0, 11) + dot(w, xc, 2 * r, 'D', 0, -5) + dot(w, xe, 0, 'E', 0, 11) + S.P(w.X(xf) + 6, w.Y(zf) - 1, 'F');
  s += S.BLOCK(w.X(.12), w.Y(h - .12 * Math.tan(40 * Math.PI / 180)) , { rot: 40, w: 12, h: 7 });
  s += S.DIMV(w.X(0) - 7, w.Y(h), w.Y(0), 'h', { m: 1, size: 9.5 }) + S.L(w.X(0) - 10, w.Y(0), w.X(xb), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' });
  s += S.ARC(...w.p(xb, 0), 17, 140, 180) + S.V(w.X(xb) - 26, w.Y(0) - 5, '40°', { color: S.RED, size: 7.4 }) + S.ARC(...w.p(xe, 0), 20, 0, 30) + S.V(w.X(xe) + 29, w.Y(0) - 5, '30°', { color: S.RED, size: 7.4 }) + S.L(w.X(xe), w.Y(0), w.X(xf), w.Y(0), { c: S.GRY, w: .8, dash: '3 2' });
  s += S.M(w.X(xc + .8), w.Y(0) - 5, 'f', { color: S.RED }) + S.T(w.X(xe + 1.1) - 5, w.Y(.63) - 7, "f′", { m: 1, size: 9.5, color: S.RED });
  // tambour
  s += S.C(w.X(0) + 24, w.Y(h) - 8 + 2, 0) ;
  return S.SVG(w.X(xf) + 16, 126, s);
}
function figCell() {
  let s = S.PATH('M14,22 V92 Q14,97 19,97 H99 Q104,97 104,92 V22', { w: 1.4 }) + S.R(15, 42, 88, 54, { fill: '#cfe8f7', stroke: 'none', sw: 0, rx: 3 }) + S.L(15, 42, 103, 42, { c: S.BLUE, w: 1 });
  const pl = x => S.PL([[x, 14], [x + 16, 6], [x + 16, 72], [x, 80]], { fill: '#c3c9d3', close: 1, w: 1.1 });
  s += pl(34) + pl(68) + S.DIMV(28, 42, 80, 'h', { m: 1, size: 10 }) + S.DIMH(88, 34, 68, 'L', { m: 1, size: 10, above: false }).replace('y="99.5"', 'y="96"') + S.A(68, 11, 84, 3, { w: 1, both: true }) + S.M(73, 3, 'a', { size: 10 }) + S.L(34, 88, 34, 80, { c: S.GRY, w: .6, dash: '2 2' }) + S.L(68, 88, 68, 80, { c: S.GRY, w: .6, dash: '2 2' });
  s += S.V(116, 55, 'solution (S)', { size: 7.6, anchor: 'start', color: S.BLUE }) + S.V(116, 27, 'plaque', { size: 7.6, anchor: 'start' }) + S.L(114, 24, 84, 28, { c: S.GRY, w: .7 });
  return S.SVG(165, 104, s);
}
function figT() {
  const a = 40, x0 = 24, y0 = 74, Lg = 92, ex = x0 + Lg * cos(a), ey = y0 - Lg * sin(a), nx = -sin(a), ny = -cos(a);
  let s = S.PL([[x0, y0], [ex + 26, ey - 26 * Math.tan(a * Math.PI / 180)], [ex + 26, y0]], { fill: '#eef1f5', close: 1, w: 1.4 });
  const cx = ex + 9 + nx * 10, cy = ey - 7.5 + ny * 10; s += S.C(cx, cy, 8.5, { fill: '#e4ebf7', stroke: S.INK, w: 1.3 }) + S.C(cx, cy, 1.6);
  const bx = x0 + 40 * cos(a), by = y0 - 40 * sin(a); s += S.BLOCK(bx, by, { rot: -a, w: 14, h: 9 }) + S.L(bx + 7 * cos(a) + nx * 4.5, by - 7 * sin(a) + ny * 4.5, cx - 8.5 * cos(a) * 0 + nx * -5.5 - 6 * cos(a), cy + 6 * sin(a) + ny * -5.5, { w: 1.2 });
  s += S.V(cx - 14, cy - 6, 'tambour', { size: 7, anchor: 'end' }) + S.A(cx + 13, cy + 4, cx + 9, cy - 10, { c: S.BLUE }) + S.M(cx + 17, cy - 4, 'ω', { color: S.BLUE });
  return S.SVG(150, 78, s);
}
module.exports = {
  n: 2, titre: 'Cellule à immersion variable · mélanges acide-soude à volume constant · treuil, boucle et va-et-vient (un seul parcours)',
  data: "Conductivités molaires ioniques à 25 °C (en $\\u{mS\\cdot m^2\\cdot mol^{-1}}$) : $\\lambda(\\ce{H3O+})=35,0$ ; $\\lambda(\\ce{HO-})=19,9$ ; $\\lambda(\\ce{Na+})=5,01$ ; $\\lambda(\\ce{Cl-})=7,63$. Masse molaire : $M(\\ce{NaCl})=58,5\\u{g\\cdot mol^{-1}}$.",
  ex: [
    { dom: 'Chimie', t: 'Cellule à profondeur d’immersion variable', pts: '3,5', page: 1,
      intro: "Deux plaques métalliques verticales et parallèles, de largeur $a=2,0\\u{cm}$, distantes de $L=1,0\\u{cm}$, plongent d'une profondeur $h$ dans une solution $(S)$ de chlorure de sodium à 25 °C. On fait varier $h$ et on mesure la conductance $G$ de la portion de solution comprise entre les plaques. On obtient le graphe suivant.",
      figs: [{ svg: figCell(), w: 46 }, { svg: plot({ W: 270, H: 112, x: [0, 5, 1], y: [0, 6, 2], xl: 'h (cm)', yl: 'G (mS)', sub: 5, curves: [{ pts: [[0, 0], [5, 5.05]], marks: [1, 2, 3, 4, 5].map(v => [v, 1.01 * v]) }] }), w: 90 }],
      qs: [
        ['0,5', "Quels sont les porteurs de charge dans $(S)$ ? Préciser le sens de leur déplacement par rapport au sens du courant."],
        ['0,5', "Exprimer la constante $k$ de la cellule en fonction de $a$, $h$ et $L$. Justifier l'allure du graphe."],
        ['0,75', "Pour $h=5,0\\u{cm}$, on lit $G=5,05\\u{mS}$. Déterminer le coefficient directeur de la droite, puis montrer que la conductivité de $(S)$ est $\\sigma\\approx5,05\\times10^{-2}\\u{S\\cdot m^{-1}}$."],
        ['0,75', "Calculer la concentration $C$ de $(S)$, puis la masse de NaCl dissoute dans $250\\u{mL}$ de $(S)$."],
        ['0,5', "On fixe $h=3,0\\u{cm}$ et on applique entre les plaques une tension efficace $U=2,0\\u{V}$. Calculer l'intensité efficace $I$ du courant."],
        ['0,5', "On dilue $(S)$ deux fois, on triple la profondeur $h$ et on double la distance $L$. Par quel facteur la conductance est-elle multipliée ?"],
      ],
      sol: [
        "Ce sont les ions $\\ce{Na+}$ et $\\ce{Cl-}$. Les cations $\\ce{Na+}$ se déplacent **dans le sens du courant**, les anions $\\ce{Cl-}$ **en sens inverse**.",
        "La surface immergée est $S=a\\,h$, donc [[$k=\\dfrac{S}{L}=\\dfrac{a\\,h}{L}$]]. $G=k\\sigma=\\dfrac{a\\sigma}{L}\\,h$ : $G$ est proportionnelle à $h$, d'où une droite qui passe par l'origine.",
        "Pente : $\\dfrac{5,05\\times10^{-3}}{5,0\\times10^{-2}}=0,101\\u{S\\cdot m^{-1}}=\\dfrac{a\\sigma}{L}$ ⇒ $\\sigma=0,101\\times\\dfrac{1,0}{2,0}$ ⇒ [[$\\sigma=5,05\\times10^{-2}\\u{S\\cdot m^{-1}}$]]",
        `$\\sigma=(\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}})\\,C$ ⇒ $C=\\dfrac{5,05\\times10^{-2}}{12,64\\times10^{-3}}=4,0\\u{mol\\cdot m^{-3}}$ ⇒ [[$C=4,0\\times10^{-3}\\u{mol\\cdot L^{-1}}$]].#$m=CVM=4,0\\times10^{-3}\\times0,250\\times58,5$ ⇒ [[$m\\approx${n(C * 1e-3 * .25 * 58500, 2)}\\u{mg}$]]`,
        `$G=0,101\\times3,0\\times10^{-2}=3,03\\times10^{-3}\\u{S}$ ; $I=GU$ ⇒ [[$I=${n(I * 1000, 2)}\\u{mA}$]]`,
        "$G=(\\lambda_{\\ce{Na+}}+\\lambda_{\\ce{Cl-}})\\,C\\,\\dfrac{ah}{L}$ ⇒ facteur $\\dfrac12\\times3\\times\\dfrac12$ ⇒ [[$0,75$]]",
      ] },
    { dom: 'Chimie', t: 'Mélanges à volume total constant', pts: '3,5', page: 1,
      intro: "On mélange un volume $V_A$ d'acide chlorhydrique $(\\ce{H3O+}+\\ce{Cl-})$ et un volume $V_B$ de soude $(\\ce{Na+}+\\ce{HO-})$, de même concentration $C=1,0\\times10^{-2}\\u{mol\\cdot L^{-1}}$, tels que $V_A+V_B=V=100\\u{mL}$. L'équation de la réaction est $\\ce{H3O+_{(aq)} + HO-_{(aq)} -> 2H2O_{(l)}}$. On recommence avec plusieurs valeurs de $V_B$ et on trace la conductivité du mélange après réaction.",
      fig: plot({ W: 270, H: 112, x: [0, 100, 20], y: [0, .5, .1], yd: 1, xl: 'V_B (mL)', yl: 'σ (S·m⁻¹)', curves: [{ pts: [0, 50, 100].map(v => [v, sB(v)]), marks: [0, 20, 40, 50, 60, 80, 100].map(v => [v, sB(v)]) }] }), w: 92,
      qs: [
        ['0,75', "Dresser le tableau d'avancement en fonction de $C$, $V_A$, $V_B$ et $x$."],
        ['0,5', "Déterminer $x_{max}$ et le réactif limitant si $V_B<50\\u{mL}$, puis si $V_B>50\\u{mL}$."],
        ['1', "Montrer que, pour $V_B\\le50\\u{mL}$ : $\\sigma=C\\left[\\lambda_{\\ce{H3O+}}+\\lambda_{\\ce{Cl-}}+(\\lambda_{\\ce{Na+}}-\\lambda_{\\ce{Cl-}}-2\\lambda_{\\ce{H3O+}})\\dfrac{V_B}{V}\\right]$."],
        ['0,5', "Expliquer, à partir des ions présents, pourquoi σ diminue puis augmente."],
        ['0,75', "Calculer la valeur minimale de σ. Un mélange a une conductivité $0,15\\u{S\\cdot m^{-1}}$ : quelles sont les deux valeurs possibles de $V_B$ ? Quel ion permet de les distinguer ?"],
      ],
      sol: [
        '§' + avance(['\\ce{H3O+}', '\\ce{HO-}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$CV_A$', '$CV_B$', 'excès'], ['En cours', '$x$', '$CV_A-x$', '$CV_B-x$', 'excès'], ['État final', '$x_{max}$', '$CV_A-x_{max}$', '$CV_B-x_{max}$', 'excès']]),
        "Si $\\ce{H3O+}$ est limitant : $x_{max1}=CV_A$ ; si $\\ce{HO-}$ est limitant : $x_{max2}=CV_B$. On garde la plus petite valeur.#$V_B<50\\u{mL}$ ⇒ $V_B<V_A$ ⇒ [[$x_{max}=CV_B$]], $\\ce{HO-}$ limitant. $V_B>50\\u{mL}$ ⇒ [[$x_{max}=CV_A$]], $\\ce{H3O+}$ limitant.",
        "$[\\ce{H3O+}]=\\dfrac{CV_A-CV_B}{V}=C\\left(1-\\dfrac{2V_B}{V}\\right)$ ; $[\\ce{Cl-}]=\\dfrac{CV_A}{V}=C\\left(1-\\dfrac{V_B}{V}\\right)$ ; $[\\ce{Na+}]=C\\dfrac{V_B}{V}$ ; $\\ce{HO-}$ a disparu.#$\\sigma=\\lambda_{\\ce{H3O+}}[\\ce{H3O+}]+\\lambda_{\\ce{Cl-}}[\\ce{Cl-}]+\\lambda_{\\ce{Na+}}[\\ce{Na+}]$ : on factorise par $C$ et on regroupe les termes en $\\dfrac{V_B}{V}$, d'où la relation.",
        "$V_B<50\\u{mL}$ : les ions $\\ce{H3O+}$, très conducteurs, disparaissent et sont remplacés par $\\ce{Na+}$, peu conducteur : σ **diminue**. $V_B>50\\u{mL}$ : la soude est en excès, $[\\ce{HO-}]$ (ion très conducteur) croît : σ **augmente**.",
        `Minimum pour $V_B=50\\u{mL}$ : seuls restent $\\ce{Na+}$ et $\\ce{Cl-}$ à $\\dfrac C2=5,0\\u{mol\\cdot m^{-3}}$ ; $\\sigma_{min}=12,64\\times10^{-3}\\times5,0$ ⇒ [[$\\sigma_{min}=${q(sB(50), 2, 'S\\cdot m^{-1}')}$]].#Lecture pour $\\sigma=0,15$ : [[$V_B\\approx${n(u1 * 100, 2)}\\u{mL}$ ou $V_B\\approx${n(u2 * 100, 2)}\\u{mL}$]]. Le premier mélange contient $\\ce{H3O+}$ (acide), le second $\\ce{HO-}$ (basique) : un papier pH suffit pour les distinguer.`,
      ] },
    { dom: 'Physique', t: 'Du treuil à la boucle : un parcours aller-retour', pts: '13', page: 2,
      intro: "Un solide $(S)$, assimilé à un point matériel de masse $m=200\\u{g}$, évolue dans un plan vertical sur une piste formée de : un plan incliné lisse $AB$ faisant 40° avec l'horizontale ; un plan horizontal lisse $BC$ ; une boucle circulaire lisse, de centre $O$ et de rayon $r=0,50\\u{m}$, parcourue une fois à partir de $C$ ; une partie horizontale rugueuse $CE=1,6\\u{m}$ (frottement $f=0,50\\u{N}$) ; un plan $EF$ incliné de $\\beta=30°$, assez long et rugueux (frottement $f'=0,20\\u{N}$). Le point $A$ est à la hauteur $h=1,6\\u{m}$ au-dessus de $BC$, pris comme état de référence de $E_{pp}$. $g=10\\u{N\\cdot kg^{-1}}$.",
      fig: fig(), w: 168,
      qs: [
        ['1', "Un moteur fait monter $(S)$ de $B$ à $A$ à la vitesse constante $V=0,40\\u{m\\cdot s^{-1}}$, à l'aide d'un câble parallèle au plan qui s'enroule sur un tambour de rayon $R=5,0\\u{cm}$. En appliquant le théorème de l'énergie cinétique, montrer que la tension du câble est $T=mg\\sin40°$. Calculer $T$.", 'Partie I : montée de B à A par un treuil', { svg: figT(), w: 52 }],
        ['1,25', "Le tambour tourne à vitesse constante, sans frottement. Calculer sa vitesse angulaire ω, le moment $\\mathcal M$ du couple moteur et la puissance $\\mathcal P$ de ce couple."],
        ['1', "Le câble est détaché : $(S)$ part de $A$ sans vitesse initiale. Exprimer $v_C$ en fonction de $g$ et $h$, puis la calculer.", 'Partie II : descente et boucle'],
        ['1,25', "Un point $M$ de la boucle est repéré par $\\theta=\\widehat{COM}$. Montrer que $v_M^2=2g\\,[\\,h-r(1-\\cos\\theta)\\,]$."],
        ['1,25', "On admet que $(S)$ reste en contact avec la piste au sommet $D$ si $v_D^2\\ge g\\,r$. Montrer que la hauteur minimale de départ est $h_{min}=\\dfrac52\\,r$."],
        ['0,75', "Vérifier que $(S)$ franchit la boucle et calculer $v_D$."],
        ['1', "Calculer l'énergie dissipée sur $CE$, puis la vitesse $v_E$.", 'Partie III : piste CE et montée sur EF'],
        ['1,25', "$(S)$ monte sur $EF$ et s'arrête en $I$. Montrer que $EI=\\dfrac{E_c(E)}{mg\\sin\\beta+f'}$ et calculer $EI$."],
        ['1,25', "Montrer que $(S)$ ne peut pas rester immobile en $I$. Calculer sa vitesse quand il repasse en $E$."],
        ['1,5', "Montrer que $(S)$ repasse en $C$ mais ne peut plus faire le tour de la boucle. Calculer l'angle $\\theta_m$ de la position la plus haute qu'il y atteint.", 'Partie IV : le retour'],
        ['1,5', "Montrer que $(S)$ s'arrête définitivement en $E$. Calculer l'énergie totale dissipée depuis le départ de $A$ et la comparer à $E_m(A)$."],
      ],
      sol: [
        `Vitesse constante : $\\Delta E_c=0=W(\\vec P)+W(\\vec R_N)+W(\\vec T)=-mgBA\\sin40°+0+T\\,BA$ ⇒ $T=mg\\sin40°$ ⇒ [[$T=${q(Tn, 2, 'N')}$]]`,
        `$\\omega=\\dfrac VR=\\dfrac{0,40}{0,050}$ ⇒ [[$\\omega=8,0\\u{rad\\cdot s^{-1}}$]]. Rotation uniforme : la somme des moments est nulle, $\\mathcal M=T\\,R$ ⇒ [[$\\mathcal M=${q(Mo, 2, 'N\\cdot m')}$]] ; $\\mathcal P=\\mathcal M\\,\\omega$ ⇒ [[$\\mathcal P=${q(P, 2, 'W')}$]]`,
        `$AB$ et $BC$ sont lisses : $E_m(C)=E_m(A)$ ⇒ $\\dfrac12mv_C^2=mgh$ ⇒ [[$v_C=\\sqrt{2gh}=${q(vC, 2, 'm\\cdot s^{-1}')}$]]`,
        "$z_M=r(1-\\cos\\theta)$. La réaction est normale à la piste, donc $E_m$ se conserve : $\\dfrac12mv_M^2+mgr(1-\\cos\\theta)=mgh$ ⇒ $v_M^2=2g[h-r(1-\\cos\\theta)]$.",
        "En $D$, $\\theta=180°$ : $v_D^2=2g(h-2r)$. Condition : $2g(h-2r)\\ge gr$ ⇒ $h\\ge2r+\\dfrac r2$ ⇒ [[$h_{min}=\\dfrac52r=1,25\\u{m}$]]",
        `$h=1,6\\u{m}>1,25\\u{m}$ : la boucle est **franchie**. $v_D=\\sqrt{2\\times10\\times(1,6-1,0)}$ ⇒ [[$v_D=${q(vD, 2, 'm\\cdot s^{-1}')}$]]`,
        `$Q_{CE}=f\\,CE=0,50\\times1,6$ ⇒ [[$Q_{CE}=0,80\\u{J}$]]. $E_c(E)=mgh-Q_{CE}=3,2-0,80=2,4\\u{J}$ ⇒ [[$v_E=${q(vE, 2, 'm\\cdot s^{-1}')}$]]`,
        `TEC entre $E$ et $I$ : $0-E_c(E)=-mgEI\\sin\\beta-f'EI$, d'où la relation. $EI=\\dfrac{2,4}{1,0+0,20}$ ⇒ [[$EI=${q(x, 2, 'm')}$]]`,
        `$mg\\sin\\beta=1,0\\u{N}>f'=0,20\\u{N}$ : $(S)$ redescend. TEC de $I$ à $E$ : $\\dfrac12mv_E'^2=(mg\\sin\\beta-f')EI=0,80\\times2,0=1,6\\u{J}$ ⇒ [[$v_E'=${q(vE2, 2, 'm\\cdot s^{-1}')}$]]`,
        `$E_c(C)=1,6-0,80=0,80\\u{J}>0$ : il repasse en $C$. Pour franchir $D$ il faudrait au moins $mg\\,h_{min}=2,5\\u{J}$ : **impossible**.#$mgr(1-\\cos\\theta_m)=0,80$ ⇒ $\\cos\\theta_m=1-\\dfrac{0,80}{1,0}=0,20$ ⇒ [[$\\theta_m\\approx${n(th, 2)}°$]] (hauteur $0,40\\u{m}<r$ : il redescend en restant sur la piste).`,
        `Il revient en $C$ avec $0,80\\u{J}$ et perd $f\\,CE=0,80\\u{J}$ jusqu'en $E$ : $E_c(E)=0$, il **s'arrête en $E$**.#Pertes : $3\\times0,80+2\\times f'EI=2,4+0,80$ ⇒ [[$Q=3,2\\u{J}=E_m(A)$]] : toute l'énergie mécanique initiale est dissipée.`,
      ] },
  ],
};
if (require.main === module) console.log({ C, I, u1, u2, Tn, Mo, P, vC, vD, vE, x, vE2, zr, th });
