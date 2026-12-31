const { F, n, r, serie, e0, sq } = require('../h'); const { ex, X } = serie(); const { SC, T, PT, CH, L, A } = F;
const me = 9.1e-31, data = r`**Données.** $e=1,6\times10^{-19}\Cb$ ; $1\eV=1,6\times10^{-19}\J$ ; masse de l'électron $m_e=9,1\times10^{-31}\kg$. $U_{AB}=V_A-V_B$. Le poids des particules est négligeable.`;
X('Vrai ou faux ?', 1, r`Répondre par vrai ou faux et justifier chaque réponse en une phrase.`,
  [r`Le champ $\E$ est dirigé vers les potentiels croissants.`, r`Le travail de la force électrostatique dépend du chemin suivi.`, r`Le potentiel est le même en tout point d'un plan perpendiculaire à $\E$.`, r`Un électron accéléré par $100\V$ gagne $100\eV$.`],
  [r`[[Faux]] : vers les potentiels décroissants.`, r`[[Faux]] : il dépend seulement du départ et de l'arrivée.`, r`[[Vrai]] : c'est une équipotentielle.`, r`[[Vrai]] : $\Delta E_c=e\times100\V=100\eV$.`],
  ["Dans un condensateur, le champ va de + vers −.", "La force est constante dans un champ uniforme.", 'equi']);
X('Un électron accéléré', 2, r`Un électron part sans vitesse de la plaque $C$ et arrive à la plaque $A$, avec $U_{AC}=200\V$.`,
  [r`Pourquoi l'électron va-t-il vers $A$ ?`, r`Calculer son énergie cinétique en $A$, en $\eV$ et en $\J$.`, r`Calculer sa vitesse en $A$.`],
  [r`$V_A>V_C$ : $\E$ est dirigé de $A$ vers $C$ et la force est [[contraire à $\E$]] car $q<0$.`, r`$\Delta E_c=-e(V_C-V_A)=e\,U_{AC}$ ⇒ [[$E_c=200\eV=3,2\times10^{-17}\J$]]`, r`$v=\sqrt{\dfrac{2E_c}{m_e}}=\sqrt{\dfrac{6,4\times10^{-17}}{9,1\times10^{-31}}}$ ⇒ [[$v\approx${n(sq(6.4e-17 / me), 2)}\Mms$]]`],
  ["Applique le théorème de l'énergie cinétique.", "Dans la formule de la vitesse, l'énergie est en joules.", 'acc'], { w: 60, fig: F.cd({ W: 170, s: -1, l: 0, n: ['C', 'A'], h: 50, par: [[.04, .5, -1, '']] }) });
X('Le potentiel sur un graphe', 1, r`Le graphe donne le potentiel $V$ entre deux plaques en fonction de l'abscisse $x$.`,
  [r`Lire le potentiel pour $x=3,0\cm$.`, r`Calculer le coefficient directeur de la droite, en $\Vm$. Que représente-t-il ?`, r`Dans quel sens est $\E$ : celui de l'axe $x$ ou le sens contraire ?`],
  [r`[[$V=150\V$]]`, r`$\dfrac{250}{5,0\times10^{-2}}$ ⇒ [[$5,0\times10^3\Vm$]] : c'est la [[valeur du champ $E$]].`, r`$V$ augmente avec $x$ et $\E$ va vers les potentiels décroissants ⇒ [[sens contraire à l'axe]]`],
  ["Convertis les centimètres en mètres avant de calculer la pente.", "Le potentiel diminue dans le sens du champ.", 'graph'], { w: 74, fig: F.gs({ xmax: 5, ymax: 250, xt: 1, yt: 50, xlab: 'x (cm)', ylab: 'V (V)', se: [{ p: [[0, 0], [5, 250]] }] }) });
