const { F, n, r, serie } = require('./h'); const { ex, X } = serie();
const data = r`**Méthode.** Identifier chaque dipôle (générateur, récepteur actif, conducteur ohmique), écrire sa loi d'Ohm, puis faire le bilan des puissances. Pour un conducteur ohmique, $E'=0$.`;
X('Vrai ou faux', 1, r`Répondre par vrai ou faux et corriger les phrases fausses.`,
  [r`La tension aux bornes d'une pile est toujours égale à sa force électromotrice.`, r`Un conducteur ohmique convertit toute l'énergie reçue en énergie thermique.`, r`Le rendement d'un générateur diminue quand l'intensité débitée augmente.`, r`Le rendement d'un moteur peut dépasser $100\,\%$ s'il est bien conçu.`],
  [r`[[Faux]] : $U_{PN}=E-r\,I$ ; elle est égale à $E$ seulement si $I=0$.`, r`[[Vrai]] : sa force contre-électromotrice est nulle.`, r`[[Vrai]] : $\rho=1-\dfrac{r\,I}E$.`, r`[[Faux]] : l'énergie se conserve et une partie est toujours dissipée ; $\rho<100\,\%$.`],
  ["Pense au terme r·I.", "Le rendement compare l'énergie utile à l'énergie totale.", 'rend']);
X('Compléter le tableau', 1, r`Chaque ligne correspond à un générateur différent.`,
  [r`Calculer les quatre grandeurs manquantes, avec leur unité.`],
  [r`$U=12-0,50\times4,0$ ⇒ [[$10\V$]] ; $E=4,0+1,0\times0,50$ ⇒ [[$4,5\V$]] ; $r=\dfrac{9,0-7,8}{0,60}$ ⇒ [[$2,0\Om$]] ; $I=\dfrac{1,5-1,4}{0,25}$ ⇒ [[$0,40\A$]]`],
  ["Une seule relation : U_{PN} = E − r·I.", "Isole l'inconnue avant de calculer.", 'gene'], { table: [['Générateur', '$E$ ($\\V$)', '$r$ ($\\Om$)', '$I$ ($\\A$)', '$U_{PN}$ ($\\V$)'], ['1', '$12$', '$0,50$', '$4,0$', '?'], ['2', '?', '$1,0$', '$0,50$', '$4,0$'], ['3', '$9,0$', '?', '$0,60$', '$7,8$'], ['4', '$1,5$', '$0,25$', '?', '$1,4$']] });
X("La caractéristique d'un récepteur", 2, r`Le graphe donne la tension aux bornes d'un électrolyseur en fonction de l'intensité, dans son domaine de fonctionnement habituel. La droite est prolongée en pointillés.`,
  [r`Déterminer $E'$ et $r'$.`, r`Écrire la relation entre $U_{AB}$ et $I$. Quelle tension faut-il pour $I=0,50\A$ ?`, r`Calculer le rendement pour cette intensité.`],
  [r`Prolongement : [[$E'=3,0\V$]] ; pente : $\dfrac{5,0-3,0}{1,0}$ ⇒ [[$r'=2,0\Om$]]`, r`[[$U_{AB}=3,0+2,0\,I$]] ⇒ [[$4,0\V$]]`, r`$\rho=\dfrac{E'}{U_{AB}}=\dfrac{3,0}{4,0}$ ⇒ [[$75\,\%$]]`],
  ["L'ordonnée à l'origine du prolongement est E'.", "La pente est r'.", 'param'], { w: 68, fig: F.gr({ xmax: 1.2, ymax: 6, xt: .2, yt: 1, mx: .04, my: .2, xdec: 1, xlab: 'I (A)', ylab: 'U (V)', se: [{ p: [[.2, 3.4], [1.2, 5.4]], c: '#c62828' }, { p: [[0, 3], [.2, 3.4]], c: '#c62828', dash: '4 3' }] }) });
