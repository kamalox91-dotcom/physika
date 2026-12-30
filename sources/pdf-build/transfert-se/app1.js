const { F, n, r, serie } = require('./h'); const { ex, X } = serie();
const data = r`**À retenir.** Récepteur : $\P=U_{AB}\,I$ et $W=U_{AB}\,I\,\Delta t$. Conducteur ohmique : $\P_J=R\,I^2$ et $W_J=R\,I^2\,\Delta t$. Générateur : $\P=U_{PN}\,I$. On rappelle que $1\kWh=3,6\times10^6\J$.`;
X("Des appareils qui convertissent l'énergie", 1, r`On considère les dipôles suivants : lampe à incandescence, moteur de ventilateur, électrolyseur, pile qui débite, radiateur électrique, photopile éclairée.`,
  [r`Classer ces dipôles en récepteurs et en générateurs.`, r`Pour chaque récepteur, indiquer la forme d'énergie recherchée par l'utilisateur.`, r`Quelle forme d'énergie est présente dans tous les récepteurs, voulue ou non ? Donner le nom de cet effet.`],
  [r`[[Récepteurs]] : lampe, moteur, électrolyseur, radiateur. [[Générateurs]] : pile, photopile.`, r`Lampe : rayonnement ; moteur : énergie mécanique ; électrolyseur : énergie chimique ; radiateur : énergie thermique.`, r`L'énergie [[thermique]] : c'est l'[[effet Joule]].`],
  ["Un générateur fournit l'énergie électrique au reste du circuit.", "Touche un appareil qui a fonctionné : que remarques-tu ?", 'conv']);
X("Le phare d'une moto", 1, r`Un phare porte les indications $12\V$ et $21\W$. Il fonctionne normalement pendant $2,0\h$.`,
  [r`Que représentent ces deux indications ?`, r`Calculer l'intensité du courant qui traverse la lampe.`, r`Calculer l'énergie reçue, en joule puis en wattheure.`],
  [r`Tension et puissance [[nominales]] : les valeurs du fonctionnement normal.`, r`$I=\dfrac{\P}{U}=\dfrac{21}{12}$ ⇒ [[$I=1,75\A$]]`, r`$W=21\times7\,200$ ⇒ [[$W\approx1,51\times10^5\J$]] ; $W=21\times2,0$ ⇒ [[$42\Wh$]]`],
  ["La puissance reçue est le produit U·I.", "Pour des joules, la durée doit être en secondes ; pour des Wh, en heures.", 'puis']);
X('Le fer à repasser', 1, r`La semelle d'un fer à repasser est chauffée par un conducteur ohmique de résistance $R=44\Om$, branché sous une tension de valeur $U=230\V$. On lui applique les lois du courant continu.`,
  [r`Calculer l'intensité du courant.`, r`Calculer de deux façons la puissance dissipée par effet Joule.`, r`Calculer l'énergie thermique produite en $15\mn$, en $\kJ$ puis en $\kWh$.`],
  [r`$I=\dfrac UR=\dfrac{230}{44}$ ⇒ [[$I\approx${n(230 / 44)}\A$]]`, r`$\P_J=U\,I$ ou $\P_J=\dfrac{U^2}R=\dfrac{230^2}{44}$ ⇒ [[$\P_J\approx1,20\kW$]]`, r`$W_J=1\,202\times900$ ⇒ [[$\approx${n(230 * 230 / 44 * .9)}\kJ$]] $\approx${n(230 * 230 / 44 / 4000)}\kWh$`],
  ["Commence par la loi d'Ohm : U = R·I.", "Tu peux utiliser R·I^{2}, U·I ou {{U^{2}|R}}.", 'joule']);
X('Récepteur ou générateur ?', 2, r`Trois dipôles sont traversés par des courants dont le sens réel est indiqué. On a mesuré $U_{AB}=+6,0\V$ pour chacun. Les intensités valent $0,50\A$ pour le dipôle 1, $2,0\A$ pour le dipôle 2 et $40\mA$ pour le dipôle 3.`,
  [r`Pour chaque dipôle, dire si le courant va vers les potentiels décroissants.`, r`En déduire les récepteurs et le générateur.`, r`Calculer la puissance électrique échangée par chaque dipôle.`],
  [r`$V_A>V_B$. Dipôles 1 et 3 : de $A$ vers $B$, [[oui]] ; dipôle 2 : de $B$ vers $A$, [[non]].`, r`1 et 3 : [[récepteurs]] (tension et courant en sens contraires) ; 2 : [[générateur]] (même sens).`, r`1 reçoit [[$3,0\W$]] ; 2 fournit [[$12\W$]] ; 3 reçoit $6,0\times0,040$ ⇒ [[$0,24\W$]]`],
  ["U_{AB} positive signifie que A est au potentiel le plus haut.", "Dans un récepteur, le courant entre par la borne au potentiel le plus haut.", 'conv'], { w: 104, fig: F.dip([{ n: 1 }, { n: 2, i: -1 }, { n: 3 }]) });
