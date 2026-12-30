const { F, n, r, serie } = require('./h'); const { ex, X } = serie();
const data = r`**Conseil.** Convertir d'abord ($\kW$, $\mA$, min…), écrire la relation littérale, puis remplacer. $1\Wh=3\,600\J$. Les appareils domestiques sont étudiés avec les lois du courant continu.`;
X('Vrai ou faux', 1, r`Corriger chaque affirmation fausse.`,
  [r`Le kilowattheure est une unité de puissance.`, r`Si l'intensité double dans un conducteur ohmique, la puissance dissipée double.`, r`L'effet Joule n'existe que dans les appareils de chauffage.`, r`Deux appareils de même puissance peuvent consommer des énergies différentes.`],
  [r`[[Faux]] : c'est une unité d'énergie, $1\kWh=3,6\times10^6\J$.`, r`[[Faux]] : $\P_J=R\,I^2$, elle est multipliée par $4$.`, r`[[Faux]] : il existe dans tout conducteur parcouru par un courant (fils, moteurs, batteries…).`, r`[[Vrai]] : l'énergie dépend aussi de la durée, $W=\P\,\Delta t$.`],
  ["Regarde si la grandeur contient une durée.", "Dans R·I^{2}, l'intensité est au carré.", 'joule']);
X('Compléter le tableau', 1, r`Le tableau concerne quatre récepteurs en fonctionnement normal.`,
  [r`Calculer les grandeurs qui manquent, avec leurs unités.`, r`Lequel reçoit le plus d'énergie ? Est-ce celui qui a la plus grande puissance ?`],
  [r`(a) [[$\P=60\W$ ; $W=36\kJ$]] ; (b) [[$I\approx${n(2000 / 230)}\A$ ; $W=360\kJ$]] ; (c) $\P=\dfrac{54\,000}{3\,600}$ ⇒ [[$15\W$ ; $U=5,0\V$]] ; (d) $\P=2,3\W$ ⇒ [[$\Delta t=\dfrac{23}{2,3}=10\s$]]`, r`L'appareil (b), de $2\,000\W$ : [[oui]] ici, mais ce n'est pas une règle générale, car la durée compte aussi.`],
  ["Deux relations suffisent : P = U·I et W = P·Δt.", "Commence par la colonne où deux des grandeurs U, I, P sont connues.", 'puis'],
  { table: [['', '(a)', '(b)', '(c)', '(d)'], ['$U$', '$12\\V$', '$230\\V$', '?', '$230\\V$'], ['$I$', '$5,0\\A$', '?', '$3,0\\A$', '$10\\mA$'], ['$\\P$', '?', '$2,0\\kW$', '?', '?'], ['$\\Delta t$', '$10\\mn$', '$3,0\\mn$', '$1,0\\h$', '?'], ['$W$', '?', '?', '$54\\kJ$', '$23\\J$']] });
X("La batterie d'un téléphone", 2, r`La batterie d'un téléphone porte les indications $3,85\V$ et $15,4\Wh$. Pendant une vidéo, elle fournit une puissance de $2,2\W$.`,
  [r`Que représente la valeur $15,4\Wh$ ? L'exprimer en joule.`, r`Calculer l'intensité du courant débité pendant la vidéo.`, r`Combien d'heures de vidéo la batterie pleine permet-elle ?`],
  [r`L'[[énergie]] que la batterie pleine peut fournir : $15,4\times3\,600$ ⇒ [[$\approx${n(15.4 * 3600 / 1000)}\kJ$]]`, r`$I=\dfrac{2,2}{3,85}$ ⇒ [[$I\approx0,57\A$]]`, r`$\Delta t=\dfrac{15,4}{2,2}$ ⇒ [[$7,0\h$]]`],
  ["Le wattheure est l'énergie d'une puissance de 1 W pendant 1 h.", "Une batterie qui débite est un générateur : P = U·I.", 'ener']);
