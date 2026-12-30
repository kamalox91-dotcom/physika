const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Couples : $\ce{NH4+/NH3}$ ; $\ce{CH3COOH/CH3COO-}$ ; $\ce{HCOOH/HCOO-}$ ; $\ce{CO2,H2O/HCO3-}$ ; $\ce{H3O+/H2O}$ ; $\ce{H2O/HO-}$. Volume molaire : $V_m=24\Lmol$. Masses molaires en $\gmol$ : H : 1 ; C : 12 ; O : 16 ; Na : 23.`;
X('Céder ou capter', 1, r`Le schéma montre un échange entre deux espèces chimiques, notées $\ce{AH}$ et $\ce{B}$.`,
  [r`Quelle particule est échangée ?`, r`Laquelle des deux espèces est l'acide ? Laquelle est la base ? Justifier.`, r`Donner la formule des deux espèces formées.`],
  [r`[[Le proton $\ce{H+}$]].`, r`$\ce{AH}$ cède $\ce{H+}$ : c'est [[l'acide]] ; $\ce{B}$ capte $\ce{H+}$ : c'est [[la base]].`, r`[[$\ce{A-}$ et $\ce{BH+}$]] : la charge augmente de 1 quand on ajoute $\ce{H+}$.`],
  ["Suis la flèche rouge.", "Un acide cède H^{+}, une base capte H^{+}.", 'def'], { w: 78, fig: G.TRA('AH', 'B', '', '', { H: 56, nl: 1 }) });
X('Les partenaires', 1, r`Recopier et compléter le tableau des couples acide/base.`,
  [r`Compléter les cases vides.`, r`Écrire la demi-équation du premier et du dernier couple.`],
  [r`Bases : [[$\ce{HCOO-}$ ; $\ce{HS-}$]] ; acides : [[$\ce{CH3NH3+}$ ; $\ce{HF}$]]`, r`[[$\ce{HCOOH <=> HCOO- + H+}$]] ; [[$\ce{HF <=> F- + H+}$]]`],
  ["La base a un H et une charge + de moins que l'acide.", "Pour trouver l'acide, ajoute H^{+} à la base.", 'conj'], { table: [['Acide', r`$\ce{HCOOH}$`, '…', r`$\ce{H2S}$`, '…'], ['Base', '…', r`$\ce{CH3NH2}$`, '…', r`$\ce{F-}$`]] });
X("L'eau change de rôle", 1, r`L'eau appartient à deux couples acide/base.`,
  [r`Écrire la demi-équation dans laquelle l'eau est un acide.`, r`Écrire la demi-équation dans laquelle l'eau est une base.`, r`Comment appelle-t-on une espèce de ce type ?`],
  [r`[[$\ce{H2O <=> HO- + H+}$]] : couple $\ce{H2O/HO-}$`, r`[[$\ce{H2O + H+ <=> H3O+}$]] : couple $\ce{H3O+/H2O}$`, r`Un [[ampholyte]] (ou espèce amphotère).`],
  ["Cherche les deux couples de l'eau dans les données.", "Acide : elle perd H^{+} ; base : elle gagne H^{+}.", 'eau'], { w: 84, fig: F.SC(260, 74, G.BOX(40, 40, 50, '…', '#e2e8f0', { s: 12 }) + F.EAU(130, 34, 90, 1.9) + G.BOX(220, 40, 50, '…', '#e2e8f0', { s: 12 }) + F.A(106, 38, 70, 38, { hs: 6 }) + F.A(154, 38, 190, 38, { hs: 6 }) + F.CT(88, 30, '+ H^{+}', { size: 9.4, bold: true, color: F.BLUE }) + F.CT(172, 30, '− H^{+}', { size: 9.4, bold: true, color: F.RED }) + F.CT(130, 70, 'molécule d’eau', { size: 9 })) });