X('Lire un compteur', 2, r`Un four électrique fonctionne seul dans une cuisine. On relève le compteur au début et à la fin de la cuisson, qui dure $30\mn$.`,
  [r`Calculer l'énergie électrique reçue par le four, en $\kWh$ puis en $\MJ$.`, r`Calculer la puissance moyenne du four.`, r`Le kilowattheure est facturé $1,20\DH$. Calculer le coût de la cuisson.`],
  [r`$4\,826,4-4\,825,3$ ⇒ [[$1,1\kWh$]] $=1,1\times3,6$ ⇒ [[$\approx${n(1.1 * 3.6)}\MJ$]]`, r`$\P=\dfrac{1,1\kWh}{0,50\h}$ ⇒ [[$2,2\kW$]]`, r`$1,1\times1,20$ ⇒ [[$1,32\DH$]]`],
  ["L'énergie est la différence des deux relevés.", "kWh divisé par h donne des kW.", 'ener'], { w: 72, fig: F.compteur([['début', '4825,3'], ['fin', '4826,4']]) });
X('Une pile, une lampe, une résistance', 2, r`Dans ce circuit, la pile maintient $U_{PN}=9,0\V$ entre ses bornes. On mesure $I=0,20\A$ et $U_1=6,0\V$ aux bornes de la lampe.`,
  [r`Calculer la tension $U_2$ aux bornes du conducteur ohmique, puis sa résistance $R$.`, r`Calculer la puissance fournie par la pile et les puissances reçues par la lampe et par le conducteur ohmique.`, r`Vérifier la conservation de l'énergie.`],
  [r`$U_2=9,0-6,0=3,0\V$ ; $R=\dfrac{3,0}{0,20}$ ⇒ [[$R=15\Om$]]`, r`Pile : [[$1,8\W$]] ; lampe : [[$1,2\W$]] ; conducteur ohmique : [[$0,60\W$]]`, r`$1,2+0,60=1,8\W$ : la puissance fournie est [[égale à la somme des puissances reçues]].`],
  ["En série, les tensions s'additionnent et I est la même partout.", "Pour chaque dipôle : P = U·I.", 'bilan'], { w: 66, fig: F.loop({ g: { t: 'B', u: 'U_PN' }, top: [{ t: 'L', l: 'lampe', u: 'U_1' }, { t: 'R', l: 'R', m: 1, u: 'U_2' }], H: 100 }) });
X('Énergie en fonction du temps', 2, r`Le graphe donne l'énergie électrique reçue par deux appareils (1) et (2), branchés sous $230\V$.`,
  [r`Pourquoi les graphes sont-ils des droites passant par l'origine ? Que représente la pente ?`, r`Déterminer la puissance de chaque appareil.`, r`Calculer l'intensité du courant dans l'appareil (1).`],
  [r`Puissance constante : $W=\P\,\Delta t$. La pente est la [[puissance]].`, r`(1) : $\dfrac{180\times10^3}{120}$ ⇒ [[$1\,500\W$]] ; (2) : $\dfrac{60\times10^3}{120}$ ⇒ [[$500\W$]]`, r`$I=\dfrac{1\,500}{230}$ ⇒ [[$I\approx${n(1500 / 230)}\A$]]`],
  ["Compare W = P·Δt à y = a·x.", "Attention : l'énergie est en kJ sur le graphe.", 'graphe'], { w: 68, fig: F.gr({ xmax: 120, ymax: 200, xt: 20, yt: 50, mx: 4, my: 10, xlab: 't (s)', ylab: 'W (kJ)', se: [{ p: [[0, 0], [120, 180]], l: [84, 142, '(1)'] }, { p: [[0, 0], [120, 60]], c: '#c62828', l: [84, 52, '(2)'] }] }) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
