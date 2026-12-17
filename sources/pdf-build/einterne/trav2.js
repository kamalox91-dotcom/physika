const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $g=10\,\Nkg$ ; $R=8{,}31\,\Jmol$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $\Delta U=W+Q$ ; $W=-P\Delta V$ pour une pression constante ; $\Delta U=C\,\Delta T$. Dans les exercices 2 et 3 : énergie interne du gaz $U=\dfrac32\,PV$ (donnée).`;
const ex = [];
// 1 qualitatif
ex.push({ t: 'Interpréter des situations de la vie courante', s: 2,
  intro: r`Pour chaque situation, répondre en quelques phrases en utilisant les mots : pression, température, travail, énergie interne.`,
  parts: [{ qs: [
    r`Une pompe à vélo chauffe quand on gonfle rapidement un pneu. Expliquer en précisant le signe de $W$, de $Q$ (on suppose la pompe peu conductrice de chaleur) et de $\Delta U$.`,
    r`Une bouteille de gaz laissée au soleil voit sa pression augmenter alors que son volume ne change pas. Expliquer à l'aide de $PV=nRT$.`,
    r`Pourquoi un ballon de baudruche plongé dans un congélateur rétrécit-il ?`,
    r`On frotte ses mains l'une contre l'autre : décrire la conversion d'énergie, sans parler de chaleur reçue de l'extérieur.`] }],
  sol: [
    r`**1.** La compression est rapide : le gaz n'a pas le temps de céder de la chaleur ($Q\approx0$) ; il reçoit du travail ($W>0$). Donc $\Delta U=W+Q>0$ : l'énergie interne augmente, la **température augmente**.`,
    r`**2.** $V$ et $n$ sont constants : $P=\dfrac{nR}{V}T$. Le soleil fait augmenter $T$ (en kelvin) donc $P$ augmente : les molécules, plus agitées, frappent plus souvent et plus fort les parois.`,
    r`**3.** À $P$ presque constante, $\dfrac VT=\dfrac{nR}P$ est constant : si $T$ diminue, $V$ diminue, le ballon rétrécit.`,
    r`**4.** Le travail de la force de frottement (énergie musculaire) est transformé en énergie interne de la peau : l'agitation thermique augmente, la **température monte**.`],
  aide: ["Interpréter des situations", "Compression rapide : Q ≈ 0 ; ΔU = W.", "PV = nRT : à V et n constants, P est proportionnelle à T.", 'transf'] });
// 2 pneu
{ const P1 = 2.2e5, T1 = 288, T2 = 323, P2 = P1 * T2 / T1, V = 40e-3, n = P1 * V / (R * T1);
ex.push({ t: 'Pression d\'un pneu', s: 2,
  intro: r`Le pneu d'une voiture, de volume supposé constant $V=40\,\mathrm L$, contient de l'air (gaz parfait) sous la pression $P_1=2{,}2\,\mathrm{bar}$ à $\theta_1=15^\circ\mathrm C$. Après un long trajet, sa température est $\theta_2=50^\circ\mathrm C$.`,
  parts: [{ qs: [
    r`Calculer la quantité de matière d'air contenue dans le pneu.`,
    r`Calculer la pression $P_2$ après le trajet, en bar.`,
    r`Quel est le travail reçu par l'air au cours de cet échauffement ? Justifier.`,
    r`Sachant que l'air a reçu $Q=1{,}3\,\mathrm{kJ}$, calculer $\Delta U$. Que représente-t-elle ?`] }],
  sol: [
    r`**1.** $n=\dfrac{P_1V}{RT_1}=\dfrac{2{,}2\times10^5\times40\times10^{-3}}{8{,}31\times288}=$ [[$n\approx${sig(n, 2)}\,\mol$]]`,
    r`**2.** $T_1=15+273=288\,\K$ ; $T_2=50+273=323\,\K$ ; $P_2=P_1\dfrac{T_2}{T_1}=2{,}2\times\dfrac{323}{288}=$ [[$P_2\approx${sig(P2 / 1e5, 3)}\,\mathrm{bar}$]]`,
    r`**3.** Le volume est constant : $\Delta V=0$ donc [[$W=0$]].`,
    r`**4.** $\Delta U=W+Q=0+1{,}3\times10^3=$ [[$+1{,}3\times10^3\,\J$]] : variation de l'énergie interne de l'air (agitation thermique plus grande).`],
  aide: ["Pression d'un pneu", "Convertis en kelvin ; n = P₁V/(RT₁).", "À V et n constants : P₂ = P₁·T₂/T₁ ; V constant → W = 0.", 'gp'] }); }