X('Une réaction, deux couples', 2, r`On verse une solution de soude ($\ce{Na+}+\ce{HO-}$) dans une solution d'acide éthanoïque $\ce{CH3COOH}$.`,
  [r`Quels sont les deux couples mis en jeu ?`, r`Écrire les deux demi-équations, puis l'équation de la réaction.`, r`Quel est le rôle des ions $\ce{Na+}$ ?`],
  [r`[[$\ce{CH3COOH/CH3COO-}$ et $\ce{H2O/HO-}$]]`, r`$\ce{CH3COOH <=> CH3COO- + H+}$ et $\ce{HO- + H+ <=> H2O}$ ⇒ [[$\ce{CH3COOH + HO- -> CH3COO- + H2O}$]]`, r`Ils ne réagissent pas : ce sont des ions [[spectateurs]].`],
  ["L'acide est CH_{3}COOH et la base est HO^{−}.", "Ajoute les deux demi-équations : H^{+} disparaît.", 'eqab']);
X('Acido-basique ou non ?', 2, r`On donne quatre équations de réactions.`,
  [r`(a) $\ce{HCOOH + NH3 -> HCOO- + NH4+}$`, r`(b) $\ce{Ag+ + Cl- -> AgCl}$`, r`(c) $\ce{HCO3- + HO- -> CO3^2- + H2O}$`, r`(d) $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$`],
  [r`[[Oui]] : $\ce{HCOOH/HCOO-}$ et $\ce{NH4+/NH3}$`, r`[[Non]] : aucun proton n'est échangé, c'est une précipitation.`, r`[[Oui]] : $\ce{HCO3-/CO3^2-}$ et $\ce{H2O/HO-}$`, r`[[Non]] : aucun proton n'est échangé.`],
  ["Cherche si H^{+} passe d'une espèce à l'autre.", "Une réaction acido-basique met en jeu deux couples.", 'reco'], { cols: 1 });
X('Des bulles dans le vinaigre', 2, r`On ajoute $2,1\g$ d'hydrogénocarbonate de sodium $\ce{NaHCO3}$ dans du vinaigre en excès. L'acide éthanoïque réagit avec les ions $\ce{HCO3-}$ et un gaz se dégage.`,
  [r`Écrire l'équation de la réaction et nommer le gaz.`, r`Calculer la quantité de matière d'ions $\ce{HCO3-}$ apportée.`, r`En déduire le volume de gaz formé.`],
  [r`[[$\ce{CH3COOH + HCO3- -> CH3COO- + CO2 + H2O}$]] ; gaz : [[dioxyde de carbone]]`, r`$n=\dfrac{2,1}{84}$ ⇒ [[$0,025\mol$]]`, r`$V=0,025\times24$ ⇒ [[$0,60\L$]]`],
  ["Couple CO_{2},H_{2}O avec HCO_{3}^{−}.", "Une mole de HCO_{3}^{−} donne une mole de CO_{2}.", 'gaz'], { w: 82, fig: G.GAZ({ l: 'vinaigre' }) });
X('Un premier bilan', 2, r`On mélange $20\mL$ d'acide chlorhydrique ($\ce{H3O+}+\ce{Cl-}$) et $30\mL$ d'une solution d'ammoniac $\ce{NH3}$. Les deux solutions ont la concentration $0,10\molL$.`,
  [r`Écrire l'équation de la réaction entre $\ce{H3O+}$ et $\ce{NH3}$.`, r`Calculer les quantités initiales des deux réactifs.`, r`Trouver le réactif limitant et $x_{max}$.`, r`Calculer la concentration des ions $\ce{NH4+}$ dans le mélange.`],
  [r`[[$\ce{H3O+ + NH3 -> H2O + NH4+}$]]`, r`$n(\ce{H3O+})=0,10\times20$ ⇒ [[$2,0\mmol$]] ; $n(\ce{NH3})=0,10\times30$ ⇒ [[$3,0\mmol$]]`, r`$2,0<3,0$ : $\ce{H3O+}$ est limitant ⇒ [[$x_{max}=2,0\mmol$]]`, r`$[\ce{NH4+}]=\dfrac{2,0}{50}$ ⇒ [[$0,040\molL$]]`],
  ["mol·L^{−1} × mL donne des mmol.", "Le volume du mélange est 50 mL.", 'bila'], { w: 88, fig: G.MIX('H_{3}O^{+} + Cl^{−}', '20 mL', '0,10 mol·L⁻¹', 'NH_{3}', '30 mL', '0,10 mol·L⁻¹') });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
