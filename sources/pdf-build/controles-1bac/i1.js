const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, S, box, dash, ang } = require('./sm1');
function figB() {
  const bal = (x, y, k, c) => S.PATH(`M${x},${y + 24 * k} C${x - 26 * k},${y + 8 * k} ${x - 22 * k},${y - 20 * k} ${x},${y - 20 * k} C${x + 22 * k},${y - 20 * k} ${x + 26 * k},${y + 8 * k} ${x},${y + 24 * k} Z`, { fill: c, w: 1.2 }) + S.L(x, y + 24 * k, x, y + 24 * k + 12, { w: .8 }) + S.R(x - 5, y + 24 * k + 12, 10, 8, { fill: '#fde7c4' });
  return S.SVG(300, 100, S.G(4, 80, 92) + bal(42, 46, .8, '#dbeafe') + S.V(84, 40, 'au sol : V₀ = 5,0 m³', { size: 7.6, anchor: 'start' }) + S.V(84, 52, 'P₀ = 1,0·10⁵ Pa ; 27 °C', { size: 7.6, anchor: 'start' }) + S.A(178, 84, 178, 20, { c: S.ORG }) + bal(222, 32, 1.3, '#dbeafe') + S.V(258, 34, 'à 10 km', { size: 7.6, anchor: 'start' }));
}
const figT = () => {
  const c = [62, 58], pt = (R, a) => S.pol(...c, R, a); let s = S.C(...c, 38, { fill: 'none', stroke: S.INK, w: 1.3 }) + S.C(...c, 50, { fill: 'none', stroke: S.INK, w: 1.3 }) + S.C(...c, 1.8) + S.P(c[0] - 6, c[1] + 9, 'O') + S.A(c[0], c[1], 126, c[1], { c: S.GRY, w: .9 }) + S.M(127, c[1] + 9, 'x');
  const A = pt(38, 0), B = pt(50, 86); s += dash(...c, ...B) + S.C(...A, 3, { fill: S.BLUE }) + S.C(...B, 3, { fill: S.GRN }) + S.P(A[0] - 7, A[1] + 11, 'A', { color: S.BLUE }) + S.P(B[0] + 9, B[1] + 13, 'B', { color: S.GRN }) + ang(...c, 14, 0, 86, '1,5 rad', 20, -15);
  s += S.A(...pt(38, 14), ...pt(38, 32), { c: S.BLUE }) + S.A(...pt(50, 104), ...pt(50, 118), { c: S.GRN }); return S.SVG(134, 114, s);
};
const gT = plot({ W: 250, H: 128, l: 26, x: [0, 20, 4], y: [0, 6, 1], xl: 't (s)', yl: 'θ (rad)', sub: 4, curves: [{ pts: [[0, 0], [20, 6]], lab: [7, 1.3, '(A)'] }, { pts: [[0, 1.5], [20, 5.5]], c: S.GRN, lab: [6, 3.2, '(B)'] }] });
const figL = S.SVG(220, 66, S.G(2, 210, 56) + S.PATH('M34,55 H84 Q92,55 92,47', { w: 2 }) + S.R(40, 34, 42, 15, { fill: '#f59e0b' }) + S.L(48, 49, 48, 55) + S.L(76, 49, 76, 55) + S.A(82, 42, 82 + 50 * cos(30), 42 - 25, { c: S.BLUE }) + S.M(130, 14, 'F', { color: S.BLUE }) + dash(82, 42, 136, 42) + ang(82, 42, 22, 0, 30, 'β', 30, -5) + S.A(160, 42, 190, 42, { c: S.GRN }) + S.M(196, 44, 'v', { color: S.GRN }));
module.exports = { meta, n: 1, titre: 'Ballon-sonde (gaz parfait, altitude) · vraie et fausse pièce (alliage, densité) · deux patineurs sur deux cercles : θ(t) et rencontres · traîneau : quel angle choisir ?',
  data: r`$R=8,31\u{J\cdot K^{-1}\cdot mol^{-1}}$ ; $N_A=6,02\times10^{23}\u{mol^{-1}}$ ; $g=10\u{N\cdot kg^{-1}}$ ; $T=\theta+273$ (K et °C). Masses molaires (en $\u{g\cdot mol^{-1}}$) : He 4,0 ; air 29 ; Ni 58,7 ; Cu 63,5.`,
  ex: [
    { t: 'Le ballon-sonde', pts: '3,5', page: 1,
      intro: r`Un ballon-sonde souple et fermé contient de l'hélium, supposé gaz parfait. La pression et la température du gaz sont toujours égales à celles de l'air extérieur. À $10\u{km}$ d'altitude, $P=2,6\times10^4\u{Pa}$ et $\theta=-50\u{°C}$.`,
      fig: figB(), w: 100,
      qs: [['0,75', "Calculer la quantité de matière d'hélium et sa masse."], ['0,75', r`Exprimer le volume $V$ en altitude en fonction de $V_0$, $P_0$, $T_0$, $P$ et $T$. Le calculer à $10\u{km}$.`], ['0,75', r`Le ballon, supposé sphérique, éclate quand son diamètre atteint $4,0\u{m}$. À cet instant $\theta=-56\u{°C}$. Calculer la pression.`],
        ['0,75', r`Le ballon s'élève si sa masse totale est inférieure à celle de l'air qu'il déplace. Calculer, au sol, la masse maximale de l'ensemble {enveloppe + appareils}.`], ['0,5', "Montrer que la masse d'air déplacé reste la même pendant toute la montée."]],
      sol: [r`$T_0=300\u{K}$ ; $n=\dfrac{P_0V_0}{RT_0}=\dfrac{1,0\times10^5\times5,0}{8,31\times300}$ ⇒ [[$n\approx2,0\times10^2\u{mol}$]] ; $m=nM$ ⇒ [[$m\approx0,80\u{kg}$]]`,
        r`$n$ est constant : $\dfrac{PV}T=\dfrac{P_0V_0}{T_0}$ ⇒ [[$V=V_0\dfrac{P_0}P\dfrac T{T_0}$]].#$V=5,0\times\dfrac{1,0\times10^5}{2,6\times10^4}\times\dfrac{223}{300}$ ⇒ [[$V\approx14\u{m^3}$]]`,
        r`$V_{max}=\dfrac43\pi\times2,0^3=33,5\u{m^3}$ ; $P=\dfrac{nRT}{V_{max}}=\dfrac{200,6\times8,31\times217}{33,5}$ ⇒ [[$P\approx1,1\times10^4\u{Pa}$]]`,
        r`Dans les mêmes conditions, le même volume contient la même quantité de gaz : $m_{air}=nM_{air}=200,6\times0,029=5,82\u{kg}$. Masse maximale : $5,82-0,80$ ⇒ [[$\approx5,0\u{kg}$]]`,
        r`À chaque instant, l'air déplacé a les mêmes $P$, $V$ et $T$ que l'hélium, donc la même quantité $n=\dfrac{PV}{RT}$, qui est constante : [[$m_{air}=nM_{air}$ est constante]]`] },
    { t: 'La vraie et la fausse pièce', pts: '3,5', page: 1,
      intro: r`Une pièce de monnaie de masse $m=8,0\u{g}$ est en cupronickel : 75 % de cuivre et 25 % de nickel, en masse. Masses volumiques, en $\u{g\cdot cm^{-3}}$ : cuivre $8,96$ ; nickel $8,90$ ; zinc $7,14$. On admet que les volumes des métaux s'ajoutent dans un alliage.`,
      qs: [['0,75', "Calculer les quantités de matière de cuivre et de nickel dans la pièce."], ['0,5', "Calculer le nombre total d'atomes de la pièce."], ['0,5', "Quel est le pourcentage d'atomes de cuivre ? Pourquoi est-il différent de 75 % ?"], ['0,75', "Calculer le volume de la pièce et la masse volumique de l'alliage."],
        ['1', r`Une fausse pièce, en cuivre et zinc, a exactement le même volume mais une masse de $7,0\u{g}$. Calculer la masse de cuivre qu'elle contient.`]],
      sol: [r`$n(\ce{Cu})=\dfrac{0,75\times8,0}{63,5}$ ⇒ [[$9,45\times10^{-2}\u{mol}$]] ; $n(\ce{Ni})=\dfrac{0,25\times8,0}{58,7}$ ⇒ [[$3,41\times10^{-2}\u{mol}$]]`, r`$N=(n(\ce{Cu})+n(\ce{Ni}))N_A=0,1286\times6,02\times10^{23}$ ⇒ [[$N\approx7,7\times10^{22}$]]`,
        r`$\dfrac{0,0945}{0,1286}$ ⇒ [[$\approx73,5\text{ \%}$]]. Un atome de cuivre est plus lourd qu'un atome de nickel : il en faut un peu moins pour la même masse.`, r`$V=\dfrac{6,0}{8,96}+\dfrac{2,0}{8,90}$ ⇒ [[$V\approx0,894\u{cm^3}$]] ; $\rho=\dfrac{8,0}{0,894}$ ⇒ [[$\rho\approx8,95\u{g\cdot cm^{-3}}$]]`,
        r`Soit $x$ le volume de cuivre : $8,96\,x+7,14\,(0,894-x)=7,0$ ⇒ $x=\dfrac{7,0-6,385}{1,82}=0,338\u{cm^3}$ ; $m(\ce{Cu})=8,96\,x$ ⇒ [[$m(\ce{Cu})\approx3,0\u{g}$]]`] },
    { t: 'Deux patineurs', pts: '7,5', page: 2,
      intro: r`Deux patineurs $A$ et $B$ décrivent, dans le même sens, deux cercles de même centre $O$ et de rayons $R_A=20\u{m}$ et $R_B=25\u{m}$. Le graphe donne leurs abscisses angulaires, comptées à partir de l'axe $Ox$.`,
      figs: [{ svg: figT(), w: 54 }, { svg: gT, w: 94 }],
      qs: [['1,25', r`Quelle est la nature des deux mouvements ? Établir les équations horaires $\theta_A(t)$ et $\theta_B(t)$.`], ['1,25', r`Calculer les périodes et les vitesses des deux patineurs. Celui qui a la plus grande vitesse angulaire est-il aussi le plus rapide sur la glace ?`], ['1', r`Calculer la date $t_1$ où $O$, $A$ et $B$ sont alignés pour la première fois, $A$ et $B$ du même côté de $O$. Vérifier sur le graphe.`],
        ['1,25', r`Montrer que cet alignement se reproduit à intervalles réguliers de durée $\Delta t=\dfrac{2\pi}{\omega_A-\omega_B}$. La calculer et donner l'expression de toutes les dates.`], ['1', r`Calculer la distance $AB$ à $t=0$, puis à $t_1$.`], ['0,75', r`À quelle date $A$ et $B$ sont-ils pour la première fois de part et d'autre de $O$, alignés avec lui ?`],
        ['1', r`On reprend les mêmes positions initiales, mais $B$ patine dans l'autre sens, à la même vitesse. Calculer la date du premier alignement du même côté.`]],
      sol: [r`Droites : $\theta$ est une fonction affine du temps, les mouvements sont **circulaires uniformes**. $\omega_A=\dfrac{6,0}{20}=0,30$ et $\omega_B=\dfrac{5,5-1,5}{20}=0,20\u{rad\cdot s^{-1}}$ ⇒ [[$\theta_A=0,30\,t$]] ; [[$\theta_B=0,20\,t+1,5$]]`,
        r`$T=\dfrac{2\pi}\omega$ ⇒ [[$T_A\approx21\u{s}$]] ; [[$T_B\approx31\u{s}$]] ; $v=R\omega$ ⇒ [[$v_A=6,0\u{m\cdot s^{-1}}$]] ; [[$v_B=5,0\u{m\cdot s^{-1}}$]]. **Oui** ici : le rayon plus grand de $B$ ne compense pas sa vitesse angulaire plus faible.`,
        r`$\theta_A=\theta_B$ : $0,10\,t_1=1,5$ ⇒ [[$t_1=15\u{s}$]] ; $\theta=4,5\u{rad}$ : c'est le point d'intersection des deux droites.`,
        r`Même côté : $\theta_A-\theta_B=2k\pi$, soit $(\omega_A-\omega_B)\,t=1,5+2k\pi$. Entre deux valeurs successives de $k$ : $\Delta t=\dfrac{2\pi}{0,10}$ ⇒ [[$\Delta t\approx63\u{s}$]] ; [[$t_k=15+62,8\,k$]] (en s, $k$ entier positif ou nul).`,
        r`À $t=0$, l'angle entre $OA$ et $OB$ est $1,5\u{rad}$ : $AB=\sqrt{R_A^2+R_B^2-2R_AR_B\cos1,5}=\sqrt{954}$ ⇒ [[$AB\approx31\u{m}$]] ; à $t_1$ : $AB=R_B-R_A$ ⇒ [[$5,0\u{m}$]]`,
        r`L'écart $\theta_B-\theta_A=1,5-0,10\,t$ part de $1,5\u{rad}$ et diminue ; il atteint d'abord $-\pi$ : $0,10\,t=1,5+\pi$ ⇒ [[$t\approx46\u{s}$]]`,
        r`$\theta_B=1,5-0,20\,t$ ; $0,30\,t=1,5-0,20\,t$ ⇒ [[$t=3,0\u{s}$]]`] },
    { t: 'Quel angle pour tirer un traîneau ?', pts: '5,5', page: 2,
      intro: r`Un traîneau de masse $m=50\u{kg}$ est tiré à vitesse constante $v=1,5\u{m\cdot s^{-1}}$ sur un sol horizontal, sur $d=100\u{m}$, par une force $\vec F$ inclinée de β. Le frottement $f$ et la composante normale $R_N$ de la réaction du sol vérifient $f=k\,R_N$, avec $k=0,20$.`,
      fig: figL, w: 82,
      qs: [['1', r`Faire le bilan des forces et écrire les deux relations entre $F$, β, $f$, $R_N$ et $mg$.`], ['1,25', r`En déduire $F=\dfrac{k\,mg}{\cos\beta+k\sin\beta}$. Calculer $F$ pour $\beta=30°$.`], ['1', r`Calculer, pour $\beta=30°$, les travaux de $\vec F$ et du frottement, puis la puissance de $\vec F$.`],
        ['1', r`On pousse maintenant le traîneau vers le bas, avec le même angle de 30° sous l'horizontale. Calculer la force et son travail. Comparer et expliquer.`], ['1,25', r`Montrer que $W(\vec F)=\dfrac{k\,mg\,d}{1+k\tan\beta}$. Pour quel angle ce travail vaut-il $8,0\u{kJ}$ ?`]],
      sol: [r`Poids, réaction normale $\vec R_N$, frottement $\vec f$, traction $\vec F$. Mouvement rectiligne uniforme : leur somme est nulle. [[$F\cos\beta-f=0$]] et [[$R_N+F\sin\beta-mg=0$]]`,
        r`$F\cos\beta=k\,(mg-F\sin\beta)$ ⇒ $F(\cos\beta+k\sin\beta)=k\,mg$, d'où la relation. $F=\dfrac{100}{0,866+0,100}$ ⇒ [[$F\approx104\u{N}$]]`,
        r`$W(\vec F)=F\,d\cos30°$ ⇒ [[$W(\vec F)\approx9,0\times10^3\u{J}$]] ; $W(\vec f)=-F\cos30°\,d$ ⇒ [[$-9,0\times10^3\u{J}$]] ; $\mathcal P=Fv\cos30°$ ⇒ [[$\mathcal P\approx134\u{W}$]]`,
        r`On remplace $\beta$ par $-30°$ : $F'=\dfrac{100}{0,866-0,100}$ ⇒ [[$F'\approx131\u{N}$]] ; $W=F'd\cos30°$ ⇒ [[$\approx1,13\times10^4\u{J}$]]. En poussant, on appuie le traîneau sur le sol : $R_N$, donc le frottement, augmente.`,
        r`$W=F\,d\cos\beta=\dfrac{k\,mg\,d\cos\beta}{\cos\beta+k\sin\beta}$ ; on divise par $\cos\beta$. $1+0,20\tan\beta=\dfrac{10\,000}{8000}=1,25$ ⇒ $\tan\beta=1,25$ ⇒ [[$\beta\approx51°$]]`] },
  ] };
if (require.main === module) { const N = 5e5 / 8.31 / 300, F = b => 100 / (cos(b) + .2 * sin(b)); console.log(N, N * 4, 5 * 1e5 / 2.6e4 * 223 / 300, N * 8.31 * 217 / (32 * Math.PI / 3), N * 29 - N * 4, 6 / 63.5, 2 / 58.7, (6 / 63.5 + 2 / 58.7) * 6.02, 6 / 63.5 / (6 / 63.5 + 2 / 58.7), 6 / 8.96 + 2 / 8.9, 8.96 * (7 - 7.14 * (6 / 8.96 + 2 / 8.9)) / 1.82, Math.sqrt(1025 - 1000 * Math.cos(1.5)), F(30), F(30) * cos(30) * 100, F(30) * cos(30) * 1.5, F(-30), F(-30) * cos(30) * 100, 15 + 10 * Math.PI, Math.atan(1.25) * 57.2958); }
