const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, S, box, dash, ang, fiole, flacon } = require('./se2');
const fv = v => 8 + 7.03125e-4 * v * v;
const gC = plot({ W: 270, H: 112, l: 32, x: [0, .1, .02], y: [0, .2, .05], xd: 2, yd: 2, xl: 'C (mol·L⁻¹)', yl: '[ion] (mol·L⁻¹)', sub: 5, curves: [{ pts: [[0, 0], [.1, .2]], lab: [.066, .152, '(1)'] }, { pts: [[0, 0], [.1, .1]], c: S.GRN, lab: [.082, .052, '(2)'] }] });
const gF = plot({ W: 240, H: 126, l: 28, x: [0, 320, 40], y: [0, 100, 20], xl: 'v (km/h)', yl: 'f (kN)', sub: 4, curves: [{ pts: seq(0, 320, 60).map(v => [v, fv(v)]) }] });
const gP = plot({ W: 230, H: 126, l: 30, x: [0, 10, 2], y: [0, 200, 40], xl: 'ω (rad·s⁻¹)', yl: 'P (W)', sub: 4, curves: [{ pts: [[0, 0], [10, 100]], lab: [8, 52, '(1)'] }, { pts: [[0, 0], [10, 200]], c: S.GRN, lab: [6.6, 156, '(2)'] }] });
function figT() {
  let s = S.G(2, 178, 58) + S.L(2, 8, 178, 8, { w: 1 }) + S.PATH('M12,54 Q12,48 20,42 L44,29 Q50,26 58,26 H96 V54 Z', { fill: '#eef1f5', w: 1.3 }) + S.R(99, 26, 66, 28, { fill: '#eef1f5', rx: 1 }) + S.PATH('M12,54 Q12,49 18,45 H165 V50 H96', { w: 0, c: 'none', fill: '#2d8a57' }) + S.PATH('M24,40 L40,31 H46 V38 H26 Z', { fill: '#4b5563', w: .8 });
  for (let i = 0; i < 4; i++) s += S.R(52 + i * 10.5, 31, 7, 7, { fill: '#9ccaf0', rx: 1, sw: .7 }); for (let i = 0; i < 5; i++) s += S.R(104 + i * 12, 31, 8, 7, { fill: '#9ccaf0', rx: 1, sw: .7 });
  for (const x of [28, 38, 78, 88, 106, 116, 148, 158]) s += S.C(x, 55, 2.8, { fill: '#374151' });
  s += S.PL([[74, 26], [84, 17], [76, 8.4]], { w: 1.2 }) + S.A(12, 68, 42, 68, { c: S.RED }).replace(/x1="12" (y1="68") x2="42"/, 'x1="12" $1 x2="42"') + S.M(48, 71, 'f', { color: S.RED }) + S.A(140, 68, 110, 68, { c: S.BLUE }) + S.M(146, 71, 'F', { color: S.BLUE }) + S.V(77, 80, '← sens du mouvement', { size: 7 });
  return S.SVG(182, 84, s);
}
function figV() {
  let s = S.C(44, 44, 38, { fill: 'none', stroke: S.GRY, w: 1 }).replace('<circle', '<circle stroke-dasharray="4 3"') + S.C(44, 44, 20, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(44, 44, 2.4) + S.L(44, 44, 44 + 38 * cos(35), 44 - 38 * sin(35), { w: 3.4 }) + S.L(44, 44, 44 - 38 * cos(35), 44 + 38 * sin(35), { w: 3.4 });
  const M = [44 + 38 * cos(35), 44 - 38 * sin(35)]; s += S.R(M[0] - 7, M[1] - 2.5, 14, 5, { fill: '#4b5563', rot: 55 }) + S.A(M[0], M[1], M[0] + 26 * sin(35), M[1] + 26 * cos(35), { c: S.BLUE }) + S.M(M[0] + 22, M[1] + 16, 'F', { color: S.BLUE }) + S.M(17, 50, 'R') + S.V(44, 96, 'pédalier, R = 17 cm', { size: 7.4 });
  return S.SVG(112, 100, s);
}
module.exports = { meta, n: 5, titre: 'Concentrations des ions en fonction de C (graphe) · acide sulfurique de batterie · train à grande vitesse : f = f(v) · vélo d’appartement : P = f(ω)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; O 16,0 ; Na 23,0 ; S 32,0. Masse volumique de l'eau : $1000\u{g\cdot L^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Deux droites pour un sel', pts: '3,5', page: 1,
      intro: r`On prépare des solutions de sulfate de sodium $\ce{Na2SO4}$ de différentes concentrations $C$ en soluté apporté. Le graphe donne les concentrations effectives des deux ions en fonction de $C$.`,
      fig: gC, w: 86,
      qs: [['0,5', "Écrire l'équation de la dissolution du sulfate de sodium."], ['0,75', "Associer chaque droite à un ion, en justifiant à l'aide des coefficients directeurs."], ['0,75', r`Une solution $(S)$ contient $[\ce{Na+}]=0,12\u{mol\cdot L^{-1}}$. Lire sa concentration $C$ et $[\ce{SO4^2-}]$. Vérifier l'électroneutralité.`],
        ['0,5', r`Calculer la masse de sulfate de sodium dissoute dans $250\u{mL}$ de $(S)$.`], ['1', r`On remplace ce sel par le phosphate de sodium $\ce{Na3PO4}$. Quels seraient les coefficients directeurs des droites de $\ce{Na+}$ et de $\ce{PO4^3-}$ ? Calculer leurs concentrations pour $C=0,050\u{mol\cdot L^{-1}}$.`]],
      sol: [r`[[$\ce{Na2SO4_{(s)} -> 2Na+_{(aq)} + SO4^2-_{(aq)}}$]]`, r`D'après l'équation, $[\ce{Na+}]=2C$ et $[\ce{SO4^2-}]=C$. Droite (1) : coefficient $\dfrac{0,20}{0,10}=2$, c'est $\ce{Na+}$ ; droite (2) : coefficient $1$, c'est $\ce{SO4^2-}$.`,
        r`On lit [[$C=0,060\u{mol\cdot L^{-1}}$]] et [[$[\ce{SO4^2-}]=0,060\u{mol\cdot L^{-1}}$]]. $2\times0,060=0,12=[\ce{Na+}]$ : **vérifié**.`, r`$M=2\times23,0+96,0=142\u{g\cdot mol^{-1}}$ ; $m=0,060\times0,250\times142$ ⇒ [[$m\approx2,1\u{g}$]]`,
        r`$\ce{Na3PO4_{(s)} -> 3Na+_{(aq)} + PO4^3-_{(aq)}}$ : coefficients [[3]] et [[1]]. $[\ce{Na+}]=3\times0,050=$ [[$0,15\u{mol\cdot L^{-1}}$]] ; $[\ce{PO4^3-}]=$ [[$0,050\u{mol\cdot L^{-1}}$]]`] },
    { t: "L'acide des batteries", pts: '3,5', page: 1,
      intro: r`L'acide sulfurique commercial $(S_0)$ porte l'étiquette : $\ce{H2SO4}$ ; pourcentage massique 98 % ; densité $d=1,84$. On le dilue pour remplir une batterie de voiture. L'équation de sa réaction avec l'eau est : $\ce{H2SO4_{(l)} + 2H2O_{(l)} -> 2H3O+_{(aq)} + SO4^2-_{(aq)}}$.`,
      qs: [['1', r`Calculer la masse de $1,0\u{L}$ de $(S_0)$, la masse de $\ce{H2SO4}$ qu'il contient et montrer que $C_0=18,4\u{mol\cdot L^{-1}}$.`], ['0,75', r`On veut $1,0\u{L}$ de solution $(S_1)$ à $C_1=0,46\u{mol\cdot L^{-1}}$. Calculer le volume $V_0$ à prélever.`], ['0,75', "Décrire le protocole. Pourquoi faut-il verser l'acide dans l'eau, et jamais l'inverse ?"], ['0,5', r`Calculer $[\ce{H3O+}]$ et $[\ce{SO4^2-}]$ dans $(S_1)$.`],
        ['0,5', r`On mélange $100\u{mL}$ de $(S_1)$ et $100\u{mL}$ de sulfate de sodium à $0,10\u{mol\cdot L^{-1}}$. Calculer $[\ce{SO4^2-}]$.`]],
      sol: [r`$m=1,84\times1000$ ⇒ [[$1840\u{g}$]] ; $0,98\times1840$ ⇒ [[$1803\u{g}$]] de $\ce{H2SO4}$ ; $M=98,0\u{g\cdot mol^{-1}}$ ; $C_0=\dfrac{1803}{98,0}$ ⇒ [[$C_0=18,4\u{mol\cdot L^{-1}}$]]`, r`$V_0=\dfrac{C_1V_1}{C_0}=\dfrac{0,46\times1000}{18,4}$ ⇒ [[$V_0=25\u{mL}$]]`,
        r`Avec gants et lunettes, prélever $25\u{mL}$ à la pipette jaugée (propipette) ; verser lentement dans une fiole de $1,0\u{L}$ contenant déjà de l'eau distillée ; agiter, laisser refroidir, compléter au trait, homogénéiser. La dissolution dégage beaucoup de chaleur : un peu d'eau versée dans l'acide **bouillirait et provoquerait des projections**.`,
        r`$[\ce{H3O+}]=2C_1=$ [[$0,92\u{mol\cdot L^{-1}}$]] ; $[\ce{SO4^2-}]=C_1=$ [[$0,46\u{mol\cdot L^{-1}}$]]`, r`$[\ce{SO4^2-}]=\dfrac{0,46\times100+0,10\times100}{200}$ ⇒ [[$0,28\u{mol\cdot L^{-1}}$]]`] },
    { t: 'Le train à grande vitesse', pts: '7,5', page: 2,
      intro: r`Un train à grande vitesse, de masse $M=400\u{t}$, roule à vitesse constante sur une voie rectiligne. Les forces de frottement (air et rails) équivalent à une force unique $\vec f$, opposée au mouvement. Le graphe donne $f$ en fonction de la vitesse $v$ (données simplifiées).`,
      figs: [{ svg: figT(), w: 74 }, { svg: gF, w: 90 }],
      qs: [['1', r`Sur une voie horizontale, montrer que la force motrice $F$ est égale à $f$. Lire $F$ pour $160\u{km\cdot h^{-1}}$ et $320\u{km\cdot h^{-1}}$.`, 'Voie horizontale'], ['1,25', r`Calculer la puissance de $\vec F$ pour ces deux vitesses.`], ['1', "Quand la vitesse double, par combien la puissance est-elle multipliée ? Expliquer."],
        ['1,25', r`Calculer la durée et le travail de $\vec F$ sur un trajet de $10\u{km}$, pour chacune des deux vitesses. Conclure.`], ['1', r`Le rendement des moteurs est 85 %. Calculer la puissance électrique absorbée à $320\u{km\cdot h^{-1}}$.`],
        ['1,25', r`Le train monte à $160\u{km\cdot h^{-1}}$ une rampe qui s'élève de $10\u{m}$ par kilomètre parcouru. Calculer la force motrice et sa puissance.`, 'Voie en pente'], ['0,75', r`Calculer le travail du poids sur $2,0\u{km}$ de cette rampe.`]],
      sol: [r`Mouvement rectiligne uniforme : la somme des forces est nulle, donc $F=f$. On lit [[$26\u{kN}$]] à $160\u{km\cdot h^{-1}}$ et [[$80\u{kN}$]] à $320\u{km\cdot h^{-1}}$.`, r`$160\u{km\cdot h^{-1}}=44,4\u{m\cdot s^{-1}}$ : $\mathcal P=26\times44,4$ ⇒ [[$\mathcal P\approx1,16\u{MW}$]] ; $320\u{km\cdot h^{-1}}=88,9\u{m\cdot s^{-1}}$ : $\mathcal P=80\times88,9$ ⇒ [[$\mathcal P\approx7,1\u{MW}$]]`,
        r`$\dfrac{7,11}{1,16}$ ⇒ [[environ 6 fois]]. $\mathcal P=Fv$ : la vitesse double **et** la force motrice est multipliée par 3 environ.`,
        r`$\Delta t=\dfrac dv$ : [[$225\u{s}$]] et [[$112\u{s}$]] ; $W=F\,d$ : [[$2,6\times10^8\u{J}$]] et [[$8,0\times10^8\u{J}$]]. On gagne la moitié du temps, mais on dépense **3 fois plus d'énergie**.`, r`$\mathcal P_{el}=\dfrac{7,11}{0,85}$ ⇒ [[$\mathcal P_{el}\approx8,4\u{MW}$]]`,
        r`$\sin\alpha=\dfrac{10}{1000}=0,010$ ; $F=Mg\sin\alpha+f=40+26$ ⇒ [[$F=66\u{kN}$]].#$\mathcal P=66\times44,4$ ⇒ [[$\mathcal P\approx2,9\u{MW}$]]`, r`Le train s'élève de $20\u{m}$ : $W(\vec P)=-4,0\times10^6\times20$ ⇒ [[$-8,0\times10^7\u{J}$]]`] },
    { t: "Le vélo d'appartement", pts: '5,5', page: 2,
      intro: r`Sur un vélo d'appartement, un frein exerce sur le pédalier un couple résistant de moment constant, réglable sur deux niveaux. On pédale à vitesse constante. Le graphe donne la puissance $\mathcal P$ du couple exercé par le sportif en fonction de la vitesse angulaire ω, pour les niveaux (1) et (2).`,
      figs: [{ svg: figV(), w: 42 }, { svg: gP, w: 82 }],
      qs: [['1', r`Justifier que les courbes sont des droites passant par l'origine. Que représente leur coefficient directeur ?`], ['1', r`Déterminer les moments $\mathcal M_1$ et $\mathcal M_2$.`], ['1', r`On pédale à $60\u{tr\cdot min^{-1}}$ au niveau (2). Calculer ω et la puissance ; vérifier sur le graphe.`],
        ['1,25', r`Une seule jambe appuie à la fois, avec une force $\vec F$ constante, perpendiculaire à la manivelle. Calculer $F$, puis son travail pendant un tour.`], ['1,25', r`Calculer l'énergie fournie en 20 minutes. Les muscles ont un rendement de 25 % : quelle masse de chocolat ($22\u{kJ}$ par gramme) apporte l'énergie dépensée ?`]],
      sol: [r`$\mathcal P=\mathcal M\omega$ avec $\mathcal M$ constant : $\mathcal P$ est proportionnelle à ω. Le coefficient directeur est le **moment du couple**.`, r`$\mathcal M_1=\dfrac{100}{10}$ ⇒ [[$10\u{N\cdot m}$]] ; $\mathcal M_2=\dfrac{200}{10}$ ⇒ [[$20\u{N\cdot m}$]]`,
        r`$\omega=\dfrac{2\pi\times60}{60}$ ⇒ [[$\omega\approx6,3\u{rad\cdot s^{-1}}$]] ; $\mathcal P=20\times6,28$ ⇒ [[$\mathcal P\approx126\u{W}$]], valeur lue sur la droite (2).`, r`$\mathcal M_2=FR$ ⇒ $F=\dfrac{20}{0,17}$ ⇒ [[$F\approx1,2\times10^2\u{N}$]] ; $W=\mathcal M_2\times2\pi$ ⇒ [[$W\approx126\u{J}$]]`,
        r`$E=126\times1200$ ⇒ [[$E\approx1,5\times10^5\u{J}$]]. Énergie dépensée : $\dfrac{151}{0,25}=603\u{kJ}$ ⇒ $m=\dfrac{603}{22}$ ⇒ [[$m\approx27\u{g}$]]`] },
  ] };
if (require.main === module) console.log(fv(160), fv(320));
