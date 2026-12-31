const { F, r, n } = require('../h'), { tx } = require('../lib'); const { SC, CH, PT, VC, EC } = F;
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`, T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const one = (q) => SC(150, 46, F.DS(10, 26, 140, 26) + CH(34, 26, q, 'q', { dy: -10 }) + PT(92, 26, 'M', { dx: 0, dy: 13 }) + VC(92, 26, q > 0 ? 0 : 180, 32, 'E', { c: EC, dx: 0, dy: -5 }));
const C = [
 ['#1d4ed8', 'Électrisation', r`Transfert d'**électrons**|[[$q=\pm N\cdot e$]] ; $e=1,6\times10^{-19}\Cb$`],
 ['#dc2626', 'Loi de Coulomb', r`[[$F=k\,\dfrac{|q_A\,q_B|}{d^2}$]]|$k=9,0\times10^9$ SI`],
 ['#15803d', 'Vecteur champ', r`[[$\E=\dfrac{\F}{q}$]] en $\NC$|$q<0$ : $\F$ et $\E$ opposés`],
 ['#7e22ce', "Champ d'une charge", r`[[$E=k\,\dfrac{|q|}{d^2}$]]`, SC(150, 96, one(1).replace('<svg class="fsvg"', '<svg x="0" y="0" width="150" height="46"') + one(-1).replace('<svg class="fsvg"', '<svg x="0" y="48" width="150" height="46"')), 46],
 ['#0f766e', 'Superposition', r`[[$\E=\E_1+\E_2$]] : somme de **vecteurs**|Perpendiculaires : $E=\sqrt{E_1^2+E_2^2}$`],
 ['#b45309', 'Lignes de champ', r`Tangentes à $\E$, de $+$ vers $-$`, F.sp([[75, 60, 1], [155, 60, -1]], { H: 120 }), 50],
 ['#0369a1', 'Champ uniforme', r`Même $\E$ partout, lignes parallèles`, F.plq({ v: 1, H: 84 }), 42],
 ['#be123c', 'Pendule', r`[[$\tan\theta=\dfrac{|q|\,E}{mg}$]]`, SC(130, 92, F.pen(50, 10, 54, 28, 1, { f: 1, P: 26 })), 40]];
C.forEach(c => c[2] = c[2].replace(/\$[^$]*\$/g, m => m.replace(/\|/g, '\\vert ')));
const FO = [[r`$q=\pm N\cdot e$`, 'charge électrique'], [r`$F=k\dfrac{|q_Aq_B|}{d^2}$`, 'loi de Coulomb'], [r`$k=\dfrac{1}{4\pi\varepsilon_0}$`, '9,0·10⁹ SI'], [r`$\E=\dfrac{\F}{q}$`, 'définition du champ'], [r`$E=k\dfrac{|q|}{d^2}$`, "champ d'une charge ponctuelle"], [r`$\E=\E_1+\E_2$`, 'superposition'], [r`$F=|q|\cdot E$`, 'valeur de la force'], [r`$\tan\theta=\dfrac{|q|E}{mg}$`, 'pendule, E horizontal'], [r`$|q|E=mg$`, 'goutte immobile, E vertical']];
const map = [['#1d4ed8', 'Électrisation', 'frottement, contact, influence'], ['#dc2626', 'Coulomb', 'force entre deux charges'], ['#15803d', 'Champ E', 'force divisée par la charge'], ['#0f766e', 'Superposition', 'somme de vecteurs'], ['#b45309', 'Spectre', 'lignes de + vers −'], ['#0369a1', 'Champ uniforme', 'plaques, pendule, goutte']];
const blocs = [
 ['Deux spectres à connaître', fg(F.sp([[75, 60, 1, '+q'], [155, 60, -1, '−q']], { H: 120 }), 'Charges opposées : les lignes vont de + à −', F.sp([[75, 60, 1, '+q'], [155, 60, 1, '+q']], { H: 120 }), 'Charges égales : champ nul au milieu')],
 ['Sens du champ et de la force', T([['Situation', r`Sens de $\E$`, r`Sens de $\F$`], ['charge source positive', "s'éloigne de la source", '—'], ['charge source négative', 'vers la source', '—'], [r`charge $q>0$ dans $\E$`, '—', r`celui de $\E$`], [r`charge $q<0$ dans $\E$`, '—', r`contraire à $\E$`]])],
 ['Où le champ de deux charges est-il nul ?', T([['Signes', 'Position sur la droite', 'Équation'], ['mêmes signes', 'entre les deux charges, plus près de la plus petite', r`$\dfrac{|q_A|}{x^2}=\dfrac{|q_B|}{(d-x)^2}$`], ['signes contraires', "à l'extérieur, du côté de la plus petite", r`$\dfrac{|q_A|}{(d+x)^2}=\dfrac{|q_B|}{x^2}$`]])]];
const EX = [r`$q=-8,0\nC$ ⇒ $N=\dfrac{|q|}{e}$ ⇒ [[$5,0\times10^{10}$ électrons en excès]]`, r`$q_A=q_B=10\nC$, $d=3,0\cm$ ⇒ [[$F=1,0\mN$, répulsion]]`, r`$q=4,0\nC$, $d=6,0\cm$ ⇒ [[$E=1,0\times10^4\NC$]]`, r`$E_1=3,0\times10^4$ et $E_2=4,0\times10^4\NC$, perpendiculaires ⇒ [[$E=5,0\times10^4\NC$]]`, r`$m=2,0\,\mathrm g$, $q=0,10\uC$, $E=2,0\times10^5\NC$ ⇒ $\tan\theta=1$ ⇒ [[$\theta=45\dg$]]`];
const pieges = [r`Oublier le **carré** de la distance ou sa conversion en mètres.`, r`Additionner les **valeurs** de deux champs qui n'ont pas la même direction.`, r`Mettre le signe de la charge dans une valeur de force : une valeur est positive.`, r`Croire que la plus grosse charge subit la plus petite force : les deux forces sont égales.`, r`Oublier d'inverser le sens pour une charge négative.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Champ', 'électrostatique'], A: '#1d4ed8', B: '#dc2626', col: { d: '#1e3a8a', s: '#eff6ff', t: '#dbeafe', l: '#93c5fd' } };
