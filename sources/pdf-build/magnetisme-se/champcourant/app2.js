const { F, n, r, serie, mu, Bf, Bb, Bs, mT, uT } = require('../h'); const { ex, X } = serie(); const { SC, PT, T, NDL } = F;
const data = r`**Données.** $\mu_0=4\pi\times10^{-7}$ SI. Fil : $B=\dfrac{\mu_0I}{2\pi d}$ ; bobine plate : $B=\dfrac{\mu_0NI}{2R}$ ; solénoïde : $B=\mu_0nI$ avec $n=\dfrac{N}{L}$.`;
X('Compléter les phrases', 1, r`Recopier chaque phrase avec le bon mot.`,
  [r`Un courant électrique crée un champ … dans l'espace qui l'entoure.`, r`La valeur du champ est … à l'intensité du courant.`, r`Les lignes de champ d'un fil rectiligne sont des … centrés sur le fil.`, r`À l'intérieur d'un solénoïde long, le champ est … .`],
  [r`[[magnétique]]`, r`[[proportionnelle]]`, r`[[cercles]]`, r`[[uniforme]]`],
  ["Relis l'essentiel de la leçon.", "Pense au spectre de chaque circuit.", 'prop'], { cols: 1 });
X('Quelle intensité ?', 1, r`À $3,0\cm$ d'un long fil rectiligne, un teslamètre indique $50\uT$.`,
  [r`Exprimer $I$ en fonction de $B$ et de $d$, puis calculer $I$.`, r`À quelle distance du même fil le champ vaut-il $10\uT$ ?`],
  [r`$I=\dfrac{2\pi dB}{\mu_0}=\dfrac{2\pi\times3,0\times10^{-2}\times50\times10^{-6}}{4\pi\times10^{-7}}$ ⇒ [[$I=${n(50e-6 * .03 / 2e-7, 2)}\A$]]`, r`$B$ est divisé par $5$, donc $d$ est multipliée par $5$ ⇒ [[$d=15\cm$]]`],
  ["Remplace 50 µT par 50 × 10^{−6} T.", "Le produit B·d est constant pour une intensité donnée.", 'fil']);
X('Compter les spires', 1, r`On veut un champ de $4,0\mT$ dans un solénoïde de longueur $L=30\cm$ parcouru par un courant $I=2,5\A$.`,
  [r`Calculer le nombre $n$ de spires par mètre.`, r`En déduire le nombre total $N$ de spires.`, r`Avec ce solénoïde, quelle intensité donne $1,0\mT$ ?`],
  [r`$n=\dfrac{B}{\mu_0I}=\dfrac{4,0\times10^{-3}}{4\pi\times10^{-7}\times2,5}$ ⇒ [[$n\approx${n(4e-3 / mu / 2.5)}$ spires par mètre]]`, r`$N=nL$ ⇒ [[$N\approx${n(4e-3 / mu / 2.5 * .3, 3)}$ spires]]`, r`$B$ est divisé par $4$, donc $I$ aussi ⇒ [[$\approx${n(2.5 / 4, 2)}\A$]]`],
  ["Isole n dans la formule du solénoïde.", "N = n·L, avec L en mètres.", 'sol']);
X('Lire un graphe', 2, r`Le graphe donne le champ au centre d'un solénoïde de longueur $L=40\cm$ en fonction de l'intensité.`,
  [r`Quelle est la valeur de $B$ pour $I=2,0\A$ ?`, r`Calculer le coefficient directeur de la droite.`, r`En déduire le nombre $n$ de spires par mètre, puis $N$.`],
  [r`Lecture : [[$B=3,0\mT$]]`, r`$k=\dfrac{3,0\times10^{-3}}{2,0}$ ⇒ [[$k=1,5\times10^{-3}\,\mathrm{T\cdot A^{-1}}$]]`, r`$k=\mu_0n$ ⇒ $n=\dfrac{1,5\times10^{-3}}{4\pi\times10^{-7}}$ ⇒ [[$n\approx${n(1.5e-3 / mu)}$ spires par mètre]] ; $N=nL$ ⇒ [[$N\approx${n(1.5e-3 / mu * .4)}$]]`],
  ["Choisis un point de la droite facile à lire.", "Compare B = k·I et B = µ_{0}·n·I.", 'pente'], { w: 62, fig: F.gr({ xmax: 4, ymax: 6, xt: 1, yt: 2, mx: .2, my: .4, xlab: 'I (A)', ylab: 'B (mT)', se: [{ p: [[0, 0], [4, 6]] }] }) });