// 3 triangle
{ const U = (p, v) => 1.5 * p * 1e5 * v * 1e-3, UA = U(1, 2), UB = U(3, 2), UC = U(3, 6);
ex.push({ t: 'Parcours dans le diagramme de Clapeyron', s: 3,
  fig: F.clap({ vmax: 8, pmax: 4, vt: 1, pt: 1, curves: [{ pts: [[2, 1], [2, 3]] }, { pts: [[2, 3], [6, 3]] }, { pts: [[6, 3], [2, 1]] }], shade: [{ pts: [[2, 1], [2, 3], [6, 3]], fill: 'rgba(245,130,32,.22)' }], points: [{ n: 'A', v: 2, p: 1, dx: 5, dy: 10 }, { n: 'B', v: 2, p: 3, dx: -12, dy: -5 }, { n: 'C', v: 6, p: 3 }] }), w: 84, cap: 'Cycle ABCA',
  intro: r`Un gaz parfait décrit le cycle $A\to B\to C\to A$ : $AB$ est un segment vertical, $BC$ un segment horizontal et $CA$ un segment de droite. L'énergie interne du gaz est $U=\dfrac32PV$.`,
  parts: [{ h: 'Partie A – Lecture et énergie interne', qs: [
    r`Lire $P$ et $V$ aux points $A$, $B$, $C$. Nommer les transformations $AB$ et $BC$.`,
    r`Calculer $U_A$, $U_B$, $U_C$ puis $\Delta U_{AB}$, $\Delta U_{BC}$ et $\Delta U_{CA}$. Vérifier que la somme est nulle.`] }, { h: 'Partie B – Travaux et transferts thermiques', qs: [
    r`Calculer $W_{AB}$ et $W_{BC}$.`,
    r`Pour $CA$, le travail est égal à l'aire sous le segment (trapèze), comptée positive puisque le volume diminue. Calculer $W_{CA}$.`,
    r`Calculer $Q_{AB}$, $Q_{BC}$ et $Q_{CA}$.`,
    r`Calculer $W_{tot}$ et vérifier que $|W_{tot}|$ est égal à l'aire du triangle $ABC$. Ce cycle est-il parcouru dans le sens horaire ou antihoraire ? Le gaz fournit-il du travail au milieu extérieur ?`] }],
  sol: [
    r`@Partie A`,
    r`**1.** $A(2{,}0\,\mathrm L ;\,1\,\mathrm{bar})$, $B(2{,}0\,\mathrm L ;\,3\,\mathrm{bar})$, $C(6{,}0\,\mathrm L ;\,3\,\mathrm{bar})$. $AB$ : volume constant, **isochore** ; $BC$ : pression constante, **isobare**.`,
    r`**2.** $U_A=${UA}\,\J$, $U_B=${UB}\,\J$, $U_C=${UC}\,\J$. $\Delta U_{AB}=$ [[$+${UB - UA}\,\J$]] ; $\Delta U_{BC}=$ [[$+${UC - UB}\,\J$]] ; $\Delta U_{CA}=U_A-U_C=$ [[$-${UC - UA}\,\J$]] ; somme : $600+1800-2400=0$ ✔`,
    r`@Partie B`,
    r`**3.** $W_{AB}=$ [[$0$]] (isochore) ; $W_{BC}=-3\times10^5\times4\times10^{-3}=$ [[$-1200\,\J$]]`,
    r`**4.** Aire du trapèze $=\dfrac{(1+3)\times10^5}{2}\times4\times10^{-3}=800\,\J$ : [[$W_{CA}=+800\,\J$]]`,
    r`**5.** $Q=\Delta U-W$ : $Q_{AB}=$ [[$+600\,\J$]] ; $Q_{BC}=1800+1200=$ [[$+3000\,\J$]] ; $Q_{CA}=-2400-800=$ [[$-3200\,\J$]]`,
    r`**6.** $W_{tot}=0-1200+800=$ [[$-400\,\J$]] ; aire du triangle $=\dfrac12\times4\times10^{-3}\times2\times10^5=400\,\J$ ✔. Le cycle est parcouru dans le sens **horaire** ($A\to B\to C$) : $W_{tot}<0$, le gaz **fournit** du travail au milieu extérieur ; $Q_{tot}=600+3000-3200=+400\,\J$ ✔ ($W_{tot}+Q_{tot}=0$).`],
  aide: ["Parcours dans le diagramme de Clapeyron", "Lis P et V ; AB isochore (W = 0), BC isobare.", "Aire sous CA : trapèze ; puis Q = ΔU − W pour chaque étape ; somme des ΔU = 0.", 'clap'] }); }
