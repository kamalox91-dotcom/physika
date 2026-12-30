const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** $C_m=\dfrac{m}{V}$ ; $C=\dfrac{n}{V}$ ; $C_m=C\cdot M$ ; $d=\dfrac{m}{m_e}=\dfrac{\rho}{\rho_e}$ avec $\rho_e=1,00\gmL$ ; écart relatif : $\dfrac{|x-x_0|}{x_0}$. Masses molaires en $\gmol$ : H : 1 ; C : 12 ; N : 14 ; O : 16 ; Na : 23 ; Mg : 24 ; Ca : 40.`;
X('Deux eaux à comparer', 1, r`Le tableau donne la composition de deux eaux, en $\mgL$.`,
  [r`Calculer la concentration molaire des ions $\ce{Ca^2+}$ et $\ce{Mg^2+}$ dans l'eau A.`, r`Quelle eau faut-il éviter dans un régime sans sel ? Quel volume de cette eau apporte $100\mg$ de sodium ?`],
  [r`$C=\dfrac{C_m}{M}$ : $\ce{Ca^2+}$ : $\dfrac{0,120}{40}$ ⇒ [[$3,0\mmolL$]] ; $\ce{Mg^2+}$ : $\dfrac{0,036}{24}$ ⇒ [[$1,5\mmolL$]]`, r`[[L'eau B]] ; $V=\dfrac{m}{C_m}=\dfrac{100}{160}$ ⇒ [[$\approx0,63\L$]]`],
  ["Convertis les mg en g avant de diviser par M.", "V = {{m|C_{m}}}, avec la même unité de masse.", 'cm'], { table: [['Ion', r`$\ce{Ca^2+}$`, r`$\ce{Mg^2+}$`, r`$\ce{Na+}$`, r`$\ce{HCO3-}$`], ['Eau A', '120', '36', '8', '430'], ['Eau B', '45', '12', '160', '350']] });
X('Vrai ou faux, avec justification', 1, r`Dire si chaque affirmation est vraie ou fausse et corriger celles qui sont fausses.`,
  [r`« La densité d'un liquide s'exprime en $\gmL$. »`, r`« Mesurer le taux de cholestérol puis donner un médicament, c'est mesurer pour informer. »`, r`« Pour surveiller un gaz dangereux, une mesure en continu est préférable à un prélèvement. »`],
  [r`[[Faux]] : c'est un quotient de deux grandeurs de même unité, elle n'a pas d'unité.`, r`[[Faux]] : une décision suit la mesure, c'est mesurer pour [[agir]].`, r`[[Vrai]] : le danger peut apparaître à tout moment.`],
  ["Regarde les unités de ρ et de ρ_{e}.", "Trois buts : informer, surveiller, agir.", 'but']);
X('Démontrer une relation', 2, r`Une solution de volume $V$ contient une masse $m$ de soluté de masse molaire $M$.`,
  [r`Démontrer la relation $C_m=C\cdot M$.`, r`Une solution d'urée $\ce{CO(NH2)2}$ a une concentration $C=5,8\mmolL$. Calculer $C_m$.`],
  [r`$C_m=\dfrac{m}{V}$ et $m=n\cdot M$ ⇒ $C_m=\dfrac{n\cdot M}{V}$ ⇒ [[$C_m=C\cdot M$]]`, r`$M=12+16+2\times(14+2)=60\gmol$ ; $C_m=5,8\times10^{-3}\times60$ ⇒ [[$\approx0,35\gL$]]`],
  ["Remplace m par n·M dans la définition.", "Compte deux groupes NH_{2} dans M.", 'cm']);
