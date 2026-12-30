const { F, n, r, serie } = require('./h'); const { ex, X } = serie(); const { MAG, VC, PT, DS, NDL } = F; const D = Math.PI / 180;
const data = r`**À retenir.** Champ terrestre : $\B_T=\B_H+\B_V$, avec $B_H=B_T\cos I$ et $B_V=B_T\sin I$ ; $I$ est l'inclinaison. Une boussole horizontale indique la direction de $\B_H$.`;
X('Vrai ou faux', 1, r`Répondre par vrai ou faux et corriger les affirmations fausses.`,
  [r`Un aimant attire tous les métaux.`, r`Deux lignes de champ ne se coupent pas.`, r`Le champ est uniforme dans tout l'espace qui entoure un aimant droit.`, r`Un courant électrique crée un champ magnétique.`],
  [r`[[Faux]] : il attire le fer, l'acier, le nickel et le cobalt, mais pas le cuivre ni l'aluminium.`, r`[[Vrai]] : en un point, $\B$ a une seule direction.`, r`[[Faux]] : sa direction et sa valeur changent d'un point à l'autre.`, r`[[Vrai]] : une aiguille aimantée dévie près d'un fil parcouru par un courant.`],
  ["Pense à une canette en aluminium.", "Relis la définition d'une ligne de champ et celle d'un champ uniforme.", 'lign']);
X('Trouver les pôles', 2, r`Les pôles d'un aimant droit ne sont pas marqués. Une aiguille aimantée, placée sur son axe, prend la position indiquée.`,
  [r`Quel est le sens de $\B$ au point $M$ ?`, r`En déduire le nom des pôles $a$ et $b$.`, r`Quelle position prend l'aiguille si on retourne l'aimant ?`],
  [r`Du sud vers le nord de l'aiguille : [[vers la gauche]], donc vers l'aimant.`, r`$\B$ entre dans l'aimant par le pôle sud ⇒ [[$b$ : sud ; $a$ : nord]]`, r`$\B$ change de sens : l'aiguille fait un [[demi-tour]], son nord pointe vers la droite.`],
  ["La pointe rouge est le nord de l'aiguille.", "À l'extérieur, le champ va du pôle nord vers le pôle sud.", 'pole'], { w: 62, fig: F.SC(200, 48, DS(10, 22, 190, 22) + MAG(56, 22, 0, { un: 1, w: 66 }) + NDL(146, 22, 180, { s: 19, ns: 1 }) + F.T(146, 43, 'M', { bold: true, size: 9 })) });
X('Le champ diminue avec la distance', 2, r`On déplace la sonde d'un teslamètre sur l'axe d'un aimant droit.`,
  [r`Comment évolue $B$ quand la distance augmente ? $B$ est-il inversement proportionnel à $d$ ?`, r`À quelle distance le champ est-il $16$ fois plus petit qu'à $2,0\cm$ ?`],
  [r`$B$ [[diminue]] ; le produit $B\,d$ vaut $64$ ; $32$ ; $14,4$ ; $8,0$ : il n'est pas constant ⇒ [[non]]`, r`$\dfrac{32}{16}=2,0\mT$ ⇒ [[entre $6,0\cm$ et $8,0\cm$, vers $6,5\cm$]]`],
  ["Calcule le produit B·d pour chaque colonne.", "Calcule la valeur cherchée, puis situe-la dans le tableau.", 'conv'], { table: [['$d$ (cm)', '2,0', '4,0', '6,0', '8,0'], ['$B$ (mT)', '32', '8,0', '2,4', '1,0']] });
