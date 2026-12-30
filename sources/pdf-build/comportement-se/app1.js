const { F, n, r, serie } = require('./h'); const { ex, X } = serie();
const data = r`**À retenir.** Générateur : $U_{PN}=E-r\,I$. Récepteur : $U_{AB}=E'+r'\,I$. Circuit en série : $I=\dfrac{E-E'}{R+r+r'}$ (loi de Pouillet). Rendement : énergie utile divisée par énergie totale.`;
X('Une pile qui débite', 1, r`Une pile a une force électromotrice $E=4,5\V$ et une résistance interne $r=1,5\Om$. Elle débite un courant $I=0,20\A$.`,
  [r`Quelle tension lit-on aux bornes de la pile quand elle ne débite pas ?`, r`Calculer la tension $U_{PN}$ quand elle débite.`, r`Calculer la puissance totale $E\,I$, la puissance fournie au circuit et la puissance dissipée dans la pile.`],
  [r`$I=0$ ⇒ [[$U_{PN}=E=4,5\V$]]`, r`$U_{PN}=E-r\,I=4,5-1,5\times0,20$ ⇒ [[$4,2\V$]]`, r`$E\,I=$ [[$0,90\W$]] ; $U_{PN}\,I=$ [[$0,84\W$]] ; $r\,I^2=$ [[$0,060\W$]]`],
  ["À vide, l'intensité est nulle.", "U_{PN} = E − r·I.", 'gene'], { w: 66, fig: F.mod([{ a: 'P', b: 'N', e: 'E', r: 'r', u: 'U_PN', i: -1 }]) });
X("Lire la caractéristique d'un générateur", 2, r`Le graphe donne la tension $U_{PN}$ aux bornes d'un générateur en fonction de l'intensité $I$ du courant débité.`,
  [r`Déterminer la force électromotrice $E$.`, r`Calculer la résistance interne $r$ à partir de la pente.`, r`Écrire la relation entre $U_{PN}$ et $I$, puis calculer $U_{PN}$ pour $I=0,25\A$.`],
  [r`Ordonnée à l'origine ⇒ [[$E=6,0\V$]]`, r`$r=\dfrac{6,0-4,8}{0,60}$ ⇒ [[$r=2,0\Om$]]`, r`[[$U_{PN}=6,0-2,0\,I$]] ⇒ [[$5,5\V$]]`],
  ["E est la tension pour I = 0.", "La pente de la droite est −r.", 'param'], { w: 68, fig: F.gr({ xmax: .6, ymax: 8, xt: .1, yt: 2, mx: .02, my: .4, xdec: 1, xlab: 'I (A)', ylab: 'U (V)', se: [{ p: [[0, 6], [.6, 4.8]] }] }) });
X("Le moteur d'un ventilateur", 1, r`Un moteur de force contre-électromotrice $E'=10\V$ et de résistance interne $r'=2,0\Om$ est traversé par $I=1,0\A$.`,
  [r`Calculer la tension $U_{AB}$ à ses bornes.`, r`Calculer la puissance reçue, la puissance utile et la puissance dissipée par effet Joule.`, r`Calculer le rendement du moteur.`],
  [r`$U_{AB}=E'+r'\,I=10+2,0$ ⇒ [[$12\V$]]`, r`Reçue : [[$12\W$]] ; utile $E'\,I$ : [[$10\W$]] ; Joule $r'\,I^2$ : [[$2,0\W$]]`, r`$\rho=\dfrac{E'\,I}{U_{AB}\,I}=\dfrac{10}{12}$ ⇒ [[$\approx83,3\,\%$]]`],
  ["Pour un récepteur : U_{AB} = E' + r'·I.", "La puissance utile est E'·I.", 'rece'], { w: 66, fig: F.mod([{ a: 'A', b: 'B', e: "E'", r: "r'", u: 'U_AB', i: 1 }]) });
