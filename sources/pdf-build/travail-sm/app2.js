const { F, n, r, pi, w, sin, cos, RED, BLUE, GRN, VIO, serie } = require('./h'); const { ex, X } = serie();
const data = r`**Consigne.** Citer la relation utilisée, donner le signe de chaque travail et vérifier l'unité du résultat. On prend $g=10\Nkg$ et on néglige l'action de l'air.`;
X('Vrai ou faux, avec justification', 1, r`Répondre par vrai ou faux et justifier en une phrase.`,
  [r`Une force qui s'exerce sur un objet en mouvement travaille toujours.`, r`Une force constante ne travaille pas sur un trajet fermé.`, r`Une force de valeur constante est une force constante.`, r`Si la somme des travaux est nulle entre $A$ et $B$, le mouvement est forcément uniforme.`],
  [r`[[Faux]] : elle ne travaille pas si elle reste perpendiculaire au déplacement.`, r`[[Vrai]] : $W=\vec F\cdot\overrightarrow{AA}=0$.`, r`[[Faux]] : sa direction peut changer, comme celle d'un frottement sur une piste courbe.`, r`[[Faux]] : le solide peut accélérer puis ralentir entre $A$ et $B$.`],
  ["Cherche un contre-exemple simple pour chaque phrase.", "Une force constante garde sa direction, son sens et sa valeur.", 'signe']);
X('La caisse sur le toboggan', 2, r`Un colis de $6,0\kg$ glisse sans frottement sur un plan incliné de longueur $L=3,5\m$, qui fait un angle $\alpha$ avec l'horizontale.`,
  [r`Exprimer le travail du poids en fonction de $m$, $g$, $L$ et $\alpha$.`, r`Le calculer pour $\alpha=30\dg$. Quel est le travail de la réaction du plan ?`, r`Pour quel angle ce travail est-il égal à $150\J$ ?`],
  [r`$z_A-z_B=L\sin\alpha$ ⇒ [[$W(\vec P)=mgL\sin\alpha$]]`, r`$60\times3,5\times0,50$ ⇒ [[$W(\vec P)=105\J$]] ; sans frottement, $\vec R$ est perpendiculaire au plan ⇒ [[$W(\vec R)=0$]]`, r`$\sin\alpha=\dfrac{150}{210}\approx0,714$ ⇒ [[$\alpha\approx${n(Math.asin(150 / 210) * 180 / pi)}\dg$]]`],
  ["Exprime la dénivellation avec L et sin α.", "Isole sin α dans l'expression littérale.", 'pente'], { w: 60, fig: F.inc({ ob: 'valise', sens: -1, al: 28, Lg: 140, fo: [['P', 'P', 30, RED, { dx: 10, dy: -8 }], ['R', 'N', 30, BLUE]], len: 'L' }) });
X('La bille dans le bol', 2, r`Une bille de masse $m=50\g$ part de $A$ et glisse sur une piste en quart de cercle de rayon $R=40\cm$ et de centre $O$. On repère sa position $M$ par l'angle $\theta$ entre $\overrightarrow{OA}$, horizontal, et $\overrightarrow{OM}$.`,
  [r`Montrer que la dénivellation entre $A$ et $M$ est $R\sin\theta$.`, r`Calculer $W_{AM}(\vec P)$ pour $\theta=30\dg$, puis pour $\theta=90\dg$.`, r`Pour quel angle le travail est-il égal aux trois quarts du travail total ?`],
  [r`$M$ est à la distance $R\sin\theta$ sous l'horizontale de $O$, qui contient $A$.`, r`$W=mgR\sin\theta$ : $0,50\times0,40\times0,50$ ⇒ [[$0,10\J$]] ; pour $90\dg$ ⇒ [[$0,20\J$]]`, r`$\sin\theta=0,75$ ⇒ [[$\theta\approx${n(Math.asin(.75) * 180 / pi)}\dg$]]`],
  ["Projette le segment OM sur la verticale.", "Le travail du poids ne dépend que de la dénivellation.", 'courbe'], { w: 38, fig: F.gout({ demi: 0, th: 40 }) });
