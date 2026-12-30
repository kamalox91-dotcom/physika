const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Couples : $\ce{H3O+/H2O}$ ; $\ce{H2O/HO-}$ ; $\ce{H3PO4/H2PO4-}$ ; $\ce{H2PO4-/HPO4^2-}$ ; $\ce{NH4+/NH3}$ ; $\ce{NH3/NH2-}$ ; $\ce{CO2,H2O/HCO3-}$ ; $\ce{HCO3-/CO3^2-}$.`;
X('La grille des couples', 1, r`Chaque colonne du tableau correspond à un couple acide/base.`,
  [r`Recopier et compléter le tableau.`, r`Écrire la demi-équation des couples (2) et (4).`],
  [r`(1) base : [[$\ce{ClO-}$]] ; (2) acide : [[$\ce{HSO3-}$]] ; (3) base : [[$\ce{PH3}$]] ; (4) acide : [[$\ce{C2H5OH}$]] ; (5) base : [[$\ce{HPO4^2-}$]]`, r`[[$\ce{HSO3- <=> SO3^2- + H+}$]] ; [[$\ce{C2H5OH <=> C2H5O- + H+}$]]`],
  ["De l'acide à la base : un H de moins et une charge + de moins.", "De la base à l'acide : un H de plus et une charge + de plus.", 'conj'], { table: [['Couple', '(1)', '(2)', '(3)', '(4)', '(5)'], ['Acide', r`$\ce{HClO}$`, '…', r`$\ce{PH4+}$`, '…', r`$\ce{H2PO4-}$`], ['Base', '…', r`$\ce{SO3^2-}$`, '…', r`$\ce{C2H5O-}$`, '…']] });
X('Conjuguées, oui ou non ?', 2, r`Les deux espèces forment-elles un couple acide/base ? Justifier.`,
  [r`$\ce{H3O+}$ et $\ce{HO-}$`, r`$\ce{H2S}$ et $\ce{S^2-}$`, r`$\ce{CH3NH3+}$ et $\ce{CH3NH2}$`, r`$\ce{Fe^3+}$ et $\ce{Fe^2+}$`],
  [r`[[Non]] : elles diffèrent de deux protons.`, r`[[Non]] : deux protons les séparent ; $\ce{HS-}$ est entre les deux.`, r`[[Oui]] : un seul proton d'écart.`, r`[[Non]] : aucun proton échangé, seulement un électron.`],
  ["Compte les protons qui séparent les deux espèces.", "Un couple : un proton d'écart, ni plus ni moins.", 'conj'], { cols: 1 });
X("L'ion du milieu", 2, r`L'ion dihydrogénophosphate $\ce{H2PO4-}$ se trouve au milieu de la chaîne $\ce{H3PO4}$, $\ce{H2PO4-}$, $\ce{HPO4^2-}$.`,
  [r`Montrer que $\ce{H2PO4-}$ est un ampholyte.`, r`Écrire l'équation de sa réaction avec $\ce{H3O+}$, puis avec $\ce{HO-}$.`, r`Deux ions $\ce{H2PO4-}$ peuvent-ils réagir entre eux ? Écrire l'équation possible.`],
  [r`$\ce{H2PO4- <=> HPO4^2- + H+}$ : acide ; $\ce{H2PO4- + H+ <=> H3PO4}$ : base ⇒ [[ampholyte]]`, r`[[$\ce{H2PO4- + H3O+ -> H3PO4 + H2O}$]] ; [[$\ce{H2PO4- + HO- -> HPO4^2- + H2O}$]]`, r`Oui, l'un cède $\ce{H+}$ à l'autre : [[$\ce{2H2PO4- -> H3PO4 + HPO4^2-}$]]`],
  ["Écris une demi-équation dans chaque sens.", "Avec un acide, l'ampholyte est une base ; avec une base, c'est un acide.", 'ampho']);
