const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** $V_m=24\Lmol$. Masses molaires en $\gmol$ : O : 16 ; Mn : 55 ; Ni : 59. Couples : $\ce{Sn^4+/Sn^2+}$ ; $\ce{Fe^3+/Fe^2+}$ ; $\ce{Ni^2+/Ni}$ ; $\ce{H+/H2}$ ; $\ce{Cl2/Cl-}$ ; $\ce{MnO2/Mn^2+}$.`;
X('Oxydation ou réduction ?', 1, r`Compléter chaque transformation avec le bon nombre d'électrons, puis dire si c'est une oxydation ou une réduction.`,
  [r`$\ce{Cl2 -> 2Cl-}$`, r`$\ce{2S2O3^2- -> S4O6^2-}$`, r`$\ce{Sn^4+ -> Sn^2+}$`, r`$\ce{2Cr^2+ -> 2Cr^3+}$`],
  [r`[[$\ce{Cl2 + 2e- -> 2Cl-}$ : réduction]]`, r`[[$\ce{2S2O3^2- -> S4O6^2- + 2e-}$ : oxydation]]`, r`[[$\ce{Sn^4+ + 2e- -> Sn^2+}$ : réduction]]`, r`[[$\ce{2Cr^2+ -> 2Cr^3+ + 2e-}$ : oxydation]]`],
  ["La charge totale doit être la même des deux côtés.", "Perte d'électrons : oxydation ; gain : réduction.", 'def'], { cols: 1 });
X("La grille des demi-équations", 2, r`En milieu acide, une demi-équation s'écrit : $\ce{Ox} + b\,\ce{H+} + n\,\ce{e-}\ \ce{<=>}\ c\,\ce{Red} + d\,\ce{H2O}$.`,
  [r`Recopier et compléter le tableau.`, r`Le couple $\ce{IO3-/I2}$ demande deux ions $\ce{IO3-}$. Écrire sa demi-équation.`],
  [r`$\ce{PbO2}$ : [[$b=4$ ; $n=2$ ; $c=1$ ; $d=2$]] ; $\ce{SO4^2-}$ : [[$4$ ; $2$ ; $1$ ; $2$]] ; $\ce{NO3-}$ : [[$10$ ; $8$ ; $1$ ; $3$]]`, r`[[$\ce{2IO3- + 12H+ + 10e- <=> I2 + 6H2O}$]]`],
  ["Commence par l'oxygène : il donne d.", "Le nombre n vient de la charge, en dernier.", 'acid'], { table: [['Couple', 'b', 'n', 'c', 'd'], [r`$\ce{PbO2/Pb^2+}$`, '…', '…', '…', '…'], [r`$\ce{SO4^2-/SO2}$`, '…', '…', '…', '…'], [r`$\ce{NO3-/NH4+}$`, '…', '…', '…', '…']] });
X('Trois familles de réactions', 2, r`Classer les réactions : acido-basique, oxydo-réduction ou précipitation. Donner la particule échangée.`,
  [r`$\ce{HNO2 + NH3 -> NO2- + NH4+}$`, r`$\ce{Pb^2+ + 2I- -> PbI2}$`, r`$\ce{2Na + Cl2 -> 2NaCl}$ ($\ce{NaCl}$ : solide ionique)`, r`$\ce{2Fe^2+ + Cl2 -> 2Fe^3+ + 2Cl-}$`],
  [r`[[Acido-basique]] : un proton passe de $\ce{HNO2}$ à $\ce{NH3}$.`, r`[[Précipitation]] : aucune particule échangée.`, r`[[Oxydo-réduction]] : $\ce{Na}$ cède un électron, $\ce{Cl2}$ en capte deux.`, r`[[Oxydo-réduction]] : deux électrons passent des ions $\ce{Fe^2+}$ à $\ce{Cl2}$.`],
  ["Regarde si une charge change sans départ de H^{+}.", "Un corps simple qui devient un composé : pense à l'oxydo-réduction.", 'reco'], { cols: 1 });
