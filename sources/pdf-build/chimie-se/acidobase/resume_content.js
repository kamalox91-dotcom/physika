const { F, r } = require('../h'), G = require('./fg');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#be123c', 'Acide', r`Il **cède** un proton $\ce{H+}$|[[$\ce{AH <=> A- + H+}$]]`],
 ['#1d4ed8', 'Base', r`Elle **capte** un proton $\ce{H+}$|[[$\ce{B + H+ <=> BH+}$]]`],
 ['#6d28d9', 'Couple', r`On note l'acide en premier|$\ce{NH4+/NH3}$ ; $\ce{HCl/Cl-}$`],
 ['#0f766e', "L'eau", r`Base de [[$\ce{H3O+/H2O}$]]|Acide de [[$\ce{H2O/HO-}$]]`],
 ['#b45309', 'Ampholyte', r`Acide **et** base|$\ce{H2O}$, $\ce{HCO3-}$, $\ce{HS-}$`],
 ['#0369a1', 'Réaction', r`Acide 1 + base 2|⇒ base 1 + acide 2`],
 ['#15803d', 'Bilan', r`Le réactif limitant donne $x_{max}$|$[\ce{X}]=\dfrac{n}{V_1+V_2}$`],
 ['#a21caf', 'BBT', r`Jaune : acide ; vert : neutre|Bleu : basique`]];
const FO = [[r`$\ce{AH <=> A- + H+}$`, 'demi-équation'], [r`$\ce{H3O+ <=> H2O + H+}$`, "l'eau est une base"], [r`$\ce{H2O <=> HO- + H+}$`, "l'eau est un acide"], [r`$\ce{H3O+ + HO- -> 2H2O}$`, 'acide et soude'], [r`$\ce{AH + HO- -> A- + H2O}$`, 'acide AH et soude'], [r`$\ce{NH4+ + HO- -> NH3 + H2O}$`, 'dégagement de NH₃'], [r`$\ce{HCO3- + H3O+ -> CO2 + 2H2O}$`, 'effervescence'], [r`$\ce{HCl + H2O -> Cl- + H3O+}$`, 'acide chlorhydrique'], [r`$n=C\cdot V$ ; $V(\text{gaz})=n\cdot V_m$`, 'pour les bilans']];
const map = [['#be123c', 'Brønsted', 'échange de H⁺'], ['#1d4ed8', 'Couples', 'espèces conjuguées'], ['#0f766e', 'Eau', 'deux couples'], ['#b45309', 'Ampholytes', 'double rôle'], ['#0369a1', 'Réaction', 'deux couples réagissent'], ['#15803d', 'Bilan', 'limitant, concentrations']];
const eau = F.SC(290, 74, G.BOX(42, 36, 62, 'H_{3}O^{+}', '#fecaca', { s: 11 }) + G.BOX(145, 36, 62, 'H_{2}O', '#e9d5ff', { s: 11 }) + G.BOX(248, 36, 62, 'HO^{−}', '#bfdbfe', { s: 11 }) + F.A(110, 36, 77, 36, { hs: 6, c: F.BLUE }) + F.A(180, 36, 213, 36, { hs: 6, c: F.RED }) + F.CT(94, 27, '+ H^{+}', { size: 9, bold: true, color: F.BLUE }) + F.CT(196, 27, '− H^{+}', { size: 9, bold: true, color: F.RED }));
const blocs = [
 ['Deux schémas à savoir refaire', fg(G.TRA('acide 1', 'base 2', 'base 1', 'acide 2'), 'Le transfert du proton', eau, 'L’eau est un ampholyte')],
 ['Les couples à connaître', T([['Acide', 'Base', 'Couple'], ['acide éthanoïque', 'ion éthanoate', r`$\ce{CH3COOH/CH3COO-}$`], ['ion ammonium', 'ammoniac', r`$\ce{NH4+/NH3}$`], ['dioxyde de carbone dissous', 'ion hydrogénocarbonate', r`$\ce{CO2,H2O/HCO3-}$`], ['ion hydrogénocarbonate', 'ion carbonate', r`$\ce{HCO3-/CO3^2-}$`]])],
 ["Écrire l'équation en trois lignes", T([['Étape', 'Exemple : acide éthanoïque et soude'], ["demi-équation de l'acide", r`$\ce{CH3COOH <=> CH3COO- + H+}$`], ['demi-équation de la base', r`$\ce{HO- + H+ <=> H2O}$`], ['somme', r`$\ce{CH3COOH + HO- -> CH3COO- + H2O}$`]])]];
const EX = [r`Base conjuguée de $\ce{HSO4-}$ ⇒ [[$\ce{SO4^2-}$]] ; acide conjugué de $\ce{CH3NH2}$ ⇒ [[$\ce{CH3NH3+}$]]`, r`$2,0\mmol$ d'acide et $3,0\mmol$ de $\ce{HO-}$ ⇒ [[$x_{max}=2,0\mmol$]]`, r`Dans $50\mL$, il reste $1,0\mmol$ de $\ce{HO-}$ ⇒ [[$0,020\molL$]], BBT bleu`, r`$2,5\g$ de $\ce{CaCO3}$ ⇒ [[$0,050\mol$ de $\ce{H3O+}$]] et [[$0,60\L$ de $\ce{CO2}$]]`, r`$420\mg$ de $\ce{NaHCO3}$ ⇒ [[$5,0\mmol$]], donc $120\mL$ de $\ce{CO2}$`];
const pieges = [r`Laisser $\ce{H+}$ dans l'équation finale.`, r`Oublier de changer la charge quand un proton part.`, r`Écrire la base en premier dans le couple.`, r`Diviser par le volume d'une seule solution : il faut le volume du mélange.`, r`Oublier le 2 : un ion $\ce{CO3^2-}$ peut capter deux protons.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['H⁺', 'acido-basique'], A: '#be123c', B: '#1d4ed8', col: { d: '#881337', s: '#fff1f2', t: '#ffe4e6', l: '#fda4af' } };