X('Lire W en fonction de θ', 2, r`Le graphe donne le travail $W$ d'un couple moteur de moment constant en fonction de l'angle de rotation $\theta$ d'un arbre.`,
  [r`Pourquoi obtient-on une droite passant par l'origine ? Que vaut sa pente ?`, r`En déduire le moment du couple.`, r`L'arbre met $4,0\s$ pour tourner de $50\rad$ à vitesse constante. Calculer la puissance.`],
  [r`$W=\Mo\,\theta$ avec $\Mo$ constant : [[la pente est le moment $\Mo$]].`, r`$\Mo=\dfrac{600}{50}$ ⇒ [[$\Mo=12\Nm$]]`, r`$\P=\dfrac{600}{4,0}$ ⇒ [[$\P=150\W$]] ; de même $\Mo\,\omega=12\times12,5$.`],
  ["Compare W = M·θ à y = a·x.", "Choisis un point facile à lire, loin de l'origine.", 'graphe'], { w: 64, fig: F.gr({ xmax: 60, ymax: 800, xt: 10, yt: 200, mx: 2, my: 40, xlab: 'θ (rad)', ylab: 'W (J)', se: [{ p: [[0, 0], [60, 720]] }] }) });
X('Du cheval-vapeur au kilowattheure', 1, r`Le cheval-vapeur (ch) est la puissance nécessaire pour élever une masse de $75\kg$ d'un mètre en une seconde. On prend ici $g=9,81\Nkg$.`,
  [r`Retrouver la valeur du cheval-vapeur en watt.`, r`Convertir la puissance d'un moteur de $90$ ch en $\kW$.`, r`Ce moteur fonctionne à $30\,\%$ de sa puissance pendant $2\h$. Calculer l'énergie fournie en $\kWh$ et en joule.`],
  [r`$\P=\dfrac{75\times9,81\times1}{1}$ ⇒ [[$1$ ch $\approx736\W$]]`, r`$90\times736$ ⇒ [[$\approx66,2\kW$]]`, r`$0,30\times66,2\times2$ ⇒ [[$\approx${n(.3 * 90 * .73575 * 2)}\kWh$]] $\approx1,43\times10^8\J$`],
  ["Calcule le travail du poids pour un mètre, puis divise par la durée.", "1 kWh = 3,6×10^{6} J.", 'puiss']);
X('La locomotive', 2, r`Une locomotive tire un train à la vitesse constante de $108\kmh$ sur une voie horizontale. La force motrice a une valeur de $60\kN$.`,
  [r`Calculer la puissance de la force motrice.`, r`Calculer le travail de cette force sur $15\km$, en $\MJ$, puis en $\kWh$.`, r`Donner, sans calcul, le travail de la résistance à l'avancement sur ce trajet. Justifier.`],
  [r`$\P=F\,v=6,0\times10^4\times30$ ⇒ [[$\P=1,8\MW$]]`, r`$W=6,0\times10^4\times1,5\times10^4$ ⇒ [[$W=900\MJ=250\kWh$]]`, r`Somme des travaux nulle ⇒ [[$-900\MJ$]]`],
  ["Convertis la vitesse en m·s^{−1}.", "À vitesse constante, la force motrice compense exactement la résistance.", 'puiss']);
X('La vis et le tournevis', 2, r`Pour enfoncer une vis, il faut un couple de moment constant $\Mo=0,80\Nm$. Le manche du tournevis a un diamètre $D=30\mm$. La vis avance de $1,2\mm$ par tour et doit entrer de $36\mm$.`,
  [r`Calculer la valeur des forces du couple exercé par les doigts sur le bord du manche.`, r`Calculer le nombre de tours, puis le travail du couple.`, r`Une visseuse fait ce travail en $6,0\s$. Calculer sa puissance moyenne.`],
  [r`$F=\dfrac\Mo D=\dfrac{0,80}{0,030}$ ⇒ [[$F\approx26,7\N$]]`, r`$N=\dfrac{36}{1,2}=30$ tours ; $W=0,80\times60\pi$ ⇒ [[$W\approx${n(48 * pi)}\J$]]`, r`$\P_m=\dfrac{151}{6,0}$ ⇒ [[$\P_m\approx${n(8 * pi)}\W$]]`],
  ["Moment d'un couple : M = F·D.", "Convertis les tours en radians avant de calculer W.", 'moment']);
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
