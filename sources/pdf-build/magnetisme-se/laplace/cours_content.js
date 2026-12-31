const { F, n, r, tan, atan, mN, pi } = require('../h'); const { SC, T, M, PT, DS, A, VL, SEC, L, HD, VC } = F;
const g = (s, x, w, h, y = 0) => s.replace('<svg class="fsvg"', `<svg x="${x}" y="${y}" width="${w}" height="${h}"`);
const intro = { sit: r`Amine ouvre un vieux ventilateur. Il trouve un aimant et une bobine de fil de cuivre, mais aucun autre mécanisme. Pourtant, dès qu'il ferme l'interrupteur, l'axe se met à tourner. Il inverse les fils de la pile : l'axe tourne dans l'autre sens. Quelle force fait bouger un fil parcouru par un courant ?`,
  obj: [r`Mettre en évidence la force de Laplace.`, r`Trouver sa direction et son sens avec la main droite.`, r`Calculer sa valeur : $F=I\cdot L\cdot B\cdot\sin\alpha$.`, r`Étudier l'équilibre ou le mouvement d'un conducteur.`, r`Expliquer le haut-parleur, le moteur et la conversion d'énergie.`] };
const sec = [
 { t: "Une force sur un conducteur parcouru par un courant", b: [
  { sub: "L'expérience des rails de Laplace" },
  { p: r`Une tige de cuivre est posée sur deux rails conducteurs, entre les branches d'un aimant en U. Dès que le courant passe, la tige roule sur les rails.` },
  { fig: F.rails({ i: 1, b: -1, f: 1, pm: 1 }), w: 82, cap: "Rails vus de dessus : le champ est perpendiculaire à la feuille" },
  { tab: [['On change…', 'Observation'], ['rien : circuit ouvert', 'la tige reste immobile'], ['le sens du courant', "la tige part dans l'autre sens"], ["les pôles de l'aimant", "la tige part dans l'autre sens"], ['le courant et les pôles', 'la tige garde son premier sens']] },
  { prop: 'Force de Laplace', x: r`Un conducteur parcouru par un courant et placé dans un champ magnétique subit une force appelée **force électromagnétique** ou **force de Laplace**. Son sens dépend du sens du courant et du sens de $\B$.` } ] },
 { t: 'La loi de Laplace', b: [
  { def: 'Énoncé', x: r`Une portion rectiligne de conducteur, de longueur $L$, parcourue par un courant $I$ et placée dans un champ uniforme $\B$, subit la force $\vec F=I\cdot\vec L\wedge\B$, où $\vec L$ a le sens du courant.` },
  { prop: 'Point d’application et direction', x: r`$\vec F$ est appliquée au **milieu de la partie placée dans le champ**. Elle est **perpendiculaire au conducteur et à $\B$**.` },
  { prop: 'Valeur', x: r`[[$F=I\cdot L\cdot B\cdot\lvert\sin\alpha\rvert$]] avec $I$ en ampères, $L$ en mètres, $B$ en teslas, $F$ en newtons ; $\alpha$ est l'angle entre le conducteur et $\B$.` },
  { sub: 'Trouver le sens' },
  { def: 'Règle des trois doigts de la main droite', x: r`**Pouce** : sens du courant $I$. **Index** : sens de $\B$. **Majeur**, plié perpendiculairement aux deux autres : sens de $\vec F$.` },
  { fig: F.cass([[0, 'o', { f: 1 }], [90, 'i', { f: 1 }], ['o', 0, { f: 1 }], [0, 90, { f: 1 }]]), w: 118, cap: 'Vérifier chaque cas avec la main droite. Dans le cas 4, la force vient vers nous (⊙)' },
  { prop: 'Cas particuliers', x: r`Conducteur **perpendiculaire** à $\B$ : $F=I\cdot L\cdot B$, valeur maximale. Conducteur **parallèle** à $\B$ : $F=0$.` },
  { exr: 'Appliquer la formule', q: r`Un conducteur de $20\cm$, parcouru par $3,0\A$, est dans un champ $B=0,10\T$. Calculer $F$ pour $\alpha=90\dg$, puis $30\dg$.`, s: [r`$F=3,0\times0,20\times0,10$ ⇒ [[$F=60\mN$]] ; $60\times\sin30\dg$ ⇒ [[$F=30\mN$]]`] },
  { warn: r`$L$ est seulement la longueur **placée dans le champ**, en mètres. Un fil de $50\cm$ qui traverse un aimant large de $4\cm$ compte pour $L=0,04\,\mathrm m$.` } ] },
 { t: "Équilibre et mouvement d'un conducteur", b: [
  { sub: 'Une tige suspendue' },
  { fig: SC(400, 148, g(F.bal({ a: 0, i: 1, b: -90 }), 0, 200, 148) + g(F.bal({ a: 24, i: 1, b: -90, f: 1 }), 200, 200, 148)), w: 124, cap: 'Tige vue en bout. À gauche, courant très faible ; à droite, équilibre avec un courant plus fort' },
  { prop: "À l'équilibre", x: r`$\vec P+\vec T+\vec F=\vec 0$. Si $\vec F$ est horizontale : [[$\tan\theta=\dfrac{F}{mg}=\dfrac{I\,L\,B}{mg}$]]` },
  { exr: "Mesurer un champ avec un angle", q: r`$m=10\,\mathrm g$ ; $L=5,0\cm$ ; $I=4,0\A$ ; on mesure $\theta=17\dg$. $g=10\Nkg$. Calculer $B$.`, s: [r`$F=mg\tan\theta=0,10\times\tan17\dg\approx${n(.1 * tan(17), 2)}\N$ ; $B=\dfrac{F}{IL}$ ⇒ [[$B\approx${n(.1 * tan(17) / .2, 2)}\T$]]`] },
  { sub: 'La balance de Cotton' },
  { fig: F.cot({ i: 1, b: 1, f: 1, dim: 1 }), w: 92, cap: "La masse m équilibre la force de Laplace sur la partie CD" },
  { prop: 'Équilibre de la balance', x: r`Les moments par rapport à l'axe $O$ sont égaux : $F\cdot d=mg\cdot d'$ ⇒ [[$B=\dfrac{m\,g\,d'}{I\cdot CD\cdot d}$]]. Les forces sur les arcs de centre $O$ passent par $O$ : leur moment est nul.` },
  { sub: 'Travail de la force de Laplace' },
  { p: r`Sur les rails, la force est constante et parallèle au déplacement $d$ de la tige.` },
  { prop: 'Travail et puissance', x: r`[[$W(\vec F)=F\cdot d=I\cdot L\cdot B\cdot d$]] et $\P=F\cdot v$. Ce travail peut augmenter l'énergie cinétique : $\Delta E_c=\sum W$.` },
  { exr: 'La tige accélère', q: r`$F=0,20\N$ sur $d=50\cm$, $m=50\,\mathrm g$, sans frottement, départ au repos. Calculer la vitesse finale.`, s: [r`$\dfrac12mv^2=F\cdot d=0,10\,\mathrm J$ ⇒ $v=\sqrt{\dfrac{2\times0,10}{0,050}}$ ⇒ [[$v=2,0\ms$]]`] },
  { exr: 'Retenir une tige sur une pente', q: r`Les rails sont inclinés de $\alpha=30\dg$ et $\B$ est perpendiculaire aux rails. $m=20\,\mathrm g$, $\ell=10\cm$, $B=0,25\T$. Calculer l'intensité qui maintient la tige immobile, sans frottement.`, s: [r`$\vec F$ est parallèle aux rails, vers le haut : $F=mg\sin30\dg=0,20\times0,5=0,10\N$ ; $I=\dfrac{F}{\ell B}$ ⇒ [[$I=4,0\A$]]`] } ] },
 { t: 'Applications de la force de Laplace', b: [
  { sub: 'Le haut-parleur' },
  { fig: F.hp({ i: 1, b: 1, f: 1 }), w: 84, cap: 'Haut-parleur en coupe : la bobine est dans le champ radial de l’aimant' },
  { p: r`La bobine est collée à une membrane. Quand le courant change de sens, la force change de sens aussi : la membrane **vibre** à la fréquence du courant et produit un **son**.` },
  { sub: 'Le moteur à courant continu' },
  { fig: F.mot({ a: 25, f: 1 }), w: 78, cap: 'Bobine vue en bout : les deux forces forment un couple' },
  { p: r`Les deux côtés de la bobine (le **rotor**) sont parcourus par des courants de sens contraires. Les forces sont opposées et forment un **couple** qui fait tourner la bobine dans le champ du **stator**. Le **collecteur** et les **balais** inversent le courant à chaque demi-tour : la rotation garde le même sens.` },
  { prop: 'Bobine de N spires', x: r`Chaque spire apporte sa force. Sur un côté de longueur $L$ perpendiculaire à $\B$ : [[$F=N\cdot I\cdot L\cdot B$]]` },
  { exr: 'La bobine accrochée au dynamomètre', q: r`Le côté inférieur d'une bobine ($N=100$, $L=5,0\cm$) est dans un champ $B=0,12\T$. $I=0,50\A$. De combien varie l'indication du dynamomètre ?`, s: [r`$F=100\times0,50\times0,050\times0,12$ ⇒ [[$0,30\N$]] ; en plus ou en moins selon le sens du courant.`] } ] },
 { t: 'Le couplage électromécanique', b: [
  { fig: SC(360, 128, [[20, 'Moteur, haut-parleur', 'énergie électrique', 'énergie mécanique', F.BLUE, F.GRN], [86, 'Aimant tournant devant une bobine', 'énergie mécanique', 'énergie électrique', F.GRN, F.BLUE]].map(k => F.R(104, k[0], 152, 26, { fill: '#fee2e2', rx: 5 }) + T(180, k[0] + 16, k[1], { size: 8.4, bold: true }) + T(48, k[0] + 9, k[2], { size: 8.2, color: k[4] }) + A(8, k[0] + 15, 102, k[0] + 15, { c: k[4], w: 2 }) + T(310, k[0] + 9, k[3], { size: 8.2, color: k[5] }) + A(258, k[0] + 15, 352, k[0] + 15, { c: k[5], w: 2 }) + A(180, k[0] + 27, 180, k[0] + 40, { c: F.RED, w: 1.6 }) + T(190, k[0] + 39, 'chaleur', { size: 8, color: F.RED, anchor: 'start' })).join('')), w: 130, cap: 'Deux conversions inverses' },
  { def: 'Couplage électromécanique', x: r`Un dispositif formé d'une bobine et d'un aimant peut convertir l'énergie **électrique en énergie mécanique** (moteur, haut-parleur) ou l'énergie **mécanique en énergie électrique** (aimant tournant devant une bobine : dynamo, alternateur).` },
  { exr: "Bilan d'un moteur", q: r`Un moteur reçoit $20\W$. Il perd $4,0\W$ par effet Joule et $1,0\W$ par frottement. Calculer la puissance utile et le rendement.`, s: [r`$\P_u=20-5,0$ ⇒ [[$15\W$]] ; $\rho=\dfrac{15}{20}$ ⇒ [[$75\,\%$]]`] } ] } ];
