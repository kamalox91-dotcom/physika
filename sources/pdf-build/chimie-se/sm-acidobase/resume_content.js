const { F, r } = require('../h'), G = require('./fg');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#4338ca', 'Acide, base', r`L'acide **cède** $\ce{H+}$|La base **capte** $\ce{H+}$`],
 ['#be185d', 'Couple', r`Un seul proton d'écart|[[$\ce{acide <=> base + H+}$]]`],
 ['#0f766e', 'Ampholyte', r`Acide **et** base|$\ce{H2O}$, $\ce{HCO3-}$, $\ce{H2PO4-}$`],
 ['#b45309', 'Polyacide', r`Il cède ses protons|**l'un après l'autre**`],
 ['#6d28d9', 'Réaction', r`Acide 1 + base 2|⇒ base 1 + acide 2`],
 ['#0369a1', 'Excès de base', r`$C_AV_A<C_BV_B$|$[\ce{HO-}]=\dfrac{C_BV_B-C_AV_A}{V_A+V_B}$`],
 ['#15803d', 'Contrôles', r`Ion spectateur : $n$ constant|Charges $+$ = charges $-$`],
 ['#b91c1c', 'Conductivité', r`$\sigma=\sum\lambda_i[\ce{X_i}]$|Minimum : quantités égales`]];
const FO = [[r`$\ce{2H2O -> H3O+ + HO-}$`, "deux molécules d'eau"], [r`$\ce{H3O+ + HO- -> 2H2O}$`, 'acide et soude'], [r`$\ce{CO3^2- + H3O+ -> HCO3- + H2O}$`, 'premier proton'], [r`$\ce{HCl + NH3 -> NH4Cl}$`, 'fumée blanche'], [r`$\ce{NH4+ + HO- -> NH3 + H2O}$`, 'gaz ammoniac'], [r`$\ce{HCO3- + H3O+ -> CO2 + 2H2O}$`, 'second proton'], [r`$\ce{O^2- + H2O -> 2HO-}$`, 'chaux vive'], [r`$\ce{CO2 + 2HO- -> CO3^2- + H2O}$`, 'soude en excès'], [r`$\ce{H3PO4 + 3HO- -> PO4^3- + 3H2O}$`, 'triacide']];
const map = [['#4338ca', 'Brønsted', 'échange de H⁺'], ['#be185d', 'Couples', 'un proton d’écart'], ['#0f766e', 'Ampholytes', 'milieu de la chaîne'], ['#b45309', 'Polyacides', 'par étapes'], ['#6d28d9', 'Bilan littéral', 'x max, V total'], ['#0369a1', 'Suivi', 'couleur, conductivité']];
const tri = F.gr({ xmax: 9, ymax: 5, xt: 1, yt: 1, mx: .5, my: .5, xlab: 'n(H₃O⁺) (mmol)', ylab: 'n (mmol)', se: [{ p: [[0, 4], [4, 0]], c: F.BLUE, l: [.9, 4.2, 'CO₃²⁻'] }, { p: [[0, 0], [4, 4], [8, 0]], c: F.VIO, l: [4, 4.35, 'HCO₃⁻'] }, { p: [[4, 0], [8, 4]], c: F.RED, l: [8, 4.35, 'CO₂'] }] });
const blocs = [
 ['Deux schémas à savoir refaire', fg(G.TRA('acide 1', 'base 2', 'base 1', 'acide 2'), 'Le transfert du proton', tri, 'Une dibase et un acide')],
 ['Les chaînes à connaître', T([['Polyacide', 'Chaîne', 'Ampholytes'], ['dioxyde de carbone dissous', r`$\ce{CO2,H2O}$ ; $\ce{HCO3-}$ ; $\ce{CO3^2-}$`, r`$\ce{HCO3-}$`], ['acide phosphorique', r`$\ce{H3PO4}$ ; $\ce{H2PO4-}$ ; $\ce{HPO4^2-}$ ; $\ce{PO4^3-}$`, r`$\ce{H2PO4-}$ et $\ce{HPO4^2-}$`], ['sulfure d’hydrogène', r`$\ce{H2S}$ ; $\ce{HS-}$ ; $\ce{S^2-}$`, r`$\ce{HS-}$`]])],
 ['Écrire une équation avec plusieurs protons', T([['Étape', r`Exemple : $\ce{SO2,H2O}$ et soude en excès`], ["demi-équation de l'acide", r`$\ce{SO2 + H2O <=> SO3^2- + 2H+}$`], ['demi-équation de la base, deux fois', r`$\ce{2HO- + 2H+ <=> 2H2O}$`], ['somme', r`$\ce{SO2 + 2HO- -> SO3^2- + H2O}$`]])]];
const EX = [r`$n_0$ de $\ce{CO3^2-}$ et $n$ de $\ce{H3O+}$, avec $n_0<n<2n_0$ ⇒ [[$n(\ce{HCO3-})=2n_0-n$]]`, r`$15\mL$ à $0,10\molL$ d'acide et $10\mL$ à $0,20\molL$ de soude ⇒ [[$[\ce{HO-}]=0,020\molL$]]`, r`Diacide : $0,295\g$ et $5,00\mmol$ de $\ce{HO-}$ ⇒ [[$M=118\gmol$]]`, r`$\ce{M(OH)2}$ : $0,855\g$ pour $5,00\mmol$ ⇒ [[$\ce{Ba(OH)2}$]]`, r`Ammoniaque : $25\,\%$, $d=0,90$ ⇒ [[$C\approx13,2\molL$]]`];
const pieges = [r`Associer deux espèces séparées par deux protons : $\ce{H2S}$ et $\ce{S^2-}$.`, r`Écrire directement $\ce{CO2}$ alors que l'acide est insuffisant.`, r`Oublier les deux ions $\ce{HO-}$ de $\ce{Ca(OH)2}$.`, r`Diviser par le volume d'une seule solution.`, r`Faire la moyenne de deux conductivités quand il y a réaction.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['H⁺', 'acido-basique'], A: '#4338ca', B: '#be185d', col: { d: '#312e81', s: '#eef2ff', t: '#e0e7ff', l: '#a5b4fc' } };
