const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Couples : $\ce{Cu^2+/Cu}$ ; $\ce{Ag+/Ag}$ ; $\ce{Zn^2+/Zn}$ ; $\ce{Al^3+/Al}$ ; $\ce{Fe^2+/Fe}$ ; $\ce{Fe^3+/Fe^2+}$ ; $\ce{H+/H2}$ ; $\ce{I2/I-}$ ; $\ce{S2O8^2-/SO4^2-}$ ; $\ce{Cr2O7^2-/Cr^3+}$. Masses molaires en $\gmol$ : Cu : 63,5 ; Zn : 65.`;
X('Vrai ou faux ?', 1, r`Répondre par vrai ou faux et corriger les phrases fausses.`,
  [r`Un oxydant cède des électrons.`, r`Une réduction est un gain d'électrons.`, r`Un métal est un réducteur.`, r`Les électrons apparaissent dans l'équation finale.`],
  [r`[[Faux]] : il capte des électrons.`, r`[[Vrai]]`, r`[[Vrai]] : il peut céder des électrons et donner un ion positif.`, r`[[Faux]] : tous les électrons cédés sont captés, ils disparaissent.`],
  ["Oxydant : capte ; réducteur : cède.", "Il n'y a pas d'électrons libres dans l'eau.", 'def'], { cols: 1 });
X('Former les couples', 1, r`On donne les espèces : $\ce{Fe}$ ; $\ce{I-}$ ; $\ce{H+}$ ; $\ce{Al^3+}$ ; $\ce{H2}$ ; $\ce{Fe^2+}$ ; $\ce{I2}$ ; $\ce{Al}$.`,
  [r`Former les quatre couples oxydant/réducteur.`, r`Écrire la demi-équation de chaque couple.`],
  [r`[[$\ce{Fe^2+/Fe}$ ; $\ce{I2/I-}$ ; $\ce{H+/H2}$ ; $\ce{Al^3+/Al}$]]`, r`[[$\ce{Fe^2+ + 2e- <=> Fe}$]] ; [[$\ce{I2 + 2e- <=> 2I-}$]] ; [[$\ce{2H+ + 2e- <=> H2}$]] ; [[$\ce{Al^3+ + 3e- <=> Al}$]]`],
  ["Les deux espèces d'un couple contiennent le même élément.", "L'oxydant est l'espèce la plus chargée positivement.", 'coup']);
X("L'arbre d'argent", 2, r`On plonge un fil de cuivre dans une solution incolore de nitrate d'argent ($\ce{Ag+}+\ce{NO3-}$).`,
  [r`Des cristaux brillants couvrent le fil. Quelle est leur nature ?`, r`Pourquoi la solution devient-elle bleue ?`, r`Écrire l'équation de la réaction. Quelle espèce est l'oxydant ?`],
  [r`De l'[[argent métallique $\ce{Ag}$]].`, r`Il se forme des ions [[$\ce{Cu^2+}$]], qui sont bleus.`, r`$\ce{Cu <=> Cu^2+ + 2e-}$ et $\ce{Ag+ + e- <=> Ag}$ (multipliée par 2) ⇒ [[$\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$]] ; oxydant : [[$\ce{Ag+}$]]`],
  ["Un ion Ag^{+} capte un seul électron.", "Le cuivre en cède deux : il faut deux ions Ag^{+}.", 'eqme'], { w: 78, fig: G.AVA('#ea9a62', G.INC, '#c7dcfb', '#e5e7eb') });
