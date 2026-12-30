const { F, r } = require('../h');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const { tx } = require('../lib'), T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#4338ca', 'Trois buts', r`**Informer** : étiquettes|**Surveiller et protéger** : normes|**Agir** : analyse, puis décision`],
 ['#be185d', 'Concentrations', r`[[$C_m=\dfrac{m}{V}$]] et [[$C=\dfrac{n}{V}$]]|Lien : [[$C_m=C\cdot M$]]`],
 ['#0e7490', 'Densité', r`[[$d=\dfrac{m}{m_e}=\dfrac{\rho}{\rho_e}$]]|Même volume d'eau ; pas d'unité`],
 ['#b45309', 'Pourcentage en masse', r`$1\L$ de solution pèse $1000\,d$ (g)|[[$C_m=10\,p\,d$]] en $\gL$`],
 ['#15803d', 'Encadrer', r`$x-\Delta x<x_{vrai}<x+\Delta x$|[[$\dfrac{m_{min}}{V_{max}}<\rho<\dfrac{m_{max}}{V_{min}}$]]`],
 ['#7c3aed', 'Écart relatif', r`[[$\dfrac{|x-x_0|}{x_0}$]] en $\%$|$x_0$ : valeur de référence`.replace(/\|x-x_0\|/, r`\lvert x-x_0\rvert`)],
 ['#0369a1', 'Normes', r`Nitrate : $50\mgL$ au maximum|Lait : $d$ de $1,030$ à $1,034$|pH du lait : de $6,5$ à $6,7$`],
 ['#be123c', 'Techniques', r`Approximative ou précise|En continu ou par prélèvement|Destructive ou non destructive`]];
const FO = [[r`$C_m=\dfrac{m}{V}$`, 'concentration massique'], [r`$C=\dfrac{n}{V}$`, 'concentration molaire'], [r`$C_m=C\cdot M$`, 'relation entre les deux'], [r`$d=\dfrac{\rho}{\rho_e}$`, 'densité'], [r`$d=\dfrac{m_3-m_1}{m_2-m_1}$`, 'trois pesées : vide, eau, liquide'], [r`$C_m=10\,p\,d$`, 'pourcentage p et densité d'], [r`$C_0V_0=C_1V_1$`, 'dilution'], [r`$\dfrac{Q_1C_1+Q_2C_2}{Q_1+Q_2}$`, 'mélange (volumes ou débits)'], [r`$\dfrac{|x-x_0|}{x_0}$`, 'écart relatif']];
const map = [['#4338ca', 'Informer', 'étiquettes, composition'], ['#0369a1', 'Surveiller', 'normes, contrôles'], ['#be123c', 'Agir', 'traitement, correction'], ['#be185d', 'Grandeurs', 'concentrations, densité, pH'], ['#15803d', 'Qualité', 'encadrement, écart relatif'], ['#0e7490', 'Techniques', 'précision, durée, échantillon']];
const blocs = [
 ['Mesurer et interpréter', fg(F.SC(300, 112, F.FIO(56, 80, .9, 0, 'none', { v: 'vide' }) + F.BAL(56, 106, 'm_{1}') + F.FIO(156, 80, .9, 1, F.W1, { v: 'eau' }) + F.BAL(156, 106, 'm_{2}') + F.FIO(256, 80, .9, 1, '#fde68a', { v: 'liquide' }) + F.BAL(256, 106, 'm_{3}')), 'La densité par trois pesées', F.SC(290, 96, F.JAU(70, 18, 150, 1.02, 1.044, 1.03, 1.034, 1.032, 'densité', '') + F.JAU(70, 66, 150, 6, 7.2, 6.5, 6.7, 6.2, 'pH', '')), 'Densité normale, pH trop faible : lait refusé')],
 ['Peut-on conclure ?', T([['Résultat encadré', r`Norme : $50\mgL$ au maximum`, 'Conclusion'], [r`$38<C_m<42$`, "toute la zone est sous la norme", 'conforme'], [r`$44<C_m<52$`, "la norme est dans la zone", 'technique plus précise nécessaire'], [r`$56<C_m<60$`, "toute la zone dépasse la norme", 'non conforme']])],
 ['Choisir une technique', T([['Besoin', 'Technique', 'Exemples'], ['réponse rapide', 'approximative', 'papier pH, bandelette'], ['valeur exacte', 'précise', 'pH-mètre, balance, verrerie jaugée'], ['danger à tout moment', 'en continu', 'capteur, sonde'], ['échantillon rare', 'non destructive', 'masse, densité, pH']])]];
const EX = [r`Urée : $0,57\gL$, $M=60\gmol$ : $\dfrac{0,57}{60}$ ⇒ [[$9,5\mmolL$]], au-dessus de $8,0\mmolL$`, r`$m_1=42,0$ ; $m_2=142,0$ ; $m_3=121,5\g$ ⇒ [[$d=0,795$]]`, r`Javel : $p=3,6\,\%$, $d=1,05$ ⇒ [[$C_m\approx37,8\gL$]]`, r`$m=39,2\pm0,1\g$, $V=50,0\pm0,5\mL$ ⇒ [[$0,774<\rho<0,794\gmL$]]`, r`Rivière ($5,0$ ; $8,0$) et rejet ($0,40$ ; $120$) : $\dfrac{40+48}{5,4}$ ⇒ [[$\approx16\mgL$]]`];
const pieges = [r`Donner une unité à la densité.`, r`Comparer des $\mmolL$ avec des $\gL$.`, r`Ajouter des concentrations au lieu des masses.`, r`Pour $\rho_{max}$, prendre $V_{max}$ : c'est $V_{min}$ qu'il faut.`, r`Conclure quand la norme est dans l'intervalle.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Mesurer', 'en chimie'], A: '#4338ca', B: '#be185d', col: { d: '#312e81', s: '#eef2ff', t: '#e0e7ff', l: '#a5b4fc' } };