X("Bilan d'énergie d'un électrolyseur", 2, r`Un électrolyseur ($E'=2,0\V$ ; $r'=0,50\Om$) fonctionne pendant $10\mn$ avec un courant $I=2,0\A$.`,
  [r`Calculer l'énergie électrique reçue, l'énergie chimique et l'énergie thermique.`, r`Recopier le schéma et compléter les trois valeurs. Quelle relation les lie ?`],
  [r`$U=3,0\V$ ; $W_e=3,0\times2,0\times600$ ⇒ [[$3,6\kJ$]] ; $E'\,I\,\Delta t$ ⇒ [[$2,4\kJ$]] ; $r'\,I^2\,\Delta t$ ⇒ [[$1,2\kJ$]]`, r`[[$W_e=W_{ch}+W_J$]] : $3,6=2,4+1,2$. L'énergie se conserve.`],
  ["10 min = 600 s.", "Énergie reçue = énergie utile + énergie thermique.", 'bilan'], { w: 78, fig: F.flux({ in: 'électrique', n: 'électrolyseur', out: [{ l: 'énergie chimique', w: 6 }, { l: 'énergie thermique', w: 4 }] }) });
X('Appliquer la loi de Pouillet', 1, r`Un générateur ($E=9,0\V$ ; $r=1,0\Om$) est relié à un conducteur ohmique $R=17\Om$.`,
  [r`Calculer l'intensité du courant.`, r`Calculer la tension aux bornes du conducteur ohmique et vérifier avec $U_{PN}=E-r\,I$.`],
  [r`$I=\dfrac E{R+r}=\dfrac{9,0}{18}$ ⇒ [[$0,50\A$]]`, r`$U=17\times0,50$ ⇒ [[$8,5\V$]] ; $9,0-1,0\times0,50=8,5\V$`],
  ["Ajoute toutes les résistances du circuit.", "Le conducteur ohmique n'a pas de force contre-électromotrice.", 'pouillet'], { w: 54, fig: F.loop({ g: { t: 'B', l: '(E ; r)' }, top: [{ t: 'R', l: 'R', m: 1 }], H: 92, W: 190 }) });
X('Un circuit avec un moteur', 2, r`Un générateur ($E=12\V$ ; $r=1,0\Om$), un moteur ($E'=6,0\V$ ; $r'=2,0\Om$) et un conducteur ohmique $R=9,0\Om$ sont en série.`,
  [r`Calculer l'intensité du courant.`, r`Calculer la puissance totale du générateur et la puissance utile du moteur.`, r`En déduire le rendement global du circuit et le comparer à $\dfrac{E'}E$.`],
  [r`$I=\dfrac{E-E'}{R+r+r'}=\dfrac{6,0}{12}$ ⇒ [[$0,50\A$]]`, r`$E\,I=$ [[$6,0\W$]] ; $E'\,I=$ [[$3,0\W$]]`, r`$\dfrac{3,0}{6,0}$ ⇒ [[$50\,\%$]] $=\dfrac{E'}E$`],
  ["Loi de Pouillet : somme des f.é.m. moins somme des f.c.é.m., divisée par la somme des résistances.", "Rendement global = puissance utile divisée par E·I.", 'pouillet'], { w: 64, fig: F.loop({ g: { t: 'B', l: '(E ; r)' }, top: [{ t: 'R', l: 'R', m: 1 }, { t: 'M', l: "(E' ; r')" }], H: 98 }) });
X('Pile neuve, pile usée', 2, r`On alimente la même lampe, de résistance $R=10\Om$ supposée constante, avec une pile neuve ou une pile usée.`,
  [r`Comparer les tensions à vide. Un voltmètre branché seul permet-il de voir que la pile est très usée ?`, r`Calculer l'intensité dans la lampe et la tension à ses bornes dans les deux cas. Conclure.`],
  [r`[[$1,5\V$]] et [[$1,4\V$]] : presque égales ; [[non]], il faut faire débiter la pile.`, r`Neuve : $\dfrac{1,5}{10,5}$ ⇒ [[$0,143\A$ ; $1,43\V$]] ; usée : $\dfrac{1,4}{15}$ ⇒ [[$0,0933\A$ ; $0,933\V$]]. C'est la [[résistance interne]] qui a augmenté : la lampe brille peu.`],
  ["Un voltmètre laisse passer un courant presque nul.", "I = {{E|R + r}}, puis U = R·I.", 'gene'], { table: [['Pile', '$E$ ($\\V$)', '$r$ ($\\Om$)'], ['neuve', '$1,5$', '$0,50$'], ['usée', '$1,4$', '$5,0$']] });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