X('Reconnaître un ion avec la soude', 1, r`On ajoute de la soude dans trois tubes. Un précipité coloré apparaît dans chaque tube.`,
  [r`Quel ion métallique contient chaque tube ?`, r`Écrire l'équation de formation du précipité vert.`, r`Cette réaction est-elle une réaction d'oxydo-réduction ?`],
  [r`(a) bleu : [[$\ce{Cu^2+}$]] ; (b) vert : [[$\ce{Fe^2+}$]] ; (c) rouille : [[$\ce{Fe^3+}$]]`, r`[[$\ce{Fe^2+ + 2HO- -> Fe(OH)2}$]]`, r`[[Non]] : aucun électron n'est échangé, l'ion $\ce{Fe^2+}$ garde sa charge.`],
  ["Bleu : cuivre (II) ; vert : fer (II) ; rouille : fer (III).", "Le précipité est un hydroxyde.", 'test'], { w: 66, fig: F.SC(210, 76, G.TUB(40, 60, '#eff6ff', '(a)', { p: '#3b82f6' }) + G.TUB(105, 60, '#f0fdf4', '(b)', { p: '#65a37a' }) + G.TUB(170, 60, '#fff7ed', '(c)', { p: '#b45309' }) + F.CT(54, 50, 'bleu', { size: 8.8, anchor: 'start' }) + F.CT(119, 50, 'vert', { size: 8.8, anchor: 'start' }) + F.CT(182, 50, 'rouille', { size: 8.8, anchor: 'start' })) });
X("Écrire l'équation", 2, r`Écrire l'équation de la réaction entre :`,
  [r`le fer $\ce{Fe}$ et les ions $\ce{H+}$ ;`, r`l'aluminium $\ce{Al}$ et les ions $\ce{Cu^2+}$ ;`, r`les ions $\ce{I-}$ et les ions $\ce{Fe^3+}$ ;`, r`les ions $\ce{I-}$ et les ions $\ce{S2O8^2-}$.`],
  [r`[[$\ce{Fe + 2H+ -> Fe^2+ + H2}$]]`, r`[[$\ce{2Al + 3Cu^2+ -> 2Al^3+ + 3Cu}$]]`, r`[[$\ce{2I- + 2Fe^3+ -> I2 + 2Fe^2+}$]]`, r`[[$\ce{2I- + S2O8^2- -> I2 + 2SO4^2-}$]]`],
  ["Égalise d'abord le nombre d'électrons.", "Contrôle les charges des deux côtés.", 'eqme'], { cols: 1 });
X("L'ion dichromate", 2, r`En milieu acide, l'ion dichromate $\ce{Cr2O7^2-}$, orange, devient l'ion $\ce{Cr^3+}$, vert.`,
  [r`Équilibrer l'élément chrome, puis l'élément oxygène avec $\ce{H2O}$.`, r`Équilibrer l'élément hydrogène avec $\ce{H+}$.`, r`Ajouter les électrons et écrire la demi-équation.`],
  [r`[[$2\,\ce{Cr^3+}$ et $7\,\ce{H2O}$]] à droite`, r`[[$14\,\ce{H+}$]] à gauche`, r`Gauche : $-2+14=+12$ ; droite : $+6$ ⇒ [[$\ce{Cr2O7^2- + 14H+ + 6e- <=> 2Cr^3+ + 7H2O}$]]`],
  ["Il y a deux atomes Cr dans l'ion dichromate.", "Il faut 6 électrons pour passer de +12 à +6.", 'acid']);
X('Zinc contre cuivre', 2, r`On met $1,30\g$ de zinc dans $100\mL$ d'une solution de sulfate de cuivre à $0,10\molL$.`,
  [r`Écrire l'équation de la réaction.`, r`Calculer les quantités initiales de $\ce{Zn}$ et de $\ce{Cu^2+}$.`, r`Trouver le réactif limitant et $x_{max}$.`, r`Calculer la masse de cuivre déposée.`],
  [r`[[$\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$]]`, r`$n(\ce{Zn})=\dfrac{1,30}{65}$ ⇒ [[$0,020\mol$]] ; $n(\ce{Cu^2+})=0,10\times0,100$ ⇒ [[$0,010\mol$]]`, r`$0,010<0,020$ : $\ce{Cu^2+}$ est limitant ⇒ [[$x_{max}=0,010\mol$]]`, r`$m=0,010\times63,5$ ⇒ [[$\approx0,64\g$]]`],
  ["Les coefficients valent 1.", "Une mole de Cu^{2+} donne une mole de Cu.", 'bila'], { w: 78, fig: G.AVA('#a8b3c4', G.CUB, G.INC, G.ROU) });
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