X("L'étain (II) et le fer (III)", 2, r`Le schéma résume la réaction entre les ions $\ce{Sn^2+}$ et $\ce{Fe^3+}$.`,
  [r`Que valent (a), (b) et (c) ?`, r`Écrire l'équation de la réaction.`, r`Quelle quantité d'ions $\ce{Fe^3+}$ réagit avec $4,0\mmol$ d'ions $\ce{Sn^2+}$ ?`],
  [r`[[(a) = $2\ce{e-}$]] ; [[(b) = $\ce{Sn^4+}$]] ; [[(c) = $2\,\ce{Fe^2+}$]]`, r`[[$\ce{Sn^2+ + 2Fe^3+ -> Sn^4+ + 2Fe^2+}$]]`, r`$2\times4,0$ ⇒ [[$8,0\mmol$]]`],
  ["Sn^{2+} cède deux électrons.", "Chaque Fe^{3+} capte un seul électron.", 'eqme'], { w: 76, fig: G.TRE('Sn^{2+}', '2 Fe^{3+}', '(b)', '(c)', '(a)') });
X("Du nickel dans l'acide", 2, r`On introduit $0,59\g$ de nickel dans $50\mL$ d'acide chlorhydrique où $[\ce{H+}]=0,60\molL$. La solution devient verte et un gaz se dégage.`,
  [r`Écrire l'équation de la réaction.`, r`Trouver le réactif limitant et le volume de gaz.`, r`Calculer $[\ce{Ni^2+}]$ et $[\ce{H+}]$ à la fin.`],
  [r`[[$\ce{Ni + 2H+ -> Ni^2+ + H2}$]]`, r`$n(\ce{Ni})=10\mmol$ ; $\dfrac{n(\ce{H+})}{2}=15\mmol$ ⇒ [[le nickel]] ; $V=0,010\times24$ ⇒ [[$0,24\L$]]`, r`$\dfrac{10}{50}$ ⇒ [[$0,20\molL$]] ; $\dfrac{30-20}{50}$ ⇒ [[$0,20\molL$]]`],
  ["Divise chaque quantité par son coefficient.", "10 mmol de nickel consomment 20 mmol de H^{+}.", 'bila']);
X('Une formule pour tous les métaux', 3, r`Un métal M, de masse molaire $M$, donne des ions $\ce{M^{z+}}$ avec un excès d'acide. On fait réagir une masse $m$.`,
  [r`Écrire les deux demi-équations. Combien de moles de $\ce{H2}$ une mole de métal donne-t-elle ?`, r`Montrer que $V(\ce{H2})=\dfrac{z\,m\,V_m}{2M}$.`, r`Quel métal donne le plus de gaz pour $1,0\g$ : $\ce{Al}$ ($M=27\gmol$, $z=3$) ou $\ce{Zn}$ ($M=65,4\gmol$, $z=2$) ?`],
  [r`$\ce{M -> M^{z+}} + z\,\ce{e-}$ ; $\ce{2H+ + 2e- -> H2}$ ⇒ [[$\dfrac{z}{2}$ mole]]`, r`$n(\ce{H2})=\dfrac{z}{2}\cdot\dfrac{m}{M}$ et $V=n\cdot V_m$ ⇒ [[relation démontrée]]`, r`$\ce{Al}$ : [[$1,33\L$]] ; $\ce{Zn}$ : [[$0,37\L$]] ⇒ l'aluminium`],
  ["Une mole de H_{2} demande deux moles d'électrons.", "Remplace n par {{m|M}}.", 'litt']);
X('Préparer du dichlore', 2, r`Sous la hotte, on fait réagir $8,7\g$ de dioxyde de manganèse $\ce{MnO2}$ avec un excès d'acide chlorhydrique concentré.`,
  [r`Écrire les deux demi-équations.`, r`En déduire l'équation de la réaction. Quels sont les deux rôles de l'acide chlorhydrique ?`, r`Calculer le volume de $\ce{Cl2}$.`],
  [r`[[$\ce{MnO2 + 4H+ + 2e- <=> Mn^2+ + 2H2O}$]] ; [[$\ce{2Cl- <=> Cl2 + 2e-}$]]`, r`[[$\ce{MnO2 + 4H+ + 2Cl- -> Mn^2+ + Cl2 + 2H2O}$]] ; il apporte [[$\ce{H+}$ et le réducteur $\ce{Cl-}$]].`, r`$\dfrac{8,7}{87}=0,10\mol$ ⇒ [[$2,4\L$]]`],
  ["Cl^{−} cède ses électrons à MnO_{2}.", "M(MnO_{2}) = 87 g·mol^{−1}.", 'acid']);
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
