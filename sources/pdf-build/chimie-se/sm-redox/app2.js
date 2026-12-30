const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Masses molaires en $\gmol$ : Al : 27 ; Cu : 63,5 ; Au : 197 ; Pb : 207. Couples : $\ce{SO4^2-/SO2}$ ; $\ce{I2/I-}$ ; $\ce{IO3-/I2}$ ; $\ce{Fe^3+/Fe^2+}$ ; $\ce{Fe^2+/Fe}$ ; $\ce{O2/H2O}$ ; $\ce{Al^3+/Al}$ ; $\ce{Cu^2+/Cu}$ ; $\ce{Pb^2+/Pb}$.`;
X('Vrai ou faux, avec justification', 2, r`Corriger les affirmations fausses.`,
  [r`« Au cours d'une réaction, l'oxydant est oxydé. »`, r`« Un ion positif est toujours un oxydant. »`, r`« Si une réaction consomme des ions $\ce{H+}$, c'est une réaction acido-basique. »`],
  [r`[[Faux]] : l'oxydant capte des électrons, il est **réduit**.`, r`[[Faux]] : $\ce{Fe^2+}$ est le réducteur du couple $\ce{Fe^3+/Fe^2+}$.`, r`[[Faux]] : $\ce{Zn + 2H+ -> Zn^2+ + H2}$ est une réaction d'oxydo-réduction.`],
  ["Reviens aux définitions avec les électrons.", "Cherche un contre-exemple simple.", 'def']);
X("La charge de l'ion or", 2, r`Une solution contient des ions $\ce{Au^{n+}}$. Pour obtenir un dépôt de $0,985\g$ d'or, il faut $15,0\mmol$ d'électrons.`,
  [r`Écrire la demi-équation avec la lettre $n$.`, r`Calculer la quantité d'or déposée, puis $n$.`, r`L'or ne réagit pas avec l'acide chlorhydrique. Les ions $\ce{Au^{n+}}$ réagissent avec le cuivre. Écrire cette équation.`],
  [r`[[$\ce{Au^{n+}}+n\,\ce{e- <=> Au}$]]`, r`$\dfrac{0,985}{197}=5,00\mmol$ ⇒ $n=\dfrac{15,0}{5,00}$ ⇒ [[$n=3$ : $\ce{Au^3+}$]]`, r`[[$\ce{2Au^3+ + 3Cu -> 2Au + 3Cu^2+}$]]`],
  ["n est le nombre d'électrons pour un atome d'or.", "Le plus petit nombre commun de 3 et 2 est 6.", 'elec']);
X('Une tache brune qui disparaît', 2, r`Le diiode tache les vêtements en brun. Une solution de dioxyde de soufre $\ce{SO2}$ décolore la tache.`,
  [r`Écrire les deux demi-équations en milieu acide.`, r`En déduire l'équation de la réaction.`, r`La solution devient-elle plus acide ou moins acide ? Justifier.`],
  [r`$\ce{I2 + 2e- <=> 2I-}$ ; $\ce{SO2 + 2H2O <=> SO4^2- + 4H+ + 2e-}$`, r`[[$\ce{I2 + SO2 + 2H2O -> 2I- + SO4^2- + 4H+}$]]`, r`[[Plus acide]] : la réaction forme des ions $\ce{H+}$.`],
  ["Le soufre est toujours présent : équilibre O avec H_{2}O.", "Regarde de quel côté se trouve H^{+}.", 'eqme'], { w: 66, fig: F.SC(230, 80, G.TUB(50, 62, '#d97706', 'I_{2} (brun)', { h: 54 }) + F.A(80, 34, 142, 34, { hs: 6 }) + F.CT(111, 26, 'SO_{2}', { size: 10, bold: true }) + G.TUB(174, 62, '#f8fafc', 'incolore', { h: 54 })) });
