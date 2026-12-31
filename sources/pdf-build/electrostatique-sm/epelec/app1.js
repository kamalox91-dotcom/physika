const { F, n, r, serie, e0, sq } = require('../h'); const { ex, X } = serie(); const { SC, T, PT, CH, L, A } = F;
const data = r`**Données.** Charge élémentaire $e=1,6\times10^{-19}\Cb$ ; $1\eV=1,6\times10^{-19}\J$. On note $U_{AB}=V_A-V_B$. Le poids des particules est négligeable.`;
X('Un déplacement le long du champ', 1, r`Dans un champ uniforme $E=5,0\times10^4\Vm$, une charge $q=+4,0\nC$ se déplace de $A$ à $B$ dans le sens de $\E$, avec $AB=6,0\cm$.`,
  [r`Calculer la valeur de la force électrostatique.`, r`Calculer son travail de $A$ à $B$. Est-il moteur ou résistant ?`, r`Que vaut le travail pour le trajet $B\to A$ ?`],
  [r`$F=|q|\cdot E=4,0\times10^{-9}\times5,0\times10^4$ ⇒ [[$F=2,0\times10^{-4}\N$]]`, r`$W_{A\to B}(\F)=q\,E\cdot AB=2,0\times10^{-4}\times0,060$ ⇒ [[$W=1,2\times10^{-5}\J$]], positif : [[moteur]]`, r`$\F$ est constante et le déplacement est opposé ⇒ [[$W_{B\to A}=-1,2\times10^{-5}\J$]]`],
  ["La force est constante : utilise le produit scalaire.", "Convertis AB en mètres.", 'trav'], { w: 62, fig: F.pc({ A: [40, 37, 0, -7], B: [118, 37, 0, -7] }, { W: 170, H: 66, seg: [['A', 'B']] }) });
X('Entre deux plaques', 1, r`Deux plaques parallèles $P$ et $N$, distantes de $d=4,0\cm$, sont soumises à la tension $U_{PN}=600\V$.`,
  [r`Quelle plaque a le potentiel le plus élevé ? En déduire le sens de $\E$.`, r`Calculer la valeur du champ.`, r`On double la distance sans changer la tension. Que devient $E$ ?`],
  [r`$V_P-V_N>0$ ⇒ [[plaque $P$]] ; $\E$ est dirigé vers les potentiels décroissants ⇒ [[de $P$ vers $N$]]`, r`$E=\dfrac{U_{PN}}{d}=\dfrac{600}{4,0\times10^{-2}}$ ⇒ [[$E=1,5\times10^4\Vm$]]`, r`$E$ est inversement proportionnel à $d$ ⇒ [[divisé par $2$ : $7,5\times10^3\Vm$]]`],
  ["Le champ va des grands potentiels vers les petits.", "Le champ est la tension divisée par la distance.", 'plaq'], { w: 60, fig: F.cd({ W: 170, s: 0, l: 0, n: ['P', 'N'], h: 50, d: 'd', U: 'U_PN' }) });
X('Trois chemins', 1, r`Une charge $q=+2,0\uC$ va de $A$ à $C$ dans un champ $E=1,0\times10^4\Vm$ par trois chemins : $A\to C$ directement, $A\to B\to C$, ou une courbe. $AB=5,0\cm$ est parallèle à $\E$ et $BC$ est perpendiculaire à $\E$.`,
  [r`Calculer le travail de la force électrostatique sur $AB$, puis sur $BC$.`, r`En déduire son travail de $A$ à $C$.`, r`Comparer les travaux sur les trois chemins.`],
  [r`$W_{AB}=q\,E\cdot AB=2,0\times10^{-6}\times1,0\times10^4\times0,050$ ⇒ [[$1,0\times10^{-3}\J$]] ; $\F\perp\vec{BC}$ ⇒ [[$W_{BC}=0$]]`, r`$W_{AC}=W_{AB}+W_{BC}$ ⇒ [[$W_{AC}=1,0\times10^{-3}\J=1,0\mJ$]]`, r`La force est constante : son travail dépend seulement de $A$ et de $C$ ⇒ [[ils sont égaux]].`],
  ["Un travail est nul si la force est perpendiculaire au déplacement.", "Force constante : seul le point de départ et le point d'arrivée comptent.", 'trav'], { w: 72, fig: F.pc({ A: [30, 84, -9, 4], B: [110, 84, 9, 10], C: [110, 24, 9, 0] }, { W: 180, H: 100, seg: [['A', 'B', '5,0 cm', 0, 12], ['B', 'C'], ['A', 'C']], pre: F.PATH('M30 84C10 30 60 8 110 24', { c: '#7e22ce', w: 1.3 }) }) });
