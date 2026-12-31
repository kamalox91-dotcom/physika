const { F, r, n, mN, atan } = require('../h'), { tx } = require('../lib');
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`, T = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const one = (u, b) => F.SC(94, 84, F.cas(47, 42, u, b, { f: 1 }));
const C = [
 ['#b91c1c', 'Loi de Laplace', r`[[$F=I\cdot L\cdot B\cdot\sin\alpha$]]|$L$ : longueur **dans le champ**`],
 ['#1d4ed8', 'Main droite', r`Pouce : $I$ ; index : $\B$|Majeur : $\vec F$`],
 ['#6d28d9', 'Courant dans la feuille', r`$\B$ $\odot$ : $\vec F$ est dans la feuille|$\vec F\perp$ conducteur`, one(0, 'o'), 30],
 ['#15803d', 'Fil vu en bout', r`$\vec F\perp\B$|dans le plan de la feuille`, one('o', 0), 30],
 ['#0f766e', 'Rails de Laplace', r`[[$F=I\,\ell\,B$]]|Travail : $W=F\cdot d$`, F.rails({ i: 1, b: -1, f: 1 }), 46],
 ['#b45309', 'Tige suspendue', r`[[$\tan\theta=\dfrac{F}{mg}$]]`, F.bal({ a: 24, i: 1, b: -90, f: 1 }), 38],
 ['#be123c', 'Bobine et moteur', r`[[$F=N\,I\,L\,B$]]|Deux forces opposées : un **couple**`],
 ['#0369a1', 'Énergie', r`Moteur : électrique → mécanique|Dynamo : mécanique → électrique`]];
const FO = [[r`$F=I\,L\,B\,\sin\alpha$`, 'loi de Laplace'], [r`$F=I\,L\,B$`, 'conducteur perpendiculaire à B'], [r`$F=0$`, 'conducteur parallèle à B'], [r`$F=N\,I\,L\,B$`, 'bobine de N spires'], [r`$\tan\theta=\dfrac{I\,L\,B}{mg}$`, 'tige suspendue, F horizontale'], [r`$F\cdot d=mg\cdot d'$`, 'balance de Cotton'], [r`$W=I\,L\,B\cdot d$`, 'travail sur les rails'], [r`$\P=F\cdot v$`, 'puissance de la force'], [r`$M=F\cdot b$`, 'moment du couple, côtés distants de b']];
const map = [['#b91c1c', 'Valeur', 'I, L, B et l’angle'], ['#1d4ed8', 'Direction et sens', 'main droite'], ['#15803d', 'Équilibre', 'tige, plan incliné, Cotton'], ['#0f766e', 'Mouvement', 'travail et énergie cinétique'], ['#be123c', 'Applications', 'moteur, haut-parleur'], ['#7c3aed', 'Conversion', 'électrique et mécanique']];
const blocs = [
 ['Deux montages à connaître', fg(F.bal({ a: 24, i: 1, b: -90, f: 1 }), 'Tige suspendue : trois forces à l’équilibre', F.mot({ a: 20, f: 1 }), 'Moteur : couple des forces de Laplace')],
 ['Ce qui change la force', T([['Modification', 'Valeur de $F$', 'Sens de $\\vec F$'], ['$I$ ou $B$ ou $L$ double', 'double', 'inchangé'], ['on inverse $I$ ou $\\B$', 'inchangée', 'inversé'], ['on inverse $I$ et $\\B$', 'inchangée', 'inchangé'], ['conducteur parallèle à $\\B$', 'nulle', 'pas de force']])],
 ['Choisir la bonne méthode', T([['La tige est…', 'immobile', 'en rotation possible, à l’équilibre', 'accélérée'], ['On écrit', r`somme des forces nulle`, r`somme des moments nulle`, r`$\Delta E_c=\sum W$`]])]];
const EX = [r`$I=4,0\A$, $L=15\cm$, $B=0,20\T$, $\alpha=90\dg$ ⇒ [[$F=0,12\N$]]`, r`Même conducteur, $\alpha=30\dg$ ⇒ [[$F=60\mN$]]`, r`Tige : $m=12\,\mathrm g$, $F=0,12\N$ horizontale ⇒ $\tan\theta=1$ ⇒ [[$\theta=45\dg$]]`, r`Bobine : $N=200$, $I=0,30\A$, $L=4,0\cm$, $B=0,25\T$ ⇒ [[$F=0,60\N$]]`, r`$F=0,12\N$ sur $d=50\cm$ ⇒ [[$W=60\,\mathrm{mJ}$]]`];
const pieges = [r`Prendre toute la longueur du fil : seule la partie **dans le champ** compte.`, r`Oublier de convertir les centimètres et les milliteslas.`, r`Dessiner $\vec F$ parallèle à $\B$ : elle lui est toujours **perpendiculaire**.`, r`Utiliser la main gauche : le sens obtenu est faux.`, r`Oublier le facteur $N$ pour une bobine.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Force', 'de Laplace'], A: '#b91c1c', B: '#1d4ed8', col: { d: '#7f1d1d', s: '#fef2f2', t: '#fee2e2', l: '#fca5a5' } };