X("Le rendement d'une batterie", 2, r`Une batterie ($E=12,6\V$ ; $r=0,020\Om$) alimente les appareils d'une voiture avec un courant de $30\A$.`,
  [r`Calculer la tension à ses bornes.`, r`Calculer son rendement.`, r`Calculer l'énergie thermique produite dans la batterie en $10\mn$.`],
  [r`$12,6-0,020\times30$ ⇒ [[$12,0\V$]]`, r`$\rho=\dfrac{U_{PN}}E=\dfrac{12,0}{12,6}$ ⇒ [[$\approx95,2\,\%$]]`, r`$r\,I^2\,\Delta t=18\times600$ ⇒ [[$10,8\kJ$]]`],
  ["Rendement du générateur : {{U_{PN}|E}}.", "L'énergie perdue est r·I^{2}·Δt.", 'rend']);
X('Trois piles en série', 2, r`Trois piles identiques ($E_0=1,5\V$ ; $r_0=0,30\Om$) sont placées en série dans une lampe de poche. En série, les forces électromotrices s'ajoutent, et les résistances internes aussi. La lampe a une résistance $R=8,1\Om$.`,
  [r`Calculer la force électromotrice et la résistance interne de l'ensemble.`, r`Calculer l'intensité du courant et la tension aux bornes de la lampe.`],
  [r`$3\times1,5$ ⇒ [[$4,5\V$]] ; $3\times0,30$ ⇒ [[$0,90\Om$]]`, r`$I=\dfrac{4,5}{8,1+0,90}$ ⇒ [[$0,50\A$]] ; $U=8,1\times0,50$ ⇒ [[$4,05\V$]]`],
  ["Multiplie par le nombre de piles.", "Utilise ensuite la loi de Pouillet.", 'pouillet'], { w: 72, fig: F.torche(3) });
X('Série ou dérivation ?', 2, r`Un générateur ($E=6,0\V$ ; $r=1,0\Om$) alimente deux conducteurs ohmiques identiques $R=10\Om$.`,
  [r`Calculer la résistance équivalente en série, puis en dérivation.`, r`Calculer l'intensité débitée dans chaque cas.`, r`Calculer la puissance fournie au circuit extérieur dans chaque cas. Conclure.`],
  [r`Série : [[$20\Om$]] ; dérivation : [[$5,0\Om$]]`, r`$\dfrac{6,0}{21}$ ⇒ [[$\approx${n(6 / 21)}\A$]] ; $\dfrac{6,0}{6,0}$ ⇒ [[$1,0\A$]]`, r`$R_{eq}\,I^2$ ⇒ [[$\approx${n(20 * 36 / 441)}\W$]] et [[$5,0\W$]] : le générateur fournit ici plus de puissance [[en dérivation]].`],
  ["Deux résistances égales en dérivation : {{R|2}}.", "Puissance fournie = R_{eq}·I^{2}.", 'asso'], { w: 64, fig: F.par({ g: { t: 'B', l: '(E ; r)' }, br: [[{ t: 'R', l: 'R', m: 1 }], [{ t: 'R', l: 'R', m: 1 }]], H: 98 }) });
X('Respecter les limites', 2, r`Un conducteur ohmique porte les indications $100\Om$ et $0,25\W$. On veut le relier à une pile ($E=9,0\V$ ; $r=1,0\Om$).`,
  [r`Calculer l'intensité maximale qu'il peut supporter, puis la tension maximale.`, r`Peut-on le brancher directement aux bornes de la pile ?`, r`Quelle résistance minimale faut-il ajouter en série pour le protéger ?`],
  [r`$I_{max}=\sqrt{\dfrac{\P_{max}}R}$ ⇒ [[$50\mA$]] ; $U_{max}=R\,I_{max}$ ⇒ [[$5,0\V$]]`, r`$I=\dfrac{9,0}{101}\approx${n(9000 / 101)}\mA>50\mA$ ⇒ [[non]]`, r`$R'+101=\dfrac{9,0}{0,050}=180$ ⇒ [[$R'=79\Om$]]`],
  ["Puissance maximale : R·I_{max}^{2}.", "Écris la loi de Pouillet avec I = I_{max}.", 'limite']);
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
