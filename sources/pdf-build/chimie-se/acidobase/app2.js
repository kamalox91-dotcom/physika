const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Couples : $\ce{NH4+/NH3}$ ; $\ce{HNO2/NO2-}$ ; $\ce{HCO3-/CO3^2-}$ ; $\ce{CO2,H2O/HCO3-}$ ; $\ce{H3O+/H2O}$ ; $\ce{H2O/HO-}$. Volume molaire : $V_m=24\Lmol$. Masses molaires en $\gmol$ : H : 1 ; C : 12 ; N : 14 ; O : 16 ; Cl : 35,5.`;
X('Vrai ou faux ?', 1, r`Répondre par vrai ou faux et corriger les phrases fausses.`,
  [r`Une base cède un proton $\ce{H+}$.`, r`$\ce{NO3-}$ est la base conjuguée de $\ce{HNO3}$.`, r`L'ion $\ce{Na+}$ est un acide.`, r`Une réaction acido-basique met en jeu deux couples.`],
  [r`[[Faux]] : elle capte un proton.`, r`[[Vrai]]`, r`[[Faux]] : il ne contient pas d'hydrogène, il ne peut pas céder $\ce{H+}$.`, r`[[Vrai]]`],
  ["Reviens aux définitions de Brønsted.", "Pour céder H^{+}, il faut contenir l'élément hydrogène.", 'def'], { cols: 1 });
X("De l'acide à la base", 1, r`Pour chaque acide, écrire la demi-équation et le couple acide/base.`,
  [r`L'acide nitreux $\ce{HNO2}$.`, r`L'ion ammonium $\ce{NH4+}$.`, r`L'ion hydrogénosulfate $\ce{HSO4-}$.`, r`L'acide benzoïque $\ce{C6H5COOH}$.`],
  [r`[[$\ce{HNO2 <=> NO2- + H+}$]] ; couple [[$\ce{HNO2/NO2-}$]]`, r`[[$\ce{NH4+ <=> NH3 + H+}$]] ; couple [[$\ce{NH4+/NH3}$]]`, r`[[$\ce{HSO4- <=> SO4^2- + H+}$]] ; couple [[$\ce{HSO4-/SO4^2-}$]]`, r`[[$\ce{C6H5COOH <=> C6H5COO- + H+}$]] ; couple [[$\ce{C6H5COOH/C6H5COO-}$]]`],
  ["Enlève un H et baisse la charge de 1.", "− devient 2−, + devient 0, 0 devient −.", 'demi'], { cols: 1 });
X('Le bleu de bromothymol', 1, r`Le BBT est jaune en milieu acide, vert en milieu neutre et bleu en milieu basique. On en verse quelques gouttes dans trois tubes : une solution de soude, de l'eau salée et de l'acide chlorhydrique.`,
  [r`Quel est le contenu de chaque tube ?`, r`Le BBT est lui-même un couple $\ce{HIn/In-}$. Quelle forme donne la couleur jaune ?`],
  [r`(a) jaune : [[acide chlorhydrique]] ; (b) vert : [[eau salée]] ; (c) bleu : [[soude]]`, r`La forme acide [[$\ce{HIn}$]], car le jaune apparaît en milieu acide.`],
  ["La soude contient des ions HO^{−}.", "En milieu acide, la forme acide est la plus présente.", 'indi'], { w: 66, fig: F.SC(210, 76, G.TUB(40, 60, G.JA, '(a)') + G.TUB(105, 60, G.VE, '(b)') + G.TUB(170, 60, G.BL, '(c)') + F.CT(62, 40, 'jaune', { size: 8.8, anchor: 'start' }) + F.CT(127, 40, 'vert', { size: 8.8, anchor: 'start' }) + F.CT(190, 40, 'bleu', { size: 8.8, anchor: 'start' })) });
X('Un ion à double visage', 2, r`L'ion hydrogénocarbonate $\ce{HCO3-}$ est présent dans les eaux minérales.`,
  [r`Écrire la demi-équation où il se comporte comme un acide.`, r`Écrire la demi-équation où il se comporte comme une base.`, r`Quel nom donne-t-on à cette espèce ? Citer un autre exemple.`],
  [r`[[$\ce{HCO3- <=> CO3^2- + H+}$]]`, r`[[$\ce{HCO3- + H+ <=> CO2 + H2O}$]]`, r`C'est un [[ampholyte]], comme [[l'eau]].`],
  ["Il apparaît dans deux couples des données.", "Base : il capte H^{+}.", 'eau'], { w: 56, fig: F.SC(190, 88, F.BOU(40, 82, 1.1, '#dbeafe', 'eau', { s: 9 }) + F.ETI(72, 14, 116, 'Ions (mg·L⁻¹)', [['calcium', '70'], ['magnésium', '40'], ['hydrogénocarbonate', '360']])) });
