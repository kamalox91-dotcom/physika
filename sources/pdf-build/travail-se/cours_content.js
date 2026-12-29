const { F, n, r, pi, sin, cos, RED, BLUE, GRN, VIO } = require('./h');
const intro = { sit: r`Pour charger un meuble dans un camion, on peut le soulever directement ou le tirer sur une rampe. La rampe demande une force plus petite, mais un trajet plus long. Une grue rapide et une grue lente soulèvent la même charge à la même hauteur : ont-elles fait le même « effort » ? Pour comparer ces situations, il faut **deux grandeurs** : le **travail**, qui tient compte de la force et du déplacement, et la **puissance**, qui tient compte de la durée.`,
  obj: [r`Calculer le travail d'une force constante et interpréter son signe.`, r`Calculer le travail du poids.`, r`Utiliser la somme des travaux dans un mouvement rectiligne uniforme.`, r`Calculer le travail d'un moment constant et d'un couple.`, r`Calculer une puissance moyenne et une puissance instantanée.`] };
const sec = [
 { t: "Travail d'une force constante", b: [
  { sub: 'Quand une force travaille-t-elle ?' },
  { p: r`Une force **travaille** si son point d'application se déplace et si elle n'est pas perpendiculaire à ce déplacement. Elle peut mettre un solide en mouvement, le freiner, le soulever, le faire tourner ou le déformer.` },
  { def: 'Force constante', x: r`Sa direction, son sens et sa valeur ne changent pas pendant le mouvement.` },
  { sub: 'Déplacement rectiligne' },
  { def: "Travail d'une force", x: r`Pour un solide en translation de $A$ à $B$ : $W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}=F\times AB\times\cos\alpha$, où $\alpha$ est l'angle entre $\vec F$ et $\overrightarrow{AB}$. $W$ est en **joule** (J), $F$ en newton et $AB$ en mètre.` },
  { fig: F.hor({ ob: 'caisse', a: 35, fo: [['F', 35, 50, RED]], d: 'AB' }), w: 92, cap: "α est l'angle entre la force et le déplacement" },
  { sub: 'Travail moteur, résistant ou nul' },
  { tab: [['Angle $\\alpha$', 'Signe de $\\cos\\alpha$', 'Travail', 'Effet de la force'], ['$0\\le\\alpha<90^\\circ$', 'positif', '$W>0$ : moteur', 'favorise le mouvement'], ['$\\alpha=90^\\circ$', 'nul', '$W=0$', 'ne travaille pas'], ['$90^\\circ<\\alpha\\le180^\\circ$', 'négatif', '$W<0$ : résistant', "s'oppose au mouvement"]] },
  { warn: r`Pour une force de frottement $\vec f$ opposée au déplacement, $\alpha=180^\circ$ : $W_{AB}(\vec f)=-f\times AB$.` },
  { exr: 'Le traîneau', q: r`On tire un traîneau sur $20\m$ avec une force de $100\N$ inclinée de $30^\circ$ par rapport au sol horizontal. Calculer le travail de cette force.`, s: [r`$W=F\,AB\cos\alpha=100\times20\times\cos30^\circ$ ⇒ [[$W\approx1,73\kJ$]], travail moteur.`] },
  { sub: 'Déplacement curviligne' },
  { prop: 'Trajet quelconque', x: r`On découpe la trajectoire en très petits segments et on additionne les travaux. Pour une force **constante**, on obtient $W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}$ : le travail ne dépend que des points de départ et d'arrivée.` },
  { warn: r`Une force de frottement change de direction sur une courbe : elle n'est pas constante. Si sa valeur $f$ est constante, $W(\vec f)=-f\times L$, où $L$ est la **longueur du chemin** parcouru.` } ] },
 { t: 'Travail du poids', b: [
  { p: r`Au voisinage de la Terre, le poids $\vec P=m\vec g$ est une force constante. On choisit un axe $Oz$ vertical dirigé **vers le haut**.` },
  { fig: F.axez(), w: 80, cap: 'AH = AB cos α = z_A − z_B'.replace('z_A', 'z<sub>A</sub>').replace('z_B', 'z<sub>B</sub>') },
  { p: r`$W_{AB}(\vec P)=mg\times AB\times\cos\alpha$. Dans le triangle rectangle $AHB$, $AB\cos\alpha=AH=z_A-z_B$, donc :` },
  { prop: 'Travail du poids', x: r`$W_{AB}(\vec P)=mg(z_A-z_B)$, avec $z_A$ l'altitude de départ et $z_B$ l'altitude d'arrivée. Il **ne dépend pas du chemin suivi**.` },
  { tab: [['Mouvement', 'Altitudes', 'Travail du poids'], ['Descente de $h$', '$z_A>z_B$', '$W=+mgh$ : moteur'], ['Montée de $h$', '$z_A<z_B$', '$W=-mgh$ : résistant'], ['Déplacement horizontal', '$z_A=z_B$', '$W=0$']] },
  { fig: F.chemins(), w: 82, cap: 'Trois chemins de A à B, un seul travail du poids : mgh' },
  { exr: 'Le randonneur', q: r`Un randonneur de $70\kg$ passe de l'altitude $1\,200\m$ à l'altitude $1\,500\m$ par un sentier de $2,5\km$. Calculer le travail de son poids ($g=10\Nkg$).`, s: [r`$W=mg(z_A-z_B)=700\times(1\,200-1\,500)$ ⇒ [[$W=-210\kJ$]]. La longueur du sentier n'intervient pas.`] } ] },
 { t: "Travail d'un ensemble de forces", b: [
  { prop: 'Somme des travaux', x: r`Pour un solide en **translation**, la somme des travaux des forces est égale au travail de leur somme : $\sum W_{AB}(\vec F_i)=\left(\sum\vec F_i\right)\cdot\overrightarrow{AB}$.` },
  { prop: 'Mouvement rectiligne uniforme', x: r`D'après le principe d'inertie, $\sum\vec F=\vec0$. Donc **la somme des travaux est nulle** : les travaux moteurs compensent les travaux résistants.` },
  { fig: F.inc({ al: 22, Lg: 170, fo: [['F', 'F', 42, GRN], ['P', 'P', 34, RED, { dx: 10, dy: -10 }], ['f', 'f', 30, VIO], ['R_N', 'N', 34, BLUE, { dx: -3 }]], len: 'L' }), w: 88, cap: 'Caisse tirée vers le haut à vitesse constante' },
  { p: r`Sur un plan incliné de longueur $L$ et de dénivellation $h=L\sin\alpha$, à la montée : $W(\vec P)=-mgh$ ; $W(\vec f)=-fL$ ; $W(\vec R_N)=0$ ; $W(\vec F)=FL$.` },
  { exr: 'La rampe', q: r`On tire une caisse de $50\kg$ à vitesse constante sur une rampe de $4,0\m$ qui s'élève de $1,0\m$. Les frottements valent $75\N$. Calculer la force $F$, parallèle à la rampe.`, s: [r`$W(\vec P)=-500\times1,0=-500\J$ ; $W(\vec f)=-75\times4,0=-300\J$ ; $W(\vec R_N)=0$`, r`Somme nulle : $W(\vec F)=800\J$ ; $F=\dfrac{800}{4,0}$ ⇒ [[$F=200\N$]], alors que le poids vaut $500\N$.`] } ] },
 { t: "Travail d'un moment constant et d'un couple", b: [
  { def: "Moment d'une force", x: r`Si $\vec F$ est perpendiculaire à l'axe et que sa droite d'action est à la distance $d$ de l'axe : $\Mo_\Delta(\vec F)=\pm F\,d$, en $\Nm$. Le signe dépend du sens positif de rotation choisi.` },
  { fig: F.cle(), w: 76, cap: "La force F fait tourner la clé autour de l'axe passant par O" },
  { p: r`Pour une petite rotation $\Delta\theta$, $M$ parcourt l'arc $d\,\Delta\theta$, dans la direction de $\vec F$. Le travail vaut $F\,d\,\Delta\theta=\Mo\,\Delta\theta$. En additionnant les petites rotations :` },
  { prop: "Travail d'une force de moment constant", x: r`$W=\Mo_\Delta(\vec F)\times\Delta\theta$, avec $\Mo$ en $\Nm$ et $\Delta\theta$ en **radian**.` },
  { def: 'Couple de deux forces', x: r`Deux forces de même valeur $F$, parallèles et de sens contraires, dont les droites d'action sont distantes de $d$. Leur somme est nulle, mais elles font tourner le solide. Moment du couple : $\Mo=F\,d$.` },
  { fig: F.volant(), w: 58, cap: 'Couple exercé sur un volant de diamètre D' },
  { prop: "Travail d'un couple", x: r`$W=\Mo\,\Delta\theta$ si le moment $\Mo$ est constant. Pour $N$ tours, $\Delta\theta=2\pi N$.` },
  { warn: r`Si le solide tourne à vitesse constante, la somme des moments est nulle : le moment moteur compense le moment résistant.` },
  { exr: 'Le tournevis électrique', q: r`Un tournevis électrique exerce un couple de moment $1,5\Nm$. Calculer son travail pour $20$ tours.`, s: [r`$\Delta\theta=20\times2\pi=40\pi\rad$ ; $W=1,5\times40\pi$ ⇒ [[$W\approx${n(60 * pi)}\J$]]`] } ] },
 { t: "Puissance d'une force", b: [
  { def: 'Puissance moyenne', x: r`$\P_m=\dfrac{W}{\Delta t}$ : travail effectué par unité de durée. Unité : le **watt** (W), $1\W=1\J$ par seconde.` },
  { def: 'Puissance instantanée', x: r`Translation : $\P=\vec F\cdot\vec v=F\,v\cos\alpha$. Rotation : $\P=\Mo\,\omega$, avec $\omega$ en $\rads$.` },
  { p: r`**Démonstration.** Pendant une très petite durée $\Delta t$, le déplacement est $\vec v\,\Delta t$. Le travail vaut $\vec F\cdot\vec v\,\Delta t$ et la puissance $\dfrac{\vec F\cdot\vec v\,\Delta t}{\Delta t}=\vec F\cdot\vec v$. En rotation, $\Delta\theta=\omega\,\Delta t$ donne $\P=\Mo\,\omega$.` },
  { tab: [['Grandeur', 'Translation', 'Rotation'], ['Travail', '$F\\times AB\\times\\cos\\alpha$', '$\\mathcal M\\,\\Delta\\theta$'], ['Puissance', '$F\\,v\\cos\\alpha$', '$\\mathcal M\\,\\omega$']] },
  { ex: r`**Ordres de grandeur.** Lampe : $10\W$ ; cycliste : $100$ à $200\W$ ; perceuse : $500\W$ ; voiture : quelques dizaines de $\kW$ ; éolienne : quelques $\MW$. Autre unité d'énergie : $1\kWh=3,6\times10^6\J$.` },
  { fig: F.grue(), w: 76, cap: 'À vitesse constante, la tension du câble est égale au poids' },
  { exr: 'La grue', q: r`Une grue soulève une charge de $300\kg$ à la vitesse constante de $0,50\ms$ sur $10\m$. Calculer la puissance de la tension du câble, puis son travail.`, s: [r`$T=mg=3\,000\N$ ; $\P=T\,v=3\,000\times0,50$ ⇒ [[$\P=1,5\kW$]]`, r`$\Delta t=\dfrac{10}{0,50}=20\s$ ; $W=\P\,\Delta t$ ⇒ [[$W=30\kJ$]] ; vérification : $T\,h=3\,000\times10$.`] } ] } ];