X("La densité d'un jus", 2, r`On pèse une fiole jaugée de volume $V$ vide ($m_1$), puis remplie de jus de raisin ($m_2$).`,
  [r`Exprimer la densité $d$ du jus en fonction de $m_1$, $m_2$, $V$ et $\rho_e$.`, r`Calculer $d$. La densité attendue est $1,075$. Calculer l'écart relatif.`],
  [r`$m=m_2-m_1$ et $m_e=\rho_eV$ ⇒ [[$d=\dfrac{m_2-m_1}{\rho_eV}$]]`, r`$d=\dfrac{90,2-36,7}{50,0}$ ⇒ [[$1,070$]] ; $\dfrac{1,075-1,070}{1,075}$ ⇒ [[$\approx0,5\,\%$]]`],
  ["La masse du jus est une différence.", "Même volume d'eau : 50,0 mL.", 'dens'], { w: 78, fig: F.SC(244, 116, F.FIO(60, 82, .92, 0, 'none', { v: '50 mL' }) + F.BAL(60, 109, '36,7 g') + F.FIO(170, 82, .92, 1, '#e9d5ff', { v: 'jus', j: 1 }) + F.BAL(170, 109, '90,2 g')) });
X('Une analyse de sang', 2, r`Une analyse donne une concentration massique en urée de $0,57\gL$. L'intervalle normal est de $3,0$ à $8,0\mmolL$. Pour l'urée, $M=60\gmol$.`,
  [r`Exprimer l'intervalle normal en $\gL$.`, r`Conclure. Quel est le but de cette mesure ?`],
  [r`$3,0\times10^{-3}\times60$ et $8,0\times10^{-3}\times60$ ⇒ [[de $0,18$ à $0,48\gL$]]`, r`$0,57>0,48$ : [[taux d'urée trop élevé]]. Le médecin va pouvoir [[agir]].`],
  ["Multiplie chaque borne par M.", "Compare dans la même unité.", 'norme'], { w: 86, fig: F.SC(270, 46, F.JAU(60, 20, 150, 1, 11, 3, 8, 9.5, 'urée', 'mmol·L^{−1}')) });
X('Une bandelette et un encadrement', 2, r`Une bandelette indique que l'eau d'un robinet contient entre $10$ et $25\mgL$ d'ions nitrate. Un enfant de $16\kg$ boit $0,80\L$ de cette eau par jour. On admet qu'il ne doit pas dépasser $3,7\mg$ de nitrate par jour et par kilogramme de masse corporelle.`,
  [r`Encadrer la masse d'ions nitrate absorbée chaque jour.`, r`L'enfant risque-t-il de dépasser la limite avec cette eau ? La bandelette est-elle assez précise pour répondre ?`],
  [r`$10\times0,80<m<25\times0,80$ ⇒ [[$8\mg<m<20\mg$]]`, r`Limite : $3,7\times16=59\mg$ ; même la plus grande valeur est inférieure ⇒ [[pas de risque]], et [[la bandelette suffit]].`],
  ["Multiplie les deux bornes par le volume.", "Teste le cas le plus défavorable.", 'encad']);
X('Choisir sa verrerie', 1, r`On veut mesurer $20\mL$ d'une solution. Le graphe donne l'erreur maximale de chaque instrument.`,
  [r`Calculer l'erreur relative maximale pour chaque instrument.`, r`Quel instrument choisir pour une analyse ? pour un rinçage ?`],
  [r`Bécher : $\dfrac{2}{20}$ ⇒ [[$10\,\%$]] ; éprouvette : $\dfrac{0,5}{20}$ ⇒ [[$2,5\,\%$]] ; pipette jaugée : $\dfrac{0,05}{20}$ ⇒ [[$0,25\,\%$]]`, r`Analyse : [[la pipette jaugée]] ; rinçage : [[le bécher]], la précision est inutile.`],
  ["Divise l'erreur par le volume mesuré.", "Une technique précise n'est pas toujours nécessaire.", 'tech'], { w: 70, fig: F.histo([['bécher', 2], ['éprouvette', .5], ['pipette jaugée', .05]], { max: 2.5, t: .5, u: 'erreur maximale (mL)', val: 1 }) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
