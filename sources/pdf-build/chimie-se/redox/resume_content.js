const { F, r } = require('../h'), G = require('./fg');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#c2410c', 'Oxydant', r`Il **capte** des électrons|Il est **réduit**`],
 ['#0f766e', 'Réducteur', r`Il **cède** des électrons|Il est **oxydé**`],
 ['#6d28d9', 'Couple', r`On note l'oxydant en premier|$\ce{Cu^2+/Cu}$ ; $\ce{Fe^3+/Fe^2+}$`],
 ['#1d4ed8', 'Demi-équation', r`[[$\ce{Ox} + n\,\ce{e- <=> Red}$]]|$\ce{2H+ + 2e- <=> H2}$`],
 ['#b45309', 'Milieu acide', r`O avec $\ce{H2O}$, H avec $\ce{H+}$|puis la charge avec $\ce{e-}$`],
 ['#be123c', 'Réaction', r`Red 1 + Ox 2|⇒ Ox 1 + Red 2`],
 ['#15803d', 'Bilan', r`Diviser $n$ par le coefficient|La plus petite valeur : $x_{max}$`],
 ['#a21caf', 'Tests', r`$\ce{Cu^2+}$ : bleu ; $\ce{Fe^2+}$ : vert|$\ce{Fe^3+}$ : rouille`]];
const FO = [[r`$\ce{Ox} + n\,\ce{e- <=> Red}$`, 'demi-équation'], [r`$\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$`, 'fer et ions cuivre'], [r`$\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$`, 'cuivre et ions argent'], [r`$\ce{Zn + 2H+ -> Zn^2+ + H2}$`, 'zinc et acide'], [r`$\ce{2Al + 6H+ -> 2Al^3+ + 3H2}$`, 'aluminium et acide'], [r`$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$`, 'fer et ions fer (III)'], [r`$\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$`, 'diiode et thiosulfate'], [r`$\ce{2H2O2 -> O2 + 2H2O}$`, 'eau oxygénée'], [r`$n=\dfrac{m}{M}$ ; $V(\text{gaz})=n\cdot V_m$`, 'pour les bilans']];
const map = [['#c2410c', 'Oxydants', 'captent des électrons'], ['#0f766e', 'Réducteurs', 'cèdent des électrons'], ['#6d28d9', 'Couples', 'Ox en premier'], ['#b45309', 'Milieu acide', 'H₂O, puis H⁺, puis e⁻'], ['#be123c', 'Réaction', 'deux couples réagissent'], ['#15803d', 'Bilan', 'limitant, masses, gaz']];
const cpl = F.SC(270, 104, G.BOX(56, 46, 78, 'Ox', '#fed7aa', { s: 11 }) + G.BOX(214, 46, 78, 'Red', '#bbf7d0', { s: 11 }) + F.A(100, 40, 170, 40, { hs: 6, c: F.BLUE }) + F.A(170, 52, 100, 52, { hs: 6, c: F.RED }) + F.CT(135, 31, 'réduction : + n e^{−}', { size: 9.4, bold: true, color: F.BLUE }) + F.CT(135, 68, 'oxydation : − n e^{−}', { size: 9.4, bold: true, color: F.RED }));
const blocs = [
 ['Deux schémas à savoir refaire', fg(G.TRE('Red 1', 'Ox 2', 'Ox 1', 'Red 2'), 'Le transfert des électrons', cpl, 'Le couple oxydant/réducteur')],
 ['Les demi-équations à connaître', T([['Couple', 'Demi-équation'], [r`$\ce{MnO4-/Mn^2+}$ (violet, incolore)`, r`$\ce{MnO4- + 8H+ + 5e- <=> Mn^2+ + 4H2O}$`], [r`$\ce{Cr2O7^2-/Cr^3+}$ (orange, vert)`, r`$\ce{Cr2O7^2- + 14H+ + 6e- <=> 2Cr^3+ + 7H2O}$`], [r`$\ce{H2O2/H2O}$`, r`$\ce{H2O2 + 2H+ + 2e- <=> 2H2O}$`], [r`$\ce{I2/I-}$ (brun, incolore)`, r`$\ce{I2 + 2e- <=> 2I-}$`]])],
 ["Écrire l'équation en trois lignes", T([['Étape', 'Exemple : permanganate et ions fer (II)'], ["demi-équation de l'oxydant", r`$\ce{MnO4- + 8H+ + 5e- <=> Mn^2+ + 4H2O}$`], ['demi-équation du réducteur (×5)', r`$\ce{Fe^2+ <=> Fe^3+ + e-}$`], ['somme', r`$\ce{MnO4- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}$`]])]];
const EX = [r`$\ce{Al -> Al^3+}$ ⇒ [[perte de 3 électrons : oxydation]]`, r`$10\mmol$ de $\ce{Mg}$ et $10\mmol$ de $\ce{H+}$ ⇒ [[$x_{max}=5,0\mmol$]]`, r`Il se forme $5,0\mmol$ de $\ce{H2}$ ⇒ [[$0,12\L$]]`, r`$2,0\mmol$ de $\ce{Fe^2+}$ réagissent avec [[$0,40\mmol$ de $\ce{MnO4-}$]]`, r`$0,030\mol$ de $\ce{Ag+}$ demandent [[$0,015\mol$ de $\ce{Cu}$]]`];
const pieges = [r`Laisser des électrons dans l'équation finale.`, r`Confondre « oxydé » et « oxydant » : l'oxydant est réduit.`, r`Oublier l'élément principal : $\ce{Cr2O7^2-}$ donne deux $\ce{Cr^3+}$.`, r`Oublier de vérifier la charge des deux côtés.`, r`Comparer les quantités sans les diviser par les coefficients.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['e⁻', 'oxydo-réduction'], A: '#c2410c', B: '#0f766e', col: { d: '#7c2d12', s: '#fff7ed', t: '#ffedd5', l: '#fdba74' } };
