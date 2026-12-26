const { meta, r, n, q, sin, cos, tan, plot, seq, S, box, dash, ang } = require('./se1'); const D = `$R=8,31\\u{J\\cdot K^{-1}\\cdot mol^{-1}}$ ; $N_A=6,02\\times10^{23}\\u{mol^{-1}}$ ; $T=\\theta+273$ (K et °C)`;
const pts = [[60, 1], [50, 1.2], [40, 1.5], [30, 2], [20, 3]];
const tab = S.SVG(300, 34, [0, 1].map(j => S.R(2, 2 + 15 * j, 296, 15, { fill: j ? '#fff' : '#eef3da', w: .8 }) + S.V(8, 12.5 + 15 * j, ['V (mL)', 'P (10⁵ Pa)'][j], { size: 8, anchor: 'start' }) + pts.map((p, i) => S.V(95 + 44 * i, 12.5 + 15 * j, j ? p[1].toFixed(2).replace('.', ',') : p[0], { size: 8 })).join('')).join('') + S.L(68, 2, 68, 32, { w: .8 }));
const gP = plot({ W: 230, H: 100, l: 26, x: [0, 6, 1], y: [0, 3, 1], xl: '1/V (10⁻² mL⁻¹)', yl: 'P (10⁵ Pa)', sub: 5, curves: [{ pts: [[0, 0], [5, 3]] }], extra: (X, Y) => pts.map(p => S.C(X(100 / p[0]), Y(p[1]), 2.2, { fill: S.RED })).join('') });
function figF() {
  const c = [56, 56]; let s = S.C(...c, 50, { fill: '#f4f7e8', stroke: S.INK, w: 1.6 }) + S.C(...c, 53, { fill: 'none', stroke: S.GRY, w: .8 });
  [20, 140, 260].forEach((a, i) => { const p = (R, d) => S.pol(...c, R, a + d).map(v => v.toFixed(1)).join(','); s += S.PATH(`M${p(7, 0)} L${p(26, 24)} L${p(43, 13)} L${p(45, 0)} Z`, { fill: i ? '#cfe3fb' : '#f59e0b', w: 1.1 }); });
  s += S.A(...c, 124, c[1], { c: S.GRY, w: .9 }) + S.M(128, c[1] + 8, 'x') + S.C(...c, 7, { fill: '#6b7280', stroke: S.INK }) + S.A(...S.pol(...c, 60, 62), ...S.pol(...c, 60, 86), { c: S.ORG });
  const T = [['t (ms)', 0, 5, 10, 15, 20], ['θ (°)', 20, 56, 92, 128, 164]];
  T.forEach((l, j) => { s += S.R(150, 34 + 18 * j, 190, 18, { fill: j ? '#fff' : '#eef3da', w: .8 }); l.forEach((v, i) => s += S.V(i ? 186 + 27 * i : 170, 46 + 18 * j, v, { size: 8 })); });
  return S.SVG(344, 112, s + S.V(245, 88, 'positions de la pale colorée', { size: 7.8 }));
}
function figW() {
  let s = S.R(60, 14, 60, 24, { fill: '#d6b98c', stroke: S.INK, w: 1.3 }) + S.L(40, 26, 146, 26, { w: 2.2 }) + S.PL([[146, 26], [146, 4], [160, 4]], { w: 2.4 }) + S.L(46, 26, 46, 72, { w: 3 }) + S.L(134, 26, 134, 72, { w: 3 });
  for (let i = 0; i < 5; i++) s += S.L(82 + 4 * i, 14, 84 + 4 * i, 38, { c: '#8a5a2b', w: 1.2 });
  s += S.L(92, 38, 92, 84, { c: '#8a5a2b', w: 1.3 }) + S.PATH('M84,84 H100 L97,100 H87 Z', { fill: '#9ccaf0', w: 1.2 }) + S.PL([[52, 104], [52, 72], [128, 72], [128, 104]], { w: 1.4 }) + S.A(112, 98, 112, 82, { c: S.GRN }) + S.M(119, 92, 'v', { color: S.GRN });
  const t = (y, l) => S.V(178, y, l, { size: 7.8, anchor: 'start' }); return S.SVG(300, 106, s + t(24, 'tambour : r = 10 cm') + t(40, 'manivelle : L = 40 cm') + t(56, 'corde : 12 m à enrouler'));
}
module.exports = { meta, n: 4, titre: 'Le sucre du thé (molécules, concentration) · la loi de Boyle-Mariotte : P = f(1/V) · le ventilateur filmé image par image · le treuil d’un puits',
  data: D + r`. Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; O 16,0 ; air 29.`,
  ex: [
    { t: 'Le sucre du thé', pts: '3,5', page: 1,
      intro: r`Un morceau de sucre a une masse de $6,0\u{g}$. Il est formé de saccharose pur, de formule $\ce{C12H22O11}$.`,
      qs: [['0,75', "Calculer la masse molaire du saccharose, puis la quantité de matière dans un morceau."], ['0,75', "Calculer le nombre de molécules, puis le nombre d'atomes de carbone dans un morceau."], ['1', r`On dissout 3 morceaux dans un verre de thé de $150\u{mL}$. Calculer la concentration molaire en saccharose (le volume ne change pas).`], ['1', r`Combien de morceaux faut-il mettre dans une théière de $1,0\u{L}$ pour obtenir la même concentration ?`]],
      sol: [r`$M=12\times12,0+22\times1,0+11\times16,0$ ⇒ [[$M=342\u{g\cdot mol^{-1}}$]] ; $n=\dfrac{6,0}{342}$ ⇒ [[$n\approx1,75\times10^{-2}\u{mol}$]]`, r`$N=nN_A$ ⇒ [[$N\approx1,1\times10^{22}$]] ; 12 atomes par molécule ⇒ [[$\approx1,3\times10^{23}$ atomes de carbone]]`, r`$C=\dfrac{3n}V=\dfrac{3\times1,75\times10^{-2}}{0,150}$ ⇒ [[$C\approx0,35\u{mol\cdot L^{-1}}$]]`, r`$n_t=C\times1,0=0,35\u{mol}$ ; $\dfrac{0,351}{1,75\times10^{-2}}$ ⇒ [[20 morceaux]]`] },
    { t: 'La loi de Boyle-Mariotte', pts: '3,5', page: 1,
      intro: r`Une seringue contient de l'air, supposé gaz parfait, à $20\u{°C}$. On mesure sa pression $P$ pour plusieurs volumes $V$.`,
      fig: tab, w: 124,
      qs: [['0,75', r`Calculer le produit $PV$, en joule, pour deux mesures. Énoncer la loi vérifiée.`], ['0,75', r`Que montre le graphe ? Le relier à l'équation d'état $PV=nRT$.`, '', { svg: gP, w: 88 }], ['0,75', "Calculer la quantité d'air dans la seringue et sa masse."], ['0,5', r`Pour quel volume la pression vaut-elle $2,5\times10^5\u{Pa}$ ?`], ['0,75', r`On bloque le piston à $20\u{mL}$ et on chauffe à $60\u{°C}$. Calculer la nouvelle pression.`]],
      sol: [r`$1,00\times10^5\times60\times10^{-6}=6,0\u{J}$ et $3,00\times10^5\times20\times10^{-6}=6,0\u{J}$. À température constante, pour une quantité donnée de gaz (aux faibles pressions), [[$PV$ est constant]].`, r`Une droite passant par l'origine : $P$ est proportionnelle à $\dfrac1V$. En effet $P=nRT\times\dfrac1V$ : la pente vaut $nRT$, constante.`, r`$n=\dfrac{PV}{RT}=\dfrac{6,0}{8,31\times293}$ ⇒ [[$n\approx2,5\times10^{-3}\u{mol}$]] ; $m=29\,n$ ⇒ [[$m\approx0,071\u{g}$]]`,
        r`$V=\dfrac{6,0}{2,5\times10^5}=2,4\times10^{-5}\u{m^3}$ ⇒ [[$V=24\u{mL}$]]`, r`$n$ et $V$ constants : $P'=3,00\times10^5\times\dfrac{333}{293}$ ⇒ [[$P'\approx3,4\times10^5\u{Pa}$]]`] },
    { t: 'Le ventilateur filmé', pts: '7,5', page: 2,
      intro: r`Un ventilateur a trois pales identiques, régulièrement réparties, de longueur $20\u{cm}$ mesurée depuis l'axe. On le filme au ralenti et on repère l'abscisse angulaire $\theta$ d'une pale colorée.`,
      fig: figF(), w: 132,
      qs: [['0,75', "Montrer que la rotation est uniforme."], ['1', r`Calculer la vitesse angulaire en $\u{rad\cdot s^{-1}}$, puis en tours par minute.`], ['0,75', "Calculer la période et la fréquence."], ['1', r`Calculer la vitesse de l'extrémité d'une pale, en $\u{m\cdot s^{-1}}$ puis en $\u{km\cdot h^{-1}}$.`], ['1', r`Écrire l'équation horaire $\theta(t)$ de la pale colorée ($\theta$ en rad).`],
        ['1', "Les trois pales sont maintenant de la même couleur. Après quelle durée minimale le ventilateur a-t-il de nouveau le même aspect ?"], ['1', "Une caméra ordinaire prend 60 images par seconde. Que voit-on sur le film ? Justifier."], ['1', "À la vitesse lente, le ventilateur fait 600 tours par minute. Que devient la vitesse de l'extrémité d'une pale ? Combien de tours fait-il en 10 min ?"]],
      sol: [r`Pendant des durées égales ($5\u{ms}$), la pale tourne d'angles égaux ($36°$) : la vitesse angulaire est **constante**.`, r`$36°=\dfrac\pi5=0,628\u{rad}$ ; $\omega=\dfrac{0,628}{5\times10^{-3}}$ ⇒ [[$\omega\approx126\u{rad\cdot s^{-1}}$]] ; $\dfrac{126\times60}{2\pi}$ ⇒ [[$1200$ tours par minute]]`, r`$T=\dfrac{2\pi}\omega$ ⇒ [[$T=50\u{ms}$]] ; [[$f=20\u{Hz}$]]`, r`$v=R\omega=0,20\times126$ ⇒ [[$v\approx25\u{m\cdot s^{-1}}$]], soit [[$\approx90\u{km\cdot h^{-1}}$]]`,
        r`$\theta_0=20°=\dfrac\pi9\approx0,35\u{rad}$ ⇒ [[$\theta(t)=126\,t+0,35$]]`, r`Chaque pale doit prendre la place de la suivante : un tiers de tour. $\Delta t=\dfrac T3$ ⇒ [[$\Delta t\approx17\u{ms}$]]`, r`Entre deux images : $\dfrac1{60}\u{s}\approx17\u{ms}=\dfrac T3$. Le ventilateur a le même aspect sur chaque image : il **paraît immobile**.`, r`$\omega$ est divisée par 2, donc $v$ aussi ⇒ [[$v\approx13\u{m\cdot s^{-1}}$]] ; $600\times10$ ⇒ [[$6000\text{ tours}$]]`] },
    { t: "Le treuil d'un puits", pts: '5,5', page: 2,
      intro: r`Pour remonter un seau, on tourne la manivelle à la vitesse constante de $30$ tours par minute. La corde s'enroule sans glisser sur le tambour.`,
      fig: figW(), w: 104,
      qs: [['1', "Calculer la vitesse angulaire du tambour. Est-ce aussi celle de la manivelle ?"], ['1', "Calculer la vitesse du seau et celle de la poignée de la manivelle."], ['1,25', "Calculer la durée de la remontée et le nombre de tours."], ['1,25', r`Montrer que la distance parcourue par la poignée est $\dfrac Lr$ fois celle du seau. La calculer.`], ['1', r`On veut remonter le seau en $30\u{s}$. À combien de tours par minute faut-il tourner ?`]],
      sol: [r`$\omega=\dfrac{2\pi\times30}{60}$ ⇒ [[$\omega\approx3,14\u{rad\cdot s^{-1}}$]]. **Oui** : la manivelle est solidaire du tambour.`, r`Sans glissement : $v=r\omega=0,10\times3,14$ ⇒ [[$v\approx0,31\u{m\cdot s^{-1}}$]] ; poignée : $L\omega$ ⇒ [[$\approx1,3\u{m\cdot s^{-1}}$]]`, r`$\Delta t=\dfrac hv=\dfrac{12}{0,314}$ ⇒ [[$\Delta t\approx38\u{s}$]] ; $\dfrac{12}{2\pi\times0,10}$ ⇒ [[$\approx19\text{ tours}$]]`,
        r`Pour un même angle θ : le seau monte de $h=r\theta$ et la poignée parcourt $s=L\theta$. Donc $\dfrac sh=\dfrac Lr=4$ ⇒ [[$s=48\u{m}$]]`, r`$v=\dfrac{12}{30}=0,40\u{m\cdot s^{-1}}$ ; $\omega=\dfrac{0,40}{0,10}=4,0\u{rad\cdot s^{-1}}$ ⇒ [[$\approx38$ tours par minute]]`] },
  ] };
if (require.main === module) console.log(6 / 342, 6 / 342 * 60.2, 72.2 / 342 * 10, 18 / 342 / .15, .351 / .01754, 6 / 8.31 / 293, 6 / 8.31 / 293 * 29, 3 * 333 / 293, Math.PI / 5 / .005, 8 * Math.PI, 8 * Math.PI * 3.6, 12 / .1 / Math.PI, 12 / .2 / Math.PI, 120 / Math.PI);