const bilan = [['loi de Laplace', r`$F=I\,L\,B\,\sin\alpha$`], ['conducteur ⟂ B', r`$F=I\cdot L\cdot B$`], ['conducteur ∥ B', r`$F=0$`], ['main droite', r`pouce $I$, index $B$, majeur $F$`], ['tige suspendue', r`$\tan\theta=\dfrac{F}{mg}$`], ['balance de Cotton', r`$F\cdot d=mg\cdot d'$`], ['travail', r`$W=F\cdot d$`], ['bobine', r`$F=N\,I\,L\,B$`]];
const meth = [r`Placer sur le schéma le sens du courant et $\B$ ($\odot$, $\otimes$ ou flèche).`, r`Trouver le sens de $\vec F$ avec la main droite.`, r`Repérer la longueur dans le champ et l'angle $\alpha$, puis calculer $F$.`, r`Faire le bilan des autres forces : poids, réaction, tension.`, r`Repos ou vitesse constante : équilibre. Mouvement accéléré : travail et énergie cinétique.`];
const methT = 'étudier un conducteur dans un champ';
const flash = [r`Le courant double et $B$ est divisé par $2$. Que devient $F$ ?`, r`Un conducteur est parallèle à $\B$. Que vaut $F$ ?`, r`Calculer $F$ pour $I=2,0\A$, $L=10\cm$, $B=0,50\T$, $\alpha=90\dg$.`, r`Quelle conversion d'énergie réalise un haut-parleur ?`];
const flashR = [r`elle ne change pas`, r`$0$`, r`$0,10\N$`, r`électrique → mécanique`];
module.exports = { intro, sec, bilan, meth, methT, flash, flashR };
