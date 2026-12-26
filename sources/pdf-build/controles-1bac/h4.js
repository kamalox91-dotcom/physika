const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, S, box, dash, ang, fiole, flacon } = require('./se2');
const F1 = 60 / cos(25), L = 6 / sin(60), ms = 1000 * sin(60), T = ms + 40, W = T * L, P = T * .3, t = L / .3, m2 = 200 * sin(60), T2 = m2 - 40;
function figM() {
  const at = (x, y, l, c, col) => S.C(x, y, 13, { fill: col, stroke: S.INK, w: 1.2 }) + S.T(x, y + 3.5, l, { bold: 1, size: 9.5 });
  let s = at(66, 32, 'Cl', 0, '#d9f2d0') + at(38, 32, 'H', 0, '#ffffff') + S.V(24, 14, '?', { size: 11, color: S.RED }) + S.V(82, 14, '?', { size: 11, color: S.RED }) + S.V(52, 60, 'molécule HCl', { size: 7.4 });
  const O = [160, 26], h1 = [142, 42], h2 = [178, 42]; s += at(...h1, 'H', 0, '#fff') + at(...h2, 'H', 0, '#fff') + at(...O, 'O', 0, '#fbd5d0') + S.V(160, 8, '?', { size: 11, color: S.RED }) + S.V(126, 60, '?', { size: 11, color: S.RED }) + S.V(194, 60, '?', { size: 11, color: S.RED }) + S.V(160, 68, 'molécule d’eau', { size: 7.4 });
  return S.SVG(210, 72, s);
}
function fig() {
  const gy = 128; let s = S.G(2, 300, gy) + S.R(232, 20, 66, gy - 20, { fill: '#f3ead9', rx: 0 });
  for (const y of [32, 62, 92]) s += S.R(268, y, 18, 18, { fill: '#cfe3fb', rx: 1 });
  s += S.R(231, 40, 5, 20, { fill: '#cfe3fb', rx: 0 }) + S.L(222, 60, 238, 60, { w: 2.2 });
  const a = 60, B = [232 - 68 / tan(a), gy], p = d => [B[0] + d * cos(a), gy - d * sin(a)], E = p(78.5);
  s += S.L(...B, ...E, { w: 2.6, c: S.GRY }) + S.L(B[0] - 7, gy, E[0] - 7, E[1], { w: 1.1, c: S.GRY });
  const m = p(30); s += `<g transform="translate(${m[0]} ${m[1]}) rotate(${-a})">` + S.R(-13, -4, 26, 3.4, { fill: '#6b7280', rx: 1 }) + S.R(-11, -21, 22, 17, { fill: '#fff' }) + S.L(-2, -21, -2, -4, { w: .8 }) + S.A(13, -9, 36, -9, { c: S.BLUE }) + '</g>' + S.M(m[0] - 2, m[1] - 34, 'T', { color: S.BLUE });
  s += S.C(E[0], E[1], 5, { fill: '#e4ebf7', stroke: S.INK, w: 1.2 }) + S.V(E[0] - 22, E[1] - 13, 'tambour', { size: 7, anchor: 'end' }) + S.ARC(...B, 17, 0, 60) + S.V(B[0] + 25, gy - 9, '60°', { size: 7.4, color: S.RED });
  s += S.R(40, gy - 7, 34, 3.4, { fill: '#6b7280', rx: 1 }) + S.C(46, gy - 2.5, 2.6) + S.C(68, gy - 2.5, 2.6) + S.R(44, gy - 41, 22, 34, { fill: '#fff' }) + S.L(44, gy - 28, 66, gy - 28, { w: .8 }) + S.A(16, gy - 40, 42, gy - 27.9, { c: S.BLUE }) + S.M(18, gy - 45, 'F', { color: S.BLUE }) + dash(18, gy - 27.9, 42, gy - 27.9) + S.V(12, gy - 25, '25°', { size: 7.4, color: S.RED });
  s += S.P(55, gy + 12, 'A') + S.P(B[0], gy + 12, 'B') + S.P(219, 56, 'C') + S.DIMH(gy + 22, 55, B[0], '10 m', { above: false, size: 7.4 }) + S.DIMV(306, 60, gy, '6,0 m', { side: 'right', size: 7.4 }) + dash(238, 60, 308, 60);
  return S.SVG(334, gy + 34, s);
}
const figP = S.SVG(120, 90, S.G(20, 90, 6) + S.L(52, 6, 52, 24) + S.C(52, 24, 13, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(52, 24, 1.7) + S.L(39, 24, 39, 60) + S.R(29, 60, 20, 22, { fill: '#fde7c4' }) + S.V(39, 74, '80 kg', { size: 6.4 }) + S.A(65, 24, 65, 60, { c: S.BLUE }) + S.M(76, 52, 'F ′', { color: S.BLUE }) + S.A(52, 24, 61, 14.8, { c: S.GRY, w: 1 }) + S.M(61, 27, 'r', { size: 8 }));
const gW = plot({ W: 250, H: 104, l: 36, x: [0, 7, 1], y: [-6, 0, 1], xl: 'ℓ (m)', yl: 'W(P) (kJ)', sub: 4, curves: [{ pts: [[0, 0], [6.93, -6]], marks: [[6.93, -6]] }] });
module.exports = { meta, n: 4, titre: 'Engrais (deux nitrates) · chlorure d’hydrogène : polarité et dissolution d’un gaz · le déménagement : chariot, monte-meuble, poulie (un seul parcours)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : $\ce{KNO3}$ 101 ; $\ce{NH4NO3}$ 80,0. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Un engrais pour tomates', pts: '3,5', page: 1,
      intro: r`On prépare un engrais liquide $(S)$ en dissolvant $2,02\u{g}$ de nitrate de potassium $\ce{KNO3}$ et $1,60\u{g}$ de nitrate d'ammonium $\ce{NH4NO3}$ dans l'eau, pour obtenir $V=500\u{mL}$ de solution. Les deux solides sont ioniques.`,
      qs: [['0,5', "Écrire les équations des deux dissolutions."], ['0,75', "Calculer les quantités de matière des deux solides."], ['0,75', r`Calculer $[\ce{K+}]$, $[\ce{NH4+}]$ et $[\ce{NO3-}]$ dans $(S)$.`], ['0,5', "Vérifier que la solution est électriquement neutre."],
        ['1', r`Pour l'arrosage, on veut $1,0\u{L}$ de solution contenant $[\ce{K+}]=5,0\times10^{-3}\u{mol\cdot L^{-1}}$. Quel volume de $(S)$ faut-il diluer ? Calculer la concentration des ions nitrate dans l'eau d'arrosage.`]],
      sol: [r`$\ce{KNO3_{(s)} -> K+_{(aq)} + NO3-_{(aq)}}$ ; $\ce{NH4NO3_{(s)} -> NH4+_{(aq)} + NO3-_{(aq)}}$`, r`$n(\ce{KNO3})=\dfrac{2,02}{101}$ ⇒ [[$0,020\u{mol}$]] ; $n(\ce{NH4NO3})=\dfrac{1,60}{80,0}$ ⇒ [[$0,020\u{mol}$]]`,
        r`$[\ce{K+}]=\dfrac{0,020}{0,500}=$ [[$0,040$]] ; $[\ce{NH4+}]=$ [[$0,040$]] ; $[\ce{NO3-}]=\dfrac{0,020+0,020}{0,500}=$ [[$0,080$]] (en $\u{mol\cdot L^{-1}}$).`, r`$[\ce{K+}]+[\ce{NH4+}]=0,080=[\ce{NO3-}]$ : **neutre**.`,
        r`Facteur de dilution : $\dfrac{0,040}{5,0\times10^{-3}}=8$ ⇒ $V_0=\dfrac{1000}8$ ⇒ [[$V_0=125\u{mL}$]] ; $[\ce{NO3-}]=\dfrac{0,080}8$ ⇒ [[$0,010\u{mol\cdot L^{-1}}$]]`] },
    { t: "Dissoudre un gaz dans l'eau", pts: '3,5', page: 1,
      intro: r`Le chlorure d'hydrogène $\ce{HCl}$ est un gaz très soluble dans l'eau. On en dissout $V_g=0,48\u{L}$ dans l'eau pour obtenir $V=200\u{mL}$ de solution $(S_1)$. Le chlore et l'oxygène sont plus électronégatifs que l'hydrogène.`,
      fig: figM(), w: 74,
      qs: [['0,75', r`Recopier les deux molécules et remplacer chaque « ? » par la charge partielle qui convient ($+\delta$, $-\delta$ ou $-2\delta$). Pourquoi dit-on qu'elles sont polaires ?`], ['0,5', r`Écrire l'équation de la réaction de $\ce{HCl}$ avec l'eau.`], ['0,75', r`Calculer la quantité de gaz dissous, puis la concentration $C_1$ de $(S_1)$.`],
        ['0,5', r`La solution $(S_1)$ conduit-elle le courant électrique ? Pourquoi ?`], ['1', r`On ajoute à $(S_1)$ $300\u{mL}$ de chlorure de calcium $(\ce{Ca^2+}+2\,\ce{Cl-})$ à $0,10\u{mol\cdot L^{-1}}$. Calculer les concentrations des trois ions.`]],
      sol: [r`$\ce{H}$ : $+\delta$ et $\ce{Cl}$ : $-\delta$ ; dans l'eau, $\ce{O}$ : $-2\delta$ et chaque $\ce{H}$ : $+\delta$. Les centres des charges positives et négatives ne coïncident pas : les molécules sont **polaires**.`, r`[[$\ce{HCl_{(g)} + H2O_{(l)} -> H3O+_{(aq)} + Cl-_{(aq)}}$]]`,
        r`$n=\dfrac{0,48}{24}$ ⇒ [[$n=0,020\u{mol}$]] ; $C_1=\dfrac{0,020}{0,200}$ ⇒ [[$C_1=0,10\u{mol\cdot L^{-1}}$]]`, r`**Oui** : elle contient des ions mobiles, $\ce{H3O+}$ et $\ce{Cl-}$ ; c'est une solution électrolytique.`,
        r`Volume total : $500\u{mL}$. $[\ce{H3O+}]=\dfrac{0,10\times200}{500}=$ [[$0,040$]] ; $[\ce{Ca^2+}]=\dfrac{0,10\times300}{500}=$ [[$0,060$]].#$[\ce{Cl-}]=\dfrac{0,10\times200+0,20\times300}{500}=$ [[$0,16$]] (en $\u{mol\cdot L^{-1}}$).`] },
    { t: 'Le déménagement', pts: '13', page: 2,
      intro: r`On doit monter un réfrigérateur de masse $m=80\u{kg}$ à la hauteur $h=6,0\u{m}$. On le pousse d'abord sur un chariot, de $A$ à $B$ ($AB=10\u{m}$, horizontal), puis un monte-meuble le tire sur des rails $BC$ inclinés de 60°. Son plateau a une masse $m'=20\u{kg}$. Toutes les vitesses sont constantes et tous les trajets rectilignes.`,
      fig: fig(), w: 116,
      qs: [['1,25', r`Sur $AB$, on pousse avec une force $\vec F$ inclinée de 25° vers le bas. Le frottement vaut $60\u{N}$. Calculer $F$, puis les travaux de $\vec F$ et du poids.`, 'Le chariot'], ['0,75', r`La vitesse est $0,80\u{m\cdot s^{-1}}$. Calculer la puissance de $\vec F$.`],
        ['1', r`Calculer la longueur $BC$, puis le travail du poids de {réfrigérateur + plateau} de $B$ à $C$.`, 'Le monte-meuble'], ['1,25', r`Le frottement des rails vaut $40\u{N}$. Montrer que la tension du câble est $T=(m+m')g\sin60°+40$ et la calculer.`], ['1', r`La montée se fait à $0,30\u{m\cdot s^{-1}}$. Calculer sa durée et la puissance de la tension.`],
        ['1,25', r`Le câble s'enroule sur un tambour de rayon $8,0\u{cm}$. Calculer sa vitesse angulaire, le moment du couple moteur et le nombre de tours.`], ['1', r`Le moteur absorbe $390\u{W}$. Calculer son rendement et l'énergie électrique consommée.`], ['0,75', r`Tracer le travail du poids en fonction de la distance $\ell$ parcourue sur $BC$.`],
        ['1,25', r`Le plateau redescend **vide**, à la même vitesse, avec le même frottement. Calculer la tension du câble et son travail. Quel est le signe de sa puissance ? Interpréter.`],
        ['1,25', r`Autre solution : une corde passe sur une poulie fixe de rayon $r=10\u{cm}$ ; l'axe exerce un couple de frottement de moment $4,0\u{N\cdot m}$. Écrire que la somme des moments est nulle et calculer la force $F'$ à exercer.`, 'Avec une poulie', { svg: figP, w: 28 }], ['1,25', r`Calculer le travail de $\vec F'$ pour monter le réfrigérateur de $6,0\u{m}$ et le rendement de la poulie.`], ['1', r`Quelqu'un propose l'escalier. Le travail du poids du réfrigérateur serait-il différent ? Justifier et le calculer.`]],
      sol: [r`Somme des forces nulle, sur l'horizontale : $F\cos25°=60$ ⇒ [[$F\approx66\u{N}$]] ; $W(\vec F)=F\,AB\cos25°$ ⇒ [[$600\u{J}$]] ; [[$W(\vec P)=0$]] (déplacement horizontal).`, r`$\mathcal P=Fv\cos25°=60\times0,80$ ⇒ [[$\mathcal P=48\u{W}$]]`,
        r`$BC=\dfrac{6,0}{\sin60°}$ ⇒ [[$BC\approx6,93\u{m}$]] ; $W(\vec P)=-(m+m')gh$ ⇒ [[$-6,0\times10^3\u{J}$]]`, r`La somme des forces est nulle ; le long des rails : $T-(m+m')g\sin60°-40=0$. $T=866+40$ ⇒ [[$T\approx906\u{N}$]]`,
        r`$\Delta t=\dfrac{6,93}{0,30}$ ⇒ [[$\Delta t\approx23\u{s}$]] ; $\mathcal P=Tv$ ⇒ [[$\mathcal P\approx272\u{W}$]]`, r`$\omega=\dfrac{0,30}{0,080}$ ⇒ [[$3,75\u{rad\cdot s^{-1}}$]] ; $\mathcal M=906\times0,080$ ⇒ [[$\approx72\u{N\cdot m}$]]#Nombre de tours : $\dfrac{6,93}{2\pi\times0,080}$ ⇒ [[$\approx14\text{ tours}$]]`,
        r`$\eta=\dfrac{272}{390}$ ⇒ [[$\eta\approx70\text{ \%}$]] ; $E=390\times23,1$ ⇒ [[$E\approx9,0\times10^3\u{J}$]]`, r`$W(\vec P)=-(m+m')g\,\ell\sin60°=-866\,\ell$ : segment de droite passant par l'origine.§` + box(76, gW),
        r`Le frottement est maintenant vers le haut : $T'=m'g\sin60°-40=173-40$ ⇒ [[$T'\approx133\u{N}$]] ; $W(\vec T')=-133\times6,93$ ⇒ [[$\approx-9,2\times10^2\u{J}$]]. Puissance **négative** : le câble retient le plateau.`,
        r`Rotation uniforme : $F'r-mgr-4,0=0$ ⇒ $F'=800+\dfrac{4,0}{0,10}$ ⇒ [[$F'=840\u{N}$]]`, r`$W(\vec F')=840\times6,0$ ⇒ [[$5,04\times10^3\u{J}$]] ; $\eta=\dfrac{800\times6,0}{5040}$ ⇒ [[$\eta\approx95\text{ \%}$]]`,
        r`**Non** : le travail du poids ne dépend que de la dénivellation, pas du chemin suivi. $W(\vec P)=-mgh$ ⇒ [[$-4,8\times10^3\u{J}$]]`] },
  ] };
if (require.main === module) console.log({ F1, L, T, W, P, t, M: T * .08, eta: P / 390, E: 390 * t, T2, W2: T2 * L });
