const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** On mesure pour **informer**, pour **surveiller et protéger**, pour **agir**. $C_m=\dfrac{m}{V}$ ($\gL$) ; $C=\dfrac{n}{V}$ ($\molL$) ; $C_m=C\cdot M$ ; densité $d=\dfrac{m}{m_e}$ (masses de volumes égaux du corps et d'eau).`;
X("L'étiquette d'une eau minérale", 1, r`Voici un extrait de l'étiquette d'une bouteille d'eau de $1,5\L$.`,
  [r`Quel est l'ion le plus abondant en masse ?`, r`Calculer la masse d'ions calcium dans la bouteille.`, r`À quoi sert cette étiquette pour le consommateur ?`],
  [r`La plus grande concentration massique est $264\mgL$ ⇒ [[l'ion hydrogénocarbonate $\ce{HCO3^-}$]]`, r`$m=C_m\times V=72\times1,5$ ⇒ [[$108\mg$]]`, r`Elle sert à [[informer]] : le consommateur peut choisir l'eau adaptée à ses besoins.`],
  ["Compare les valeurs de la dernière colonne.", "La masse est la concentration massique multipliée par le volume en litres.", 'cm'], { w: 96, fig: F.SC(300, 92, F.BOU(40, 84, 1.05, F.W1, 'EAU') + F.ETI(94, 6, 196, 'Composition moyenne (mg·L^{−1})', [['Calcium Ca^{2+}', '72'], ['Magnésium Mg^{2+}', '18'], ['Sodium Na^{+}', '9'], ['Hydrogénocarbonate HCO_{3}^{−}', '264']], { rh: 14 })) });
X('Pourquoi mesure-t-on ?', 1, r`Associer à chaque situation un but : **informer**, **surveiller et protéger**, ou **agir**.`,
  [r`(a) Un médecin lit une analyse de sang et prescrit un traitement. (b) Un paquet de biscuits indique $480\mg$ de sel pour $100\g$. (c) Une station mesure chaque heure la qualité de l'air. (d) Un maître-nageur ajoute du chlore après un test de l'eau.`, r`Citer une grandeur mesurée dans chaque cas.`],
  [r`(a) [[agir]] ; (b) [[informer]] ; (c) [[surveiller et protéger]] ; (d) [[agir]], après avoir surveillé.`, r`(a) la concentration de glucose ; (b) la masse de sel ; (c) la concentration d'un polluant ; (d) la concentration en chlore ou le pH.`],
  ["Demande-toi ce que l'on fait du résultat.", "Agir : une décision suit la mesure.", 'but']);
X('Préparer une boisson sucrée', 1, r`On dissout $17,1\g$ de saccharose $\ce{C12H22O11}$ ($M=342\gmol$) dans une fiole jaugée. Le volume final est $500\mL$.`,
  [r`Calculer la concentration massique $C_m$.`, r`Calculer la concentration molaire $C$.`],
  [r`$C_m=\dfrac{m}{V}=\dfrac{17,1}{0,500}$ ⇒ [[$34,2\gL$]]`, r`$C=\dfrac{C_m}{M}=\dfrac{34,2}{342}$ ⇒ [[$0,100\molL$]]`],
  ["Convertis d'abord le volume en litres.", "C_{m} = C·M, donc C = {{C_{m}|M}}.", 'cm'], { w: 90, cols: 1, fig: F.SC(280, 86, F.BAL(40, 74, '17,1 g') + F.A(78, 58, 100, 58) + F.FIO(130, 80, .95, .35, '#fde68a') + F.A(156, 58, 178, 58) + F.FIO(206, 80, .95, 1, '#fef3c7', { v: '500 mL', j: 1 })) });
X('Contrôler un lait', 2, r`On pèse une fiole jaugée de $100\mL$ vide, puis remplie de lait jusqu'au trait de jauge. Un lait entier pur a une densité comprise entre $1,030$ et $1,034$.`,
  [r`Calculer la masse du lait, puis sa densité. On donne $\rho_e=1,00\gmL$.`, r`Ce lait est-il conforme ?`],
  [r`$m=161,5-58,3=103,2\g$ ; $d=\dfrac{m}{m_e}=\dfrac{103,2}{100}$ ⇒ [[$d=1,032$]]`, r`$1,030<1,032<1,034$ ⇒ [[le lait est conforme]] pour ce critère.`],
  ["La balance pèse aussi la fiole : soustrais sa masse.", "Le même volume d'eau, 100 mL, a une masse de 100 g.", 'dens'], { w: 80, fig: F.SC(244, 116, F.FIO(60, 82, .92, 0, 'none', { v: 'vide' }) + F.BAL(60, 109, '58,3 g') + F.FIO(170, 82, .92, 1, '#f8fafc', { v: 'lait', j: 1 }) + F.BAL(170, 109, '161,5 g')) });
X('Choisir une technique de mesure', 1, r`On veut connaître le pH de l'eau d'un aquarium. On dispose de papier pH et d'un pH-mètre.`,
  [r`Quelle technique est approximative ? Laquelle est précise ?`, r`Le pH doit rester entre $6,8$ et $7,2$. Quelle technique choisir ? Justifier.`],
  [r`Papier pH : [[approximative]] (à une unité près) ; pH-mètre : [[précise]] (à $0,1$ ou $0,01$ près).`, r`L'intervalle a une largeur de $0,4$ : le papier pH ne permet pas de décider ⇒ [[le pH-mètre]].`],
  ["Lis la plus petite différence que chaque technique peut montrer.", "Compare cette différence à la largeur de l'intervalle.", 'tech'], { w: 104, fig: F.SC(330, 56, F.PH(14, 22, 200, [[7, 'papier pH : 7']]) + F.R(244, 6, 76, 40, { fill: '#1e3a8a', rx: 6 }) + F.R(251, 11, 62, 18, { fill: '#d9f99d', sw: .8 }) + F.CT(282, 24.5, '7,04', { size: 12, bold: true }) + F.CT(282, 41, 'pH-mètre', { size: 8, color: '#fff' })) });
X('Lire une analyse de sang', 2, r`Une analyse indique une glycémie (concentration massique en glucose) de $1,35\gL$ à jeun. Donnée : $M(\text{glucose})=180\gmol$.`,
  [r`Comparer ce résultat aux valeurs normales.`, r`Exprimer la glycémie en $\mmolL$.`, r`À quoi sert cette mesure ?`],
  [r`$1,35\gL>1,10\gL$ ⇒ [[la glycémie est trop élevée]].`, r`$C=\dfrac{1,35}{180}=7,5\times10^{-3}\molL$ ⇒ [[$7,5\mmolL$]]`, r`Le médecin peut confirmer le résultat puis [[agir]] : régime alimentaire, traitement.`],
  ["Place la valeur sur la barre et regarde la zone verte.", "C = {{C_{m}|M}}, puis multiplie par 1000 pour passer en mmol.", 'norme'], { w: 88, fig: F.SC(270, 46, F.JAU(60, 20, 150, .4, 1.8, .7, 1.1, 1.35, 'glucose', 'g·L^{−1}')) });
X("La qualité de l'air", 2, r`Une station a mesuré la concentration massique moyenne en particules fines pendant cinq jours. La limite conseillée ici est $50\ugm$.`,
  [r`Quels jours la limite est-elle dépassée ?`, r`Calculer la moyenne sur les cinq jours.`, r`Cette mesure est-elle faite en continu ou par prélèvement unique ? Quel est son intérêt ?`],
  [r`[[mercredi]] ($61\ugm$) et [[vendredi]] ($55\ugm$).`, r`$\dfrac{32+44+61+38+55}{5}$ ⇒ [[$46\ugm$]]`, r`[[En continu]] : on peut prévenir la population dès que la limite est dépassée.`],
  ["Cherche les barres qui dépassent la ligne rouge.", "Moyenne : somme des cinq valeurs divisée par 5.", 'graph'], { w: 74, fig: F.histo([['lun', 32], ['mar', 44], ['mer', 61], ['jeu', 38], ['ven', 55]], { max: 80, t: 20, u: 'µg·m⁻³', lim: 50, val: 1 }) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