const bilan = [['force constante', r`$W=F\,AB\cos\alpha$`], ['travail du poids', r`$W=mg(z_A-z_B)$`], ['frottements', r`$W=-f\,L$`], ['vitesse constante', r`$\sum W=0$`], ['moment constant', r`$W=\Mo\,\Delta\theta$`], ['puissance moyenne', r`$\P_m=\dfrac W{\Delta t}$`], ['translation', r`$\P=F\,v\cos\alpha$`], ['rotation', r`$\P=\Mo\,\omega$`]];
const meth = [r`Choisir le système et faire le bilan des forces.`, r`Placer le déplacement et l'angle de chaque force.`, r`Prévoir le signe : moteur, résistant ou nul.`, r`Écrire la relation littérale, convertir, calculer.`, r`Vitesse constante ? Écrire que la somme des travaux est nulle.`];
const flash = [r`Une force de $40\N$ fait un angle de $60^\circ$ avec un déplacement de $5,0\m$. Calculer son travail.`, r`Un livre de $1,2\kg$ tombe de $2,0\m$. Calculer le travail de son poids ($g=10\Nkg$).`, r`Une force motrice de $500\N$ agit sur une voiture qui roule à $20\ms$. Calculer sa puissance.`, r`Un couple de moment $4,0\Nm$ fait tourner un solide de $5$ tours. Calculer son travail.`];
const flashR = [r`$100\J$`, r`$24\J$`, r`$10\kW$`, r`$40\pi\approx126\J$`];
module.exports = { intro, sec, bilan, meth, flash, flashR };