// 4 deux chemins
{ const U = (p, v) => 1.5 * p * 1e5 * v * 1e-3, UA = U(2, 2), UB = U(4, 5);
ex.push({ t: 'Deux chemins, mêmes états extrêmes', s: 3,
  fig: F.clap({ vmax: 6, pmax: 5, vt: 1, pt: 1, curves: [{ pts: [[2, 2], [2, 4]], c: '#2563eb' }, { pts: [[2, 4], [5, 4]], c: '#2563eb' }, { pts: [[2, 2], [5, 2]], c: '#f58220' }, { pts: [[5, 2], [5, 4]], c: '#f58220' }], points: [{ n: 'A', v: 2, p: 2, dx: 5, dy: 10 }, { n: 'B', v: 5, p: 4 }, { n: 'C', v: 2, p: 4, dx: -12, dy: -5 }, { n: 'D', v: 5, p: 2, dx: 5, dy: 10 }] }), w: 80, cap: 'Chemin ACB (bleu) et chemin ADB (orange)',
  intro: r`Un gaz parfait passe de l'état $A$ à l'état $B$ par deux chemins différents : $A\to C\to B$ (isochore puis isobare) ou $A\to D\to B$ (isobare puis isochore). Pour ce gaz $U=\dfrac32PV$.`,
  parts: [{ qs: [
    r`Lire les coordonnées de $A$, $B$, $C$ et $D$. Calculer $U_A$ et $U_B$, puis $\Delta U_{AB}$. Cette valeur dépend-elle du chemin ? Justifier.`,
    r`Chemin $ACB$ : calculer $W_{ACB}$ puis $Q_{ACB}$.`,
    r`Chemin $ADB$ : calculer $W_{ADB}$ puis $Q_{ADB}$.`,
    r`Comparer $W$ et $Q$ pour les deux chemins. Que peut-on conclure sur le travail et le transfert thermique ?`,
    r`Quelle est la différence des aires sous les deux chemins ? La retrouver avec $W_{ACB}-W_{ADB}$.`] }],
  sol: [
    r`**1.** $A(2{,}0\,\mathrm L ;\,2\,\mathrm{bar})$, $B(5{,}0\,\mathrm L ;\,4\,\mathrm{bar})$, $C(2{,}0\,\mathrm L ;\,4\,\mathrm{bar})$, $D(5{,}0\,\mathrm L ;\,2\,\mathrm{bar})$. $U_A=\tfrac32\times2\times10^5\times2\times10^{-3}=${UA}\,\J$ ; $U_B=\tfrac32\times4\times10^5\times5\times10^{-3}=${UB}\,\J$ ; [[$\Delta U_{AB}=+${UB - UA}\,\J$]]. $U$ ne dépend que de l'état $(P,V)$ : $\Delta U$ est **indépendante du chemin**.`,
    r`**2.** $AC$ isochore : $W=0$ ; $CB$ isobare à $4\,\mathrm{bar}$ : $W=-4\times10^5\times3\times10^{-3}=-1200\,\J$. [[$W_{ACB}=-1200\,\J$]] ; $Q_{ACB}=\Delta U-W=2400+1200=$ [[$+3600\,\J$]]`,
    r`**3.** $AD$ isobare à $2\,\mathrm{bar}$ : $W=-2\times10^5\times3\times10^{-3}=-600\,\J$ ; $DB$ isochore : $W=0$. [[$W_{ADB}=-600\,\J$]] ; $Q_{ADB}=2400+600=$ [[$+3000\,\J$]]`,
    r`**4.** $W$ et $Q$ **dépendent du chemin**, mais leur somme $W+Q=\Delta U=2400\,\J$ est la même : seule la variation de l'énergie interne ne dépend que des états initial et final.`,
    r`**5.** Aire entre les chemins : rectangle $ACBD$ : $(5-2)\times10^{-3}\times(4-2)\times10^5=600\,\J$ ; et $|W_{ACB}|-|W_{ADB}|=1200-600=600\,\J$ ✔`],
  aide: ["Deux chemins, mêmes états extrêmes", "ΔU ne dépend que de l'état initial et final.", "W = −aire ou −PΔV étape par étape ; Q = ΔU − W.", 'clap'] }); }
