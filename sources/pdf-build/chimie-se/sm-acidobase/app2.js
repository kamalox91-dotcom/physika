const { F, r, serie, TAV } = require('../h'), G = require('./fg'); const { ex, X } = serie();
const data = r`**Données.** Masses molaires en $\gmol$ : H : 1 ; C : 12 ; O : 16 ; Mg : 24 ; Ca : 40. Volume molaire : $V_m=24\Lmol$. L'acide citrique est un triacide, noté $\ce{H3Cit}$, de masse molaire $192\gmol$.`;
X('Vrai ou faux, avec justification', 2, r`Corriger les affirmations fausses.`,
  [r`« Une espèce qui contient de l'hydrogène est un acide. »`, r`« La base conjuguée d'un acide porte toujours une charge négative. »`, r`« Une réaction acido-basique a toujours lieu dans l'eau. »`],
  [r`[[Faux]] : il faut pouvoir céder $\ce{H+}$ ; $\ce{CH4}$ n'est pas un acide dans l'eau.`, r`[[Faux]] : la base conjuguée de $\ce{NH4+}$ est $\ce{NH3}$, sans charge.`, r`[[Faux]] : les gaz $\ce{NH3}$ et $\ce{HCl}$ réagissent directement et donnent $\ce{NH4Cl}$ solide.`],
  ["Cherche un contre-exemple.", "Pense à NH_{4}^{+}, puis à deux gaz qui donnent une fumée blanche.", 'def']);
X('Du nom à la formule', 1, r`Écrire l'équation de la réaction acido-basique entre :`,
  [r`l'acide méthanoïque $\ce{HCOOH}$ et l'ion hydroxyde ;`, r`l'ion ammonium et l'ion carbonate ;`, r`l'éthylamine $\ce{C2H5NH2}$ et l'ion oxonium ;`, r`l'ion hydrogénosulfate $\ce{HSO4-}$ et l'ion hydrogénocarbonate.`],
  [r`[[$\ce{HCOOH + HO- -> HCOO- + H2O}$]]`, r`[[$\ce{NH4+ + CO3^2- -> NH3 + HCO3-}$]]`, r`[[$\ce{C2H5NH2 + H3O+ -> C2H5NH3+ + H2O}$]]`, r`[[$\ce{HSO4- + HCO3- -> SO4^2- + CO2 + H2O}$]]`],
  ["Repère d'abord l'acide et la base.", "Vérifie la charge totale des deux côtés.", 'eqab'], { cols: 1 });
X('Une couleur qui change', 2, r`Un indicateur coloré appartient au couple $\ce{HIn/In-}$ : $\ce{HIn}$ est incolore et $\ce{In-}$ est rose.`,
  [r`Écrire l'équation de la réaction de $\ce{HIn}$ avec $\ce{HO-}$. Quelle couleur apparaît ?`, r`On ajoute ensuite un acide en excès. Écrire l'équation et prévoir la couleur.`, r`Pourquoi utilise-t-on seulement deux ou trois gouttes d'indicateur ?`],
  [r`[[$\ce{HIn + HO- -> In- + H2O}$]] ; couleur [[rose]]`, r`[[$\ce{In- + H3O+ -> HIn + H2O}$]] ; la solution devient [[incolore]].`, r`L'indicateur est lui-même un acide ou une base : une grande quantité [[consommerait une partie des réactifs]].`],
  ["HIn cède un proton à HO^{−}.", "L'indicateur réagit comme n'importe quel couple.", 'indi'], { w: 70, fig: F.SC(230, 80, G.TUB(40, 62, '#f8fafc', 'HIn', { h: 54 }) + F.A(66, 32, 106, 32, { hs: 6 }) + F.CT(86, 24, 'HO^{−}', { size: 9.6, bold: true }) + F.A(106, 46, 66, 46, { hs: 6 }) + F.CT(86, 60, 'H_{3}O^{+}', { size: 9.6, bold: true }) + G.TUB(132, 62, G.RO, 'In^{−}', { h: 54 })) });
