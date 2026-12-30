const { F, r } = require('../h'), G = require('./fg');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#1d4ed8', 'Oxydant', r`Il **capte** des électrons|Il est **réduit**`],
 ['#b45309', 'Réducteur', r`Il **cède** des électrons|Il est **oxydé**`],
 ['#6d28d9', 'Demi-équation', r`[[$\ce{Ox} + n\,\ce{e- <=> Red}$]]|$n$ se trouve avec la charge`],
 ['#0f766e', 'Milieu acide', r`Élément, puis O avec $\ce{H2O}$|H avec $\ce{H+}$, charge avec $\ce{e-}$`],
 ['#be123c', 'Réaction', r`$\ce{Red1} + \ce{Ox2}\rightarrow\ce{Ox1} + \ce{Red2}$|Électrons cédés = électrons captés`],
 ['#a21caf', 'Dismutation', r`Une espèce, deux rôles|$\ce{2H2O2 -> O2 + 2H2O}$`],
 ['#15803d', 'Métal et acide', r`[[$V(\ce{H2})=\dfrac{z\,m\,V_m}{2M}$]]`],
 ['#334155', 'Lame', r`$\Delta m$ = masse déposée|moins masse dissoute`]];
const FO = [[r`$\ce{Ox} + n\,\ce{e- <=> Red}$`, 'demi-équation'], [r`$n_1\,n(\ce{Red1})=n_2\,n(\ce{Ox2})$`, 'bilan des électrons'], [r`$\ce{Fe + 2Fe^3+ -> 3Fe^2+}$`, 'fer et ions fer (III)'], [r`$V(\ce{H2})=\dfrac{z\,m\,V_m}{2M}$`, 'métal et acide'], [r`$x_{max}$ : plus petit $\dfrac{n}{\text{coef.}}$`, 'réactif limitant'], [r`$\ce{2H2O2 -> O2 + 2H2O}$`, 'dismutation'], [r`$\ce{2Al + 6H+ -> 2Al^3+ + 3H2}$`, 'aluminium et acide'], [r`$\Delta m=x\,(a\,M_B-b\,M_A)$`, 'lame de A, dépôt de B'], [r`$\ce{I2 + 2S2O3^2- -> 2I- + S4O6^2-}$`, 'diiode et thiosulfate']];
const map = [['#1d4ed8', 'Oxydants', 'captent des électrons'], ['#b45309', 'Réducteurs', 'cèdent des électrons'], ['#6d28d9', 'Demi-équations', 'élément, O, H, charge'], ['#be123c', 'Réaction', 'deux couples'], ['#a21caf', 'Dismutation', 'une espèce, deux rôles'], ['#15803d', 'Bilan', 'compter les électrons']];
const chn = F.SC(270, 104, [['Fe', 36, '#bbf7d0'], ['Fe^{2+}', 135, '#fef08a'], ['Fe^{3+}', 234, '#fed7aa']].map(([l, x, c]) => G.BOX(x, 48, 54, l, c, { s: 11.5 })).join('') + F.A(66, 48, 104, 48, { hs: 6 }) + F.CT(85, 38, '− 2 e^{−}', { size: 9.4, bold: true, color: F.RED }) + F.A(166, 48, 204, 48, { hs: 6 }) + F.CT(185, 38, '− e^{−}', { size: 9.4, bold: true, color: F.RED }) + F.CT(135, 78, 'réducteur avec Fe^{3+}, oxydant avec Fe', { size: 9.4 }));
const blocs = [
 ['Deux schémas à savoir refaire', fg(G.TRE('Red 1', 'Ox 2', 'Ox 1', 'Red 2'), 'Le transfert des électrons', chn, 'Une espèce qui a deux rôles')],
 ['Les demi-équations à savoir établir', T([['Couple', 'Demi-équation'], [r`$\ce{MnO4-/Mn^2+}$ (violet, incolore)`, r`$\ce{MnO4- + 8H+ + 5e- <=> Mn^2+ + 4H2O}$`], [r`$\ce{Cr2O7^2-/Cr^3+}$ (orange, vert)`, r`$\ce{Cr2O7^2- + 14H+ + 6e- <=> 2Cr^3+ + 7H2O}$`], [r`$\ce{NO3-/NO}$`, r`$\ce{NO3- + 4H+ + 3e- <=> NO + 2H2O}$`], [r`$\ce{SO4^2-/SO2}$`, r`$\ce{SO4^2- + 4H+ + 2e- <=> SO2 + 2H2O}$`], [r`$\ce{O2/H2O}$`, r`$\ce{O2 + 4H+ + 4e- <=> 2H2O}$`]])],
 ["Établir l'équation : permanganate et dioxyde de soufre", T([['Étape', 'Écriture'], ["oxydant (×2)", r`$\ce{MnO4- + 8H+ + 5e- <=> Mn^2+ + 4H2O}$`], ['réducteur (×5)', r`$\ce{SO2 + 2H2O <=> SO4^2- + 4H+ + 2e-}$`], ['somme simplifiée', r`$\ce{2MnO4- + 5SO2 + 2H2O -> 2Mn^2+ + 5SO4^2- + 4H+}$`], ['contrôle', r`charge : $-2$ à gauche, $-2$ à droite`]])]];
const EX = [r`$6,0\mmol$ d'$\ce{e-}$ donnent $2,0\mmol$ de $\ce{Cr}$ ⇒ [[ion $\ce{Cr^3+}$]]`, r`$0,27\g$ d'$\ce{Al}$ et $12\mmol$ de $\ce{H+}$ ⇒ [[$x_{max}=2,0\mmol$, $144\mL$ de $\ce{H2}$]]`, r`Lame de $\ce{Cu}$ dans $\ce{Ag+}$, $\Delta m=0,305\g$ ⇒ [[$x=2,00\mmol$]]`, r`$1,60\mmol$ de $\ce{S2O3^2-}$ ⇒ [[$0,800\mmol$ de $\ce{I2}$]]`, r`$10\mmol$ de $\ce{Fe^3+}$ avec du fer en excès ⇒ [[$15\mmol$ de $\ce{Fe^2+}$]]`];
const pieges = [r`Équilibrer la charge avant les atomes d'hydrogène.`, r`Oublier de simplifier $\ce{H+}$ et $\ce{H2O}$ après la somme.`, r`Croire qu'un ion positif est toujours un oxydant.`, r`Confondre une réaction qui consomme $\ce{H+}$ avec une réaction acido-basique.`, r`Oublier la dilution ou le prélèvement avant de conclure.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['e⁻', 'oxydo-réduction'], A: '#1d4ed8', B: '#b45309', col: { d: '#1e3a8a', s: '#eff6ff', t: '#dbeafe', l: '#93c5fd' } };
