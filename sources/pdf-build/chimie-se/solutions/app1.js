const { F, n, r, serie } = require('../h'); const { ex, X } = serie();
const data = r`**À retenir.** Un solide ionique est électriquement neutre. Dissolution : solide $\longrightarrow$ cations(aq) + anions(aq). Électronégativité : $\ce{H}$ 2,1 ; $\ce{C}$ 2,5 ; $\ce{Cl}$ 3,0 ; $\ce{O}$ 3,5 ; $\ce{F}$ 4,0. Ions : $\ce{Na+}$, $\ce{K+}$, $\ce{Ca^2+}$, $\ce{Al^3+}$, $\ce{Cl-}$, $\ce{NO3-}$, $\ce{SO4^2-}$.`;
X("Écrire la formule d'un solide ionique", 1, r`On associe les ions en respectant la neutralité électrique.`,
  [r`Écrire la formule du chlorure de sodium et celle du chlorure de calcium.`, r`Écrire la formule du sulfate de potassium et celle du sulfate d'aluminium.`],
  [r`[[$\ce{NaCl}$]] (une charge $+$ pour une charge $-$) ; $\ce{Ca^2+}$ demande deux $\ce{Cl-}$ ⇒ [[$\ce{CaCl2}$]]`, r`[[$\ce{K2SO4}$]] ; $2\times(+3)+3\times(-2)=0$ ⇒ [[$\ce{Al2(SO4)3}$]]`],
  ["Compte les charges : le total doit être nul.", "Croise les charges : la charge du cation donne le nombre d'anions, et inversement.", 'formule']);
X('Le cristal de sel', 1, r`Le schéma représente une face d'un cristal de chlorure de sodium. Les ions $\ce{Na+}$ sont les plus petits.`,
  [r`Combien y a-t-il d'ions de chaque sorte sur le schéma ? Conclure pour la charge totale.`, r`Quels sont les ions les plus proches d'un ion $\ce{Na+}$ ? Pourquoi le cristal est-il solide ?`],
  [r`Quatorze ions $\ce{Na+}$ et quatorze ions $\ce{Cl-}$ ⇒ [[charge totale nulle]].`, r`[[Des ions $\ce{Cl-}$]] : les ions de signes contraires s'attirent, c'est [[l'interaction électrique qui assure la cohésion]].`],
  ["Compte les signes + et les signes −.", "Deux charges de signes contraires s'attirent.", 'formule'], { w: 50, fig: F.SC(126, 76, F.RES(12, 13, 7, 4)) });
X('Liaison polarisée ou non', 2, r`On considère les molécules $\ce{H2}$, $\ce{HCl}$, $\ce{O2}$ et $\ce{HF}$.`,
  [r`Dans quelles molécules la liaison est-elle polarisée ? Justifier.`, r`Placer les charges partielles $\delta^+$ et $\delta^-$ sur la molécule $\ce{HCl}$.`],
  [r`Deux atomes différents, d'électronégativités différentes ⇒ [[$\ce{HCl}$ et $\ce{HF}$]].`, r`Le chlore est plus électronégatif : [[$\delta^+$ sur H et $\delta^-$ sur Cl]].`],
  ["Compare les électronégativités des deux atomes.", "L'atome le plus électronégatif attire le doublet : il porte δ^{−}.", 'polaire'], { w: 88, fig: F.SC(270, 40, [['H', 'H', 8, 8], ['H', 'Cl', 8, 13], ['O', 'O', 11, 11], ['H', 'F', 8, 11]].map(([a, b, p, q], i) => { const x = 28 + 68 * i, c = { H: '#f8fafc', Cl: '#86efac', O: '#f87171', F: '#fde68a' }; return F.L(x, 20, x + 22, 20, { w: 2.4 }) + F.ION(x, 20, p, c[a], a, { s: 8.6 }) + F.ION(x + 22, 20, q, c[b], b, { s: 8.6 }); }).join('')) });