X("L'acide citrique", 2, r`On dissout $0,96\g$ d'acide citrique $\ce{H3Cit}$ dans l'eau.`,
  [r`Écrire l'équation de sa réaction avec un excès de soude.`, r`Calculer la quantité d'acide et la quantité d'ions $\ce{HO-}$ nécessaire.`, r`En déduire le volume minimal de soude à $0,50\molL$.`],
  [r`[[$\ce{H3Cit + 3HO- -> Cit^3- + 3H2O}$]]`, r`$n=\dfrac{0,96}{192}$ ⇒ [[$5,0\mmol$]] ; $3\times5,0$ ⇒ [[$15\mmol$]]`, r`$V=\dfrac{15}{0,50}$ ⇒ [[$30\mL$]]`],
  ["Un triacide cède trois protons.", "La charge de la base finale est 3−.", 'poly']);
X("La chaux vive", 2, r`La chaux vive $\ce{CaO}$ contient des ions $\ce{Ca^2+}$ et $\ce{O^2-}$. Avec l'eau, elle donne de la chaux éteinte $\ce{Ca(OH)2}$ et beaucoup de chaleur.`,
  [r`Écrire l'équation de la réaction de $\ce{O^2-}$ avec l'eau. Qui est l'acide ?`, r`Quelle masse d'eau réagit avec $14\kg$ de chaux vive ?`, r`Quelle masse de chaux éteinte obtient-on ?`],
  [r`[[$\ce{O^2- + H2O -> 2HO-}$]] ; l'acide est [[l'eau]].`, r`$n=\dfrac{14000}{56}=250\mol$ ⇒ $m=250\times18$ ⇒ [[$4,5\kg$]]`, r`$14+4,5$ ⇒ [[$18,5\kg$]]`],
  ["O^{2−} capte un proton.", "La masse totale se conserve.", 'eqab']);
X("Le lait de magnésie", 2, r`Une cuillère de lait de magnésie contient $290\mg$ d'hydroxyde de magnésium $\ce{Mg(OH)2}$. Dans l'estomac, il réagit avec les ions $\ce{H3O+}$.`,
  [r`Écrire l'équation de la réaction.`, r`Quelle quantité d'ions $\ce{H3O+}$ une cuillère peut-elle consommer ?`, r`Un comprimé d'un autre médicament contient $420\mg$ de $\ce{NaHCO3}$ ($M=84\gmol$). Est-il plus efficace ? Quel gaz gênant donne-t-il ?`],
  [r`[[$\ce{Mg(OH)2 + 2H3O+ -> Mg^2+ + 4H2O}$]]`, r`$2\times\dfrac{290}{58}$ ⇒ [[$10\mmol$]]`, r`$\dfrac{420}{84}=5,0\mmol$ ⇒ [[deux fois moins efficace]] ; gaz : [[$\ce{CO2}$]]`],
  ["Mg(OH)_{2} contient deux ions HO^{−}.", "Un ion HCO_{3}^{−} capte un seul proton.", 'poly']);
X('Un bilan complet', 3, r`On mélange $40\mL$ de chlorure d'ammonium à $0,050\molL$ et $10\mL$ de soude à $0,30\molL$.`,
  [r`Écrire l'équation et construire le tableau d'avancement.`, r`Calculer les concentrations finales de $\ce{NH3}$ et de $\ce{HO-}$.`, r`Calculer $[\ce{Na+}]$ et $[\ce{Cl-}]$, puis vérifier la neutralité électrique.`],
  [r`$n(\ce{NH4+})=2,0\mmol$ ; $n(\ce{HO-})=3,0\mmol$ ` + TAV(['NH4+', 'HO-', 'NH3', 'H2O'], 2, [['initial', '$0$', '$2,0$', '$3,0$', '$0$', 'excès'], ['en cours', '$x$', '$2,0-x$', '$3,0-x$', '$x$', 'excès'], ['final', '$x_{max}=2,0$', '$0$', '$1,0$', '$2,0$', 'excès']], { u: 'mmol' }), r`$[\ce{NH3}]=\dfrac{2,0}{50}$ ⇒ [[$0,040\molL$]] ; $[\ce{HO-}]=\dfrac{1,0}{50}$ ⇒ [[$0,020\molL$]]`, r`$[\ce{Na+}]=\dfrac{3,0}{50}$ ⇒ [[$0,060\molL$]] ; $[\ce{Cl-}]=\dfrac{2,0}{50}$ ⇒ [[$0,040\molL$]] ; $0,060=0,040+0,020$ : vérifié.`],
  ["n = C·V, avec V en mL pour des mmol.", "Volume total : 50 mL.", 'bila']);
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", N: 2, data, ex };
