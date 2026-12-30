const { F, n, r, serie } = require('./h'); const { ex, X } = serie(); const { MAG, VC, PT, DS, NDL } = F;
const data = r`**À retenir.** $\B$ est tangent à la ligne de champ, dirigé du sud vers le nord de l'aiguille aimantée. Unité : le tesla (T). Plusieurs sources : $\B=\B_1+\B_2$.`;
const pair = (y, a, b, l) => MAG(50, y, a, { w: 50 }) + MAG(128, y, b, { w: 50 }) + F.T(12, y + 3, l, { bold: true, size: 9 });
X('Attraction ou répulsion ?', 1, r`On approche deux aimants droits dans trois situations.`,
  [r`Pour chaque situation, dire si les aimants s'attirent ou se repoussent. Justifier.`, r`On casse un aimant droit en deux morceaux. Quels sont les pôles de chaque morceau ?`],
  [r`(1) N face à S : [[attraction]] ; (2) N face à N : [[répulsion]] ; (3) S face à S : [[répulsion]]. Les pôles de même nom se repoussent.`, r`Chaque morceau est un aimant complet : [[un pôle nord et un pôle sud]].`],
  ["Compare les deux pôles qui sont en face l'un de l'autre.", "Les pôles d'un aimant sont inséparables.", 'pole'], { w: 128, fig: F.SC(480, 34, [[0, 0, '(1)'], [0, 180, '(2)'], [180, 0, '(3)']].map(([a, b, l], k) => `<g transform="translate(${k * 162} 0)">${pair(17, a, b, l)}</g>`).join('')) });
X('Décrire un vecteur champ magnétique', 1, r`Une aiguille aimantée placée en un point $M$ s'oriente comme sur le schéma. Un teslamètre indique $4,0\mT$ en ce point.`,
  [r`Donner la direction, le sens et la valeur de $\B$ en $M$.`, r`Représenter $\B$ à l'échelle $1\cm$ pour $2,0\mT$. Quelle est la longueur du vecteur ?`],
  [r`Direction : l'axe de l'aiguille, à [[$30\dg$ de l'horizontale]] ; sens : [[du sud vers le nord]] de l'aiguille, vers le haut à droite ; valeur : [[$4,0\mT$]]`, r`$\dfrac{4,0}{2,0}$ ⇒ [[$2,0\cm$]]`],
  ["L'aiguille donne la direction et le sens ; le teslamètre donne la valeur.", "Longueur = valeur divisée par échelle.", 'vect'], { w: 44, fig: F.SC(130, 74, DS(20, 50, 112, 50) + F.AR(60, 50, 40, 0, 30, '30°', { m: false, k: 11 }) + NDL(60, 50, 30, { s: 24, ns: 1 }) + F.T(62, 66, 'M', { bold: true, size: 9 })) });
X('Convertir et comparer', 1, r`Le tableau donne les valeurs de quelques champs magnétiques.`,
  [r`Écrire chaque valeur en tesla.`, r`Combien de fois le champ de l'aimant en U est-il plus grand que celui de la Terre ?`],
  [r`[[$5,0\times10^{-5}\T$]] ; [[$5,0\times10^{-3}\T$]] ; [[$0,10\T$]] ; [[$1,5\T$]]`, r`$\dfrac{0,10}{5,0\times10^{-5}}$ ⇒ [[$2\,000$ fois]]`],
  ["1 mT = 10^{−3} T et 1 µT = 10^{−6} T.", "Divise deux valeurs exprimées dans la même unité.", 'conv'], { table: [['Source', 'Terre', 'aimant de réfrigérateur', 'aimant en U', 'appareil IRM'], ['$B$', '$50\\uT$', '$5,0\\mT$', '$100\\mT$', '$1,5\\T$']] });
