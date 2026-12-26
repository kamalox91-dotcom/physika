const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, S, box, dash, ang, fiole, flacon } = require('./se2');
const f = 80 * cos(30), ms = 200 * sin(15), F2 = ms + 60, F3 = 60 - ms, WF = 6 * f, W2 = 4 * F2, W3 = 4 * F3, Wt = WF + W2 + W3;
function fig() {
  const w = world(17, 14, 62), c = 4 * cos(15), h = 4 * sin(15), A = [0, 0], B = [6, 0], C = [6 + c, h], D = [6 + 2 * c, 0];
  const k = (x, y, rot) => S.BLOCK(x, y - 1, { w: 15, h: 10, rot });
  let s = fill(w, [A, B, C, D, [D[0] + .3, 0]], 70) + track(w, [[-.3, 0], B, C, D, [D[0] + .3, 0]]) + k(w.X(1.6), w.Y(0), 0) + S.A(w.X(1.6) + 7.5, w.Y(0) - 7, w.X(1.6) + 7.5 + 28 * cos(30), w.Y(0) - 7 - 14, { c: S.BLUE }) + S.M(w.X(1.6) + 38, w.Y(0) - 22, 'F', { color: S.BLUE }) + dash(w.X(1.6) + 8, w.Y(0) - 7, w.X(1.6) + 42, w.Y(0) - 7) + ang(w.X(1.6) + 7.5, w.Y(0) - 7, 16, 0, 30, '30°', 26, -3);
  const m = w.p(6 + c * .42, h * .42); s += k(m[0], m[1], -15) + S.A(m[0] + 6, m[1] - 8, m[0] + 34, m[1] - 15.5, { c: S.BLUE }) + S.M(m[0] + 28, m[1] - 20, 'F_2', { color: S.BLUE });
  s += dash(...w.p(...B), w.X(9.2), w.Y(0)) + ang(...w.p(...B), 30, 0, 15, '15°', 41, -1) + dash(...w.p(...D), w.X(D[0] - 3.2), w.Y(0)) + ang(...w.p(...D), 30, 165, 180, '15°', -41, -1);
  s += dot(w, ...A, 'A', 0, 11) + dot(w, ...B, 'B', 0, 11) + dot(w, ...C, 'C', 0, -6) + dot(w, ...D, 'D', 0, 11);
  return S.SVG(w.X(D[0]) + 12, 78, s);
}
function figT() {
  let s = S.C(40, 30, 18, { fill: '#e4ebf7', stroke: S.INK, w: 1.5 }) + S.C(40, 30, 2) + S.A(40, 30, 52, 17, { c: S.GRY, w: 1 }) + S.M(51, 27, 'r') + S.R(74, 18, 40, 24, { fill: '#cfe3fb' }) + S.V(94, 33, 'moteur', { size: 7.6 }) + S.L(58, 30, 74, 30, { w: 2.4 }) + S.L(22, 30, 22, 66) + S.R(9, 66, 26, 18, { fill: '#fde7c4' }) + S.V(22, 78, '150 kg', { size: 6.6 }) + S.PATH('M18,14 A28,28 0 0 1 40,3', { c: S.BLUE }) + S.A(38, 3.1, 43, 3.2, { c: S.BLUE }) + S.M(22, 6, 'ω', { color: S.BLUE }) + S.A(2, 84, 2, 60, { c: S.BLUE }) + S.M(-5, 74, 'v', { color: S.BLUE });
  return S.SVG(120, 88, s);
}
function figS() {
  let s = S.PATH('M4,54 Q24,66 44,54', { w: 1.3 }) + S.R(2, 66, 44, 14, { fill: '#e5e7eb' }) + S.V(24, 75.5, 'balance', { size: 6.6 }) + S.PL([[16, 57], [24, 48], [32, 57]], { fill: '#fff', close: 1, w: 1 }) + S.V(24, 42, 'NaCl', { size: 7.4 }) + S.V(24, 92, '① peser', { size: 7.4 });
  const ar = x => S.A(x, 50, x + 18, 50, { c: S.ORG });
  s += ar(54) + fiole(104, 6, '', '#fff', 0) + S.PATH('M80,68 Q80,81 104,81 Q128,81 128,68 Z', { fill: '#dbeafe', w: .8 }) + S.V(104, 92, '② dissoudre', { size: 7.4 }) + ar(136) + fiole(186, 6, '500 mL') + S.V(186, 92, '③ compléter et agiter', { size: 7.4 });
  return S.SVG(230, 96, s);
}
module.exports = { meta, n: 1, titre: 'Sérum physiologique · chlorure de fer(III) et mélange · caisse tirée sur trois pistes · treuil et moteur',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : Na 23,0 ; Cl 35,5 ; Fe 55,8. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Le sérum physiologique', pts: '3,5', page: 1,
      intro: r`Le sérum physiologique est une solution de chlorure de sodium $\ce{NaCl}$, de concentration massique $C_m=9,0\u{g\cdot L^{-1}}$. Il est vendu en ampoules de $5,0\u{mL}$.`,
      fig: figS(), w: 92,
      qs: [['0,5', "Écrire l'équation de la dissolution du chlorure de sodium dans l'eau."], ['0,75', r`Calculer la concentration molaire $C$ du sérum. En déduire $[\ce{Na+}]$ et $[\ce{Cl-}]$.`], ['0,5', "Quelle masse de chlorure de sodium contient une ampoule ?"], ['0,75', r`On prépare $500\u{mL}$ de sérum par dissolution (figure). Calculer la masse à peser et décrire les trois étapes.`],
        ['1', r`On peut aussi le préparer à partir d'une solution mère à $90\u{g\cdot L^{-1}}$. Calculer le volume de solution mère nécessaire pour $500\u{mL}$ de sérum et citer la verrerie utilisée.`]],
      sol: [r`[[$\ce{NaCl_{(s)} -> Na+_{(aq)} + Cl-_{(aq)}}$]]`, r`$C=\dfrac{C_m}{M}=\dfrac{9,0}{58,5}$ ⇒ [[$C\approx0,15\u{mol\cdot L^{-1}}$]] ; $[\ce{Na+}]=[\ce{Cl-}]=C$ ⇒ [[$0,15\u{mol\cdot L^{-1}}$]]`, r`$m=C_mV=9,0\times5,0\times10^{-3}$ ⇒ [[$m=45\u{mg}$]]`,
        r`$m=9,0\times0,500$ ⇒ [[$m=4,5\u{g}$]]. Peser le solide ; l'introduire dans une fiole jaugée de $500\u{mL}$ contenant de l'eau distillée et agiter jusqu'à dissolution ; compléter jusqu'au trait de jauge et homogénéiser.`,
        r`La quantité de soluté se conserve : $90\,V_0=9,0\times500$ ⇒ [[$V_0=50\u{mL}$]] (dilution 10 fois). Verrerie : pipette jaugée de $50\u{mL}$, fiole jaugée de $500\u{mL}$, bécher.`] },
    { t: 'Le chlorure de fer(III)', pts: '3,5', page: 1,
      intro: r`Le chlorure de fer(III) $\ce{FeCl3}$, solide ionique, sert à graver les circuits imprimés. On en dissout $m=3,25\u{g}$ dans l'eau pour obtenir $V=250\u{mL}$ de solution $(S)$.`,
      qs: [['0,75', "Citer et expliquer brièvement les trois étapes de la dissolution d'un solide ionique dans l'eau."], ['0,5', r`Écrire l'équation de la dissolution de $\ce{FeCl3}$.`], ['0,75', r`Calculer la concentration $C$ de $(S)$, puis $[\ce{Fe^3+}]$ et $[\ce{Cl-}]$.`], ['0,5', "Vérifier que la solution est électriquement neutre."],
        ['1', r`On mélange $100\u{mL}$ de $(S)$ et $100\u{mL}$ de chlorure de sodium à $0,10\u{mol\cdot L^{-1}}$. Calculer les concentrations des trois ions dans le mélange.`]],
      sol: [r`**Dissociation** : l'eau, polaire, attire les ions et détruit la structure du cristal ; **solvatation** (hydratation) : les ions s'entourent de molécules d'eau ; **dispersion** : ils se répartissent dans toute la solution.`, r`[[$\ce{FeCl3_{(s)} -> Fe^3+_{(aq)} + 3Cl-_{(aq)}}$]]`,
        r`$M=55,8+3\times35,5=162,3\u{g\cdot mol^{-1}}$ ; $C=\dfrac{m}{MV}=\dfrac{3,25}{162,3\times0,250}$ ⇒ [[$C\approx8,0\times10^{-2}\u{mol\cdot L^{-1}}$]].#$[\ce{Fe^3+}]=C=$ [[$0,080$]] ; $[\ce{Cl-}]=3C=$ [[$0,24$]] (en $\u{mol\cdot L^{-1}}$).`,
        r`$3[\ce{Fe^3+}]=3\times0,080=0,24=[\ce{Cl-}]$ : **neutre**.`,
        r`Volume total : $200\u{mL}$. $[\ce{Fe^3+}]=\dfrac{0,080\times100}{200}=$ [[$0,040$]] ; $[\ce{Na+}]=\dfrac{0,10\times100}{200}=$ [[$0,050$]].#$[\ce{Cl-}]=\dfrac{0,24\times100+0,10\times100}{200}=$ [[$0,17$]] (en $\u{mol\cdot L^{-1}}$).`] },
    { t: 'Une caisse sur trois pistes', pts: '8', page: 2,
      intro: r`Une caisse de masse $m=20\u{kg}$ se déplace à la vitesse **constante** $v=0,50\u{m\cdot s^{-1}}$ sur le trajet $ABCD$ : $AB=6,0\u{m}$, horizontal ; $BC=4,0\u{m}$, montée de 15° ; $CD=4,0\u{m}$, descente de 15°. Sur $AB$, elle est tirée par une force $F=80\u{N}$ inclinée de 30°. Sur $BC$ et $CD$, la force de traction est parallèle à la piste et le frottement vaut $f'=60\u{N}$.`,
      fig: fig(), w: 128,
      qs: [['1', r`Faire le bilan des forces sur $AB$. Que vaut leur somme ? En déduire l'intensité $f$ du frottement.`, 'Sur AB'], ['1,25', r`Calculer le travail de chaque force de $A$ à $B$. Préciser s'il est moteur, résistant ou nul.`], ['0,75', r`Calculer la puissance de $\vec F$.`],
        ['1,25', r`Montrer que la force de traction est $F_2=mg\sin15°+f'$ et la calculer.`, 'Sur BC et CD'], ['1', r`Calculer les travaux du poids et de $\vec F_2$ de $B$ à $C$.`], ['1,25', r`Sur $CD$, faut-il encore tirer la caisse ou la retenir ? Calculer la force nécessaire.`],
        ['0,75', r`Quel est le travail du poids sur tout le trajet, de $A$ à $D$ ? Justifier sans calcul.`], ['0,75', r`Calculer la puissance moyenne de la traction sur tout le trajet.`]],
      sol: [r`Poids $\vec P$, réaction normale $\vec R_N$, frottement $\vec f$, traction $\vec F$. Vitesse constante et trajet rectiligne : **la somme des forces est nulle**. Sur l'horizontale : $f=F\cos30°$ ⇒ [[$f\approx69\u{N}$]]`,
        r`$W(\vec F)=F\,AB\cos30°$ ⇒ [[$${n(WF, 3)}\u{J}$]], moteur ; $W(\vec f)=-f\,AB$ ⇒ [[$-${n(WF, 3)}\u{J}$]], résistant ; $W(\vec P)=W(\vec R_N)=0$ : forces perpendiculaires au déplacement, travail nul.`,
        r`$\mathcal P=Fv\cos30°=80\times0,50\times0,866$ ⇒ [[$\mathcal P\approx35\u{W}$]]`,
        r`La somme des forces est nulle ; le long de la pente : $F_2-mg\sin15°-f'=0$. $F_2=${n(ms, 3)}+60$ ⇒ [[$F_2\approx${n(F2, 3)}\u{N}$]]`,
        r`$W(\vec P)=-mg\,BC\sin15°$ ⇒ [[$\approx-${n(4 * ms, 3)}\u{J}$]] ; $W(\vec F_2)=F_2\,BC$ ⇒ [[$\approx${n(W2, 3)}\u{J}$]]`,
        r`En descente, le poids entraîne la caisse avec $mg\sin15°=51,8\u{N}$, moins que $f'=60\u{N}$ : **il faut encore tirer**, vers le bas. $F_3=60-51,8$ ⇒ [[$F_3\approx8,2\u{N}$]]`,
        r`$A$ et $D$ sont à la même altitude ; le travail du poids ne dépend que des altitudes : [[$W(\vec P)=0$]]`,
        r`Durée : $\dfrac{14}{0,50}=28\u{s}$ ; travail : $${n(WF, 3)}+${n(W2, 3)}+${n(W3, 2)}=${n(Wt, 3)}\u{J}$ ⇒ [[$\mathcal P_m\approx${n(Wt / 28, 2)}\u{W}$]]`] },
    { t: 'Le treuil', pts: '5', page: 2,
      intro: r`Un moteur fait tourner le tambour d'un treuil, de rayon $r=12\u{cm}$. Un câble inextensible, de masse négligeable, soulève une charge de $150\u{kg}$ de $h=12\u{m}$ en $30\u{s}$, à vitesse constante.`,
      fig: figT(), w: 50,
      qs: [['1', r`Donner la tension $T$ du câble. Calculer les travaux du poids et de la tension.`], ['1', "Calculer la puissance de la tension du câble."], ['1', r`Calculer la vitesse angulaire du tambour, puis le moment $\mathcal M$ du couple moteur (frottements négligés).`], ['1', "Combien de tours le tambour effectue-t-il ? Retrouver le travail du couple moteur."],
        ['1', r`Le rendement du moteur est 75 %. Calculer la puissance électrique qu'il absorbe et l'énergie consommée, en Wh.`]],
      sol: [r`Vitesse constante : $T=mg$ ⇒ [[$T=1500\u{N}$]] ; $W(\vec P)=-mgh$ ⇒ [[$-1,8\times10^4\u{J}$]] ; $W(\vec T)=Th$ ⇒ [[$+1,8\times10^4\u{J}$]]`, r`$\mathcal P=\dfrac{W(\vec T)}{\Delta t}=\dfrac{18\,000}{30}$ ⇒ [[$\mathcal P=600\u{W}$]]`,
        r`$v=\dfrac{12}{30}=0,40\u{m\cdot s^{-1}}$ ; $\omega=\dfrac vr$ ⇒ [[$\omega=3,3\u{rad\cdot s^{-1}}$]].#$\mathcal M=Tr=1500\times0,12$ ⇒ [[$\mathcal M=180\u{N\cdot m}$]]`,
        r`$\Delta\theta=\dfrac hr=100\u{rad}$ ⇒ $\dfrac{100}{2\pi}$ ⇒ [[$\approx16\text{ tours}$]] ; $W=\mathcal M\,\Delta\theta=180\times100$ ⇒ [[$1,8\times10^4\u{J}$]]`,
        r`$\mathcal P_{el}=\dfrac{600}{0,75}$ ⇒ [[$\mathcal P_{el}=800\u{W}$]] ; $E=800\times30=24\,000\u{J}$ ; $\dfrac{24\,000}{3600}$ ⇒ [[$E\approx6,7\u{Wh}$]]`] },
  ] };
if (require.main === module) console.log({ f, ms, F2, F3, WF, W2, W3, Wt, P: Wt / 28 });