X("Écrire l'équation", 2, r`Écrire l'équation de la réaction entre :`,
  [r`l'acide nitreux $\ce{HNO2}$ et l'ammoniac $\ce{NH3}$ ;`, r`l'ion ammonium $\ce{NH4+}$ et l'ion hydroxyde $\ce{HO-}$ ;`, r`l'ion oxonium $\ce{H3O+}$ et l'ion carbonate $\ce{CO3^2-}$, avec formation de $\ce{HCO3-}$ ;`, r`l'ion oxonium $\ce{H3O+}$ et l'ion hydroxyde $\ce{HO-}$.`],
  [r`[[$\ce{HNO2 + NH3 -> NO2- + NH4+}$]]`, r`[[$\ce{NH4+ + HO- -> NH3 + H2O}$]]`, r`[[$\ce{H3O+ + CO3^2- -> H2O + HCO3-}$]]`, r`[[$\ce{H3O+ + HO- -> 2H2O}$]]`],
  ["L'acide perd un H^{+}, la base le gagne.", "Contrôle les charges des deux côtés.", 'eqab'], { cols: 1 });
X('Une odeur piquante', 2, r`On chauffe un mélange de $2,14\g$ de chlorure d'ammonium $\ce{NH4Cl}$ et d'une solution de soude en excès. Un gaz fait bleuir un papier pH humide.`,
  [r`Écrire l'équation de la réaction. Quel est le gaz ?`, r`Pourquoi le papier pH devient-il bleu ?`, r`Calculer la quantité d'ions $\ce{NH4+}$, puis le volume de gaz formé.`],
  [r`[[$\ce{NH4+ + HO- -> NH3 + H2O}$]] ; gaz : [[ammoniac]]`, r`L'ammoniac est une [[base]] : il réagit avec l'eau du papier et forme des ions [[$\ce{HO-}$]].`, r`$n=\dfrac{2,14}{53,5}$ ⇒ [[$0,0400\mol$]] ; $V=0,0400\times24$ ⇒ [[$0,96\L$]]`],
  ["NH_{4}^{+} cède un proton à HO^{−}.", "M(NH_{4}Cl) = 53,5 g·mol^{−1}.", 'gaz'], { w: 60, fig: F.SC(190, 98, G.TUB(80, 78, '#e0f2fe', '', { h: 58, lv: .5 }) + F.PATH('M80 81Q87 88 84 92Q80 96 76 92Q73 88 80 81Z', { fill: '#fb923c', c: '#ea580c', w: .8 }) + [[76, 40], [84, 33], [78, 26]].map(p => F.C(...p, 2, { fill: '#fff', stroke: F.INK, w: .7 })).join('') + '<rect x="66" y="6" width="28" height="7" fill="#3b82f6" stroke="#1f2937"/>' + F.CT(100, 13, 'papier pH humide', { size: 8.8, anchor: 'start' }) + F.CT(96, 60, 'NH_{4}Cl et soude', { size: 8.8, anchor: 'start' })) });
X("L'acide lactique du lait", 2, r`Un échantillon de lait contient $1,5\mmol$ d'acide lactique, noté $\ce{AH}$. On ajoute $10\mL$ de soude à $0,10\molL$.`,
  [r`Écrire l'équation de la réaction entre $\ce{AH}$ et $\ce{HO-}$.`, r`Calculer la quantité d'ions $\ce{HO-}$ ajoutée.`, r`Quel est le réactif limitant ? Donner les quantités finales de $\ce{AH}$ et de $\ce{A-}$.`, r`Quel volume de soude faut-il au total pour que tout l'acide réagisse ?`],
  [r`[[$\ce{AH + HO- -> A- + H2O}$]]`, r`$n=0,10\times10$ ⇒ [[$1,0\mmol$]]`, r`$1,0<1,5$ : [[$\ce{HO-}$ est limitant]] ; $n(\ce{AH})=1,5-1,0$ ⇒ [[$0,5\mmol$]] ; $n(\ce{A-})$ ⇒ [[$1,0\mmol$]]`, r`$V=\dfrac{1,5}{0,10}$ ⇒ [[$15\mL$]]`],
  ["Les coefficients sont tous égaux à 1.", "Compare 1,5 mmol et la quantité de HO^{−}.", 'bila'], { w: 78, fig: G.MIX('lait', '1,5 mmol', 'AH', 'soude', '10 mL', '0,10 mol·L⁻¹', { ca: '#f8fafc' }) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