X("L'expérience d'Œrsted", 1, r`Un fil est placé au-dessus d'une aiguille aimantée, parallèlement à elle. On observe l'aiguille vue de dessus.`,
  [r`Pourquoi l'aiguille dévie-t-elle quand le courant passe ?`, r`Que se passe-t-il si on inverse le sens du courant ? Et si on ouvre le circuit ?`],
  [r`Le courant crée un [[champ magnétique]] autour du fil ; il s'ajoute au champ terrestre.`, r`L'aiguille dévie [[dans l'autre sens]] ; circuit ouvert : elle [[revient à sa position initiale]].`],
  ["Quelles sont les deux sources de champ magnétique ?", "Observe les trois schémas.", 'vect'], { w: 128, fig: F.oer([{ a: 0, i: 0, t: 'circuit ouvert' }, { a: 50, i: 1, t: 'courant I' }, { a: -50, i: -1, t: 'courant inversé' }]) });
X('Le champ magnétique terrestre', 2, r`Dans une ville, le champ magnétique terrestre vaut $B_T=44\uT$ et l'inclinaison est $I=50\dg$.`,
  [r`Calculer la composante horizontale $B_H$ et la composante verticale $B_V$.`, r`Vérifier que $B_T^2=B_H^2+B_V^2$.`],
  [r`$44\cos50\dg$ ⇒ [[$B_H\approx${n(44 * Math.cos(50 * D))}\uT$]] ; $44\sin50\dg$ ⇒ [[$B_V\approx${n(44 * Math.sin(50 * D))}\uT$]]`, r`$28,3^2+33,7^2\approx1\,937$ et $44^2=1\,936$ ⇒ [[vérifié]]`],
  ["L'angle I est entre l'horizontale et B_{T}.", "Cosinus pour le côté adjacent, sinus pour le côté opposé.", 'terre'], { w: 62, fig: F.incl({ I: 50 }) });
X('Corriger une boussole', 2, r`Dans une région, la déclinaison magnétique est de $3,0\dg$ vers l'ouest : la boussole indique une direction située à $3,0\dg$ à l'ouest du nord géographique.`,
  [r`De quel angle et de quel côté faut-il corriger la direction de la boussole pour marcher vers le nord géographique ?`, r`Un randonneur suit la boussole sans corriger, sur $4,0\km$. À quelle distance de son but arrive-t-il environ ?`],
  [r`[[$3,0\dg$ vers l'est]]`, r`Écart sur le côté : $4\,000\times\sin3,0\dg$ ⇒ [[$\approx${n(4000 * Math.sin(3 * D), 2)}\m$]]`],
  ["Fais un schéma vu de dessus avec les deux nords.", "Triangle rectangle : écart = distance × sin D.", 'terre'], { w: 62, fig: F.decl({ D: -12 }), cap: "L'angle est agrandi sur le schéma" });
X('Deux aimants identiques', 2, r`Deux aimants identiques créent en $M$ deux champs perpendiculaires de même valeur $2,0\mT$.`,
  [r`Indiquer le sens de $\B_1$ et de $\B_2$ en $M$ à partir des pôles.`, r`Calculer la valeur du champ résultant et l'angle entre $\B$ et $\B_1$.`, r`Dessiner l'aiguille aimantée placée en $M$.`],
  [r`$\B_1$ : [[vers la droite]] (il s'éloigne du pôle nord) ; $\B_2$ : [[vers le haut]] (il se dirige vers le pôle sud).`, r`$B=\sqrt{2,0^2+2,0^2}$ ⇒ [[$\approx2,83\mT$]] ; $\tan\alpha=1$ ⇒ [[$45\dg$]]`, r`Le nord de l'aiguille pointe [[à $45\dg$ vers le haut et la droite]].`],
  ["B sort du pôle nord et entre par le pôle sud.", "Deux valeurs égales : la résultante est la bissectrice.", 'supe'], { w: 54, fig: F.SC(190, 104, DS(20, 82, 180, 82) + DS(128, 4, 128, 100) + MAG(46, 82, 0, { l: 'aimant 1', ly: -14 }) + MAG(128, 30, 90, { w: 52, l: 'aimant 2', lx: 32, ly: 0 }) + PT(128, 82, 'M', { dx: 9, dy: 13 })) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