X('Le flacon qui jaunit', 2, r`Une solution verte d'ions $\ce{Fe^2+}$, en milieu acide, jaunit à l'air : des ions $\ce{Fe^3+}$ apparaissent.`,
  [r`Écrire l'équation de la réaction avec le dioxygène.`, r`Pour conserver la solution, on y laisse un clou en fer. Écrire l'équation de la réaction entre $\ce{Fe}$ et $\ce{Fe^3+}$.`, r`Pourquoi cette réaction ne donne-t-elle qu'un seul produit ?`],
  [r`[[$\ce{4Fe^2+ + O2 + 4H+ -> 4Fe^3+ + 2H2O}$]]`, r`[[$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$]]`, r`$\ce{Fe^2+}$ est à la fois [[le réducteur conjugué de $\ce{Fe^3+}$ et l'oxydant conjugué de $\ce{Fe}$]].`],
  ["O_{2} capte 4 électrons et donne 2 H_{2}O.", "Écris les deux couples du fer.", 'dism']);
X('Équilibrer par les électrons', 2, r`Équilibrer ces équations en comptant les électrons échangés.`,
  [r`$\ce{Al + Ag+ -> Al^3+ + Ag}$ (à équilibrer)`, r`$\ce{Cr2O7^2- + Sn^2+ + H+ -> Cr^3+ + Sn^4+ + H2O}$ (à équilibrer)`, r`$\ce{IO3- + I- + H+ -> I2 + H2O}$ (à équilibrer)`],
  [r`$3$ électrons : [[$\ce{Al + 3Ag+ -> Al^3+ + 3Ag}$]]`, r`$6$ électrons : [[$\ce{Cr2O7^2- + 3Sn^2+ + 14H+ -> 2Cr^3+ + 3Sn^4+ + 7H2O}$]]`, r`$5$ électrons par ion $\ce{IO3-}$ : [[$\ce{IO3- + 5I- + 6H+ -> 3I2 + 3H2O}$]]`],
  ["Trouve d'abord le nombre d'électrons de chaque demi-équation.", "Termine avec H^{+}, puis vérifie la charge.", 'eqme']);
X('Une lame qui maigrit', 3, r`Une lame de plomb est plongée dans une solution de nitrate de cuivre. Un dépôt rouge couvre la lame. Après séchage, sa masse a diminué de $0,287\g$.`,
  [r`Écrire l'équation de la réaction.`, r`Montrer que la variation de masse est $\Delta m=x\,(M(\ce{Cu})-M(\ce{Pb}))$, où $x$ est l'avancement.`, r`Calculer $x$ et la masse de cuivre déposée.`],
  [r`[[$\ce{Pb + Cu^2+ -> Pb^2+ + Cu}$]]`, r`La lame perd $x$ moles de plomb et gagne $x$ moles de cuivre ⇒ [[relation démontrée]]`, r`$x=\dfrac{0,287}{143,5}$ ⇒ [[$2,00\mmol$]] ; $\times63,5$ ⇒ [[$0,127\g$]]`],
  ["Le dépôt reste sur la lame.", "207 − 63,5 = 143,5.", 'lame'], { w: 74, fig: G.AVA('#64748b', G.CUB, '#dbeafe', G.ROU, { a: 'début', b: 'fin' }) });
X('Un bilan complet', 3, r`On ajoute $0,54\g$ de poudre d'aluminium dans $100\mL$ d'une solution où $[\ce{Cu^2+}]=0,15\molL$.`,
  [r`Écrire l'équation et construire le tableau d'avancement.`, r`Calculer la masse de cuivre formée et la masse d'aluminium restante.`, r`Calculer $[\ce{Al^3+}]$. Quelle est la couleur finale de la solution ?`],
  [r`$n(\ce{Al})=20\mmol$ ; $n(\ce{Cu^2+})=15\mmol$ ` + TAV(['2Al', '3Cu^2+', '2Al^3+', '3Cu'], 2, [['initial', '$0$', '$20$', '$15$', '$0$', '$0$'], ['en cours', '$x$', '$20-2x$', '$15-3x$', '$2x$', '$3x$'], ['final', '$x_{max}=5,0$', '$10$', '$0$', '$10$', '$15$']], { u: 'mmol' }), r`$15\times63,5$ ⇒ [[$0,95\g$ de cuivre]] ; $10\times27$ ⇒ [[$0,27\g$ d'aluminium]]`, r`$\dfrac{10}{100}$ ⇒ [[$0,10\molL$]] ; [[incolore]], les ions $\ce{Cu^2+}$ ont disparu.`],
  ["Compare {{20|2}} et {{15|3}}.", "Six électrons sont échangés.", 'bila']);
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