X("La molécule d'eau", 2, r`La molécule d'eau est coudée.`,
  [r`Pourquoi les liaisons $\ce{O-H}$ sont-elles polarisées ?`, r`Expliquer pourquoi la molécule d'eau est un dipôle.`],
  [r`[[L'oxygène est plus électronégatif]] que l'hydrogène ($3,5>2,1$).`, r`Les deux charges $\delta^+$ sont d'un côté et la charge $2\delta^-$ de l'autre : [[les centres des charges $+$ et $-$ sont différents]].`],
  ["Compare 3,5 et 2,1.", "Cherche où se trouve le milieu des charges positives.", 'polaire'], { w: 40, fig: F.SC(110, 72, F.EAU(55, 28, -90, 1.7, { d: 1 })) });
X('La lampe témoin', 2, r`On teste trois liquides avec le même circuit : de l'eau distillée, de l'eau sucrée et de l'eau salée.`,
  [r`Quelle solution conduit bien le courant ? Pourquoi ?`, r`Le sucre est pourtant dissous dans l'eau. Pourquoi la lampe reste-t-elle éteinte ?`],
  [r`[[L'eau salée]] : elle contient des ions mobiles $\ce{Na+}$ et $\ce{Cl-}$ ; c'est une solution électrolytique.`, r`Le sucre se dissout [[sous forme de molécules, sans donner d'ions]].`],
  ["Ce sont les ions qui transportent le courant dans une solution.", "Dissoudre ne veut pas toujours dire former des ions.", 'equa'], { w: 104, fig: F.SC(300, 104, F.LAMP(6, 86, 'eau distillée', 0) + F.LAMP(106, 86, 'eau sucrée', 0) + F.LAMP(206, 86, 'eau salée', 1)) });
X('Équations de dissolution', 2, r`Écrire l'équation de la dissolution dans l'eau de chaque corps.`,
  [r`Chlorure de sodium et chlorure de calcium, solides.`, r`Sulfate de sodium et nitrate d'aluminium, solides.`, r`Chlorure d'hydrogène $\ce{HCl}$, gazeux.`],
  [r`[[$\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$]] ; [[$\ce{CaCl2(s) -> Ca^2+(aq) + 2 Cl-(aq)}$]]`, r`[[$\ce{Na2SO4(s) -> 2 Na+(aq) + SO4^2-(aq)}$]] ; [[$\ce{Al(NO3)3(s) -> Al^3+(aq) + 3 NO3-(aq)}$]]`, r`[[$\ce{HCl(g) -> H+(aq) + Cl-(aq)}$]]`],
  ["Écris d'abord la formule du soluté.", "Les indices de la formule deviennent des coefficients devant les ions.", 'equa']);
X('Un ion dans l’eau', 2, r`Le schéma montre deux ions entourés de molécules d'eau.`,
  [r`Comment s'appelle ce phénomène ?`, r`Quel atome de la molécule d'eau est tourné vers $\ce{Na+}$ ? vers $\ce{Cl-}$ ? Expliquer.`, r`Citer dans l'ordre les trois étapes de la dissolution du sel.`],
  [r`[[La solvatation]] (ou hydratation, car le solvant est l'eau).`, r`Vers $\ce{Na+}$ : [[l'oxygène]], qui porte $2\delta^-$ ; vers $\ce{Cl-}$ : [[l'hydrogène]], qui porte $\delta^+$.`, r`[[Dissociation du cristal, solvatation des ions, dispersion]] dans la solution.`],
  ["Regarde l'orientation des petites boules blanches.", "Des charges de signes contraires s'attirent.", 'solv'], { w: 74, fig: F.SC(210, 84, F.HYD(52, 42, 1, 'Na⁺') + F.HYD(154, 42, 0, 'Cl⁻', { d: 28 })) });
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", N: 2, data, ex };