X('La boussole sous le fil', 2, r`Un fil horizontal est tendu suivant la direction nord-sud, au-dessus d'une boussole (vue de dessus). Le circuit est d'abord ouvert.`,
  [r`On ferme le circuit : le courant va du sud vers le nord. De quel côté le pôle nord de l'aiguille dévie-t-il ?`, r`On inverse le courant. Que fait l'aiguille ?`, r`On place maintenant la boussole au-dessus du fil. Que devient le sens de la déviation ?`],
  [r`Main droite, pouce vers le nord : sous le fil, les doigts vont vers l'ouest ⇒ déviation [[vers l'ouest]]`, r`Elle dévie [[vers l'est]].`, r`Le champ y est de sens contraire ⇒ la déviation est [[inversée]].`],
  ["Imagine la main droite autour du fil, pouce dans le sens du courant.", "Au-dessus et au-dessous du fil, B a des sens opposés.", 'sens'], { w: 50, fig: SC(170, 116, F.C(80, 60, 34, { fill: '#fffbeb', stroke: '#92400e', w: 2 }) + NDL(80, 60, 90, { s: 24 }) + F.L(80, 6, 80, 114, { c: F.CU, w: 2.6 }) + T(120, 64, 'E', { bold: true, size: 9 }) + T(40, 64, 'O', { bold: true, size: 9 }) + F.rose(150, 40) + T(88, 14, 'fil', { size: 8.4, anchor: 'start', color: F.CU })) });
X('Comparer deux bobines plates', 2, r`La bobine $(1)$ a $100$ spires de rayon $5,0\cm$. La bobine $(2)$ a $200$ spires de rayon $20\cm$. Elles sont parcourues par la même intensité.`,
  [r`Laquelle crée le champ le plus intense en son centre ? Calculer le rapport $\dfrac{B_1}{B_2}$.`, r`L'intensité vaut $0,50\A$. Calculer $B_1$ et $B_2$.`],
  [r`$\dfrac{B_1}{B_2}=\dfrac{N_1}{N_2}\times\dfrac{R_2}{R_1}=\dfrac{100}{200}\times\dfrac{20}{5,0}$ ⇒ [[$2$]] : la bobine $(1)$.`, r`[[$B_1\approx${mT(Bb(100, .5, .05), 2)}$]] ; [[$B_2\approx${mT(Bb(200, .5, .2), 2)}$]]`],
  ["B est proportionnel à N et inversement proportionnel à R.", "Dans un rapport, µ_{0} et I se simplifient.", 'plate']);
X('À chaque spectre son circuit', 2, r`On saupoudre de la limaille de fer autour de trois circuits. Les lignes de champ obtenues sont représentées.`,
  [r`Associer à chaque spectre son circuit : fil rectiligne, spire, solénoïde.`, r`Dans quel spectre voit-on un champ uniforme ? Où ?`, r`À quel spectre de la leçon précédente le spectre $(c)$ ressemble-t-il à l'extérieur ?`],
  [r`$(a)$ : [[spire]] ; $(b)$ : [[fil rectiligne]] ; $(c)$ : [[solénoïde]].`, r`Spectre $(c)$, [[à l'intérieur]] : les lignes sont parallèles et régulièrement espacées.`, r`À celui d'un [[aimant droit]].`],
  ["Un seul de ces spectres est formé de cercles centrés.", "Champ uniforme = lignes parallèles.", 'spec'], { w: 128, fig: (() => { const a = F.coupe({ xs: [0], a: 24, i: 0, sd: [-18, -9, 0, 9, 18], W: 120, H: 110 }), c = F.coupe({ xs: F.xs(9, 84), a: 20, i: 0, sd: [-16, -9, -3, 3, 9, 16], W: 176, H: 110, r: 3.8 }); const g = (s, x) => s.replace('<svg class="fsvg"', `<svg x="${x}" y="0" width="${s.match(/viewBox="0 0 (\d+)/)[1]}" height="110"`); return SC(420, 124, g(a, 0) + F.cer(180, 55, { i: 0, r: [12, 22, 33, 45] }) + g(c, 240) + ['a', 'b', 'c'].map((l, k) => T([60, 180, 328][k], 121, '(' + l + ')', { size: 9.6, bold: true })).join('')); })() });
module.exports = { theme: 'app', n: 2, N: 2, label: "Série d'application n°2", data, ex };