X('Le signe du travail', 1, r`Une charge se déplace de $A$ à $B$, dans un champ dirigé vers la droite. Compléter le tableau avec les signes.`,
  [r`Cas 1 : donner le sens de $\F$, puis les deux signes.`, r`Cas 2 : mêmes questions pour une charge négative.`, r`Cas 3 : mêmes questions quand cette charge va vers la gauche.`],
  [r`$\F$ a le sens du déplacement ⇒ [[$W>0$, $\Delta E_p<0$]]`, r`$\F$ est vers la gauche, contraire au déplacement ⇒ [[$W<0$, $\Delta E_p>0$]]`, r`$\F$ et le déplacement sont vers la gauche ⇒ [[$W>0$, $\Delta E_p<0$]]`],
  ["Trouve d'abord le sens de la force.", "Le travail et la variation d'énergie potentielle sont opposés.", 'ep'], { table: [['Cas', 'Signe de $q$', 'Déplacement', r`Signe de $W(\F)$`, r`Signe de $\Delta E_p$`], ['1', '$+$', 'vers la droite', '…', '…'], ['2', '$-$', 'vers la droite', '…', '…'], ['3', '$-$', 'vers la gauche', '…', '…']] });
X('Un proton freiné', 2, r`Un proton d'énergie cinétique $500\eV$ entre par un trou de la plaque $A$. Entre $A$ et $B$ règne un champ qui le freine.`,
  [r`Quelle plaque a le potentiel le plus élevé ?`, r`On donne $|U_{AB}|=300\V$. Quelle est l'énergie cinétique du proton en $B$, en $\eV$ ?`, r`Quelle tension minimale empêche le proton d'atteindre $B$ ?`],
  [r`$\F$ et $\E$ sont dirigés de $B$ vers $A$ ⇒ [[$V_B>V_A$]]`, r`$\Delta E_c=e\,U_{AB}=-300\eV$ ⇒ [[$E_c(B)=200\eV$]]`, r`Il s'arrête en $B$ si $e|U_{AB}|=500\eV$ ⇒ [[$500\V$]]`],
  ["Une charge positive est freinée quand elle va vers les potentiels élevés.", "Travaille directement en électronvolts.", 'cons'], { w: 60, fig: F.cd({ W: 170, s: 0, l: 0, n: ['A', 'B'], h: 50, hole: [1, 1], par: [[.04, .5, 1, '']] }) });
X('Trois points dans un champ', 1, r`Dans un champ uniforme $E=2,0\times10^4\Vm$, on place $A$, $B$ et $C$ : $AB=3,0\cm$ est parallèle à $\E$ et $BC$ est perpendiculaire à $\E$.`,
  [r`Calculer $U_{AB}$.`, r`Que vaut $U_{BC}$ ?`, r`En déduire $U_{AC}$. Quel point a le potentiel le plus élevé ?`],
  [r`$U_{AB}=E\cdot AB=2,0\times10^4\times0,030$ ⇒ [[$U_{AB}=600\V$]]`, r`$B$ et $C$ sont sur une même équipotentielle ⇒ [[$U_{BC}=0$]]`, r`$U_{AC}=U_{AB}+U_{BC}$ ⇒ [[$U_{AC}=600\V$]] ; [[le point $A$]]`],
  ["Projette le déplacement sur la direction du champ.", "Les équipotentielles sont perpendiculaires au champ.", 'equi'], { w: 62, fig: F.pc({ A: [40, 60, -9, 4], B: [110, 60, 9, 11], C: [110, 14, 9, 11] }, { W: 170, H: 74, seg: [['A', 'B', '3,0 cm', 0, 11], ['B', 'C']] }) });
X('Un bilan en électronvolts', 1, r`Un noyau d'hélium part sans vitesse d'un point $A$, où son énergie potentielle vaut $1200\eV$. Seule la force électrostatique travaille.`,
  [r`Quelle est son énergie mécanique ?`, r`En $B$, son énergie potentielle vaut $400\eV$. Calculer son énergie cinétique.`, r`Sa charge est $2e$. Calculer $U_{AB}$.`],
  [r`$E_m=E_c+E_p=0+1200$ ⇒ [[$E_m=1200\eV$]]`, r`$E_m$ se conserve : $E_c=1200-400$ ⇒ [[$E_c(B)=800\eV$]]`, r`$W=2e\,U_{AB}=800\eV$ ⇒ [[$U_{AB}=400\V$]]`],
  ["La somme des deux énergies reste constante.", "Le travail en eV est le nombre de charges fois la tension.", 'cons']);
module.exports = { label: "Série d'application n°2", n: 2, N: 2, theme: 'app', data, ex };