X("Un solvant sans eau", 2, r`Dans l'ammoniac liquide, à $-40\dC$, une molécule $\ce{NH3}$ cède un proton à une autre molécule $\ce{NH3}$.`,
  [r`Compléter le schéma : quelles sont les deux espèces formées ?`, r`Écrire l'équation de la réaction et nommer les deux couples.`, r`Quelle réaction semblable a lieu dans l'eau ? Quels ions jouent les rôles de $\ce{NH4+}$ et de $\ce{NH2-}$ ?`],
  [r`[[$\ce{NH2-}$ (a) et $\ce{NH4+}$ (b)]]`, r`[[$\ce{2NH3 -> NH2- + NH4+}$]] ; couples [[$\ce{NH3/NH2-}$ et $\ce{NH4+/NH3}$]]`, r`[[$\ce{2H2O -> H3O+ + HO-}$]] ; $\ce{H3O+}$ joue le rôle de $\ce{NH4+}$ et $\ce{HO-}$ celui de $\ce{NH2-}$.`],
  ["Le premier NH_{3} perd H^{+}, le second le gagne.", "Remplace NH_{3} par H_{2}O.", 'ampho'], { w: 76, fig: G.TRA('NH_{3}', 'NH_{3}', '(a)', '(b)', { nl: 1 }) });
X('Laquelle est acido-basique ?', 2, r`Dire si la réaction est acido-basique. Si oui, donner les deux couples.`,
  [r`$\ce{CO3^2- + NH4+ -> HCO3- + NH3}$`, r`$\ce{Ba^2+ + SO4^2- -> BaSO4}$`, r`$\ce{O^2- + H2O -> 2HO-}$`, r`$\ce{Cl2 + 2I- -> 2Cl- + I2}$`],
  [r`[[Oui]] : $\ce{NH4+/NH3}$ et $\ce{HCO3-/CO3^2-}$`, r`[[Non]] : c'est une précipitation.`, r`[[Oui]] : $\ce{H2O/HO-}$ et $\ce{HO-/O^2-}$`, r`[[Non]] : aucun proton n'est échangé.`],
  ["Cherche l'espèce qui perd H^{+}.", "L'ion oxyde O^{2−} capte un proton et devient HO^{−}.", 'reco'], { cols: 1 });
X('Un mélange en lettres', 2, r`On mélange un volume $V_1$ d'acide chlorhydrique de concentration $C_1$ et un volume $V_2$ de soude de concentration $C_2$.`,
  [r`Écrire l'équation de la réaction et exprimer $x_{max}$ quand $C_1V_1<C_2V_2$.`, r`Montrer que, dans ce cas, $[\ce{HO-}]=\dfrac{C_2V_2-C_1V_1}{V_1+V_2}$.`, r`Calculer cette concentration pour $C_1=0,10\molL$, $V_1=15\mL$, $C_2=0,20\molL$ et $V_2=10\mL$. Quelle est la couleur du BBT ?`],
  [r`$\ce{H3O+ + HO- -> 2H2O}$ ; $\ce{H3O+}$ est limitant ⇒ [[$x_{max}=C_1V_1$]]`, r`$n_f(\ce{HO-})=C_2V_2-x_{max}$, dans le volume $V_1+V_2$ ⇒ [[relation démontrée]]`, r`$\dfrac{2,0-1,5}{25}$ ⇒ [[$0,020\molL$]] ; BBT [[bleu]]`],
  ["Le réactif limitant est celui qui a la plus petite quantité.", "Quantité restante, puis volume total.", 'litt']);
X("L'eau de chaux", 2, r`L'eau de chaux est une solution d'hydroxyde de calcium $\ce{Ca(OH)2}$ de concentration $C=10\mmolL$. Le schéma donne les deux solutions que l'on fait réagir exactement.`,
  [r`Écrire l'équation de dissolution de $\ce{Ca(OH)2}$. Calculer $[\ce{HO-}]$.`, r`Calculer le volume $V$ d'acide.`, r`Quels ions reste-t-il à la fin ? Calculer leurs concentrations.`],
  [r`$\ce{Ca(OH)2 -> Ca^2+ + 2HO-}$ ⇒ [[$[\ce{HO-}]=20\mmolL$]]`, r`$n(\ce{HO-})=20\times0,050=1,0\mmol$ ⇒ $V=\dfrac{1,0}{0,050}$ ⇒ [[$20\mL$]]`, r`$\ce{Ca^2+}$ : $\dfrac{0,50}{70}$ ⇒ [[$7,1\mmolL$]] ; $\ce{Cl-}$ : $\dfrac{1,0}{70}$ ⇒ [[$14\mmolL$]]`],
  ["Chaque Ca(OH)_{2} donne deux ions HO^{−}.", "Vérifie : [Cl^{−}] = 2[Ca^{2+}].", 'conc'], { w: 84, fig: G.MIX('eau de chaux', '50 mL', '10 mmol·L⁻¹', 'acide HCl', 'V = ?', '0,050 mol·L⁻¹') });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