X('Lampe et radiateur en dérivation', 2, r`Une lampe ($12\W$) et un petit radiateur ($60\W$) fonctionnent normalement, en dérivation sous $24\V$.`,
  [r`Calculer les intensités $I_1$ et $I_2$, puis l'intensité $I$ du courant principal.`, r`Calculer la puissance fournie par le générateur de deux façons.`, r`On débranche la lampe. Que deviennent $I_2$ et la puissance fournie ?`],
  [r`$I_1=\dfrac{12}{24}=0,50\A$ ; $I_2=\dfrac{60}{24}=2,5\A$ ⇒ [[$I=3,0\A$]]`, r`$U\,I=24\times3,0$ ou $12+60$ ⇒ [[$72\W$]]`, r`La tension reste $24\V$ : [[$I_2$ ne change pas]] ; puissance fournie : [[$60\W$]].`],
  ["En dérivation, la tension est la même pour les deux appareils.", "Loi des nœuds : I = I_{1} + I_{2}.", 'bilan'], { w: 66, fig: F.par({ g: { t: 'G', u: '24 V' }, br: [[{ t: 'L', l: 'lampe' }], [{ t: 'R', l: '' }]], is: ['I_1', 'I_2'], sp: 72, H: 102 }) });
X('Ne pas brûler une résistance', 2, r`Un conducteur ohmique de laboratoire porte les indications $100\Om$ et $0,25\W$. La deuxième est la puissance maximale qu'il supporte.`,
  [r`Établir l'expression de l'intensité maximale $I_{max}$. La calculer en $\mA$.`, r`En déduire la tension maximale à ses bornes.`, r`Peut-on le brancher sous $9,0\V$ ? Justifier par un calcul de puissance.`],
  [r`$\P_{max}=R\,I_{max}^2$ ⇒ [[$I_{max}=\sqrt{\dfrac{\P_{max}}R}=50\mA$]]`, r`$U_{max}=100\times0,050$ ⇒ [[$5,0\V$]]`, r`$\dfrac{U^2}R=\dfrac{81}{100}=0,81\W>0,25\W$ ⇒ [[non]], il serait détruit.`],
  ["Pars de P = R·I^{2} et isole I.", "La loi d'Ohm donne ensuite la tension.", 'joule']);
X("Le moteur d'un jouet", 2, r`Un petit moteur est alimenté sous $U=6,0\V$ et traversé par un courant $I=0,50\A$. Le fil de son bobinage a une résistance $R_b=2,0\Om$. On néglige les autres pertes.`,
  [r`Calculer la puissance électrique reçue.`, r`Calculer la puissance dissipée par effet Joule dans le bobinage.`, r`En déduire la puissance mécanique. Peut-on écrire $U=R_b\,I$ pour ce moteur ?`],
  [r`$\P_e=U\,I$ ⇒ [[$3,0\W$]]`, r`$\P_J=R_b\,I^2=2,0\times0,25$ ⇒ [[$0,50\W$]]`, r`[[$\P_m=3,0-0,50=2,5\W$]] ; $R_b\,I=1,0\V\neq6,0\V$ : [[non]], un moteur n'est pas un conducteur ohmique.`],
  ["Le moteur reçoit U·I ; le bobinage chauffe avec R_{b}·I^{2}.", "La différence est convertie en énergie mécanique.", 'moteur'], { w: 84, fig: F.flux({ in: '3,0 W', n: 'moteur', out: [{ l: 'puissance mécanique ?', w: 7 }, { l: 'effet Joule ?', w: 3 }], W: 306 }) });
X('Vérifier la loi de Joule', 2, r`On mesure la puissance dissipée par un conducteur ohmique pour plusieurs intensités, puis on trace $\P_J$ en fonction de $I^2$.`,
  [r`Le graphe est-il en accord avec la loi de Joule ? Justifier.`, r`Déterminer la résistance $R$ du conducteur.`, r`Calculer la puissance dissipée pour $I=0,30\A$ et l'énergie produite en $5,0\mn$.`],
  [r`[[Oui]] : c'est une droite passant par l'origine, donc $\P_J$ est proportionnelle à $I^2$.`, r`Pente : $\dfrac{8,0}{0,16}$ ⇒ [[$R=50\Om$]]`, r`$\P_J=50\times0,090$ ⇒ [[$4,5\W$]] ; $W_J=4,5\times300$ ⇒ [[$1,35\kJ$]]`],
  ["P_{J} = R·I^{2} : quelle est la pente si l'abscisse est I^{2} ?", "Calcule la pente avec un point éloigné de l'origine.", 'graphe'], { w: 66, fig: F.gr({ xmax: .2, ymax: 10, xt: .04, yt: 2, mx: .01, my: .5, xdec: 2, xlab: 'I² (A²)', ylab: 'P (W)', se: [{ p: [[0, 0], [.2, 10]] }, { p: [[.04, 2], [.08, 4], [.12, 6], [.16, 8]], x: 1, line: false }] }) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