X('Potentiels et tensions', 1, r`Deux points d'un champ électrostatique ont pour potentiels $V_A=80\V$ et $V_B=-20\V$.`,
  [r`Calculer les tensions $U_{AB}$ et $U_{BA}$.`, r`Calculer le travail de la force électrostatique sur une charge $q=+2,0\uC$ qui va de $A$ à $B$.`, r`Même question pour un électron.`],
  [r`$U_{AB}=V_A-V_B=80-(-20)$ ⇒ [[$U_{AB}=100\V$]] ; [[$U_{BA}=-100\V$]]`, r`$W_{A\to B}=q\,U_{AB}=2,0\times10^{-6}\times100$ ⇒ [[$W=2,0\times10^{-4}\J$]]`, r`$W=-e\,U_{AB}=-1,6\times10^{-19}\times100$ ⇒ [[$W=-1,6\times10^{-17}\J$]] : résistant`],
  ["Attention au signe de chaque potentiel.", "Le travail est le produit de la charge, avec son signe, par la tension.", 'pot']);
X("L'électronvolt", 1, r`L'électronvolt est l'énergie reçue par une charge $e$ sous une tension de $1\V$.`,
  [r`Convertir $2,0\keV$ en joules.`, r`Convertir $8,0\times10^{-19}\J$ en électronvolts.`, r`Un proton, puis un noyau d'hélium ($q=2e$), partent du repos sous une tension de $250\V$. Donner leurs énergies cinétiques en $\eV$.`],
  [r`$2,0\times10^3\times1,6\times10^{-19}$ ⇒ [[$3,2\times10^{-16}\J$]]`, r`$\dfrac{8,0\times10^{-19}}{1,6\times10^{-19}}$ ⇒ [[$5,0\eV$]]`, r`Proton : [[$250\eV$]] ; noyau d'hélium : $2\times250$ ⇒ [[$500\eV$]]`],
  ["De eV vers J : multiplie par e.", "Énergie en eV = nombre de charges e × tension en volts.", 'ev']);
X('Lire des équipotentielles', 1, r`La figure montre trois équipotentielles entre deux plaques distantes de $4,0\cm$. $V_P=400\V$ et $V_N=0$.`,
  [r`Quels sont les potentiels de $K$, $L$ et $M$ ?`, r`Calculer $U_{KM}$ et $U_{LM}$.`, r`Calculer $E$ à partir de deux équipotentielles voisines.`],
  [r`[[$V_K=300\V$, $V_L=100\V$, $V_M=100\V$]]`, r`$U_{KM}=300-100$ ⇒ [[$200\V$]] ; $L$ et $M$ sont sur la même équipotentielle ⇒ [[$U_{LM}=0$]]`, r`Elles sont distantes de $1,0\cm$ : $E=\dfrac{100}{1,0\times10^{-2}}$ ⇒ [[$E=1,0\times10^4\Vm$]]`],
  ["Tous les points d'une équipotentielle ont le même potentiel.", "Divise l'écart de potentiel par la distance entre les lignes.", 'equi'], { w: 72, fig: F.cd({ n: ['P', 'N'], h: 66, eq: [[.25, '300 V'], [.5, '200 V'], [.75, '100 V']], pts: [[.25, .5, 'K'], [.75, .24, 'L'], [.75, .76, 'M']] }) });
X("L'énergie potentielle", 1, r`Une charge $q=-5,0\nC$ est en un point $A$ où $V_A=300\V$. On choisit $E_p=0$ là où $V=0$.`,
  [r`Calculer son énergie potentielle en $A$.`, r`Elle se déplace jusqu'en $B$, où $V_B=100\V$. Calculer $\Delta E_p$.`, r`En déduire le travail de la force électrostatique de $A$ à $B$.`],
  [r`$E_p(A)=q\,V_A=-5,0\times10^{-9}\times300$ ⇒ [[$E_p(A)=-1,5\times10^{-6}\J$]]`, r`$\Delta E_p=q(V_B-V_A)=-5,0\times10^{-9}\times(-200)$ ⇒ [[$\Delta E_p=+1,0\times10^{-6}\J$]]`, r`$W_{A\to B}(\F)=-\Delta E_p$ ⇒ [[$W=-1,0\times10^{-6}\J$]]`],
  ["Garde le signe de la charge.", "Le travail est l'opposé de la variation d'énergie potentielle.", 'ep']);
module.exports = { label: "Série d'application n°1", n: 1, N: 2, theme: 'app', data, ex };