X("Le spectre d'un aimant droit", 2, r`De la limaille de fer dessine le spectre d'un aimant droit. On a tracé quelques lignes de champ.`,
  [r`Dans quel sens les lignes sont-elles orientées à l'extérieur de l'aimant ?`, r`Dessiner l'aiguille aimantée placée en $P$, puis en $Q$.`, r`En quel point, $P$ ou $Q$, le champ est-il le plus intense ? Justifier.`],
  [r`[[Du pôle nord vers le pôle sud]]`, r`L'aiguille est [[tangente à la ligne de champ]]. En $P$, au-dessus de l'aimant, son nord pointe [[vers la gauche]] ; en $Q$, sur l'axe du côté du pôle nord, il pointe [[vers la droite]].`, r`En [[$P$]] : les lignes y sont plus [[serrées]] et le point est plus proche de l'aimant.`],
  ["Les lignes sortent d'un pôle et entrent par l'autre.", "L'aiguille se place le long de la ligne qui passe par le point.", 'lign'], { w: 72, fig: F.spD({ pts: [{ x: 125, y: 42, l: 'P', dy: -4 }, { x: 226, y: 67, l: 'Q', dy: -5, dx: 5 }] }) });
X("L'aimant en U", 1, r`On étudie la région située entre les branches d'un aimant en U. Au point $M$, le champ vaut $60\mT$.`,
  [r`Quelle est la forme des lignes de champ dans cette région ? Comment qualifie-t-on ce champ ?`, r`Donner les caractéristiques de $\B$ en $M$, puis en $M'$.`],
  [r`Des [[droites parallèles]] : le champ est [[uniforme]].`, r`Aux deux points : direction [[verticale]], sens [[du nord vers le sud, vers le bas]], valeur [[$60\mT$]]`],
  ["Observe les lignes entre les deux branches.", "Champ uniforme : même direction, même sens, même valeur en tout point.", 'unif'], { w: 52, fig: F.U({ lines: 1, pts: [{ x: 101, y: 58, l: 'M', dx: 0, dy: 13 }, ], ex: F.HALO(PT(130, 58, "M'", { dx: 1, dy: 13 })) }) });
X('Deux champs de même direction', 2, r`En un point $M$, deux aimants créent des champs de même direction : $B_1=5,0\mT$ et $B_2=3,0\mT$.`,
  [r`Calculer la valeur du champ résultant si $\B_1$ et $\B_2$ ont le même sens.`, r`Même question s'ils ont des sens contraires. Quel est alors le sens de $\B$ ?`],
  [r`$B=B_1+B_2$ ⇒ [[$8,0\mT$]]`, r`$B=B_1-B_2$ ⇒ [[$2,0\mT$]], dans le sens de [[$\B_1$]], le plus grand`],
  ["Ajoute les vecteurs avant de calculer les valeurs.", "Sens contraires : on soustrait la plus petite valeur.", 'supe'], { w: 82, fig: F.SC(300, 52, [[0, 0], [150, 180]].map(([o, a], k) => VC(o + 60, 24, 0, 50, 'B_1') + VC(o + 60, k ? 24 : 38, a, 30, 'B_2', { c: F.RED, dy: k ? -7 : 5, dx: k ? -2 : 12 }) + PT(o + 60, 24, 'M', { dx: k ? 2 : -9, dy: k ? 13 : 3 })).join('')) });
X('Deux champs perpendiculaires', 2, r`Deux aimants droits créent en $M$ des champs perpendiculaires : $B_1=4,0\mT$ et $B_2=3,0\mT$.`,
  [r`Construire $\B_1$, $\B_2$ et le champ résultant $\B$ (échelle : $1\cm$ pour $1,0\mT$).`, r`Calculer la valeur de $B$ et l'angle $\alpha$ entre $\B_1$ et $\B$.`],
  [r`$\B$ est la diagonale du rectangle construit sur $\B_1$ (vers la droite) et $\B_2$ (vers le bas) ; sa longueur est [[$5,0\cm$]].`, r`$B=\sqrt{4,0^2+3,0^2}$ ⇒ [[$5,0\mT$]] ; $\tan\alpha=\dfrac{3,0}{4,0}$ ⇒ [[$\alpha\approx36,9\dg$]]`],
  ["Le champ s'éloigne du pôle nord de chaque aimant.", "Triangle rectangle : théorème de Pythagore et tangente.", 'supe'], { w: 56, fig: F.SC(190, 104, DS(20, 76, 180, 76) + DS(128, 40, 128, 102) + MAG(46, 76, 0, { l: 'aimant 1', ly: -14 }) + MAG(128, 30, -90, { w: 52, l: 'aimant 2', lx: 32, ly: 0 }) + PT(128, 76, 'M', { dx: 9, dy: 13 })) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
