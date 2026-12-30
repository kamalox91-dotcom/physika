const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Couples : $\ce{Cu^2+/Cu}$ ; $\ce{Fe^2+/Fe}$ ; $\ce{Ag+/Ag}$ ; $\ce{Zn^2+/Zn}$ ; $\ce{Mg^2+/Mg}$ ; $\ce{H+/H2}$ ; $\ce{MnO4-/Mn^2+}$. Volume molaire : $V_m=24\Lmol$ ; $M(\ce{Mg})=24\gmol$.`;
X('Donner ou prendre des électrons', 1, r`Le schéma montre l'échange entre un atome de fer et un ion cuivre (II).`,
  [r`Quelle particule est échangée ? Combien y en a-t-il ?`, r`Qui est le réducteur ? Qui est l'oxydant ? Justifier.`, r`Quelles sont les deux espèces formées ?`],
  [r`[[L'électron $\ce{e-}$]] ; il y en a [[deux]].`, r`$\ce{Fe}$ cède des électrons : c'est [[le réducteur]] ; $\ce{Cu^2+}$ capte des électrons : c'est [[l'oxydant]].`, r`[[$\ce{Fe^2+}$ et $\ce{Cu}$]]`],
  ["Suis la flèche jaune.", "Un oxydant capte des électrons, un réducteur en cède.", 'def'], { w: 78, fig: G.TRE('Fe', 'Cu^{2+}', '', '', '2e^{−}', { H: 56 }) });
X('Combien d\'électrons ?', 1, r`Compléter chaque demi-équation avec le bon nombre d'électrons.`,
  [r`$\ce{Cu^2+} + \dots\,\ce{e- <=> Cu}$`, r`$\ce{Al^3+} + \dots\,\ce{e- <=> Al}$`, r`$\ce{Fe^3+} + \dots\,\ce{e- <=> Fe^2+}$`, r`$\ce{I2} + \dots\,\ce{e- <=> 2I-}$`],
  [r`[[$\ce{Cu^2+ + 2e- <=> Cu}$]]`, r`[[$\ce{Al^3+ + 3e- <=> Al}$]]`, r`[[$\ce{Fe^3+ + e- <=> Fe^2+}$]]`, r`[[$\ce{I2 + 2e- <=> 2I-}$]]`],
  ["La charge totale est la même des deux côtés.", "Chaque électron apporte une charge −1.", 'demi'], { cols: 1 });
X('Le clou dans la solution bleue', 2, r`On plonge un clou en fer dans une solution bleue de sulfate de cuivre.`,
  [r`Quel est le dépôt rouge sur le clou ?`, r`Pourquoi la couleur bleue disparaît-elle ?`, r`Écrire les deux demi-équations, puis l'équation de la réaction.`],
  [r`Du [[cuivre métallique $\ce{Cu}$]].`, r`Les ions $\ce{Cu^2+}$, bleus, sont [[consommés]].`, r`$\ce{Fe <=> Fe^2+ + 2e-}$ et $\ce{Cu^2+ + 2e- <=> Cu}$ ⇒ [[$\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$]]`],
  ["Le cuivre est un métal rouge.", "Additionne les deux demi-équations.", 'eqme'], { w: 78, fig: G.AVA('#94a3b8', G.CUB, G.FEV, G.ROU) });
X('Lire une équation', 2, r`On donne l'équation : $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$.`,
  [r`Quelle espèce est oxydée ? Quelle espèce est réduite ?`, r`Quels sont les deux couples oxydant/réducteur ?`, r`Combien d'électrons un atome de zinc cède-t-il ? À combien d'ions $\ce{Ag+}$ ?`],
  [r`[[$\ce{Zn}$ est oxydé]] (il perd des électrons) ; [[$\ce{Ag+}$ est réduit]] (il en gagne).`, r`[[$\ce{Zn^2+/Zn}$ et $\ce{Ag+/Ag}$]]`, r`[[Deux électrons]], un pour chacun des [[deux ions $\ce{Ag+}$]].`],
  ["Oxydation = perte d'électrons.", "Dans un couple, l'oxydant s'écrit en premier.", 'lire']);
X('Redox ou acido-basique ?', 2, r`Dans chaque cas, dire si la réaction est une réaction d'oxydo-réduction, une réaction acido-basique ou une précipitation.`,
  [r`$\ce{Mg + 2H+ -> Mg^2+ + H2}$`, r`$\ce{NH4+ + HO- -> NH3 + H2O}$`, r`$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$`, r`$\ce{Cu^2+ + 2HO- -> Cu(OH)2}$`],
  [r`[[Oxydo-réduction]] : $\ce{Mg}$ cède deux électrons à $\ce{H+}$.`, r`[[Acido-basique]] : un proton est échangé.`, r`[[Oxydo-réduction]] : $\ce{Fe}$ cède deux électrons à $\ce{Fe^3+}$.`, r`[[Précipitation]] : ni électron ni proton échangé.`],
  ["Cherche un métal qui devient un ion, ou un ion dont la charge change.", "Électrons : redox ; protons : acido-basique.", 'reco'], { cols: 1 });
X('Le ruban de magnésium', 2, r`On met $0,48\g$ de magnésium dans de l'acide chlorhydrique en excès. Un gaz se dégage.`,
  [r`Écrire l'équation de la réaction. Quel est le gaz ? Comment le reconnaître ?`, r`Calculer la quantité de magnésium.`, r`Calculer le volume de gaz formé.`],
  [r`[[$\ce{Mg + 2H+ -> Mg^2+ + H2}$]] ; [[dihydrogène]] : petite détonation avec une flamme.`, r`$n=\dfrac{0,48}{24}$ ⇒ [[$0,020\mol$]]`, r`$V=0,020\times24$ ⇒ [[$0,48\L$]]`],
  ["L'oxydant est H^{+}, le réducteur est Mg.", "Une mole de Mg donne une mole de H_{2}.", 'gazh'], { w: 70, fig: G.GAZ({ l: 'Mg et acide' }) });
X("L'ion permanganate, pas à pas", 2, r`On veut écrire la demi-équation du couple $\ce{MnO4-/Mn^2+}$ en milieu acide.`,
  [r`Combien d'atomes O y a-t-il à gauche ? Combien de molécules $\ce{H2O}$ faut-il ajouter à droite ?`, r`Combien d'ions $\ce{H+}$ faut-il ajouter à gauche ?`, r`Compter les charges et ajouter les électrons. Écrire la demi-équation.`],
  [r`[[4 atomes O]] ⇒ [[4 $\ce{H2O}$]] à droite.`, r`$4\times2$ ⇒ [[8 $\ce{H+}$]]`, r`Gauche : $-1+8=+7$ ; droite : $+2$ ⇒ [[5 électrons à gauche]] : [[$\ce{MnO4- + 8H+ + 5e- <=> Mn^2+ + 4H2O}$]]`],
  ["On équilibre O avec H_{2}O, puis H avec H^{+}.", "Les électrons ramènent la charge de +7 à +2.", 'acid']);
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
