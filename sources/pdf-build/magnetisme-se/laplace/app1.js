const { F, n, r, serie, mN } = require('../h'); const { ex, X } = serie();
const data = r`**Données.** Loi de Laplace : $F=I\cdot L\cdot B\cdot\sin\alpha$, avec $\alpha$ l'angle entre le conducteur et $\B$. $g=10\Nkg$. $\odot$ : vers nous ; $\otimes$ : vers l'arrière de la feuille.`;
X('Calculer une force de Laplace', 1, r`Un conducteur rectiligne de longueur $L=12\cm$ est parcouru par un courant $I=5,0\A$. Il est placé dans un champ uniforme $B=40\mT$, perpendiculaire au conducteur.`,
  [r`Calculer la valeur de la force de Laplace.`, r`On tourne le conducteur : il fait maintenant un angle de $30\dg$ avec $\B$. Calculer la nouvelle valeur.`, r`Que vaut la force si le conducteur est parallèle à $\B$ ?`],
  [r`$\sin90\dg=1$ ⇒ $F=5,0\times0,12\times0,040$ ⇒ [[$F=${mN(.024, 2)}$]]`, r`$F=5,0\times0,12\times0,040\times\sin30\dg$ ⇒ [[$F=${mN(.012, 2)}$]]`, r`$\sin0\dg=0$ ⇒ [[$F=0$]]`],
  ["Convertis la longueur en mètres et le champ en teslas.", "L'angle est celui entre le conducteur et B.", 'force']);
X('Trouver le sens de la force', 2, r`Dans chaque cas, un conducteur parcouru par un courant $I$ est placé dans un champ magnétique uniforme.`,
  [r`Recopier les trois schémas et représenter la force $\vec F$.`, r`Quelle règle as-tu utilisée ? Que montre chaque doigt ?`, r`Dans le cas 1, on inverse à la fois le courant et le champ. Que devient le sens de $\vec F$ ?`],
  [r`Cas 1 : [[vers le bas]] ; cas 2 : [[vers la gauche]] ; cas 3 : [[vers le haut]].`, r`Les trois doigts de la [[main droite]] : le pouce montre le courant, l'index montre $\B$, le majeur donne $\vec F$.`, r`Chaque inversion change le sens de $\vec F$ ; deux inversions se compensent ⇒ [[le sens ne change pas]].`],
  ["La force est perpendiculaire au conducteur et à B.", "Main droite : pouce pour I, index pour B, majeur pour F.", 'main'], { w: 98, fig: F.cass([[0, 'o'], [90, 'i'], ['o', 0]]) });
X("Compléter le schéma", 2, r`La force $\vec F$ est connue, mais une grandeur manque dans chaque cas.`,
  [r`Cas 1 : $\B$ est perpendiculaire à la feuille. Est-il $\odot$ ou $\otimes$ ?`, r`Cas 2 : quel est le sens du courant dans le conducteur ?`, r`Cas 3 : le conducteur est vu en bout. Le courant est-il $\odot$ ou $\otimes$ ?`],
  [r`Courant vers la droite, force vers le haut ⇒ [[$\B$ : $\otimes$]]`, r`$\B$ $\otimes$, force vers la gauche ⇒ [[courant vers le haut]]`, r`$\B$ vers la droite, force vers le bas ⇒ [[courant $\otimes$]]`],
  ["Place d'abord les deux doigts connus.", "Essaie un sens, puis change-le si la force obtenue est à l'envers.", 'inter'], { w: 98, fig: F.cass([[0, 'i', { nb: 1, f: 1 }], [90, 'i', { nu: 1, f: 1 }], ['i', 0, { nu: 1, f: 1 }]]) });
X('Les rails de Laplace', 1, r`Une tige $MN$ est posée sur deux rails horizontaux vus de dessus, distants de $8,0\cm$. L'intensité vaut $4,0\A$ et le champ $B=50\mT$.`,
  [r`Calculer la valeur de la force de Laplace sur la tige.`, r`Dans quel sens la tige se déplace-t-elle ?`, r`Citer deux façons de la faire partir dans l'autre sens.`],
  [r`$F=ILB=4,0\times0,080\times0,050$ ⇒ [[$F=${mN(.016, 2)}$]]`, r`Courant de $M$ vers $N$, $\B$ $\otimes$ ⇒ [[vers la droite]]`, r`[[Inverser le courant]] (échanger les bornes du générateur) ou [[inverser le champ]] (retourner l'aimant).`],
  ["Seule la partie de la tige entre les rails est parcourue par le courant.", "Applique la main droite en suivant le courant de M vers N.", 'rail'], { w: 74, fig: F.rails({ i: 1, b: -1 }) });
X('Quelle intensité ?', 1, r`Un conducteur horizontal de longueur $L=25\cm$ et de masse $m=15\,\mathrm g$ est perpendiculaire à un champ $B=0,20\T$. Il subit une force de Laplace $F=0,15\N$.`,
  [r`Exprimer $I$ en fonction de $F$, $L$ et $B$.`, r`Calculer $I$.`, r`Comparer $F$ au poids du conducteur. Que peut-il se passer si $\vec F$ est verticale et dirigée vers le haut ?`],
  [r`$F=ILB$ ⇒ [[$I=\dfrac{F}{L\cdot B}$]]`, r`$I=\dfrac{0,15}{0,25\times0,20}$ ⇒ [[$I=3,0\A$]]`, r`$P=mg=0,015\times10=0,15\N$ : [[$F=P$]]. La force compense le poids : le conducteur peut rester [[en équilibre sans support]].`],
  ["Isole I avant de remplacer.", "Le poids se calcule avec la masse en kilogrammes.", 'force']);
X('Trois phrases à juger', 1, r`Répondre par vrai ou faux et corriger la phrase si elle est fausse.`,
  [r`« La force de Laplace a la même direction que le champ $\B$. »`, r`« La force est maximale quand le conducteur est perpendiculaire à $\B$. »`, r`« Un conducteur sans courant subit quand même la force de Laplace dans un champ intense. »`],
  [r`[[Faux]] : elle est [[perpendiculaire]] à $\B$ et au conducteur.`, r`[[Vrai]] : $\sin90\dg=1$ est la plus grande valeur du sinus.`, r`[[Faux]] : $I=0$ ⇒ [[$F=0$]], même si $B$ est très grand.`],
  ["Relis la formule : quels facteurs peuvent l'annuler ?", "Pense à la direction donnée par le majeur.", 'force']);
X("Qui convertit quoi ?", 1, r`Le tableau concerne trois appareils qui contiennent un aimant et une bobine.`,
  [r`Recopier et compléter le tableau avec « électrique » ou « mécanique ».`, r`Quelle force met en mouvement la bobine du haut-parleur ?`, r`Une partie de l'énergie reçue est toujours perdue. Sous quelle forme ?`],
  [r`Moteur : [[électrique → mécanique]] ; haut-parleur : [[électrique → mécanique]] ; dynamo : [[mécanique → électrique]].`, r`La [[force de Laplace]], due au champ de l'aimant sur la bobine parcourue par un courant.`, r`Sous forme de [[chaleur]] (effet Joule et frottements).`],
  ["Demande-toi ce qu'on fournit à l'appareil : un courant ou un mouvement ?", "Le moteur et la dynamo font des conversions inverses.", 'conv'], { table: [['Appareil', 'moteur', 'haut-parleur', 'dynamo'], ['Énergie reçue', '…', '…', '…'], ['Énergie utile fournie', '…', '…', '…']] });
module.exports = { theme: 'app', n: 1, N: 2, label: "Série d'application n°1", data, ex };