// 5 frein
{ const m = 1000, v = 20, Ec = 0.5 * m * v * v, d = 40, F1 = Ec / d, f = 0.9, C = 4.5e3, dT = f * Ec / C;
ex.push({ t: 'Freinage d\'une voiture', s: 3,
  intro: r`Une voiture de masse $m=1{,}0\times10^3\,\kg$ roule à $v=72\,\mathrm{km\cdot h^{-1}}$ sur une route horizontale puis freine jusqu'à l'arrêt sur une distance $d=40\,\m$. On suppose que la seule force qui travaille est la force de frottement constante exercée par les freins ; $90\,\%$ de l'énergie dissipée sert à échauffer les quatre disques de frein, de capacité thermique totale $C=4{,}5\times10^3\,\JK$.`,
  parts: [{ qs: [
    r`Convertir $72\,\mathrm{km\cdot h^{-1}}$ en $\ms$ et calculer l'énergie cinétique initiale.`,
    r`Appliquer le théorème de l'énergie cinétique pour calculer le travail de la force de frottement, puis son intensité $f$.`,
    r`Quelle quantité d'énergie reçoivent les disques ? En déduire leur élévation de température.`,
    r`Si la vitesse initiale double, comment varient l'énergie dissipée et la distance de freinage (même force de frottement) ?`] }],
  sol: [
    r`**1.** $72\,\mathrm{km\cdot h^{-1}}=\dfrac{72}{3{,}6}=20\,\ms$ ; $E_{c}=\dfrac12mv^2=\dfrac12\times1000\times20^2=$ [[$${sig(Ec, 3)}\,\J$]]`,
    r`**2.** $\Delta E_c=W(\vec f)$ : $0-${sig(Ec, 3)}=W$ donc [[$W(\vec f)=-2{,}0\times10^5\,\J$]] ; $W(\vec f)=-f\,d$ donc $f=\dfrac{2{,}0\times10^5}{40}=$ [[$f=${sig(F1, 2)}\,\N$]]`,
    r`**3.** Énergie reçue : $\Delta U=0{,}90\times2{,}0\times10^5=$ [[$1{,}8\times10^5\,\J$]] ; $\Delta T=\dfrac{\Delta U}{C}=\dfrac{1{,}8\times10^5}{4{,}5\times10^3}=$ [[$\Delta T=${sig(dT, 2)}\,\K$]]`,
    r`**4.** $E_c$ est proportionnelle à $v^2$ : si $v$ double, l'énergie dissipée est **multipliée par 4**. Avec la même force $f$, $d=\dfrac{E_c}f$ est aussi **multipliée par 4** ($160\,\m$).`],
  aide: ["Freinage d'une voiture", "Théorème de l'énergie cinétique : ΔEc = W(f) = −f·d.", "Énergie reçue par les disques = 90 % de l'énergie dissipée ; ΔT = ΔU / C.", 'joule'] }); }
ex.push(...require('./add2'));
module.exports = { n: 2, theme: 'trav', label: 'Série de travail n°2', title: 'Travail et énergie interne', data: DATA, ex };
