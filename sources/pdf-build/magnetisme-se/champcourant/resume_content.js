const { F, r, n, mu, mT, uT, Bf, Bb, Bs } = require('../h'), { tx } = require('../lib');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`, T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#0e7490', 'Source de champ', r`Un courant crée un champ $\B$|En un point : [[$B=k\cdot I$]]`],
 ['#c2410c', 'Main droite : le fil', r`Pouce : **courant**|Doigts : **lignes de champ**`],
 ['#6d28d9', 'Fil rectiligne', r`[[$B=\dfrac{\mu_0I}{2\pi d}$]]|Cercles centrés sur le fil`, F.SC(120, 84, F.cer(60, 42, { i: 1, r: [15, 26, 37] })), 30],
 ['#15803d', 'Bobine plate', r`[[$B=\dfrac{\mu_0NI}{2R}$]]|$\B$ suivant l'axe`, F.SC(120, 84, F.spire(60, 38, 30, { i: 1, b: 1 })), 30],
 ['#1d4ed8', 'Solénoïde', r`[[$B=\mu_0\dfrac NLI$]]|Champ **uniforme** à l'intérieur`, F.SC(190, 56, F.sol(95, 28, { i: 1, leg: 0, h: 21, w: 110, f: ['S', 'N'] })), 48],
 ['#b45309', 'Main droite : la bobine', r`Doigts : **courant**|Pouce : **champ** ⇒ face nord`],
 ['#be123c', 'Faces', r`Nord : sens inverse des aiguilles d'une montre|Sud : sens des aiguilles d'une montre`],
 ['#0f766e', 'Avec la Terre', r`$\B=\B_H+\B_b$|[[$\tan\alpha=\dfrac{B_b}{B_H}$]]`]];
const FO = [[r`$B=k\cdot I$`, 'proportionnalité'], [r`$B=\dfrac{\mu_0I}{2\pi d}$`, 'fil rectiligne, à la distance d'], [r`$B=\dfrac{\mu_0NI}{2R}$`, "centre d'une bobine plate"], [r`$B=\mu_0nI$`, "intérieur d'un solénoïde long"], [r`$n=\dfrac NL$`, 'nombre de spires par mètre'], [r`$\mu_0=4\pi\times10^{-7}$ SI`, 'perméabilité du vide'], [r`$I=\dfrac{2\pi dB}{\mu_0}$`, 'intensité à partir du champ'], [r`$\B=\B_1+\B_2$`, 'plusieurs courants'], [r`$\tan\alpha=\dfrac{B_b}{B_H}$`, "déviation de l'aiguille"]];
const map = [['#0e7490', 'Fil rectiligne', 'cercles, B diminue avec d'], ['#15803d', 'Bobine plate', 'champ suivant l’axe'], ['#1d4ed8', 'Solénoïde', 'champ uniforme à l’intérieur'], ['#c2410c', 'Main droite', 'sens du courant et du champ'], ['#be123c', 'Faces N et S', 'comme un aimant droit'], ['#7c3aed', 'Superposition', 'additionner les vecteurs']];
const blocs = [
 ['Deux spectres à connaître', fg(F.SC(170, 122, F.cer(85, 60, { i: 1, r: [18, 34, 52], nd: [[52, 0], [52, 180]] })), 'Fil rectiligne vu en coupe, courant vers nous', F.coupe({ xs: F.xs(12, 118), a: 23, sd: [-18, -11, -4, 4, 11, 18], W: 230, H: 122 }), 'Solénoïde en coupe : champ uniforme à l’intérieur')],
 ['Comparer les trois circuits', T([['Circuit', 'Direction de $\\B$', 'Si $I$ double', 'Autre grandeur'], ['Fil rectiligne', 'tangent au cercle', '$B$ double', '$d$ double ⇒ $B$ divisé par $2$'], ['Bobine plate', 'axe de la bobine', '$B$ double', '$R$ double ⇒ $B$ divisé par $2$'], ['Solénoïde', 'axe du solénoïde', '$B$ double', '$n$ double ⇒ $B$ double ; $R$ sans effet']])],
 ['Ordres de grandeur', T([['Situation', r`fil de $1\A$ à $1\cm$`, r`bobine : $100$ spires, $R=10\cm$, $1\A$`, r`solénoïde : $1000$ spires par mètre, $1\A$`], ['Champ', r`$20\uT$`, r`$0,63\mT$`, r`$1,3\mT$`]])]];
const EX = [r`Fil : $I=15\A$, $d=6,0\cm$ ⇒ [[$B=${uT(Bf(15, .06), 2)}$]]`, r`Bobine plate : $N=80$, $R=5,0\cm$, $I=0,40\A$ ⇒ [[$B\approx${mT(Bb(80, .4, .05), 2)}$]]`, r`Solénoïde : $N=600$, $L=40\cm$, $I=2,0\A$ ⇒ [[$B\approx${mT(Bs(600, 2, .4), 2)}$]]`, r`Dans le même solénoïde, $B=1,0\mT$ pour [[$I\approx${n(1e-3 / mu / 1500, 2)}\A$]]`, r`Au milieu de deux fils identiques parcourus dans le même sens : [[$B=0$]]`];
const pieges = [r`Laisser $d$, $R$ ou $L$ en centimètres.`, r`Prendre le diamètre à la place du rayon $R$.`, r`Dessiner $\B$ dirigé vers le fil : il est **tangent** au cercle.`, r`Confondre $N$ (nombre de spires) et $n$ (spires par mètre).`, r`Additionner les valeurs de deux champs qui n'ont pas le même sens.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Champ B', "d'un courant I"], A: '#0e7490', B: '#c2410c', col: { d: '#164e63', s: '#ecfeff', t: '#cffafe', l: '#67e8f9' } };
