const { F, n, r, e0, sq } = require('../h'); const { SC, T, CH, PT, A } = F; const me = 9.1e-31;
const intro = { sit: r`Dans un canon à électrons, des électrons presque immobiles quittent une plaque négative. Quelques centimètres plus loin, ils sortent par le trou d'une plaque positive à plus de dix mille kilomètres par seconde. D'où vient leur énergie ? Comment la calculer avec la seule tension entre les plaques ?`,
  obj: [r`Calculer le travail de la force électrostatique dans un champ uniforme.`, r`Définir le potentiel et la tension ; utiliser $E=\dfrac Ud$.`, r`Reconnaître les équipotentielles.`, r`Exprimer l'énergie potentielle $E_p=qV+\text{cte}$.`, r`Appliquer la conservation de l'énergie mécanique et utiliser l'électronvolt.`] };
const sec = [
 { t: 'Travail de la force électrostatique', b: [
  { p: r`Une charge $q$ va de $A$ à $B$ dans un champ **uniforme** $\E$. La force $\F=q\cdot\E$ est constante : on applique la définition du travail d'une force constante.` },
  { fig: F.pc({ A: [36, 82, -8, 10], B: [150, 36, 9, 0], H: [150, 82, 9, 11] }, { W: 214, H: 100, seg: [['A', 'B'], ['A', 'H', '', 0, 0, '4 3'], ['B', 'H', '', 0, 0, '4 3']], pre: F.PATH('M36 82C30 30 90 6 150 36', { c: '#7e22ce', w: 1.3 }), ex: CH(36, 82, 1, '', { r: 4.6 }) + F.VC(36, 82, 0, 34, 'F', { c: F.RED, dx: 0, dy: 15 }) }), w: 88, cap: 'Seul le déplacement AH, parallèle au champ, compte dans le travail' },
  { prop: 'Travail dans un champ uniforme', x: r`[[$W_{A\to B}(\F)=q\cdot\E\cdot\vec{AB}$]] $=q\,E\cdot AB\cdot\cos\alpha$, où $\alpha$ est l'angle entre $\E$ et $\vec{AB}$.` },
  { p: r`**Démonstration.** On décompose le déplacement : $\vec{AB}=\vec{AH}+\vec{HB}$, avec $\vec{AH}$ parallèle à $\E$ et $\vec{HB}$ perpendiculaire à $\E$. Alors $\E\cdot\vec{HB}=0$ et $W=q\,\E\cdot\vec{AH}=q\,E\cdot AH$.` },
  { prop: 'Conséquence', x: r`Ce travail **ne dépend pas du chemin suivi**. Il dépend seulement de la charge, du champ, du point de départ et du point d'arrivée. Sur un trajet fermé, il est nul.` },
  { tab: [['Charge', 'Déplacement', 'Travail', 'Effet'], [r`$q>0$`, r`dans le sens de $\E$`, r`$W>0$`, 'moteur'], [r`$q<0$`, r`dans le sens de $\E$`, r`$W<0$`, 'résistant'], ['quelconque', r`perpendiculaire à $\E$`, r`$W=0$`, 'aucun']] },
  { exr: 'Travail sur un trajet incliné', q: r`$q=+3,0\nC$, $E=2,0\times10^4\Vm$, $AB=10\cm$ et $\alpha=60\dg$. Calculer le travail de $A$ à $B$.`, s: [r`$W=q\,E\cdot AB\cdot\cos\alpha=3,0\times10^{-9}\times2,0\times10^4\times0,10\times0,50$ ⇒ [[$W=3,0\times10^{-6}\J$]], moteur.`] } ] },
 { t: 'Potentiel et tension', b: [
  { p: r`Le rapport $\dfrac{W_{A\to B}(\F)}{q}=\E\cdot\vec{AB}$ ne dépend pas de la charge. Il caractérise les points $A$ et $B$ du champ.` },
  { def: 'Tension et potentiel', x: r`À chaque point du champ, on associe un **potentiel** $V$, en volts, tel que [[$U_{AB}=V_A-V_B=\E\cdot\vec{AB}$]]. $U_{AB}$ est la **tension**, ou différence de potentiel, entre $A$ et $B$.` },
  { prop: 'Travail et tension', x: r`[[$W_{A\to B}(\F)=q\,(V_A-V_B)=q\cdot U_{AB}$]] : un volt est un joule par coulomb. Garder le signe de $q$.` },
  { sub: 'Relation entre le champ et la tension' },
  { fig: F.cd({ W: 224, n: ['P', 'N'], h: 66, ax: -1, d: 'd', U: 'U_PN', E: [.5, .28], pts: [[.4, .76, 'M', { dx: 0, dy: -5 }]], lf: [.12, .4, .88] }), w: 92, cap: "L'axe x part de la plaque négative et va vers la plaque positive" },
  { prop: 'Champ entre deux plaques', x: r`Entre deux plaques parallèles distantes de $d$ : [[$E=\dfrac{U_{PN}}{d}$]]. C'est pourquoi $E$ s'exprime en $\Vm$, et $1\Vm=1\NC$.` },
  { p: r`**Démonstration.** De $P$ à $N$, perpendiculairement aux plaques, $\vec{PN}$ a le sens de $\E$ : $U_{PN}=\E\cdot\vec{PN}=E\cdot d$.` },
  { prop: 'Sens du champ', x: r`$\E$ est dirigé vers les **potentiels décroissants**.` },
  { prop: "Potentiel en un point", x: r`Avec $V_N=0$ et l'axe $x$ dirigé de $N$ vers $P$ : [[$V(x)=E\cdot x$]]. Le potentiel est défini à une constante près : il faut choisir une origine. Une tension ne dépend pas de ce choix.` },
  { exr: "Champ et potentiel", q: r`$U_{PN}=900\V$ et $d=6,0\cm$. Calculer $E$ et le potentiel à $2,0\cm$ de $N$, si $V_N=0$.`, s: [r`$E=\dfrac{900}{6,0\times10^{-2}}$ ⇒ [[$E=1,5\times10^4\Vm$]] ; $V=E\,x=1,5\times10^4\times0,020$ ⇒ [[$V=300\V$]]`] } ] },
 { t: 'Les équipotentielles', b: [
  { def: 'Équipotentielle', x: r`Une surface équipotentielle est l'ensemble des points qui ont le **même potentiel**.` },
  { fig: F.cd({ W: 224, n: ['P', 'N'], h: 66, eq: [[.25, '300 V'], [.5, '200 V'], [.75, '100 V']], pts: [[.25, .5, 'A'], [.75, .24, 'B'], [.75, .76, 'C']] }), w: 86, cap: 'Entre deux plaques, les équipotentielles sont des plans parallèles aux plaques' },
  { prop: 'Champ uniforme', x: r`Les équipotentielles sont des plans **perpendiculaires à $\E$**. Pour des potentiels qui varient de la même quantité, elles sont régulièrement espacées.` },
  { p: r`Une charge qui se déplace sur une équipotentielle ne reçoit aucun travail : $W=q(V_B-V_C)=0$.` },
  { exr: 'Lire la figure', q: r`Sur la figure, calculer le travail de la force électrostatique sur un électron qui va de $A$ à $C$.`, s: [r`$W=-e(V_A-V_C)=-1,6\times10^{-19}\times(300-100)$ ⇒ [[$W=-3,2\times10^{-17}\J$]] : travail résistant.`] } ] },
 { t: "L'énergie potentielle électrostatique", b: [
  { p: r`Comme le poids, la force électrostatique d'un champ uniforme a un travail indépendant du chemin suivi. On peut donc définir une énergie potentielle.` },
  { def: 'Énergie potentielle', x: r`L'énergie potentielle d'une charge $q$ en un point de potentiel $V$ est [[$E_p=q\,V+C$]], où $C$ dépend de l'origine choisie. Entre deux plaques, avec $E_p=0$ sur $N$ : $E_p=q\,E\,x$.` },
  { prop: 'Variation', x: r`[[$\Delta E_p=q\,(V_B-V_A)=-W_{A\to B}(\F)$]]. Elle ne dépend pas de l'origine.` },
  { tab: [['', 'Pesanteur', 'Champ électrostatique uniforme'], ['Force', r`$\vec P=m\,\vec g$`, r`$\F=q\,\E$`], ['Énergie potentielle', r`$E_{pp}=m\,g\,z+C$`, r`$E_p=q\,E\,x+C$`], ['Variation', r`$\Delta E_{pp}=-W(\vec P)$`, r`$\Delta E_p=-W(\F)$`]] },
  { warn: r`Laissée libre sans vitesse, une charge va vers les énergies potentielles **décroissantes** : une charge positive va vers les potentiels bas, une charge négative vers les potentiels **élevés**.` },
  { exr: "Énergie potentielle d'un proton", q: r`Un proton est à $x=2,0\cm$ de la plaque $N$, dans un champ $E=1,5\times10^4\Vm$. On choisit $E_p=0$ sur $N$. Calculer $E_p$ en joules puis en électronvolts.`, s: [r`$E_p=e\,E\,x=1,6\times10^{-19}\times1,5\times10^4\times0,020$ ⇒ [[$E_p=4,8\times10^{-17}\J=300\eV$]]`] },
  { exr: "Variation d'énergie", q: r`Un électron passe d'un point à $100\V$ à un point à $250\V$. Calculer $\Delta E_p$.`, s: [r`$\Delta E_p=-e(V_B-V_A)=-1,6\times10^{-19}\times150$ ⇒ [[$\Delta E_p=-2,4\times10^{-17}\J$]] : elle diminue.`] } ] },
 { t: "Conservation de l'énergie", b: [
  { p: r`Une particule est soumise à la seule force électrostatique (poids et frottements négligés). Le théorème de l'énergie cinétique donne : $\Delta E_c=W(\F)=-\Delta E_p$.` },
  { prop: 'Énergie mécanique', x: r`[[$E_m=\dfrac12mv^2+q\,V=\text{constante}$]] : si $E_c$ augmente, $E_p$ diminue de la même quantité.` },
  { fig: F.gs({ xmax: 5, ymax: 500, xt: 1, yt: 100, xlab: 'x (cm)', ylab: 'énergie (eV)', se: [{ p: [[0, 400], [5, 400]], c: '#15803d', l: [4.5, 425, 'Em'] }, { p: [[0, 0], [5, 400]], c: '#2563eb', l: [4.1, 260, 'Ep'] }, { p: [[0, 400], [5, 0]], c: '#c62828', l: [.9, 260, 'Ec'] }] }), w: 86, cap: "Proton lâché sans vitesse sur la plaque positive (x = 5 cm)" },
  { prop: "Particule accélérée depuis le repos", x: r`Sous une tension de valeur $U$ : $\dfrac12mv^2=|q|\,U$ ⇒ [[$v=\sqrt{\dfrac{2\,|q|\,U}{m}}$]]. La distance entre les plaques n'intervient pas.` },
  { def: 'Électronvolt', x: r`Un électronvolt est l'énergie reçue par une charge $e$ sous une tension de $1\V$ : [[$1\eV=1,6\times10^{-19}\J$]]. $1\keV=10^3\eV$ ; $1\MeV=10^6\eV$.` },
  { exr: 'Le canon à électrons', q: r`Des électrons partent du repos sous $U=1,5\,\mathrm{kV}$. Calculer leur énergie cinétique et leur vitesse. $m_e=9,1\times10^{-31}\kg$.`, s: [r`$E_c=e\,U$ ⇒ [[$E_c=1,5\keV=2,4\times10^{-16}\J$]]`, r`$v=\sqrt{\dfrac{2\times2,4\times10^{-16}}{9,1\times10^{-31}}}$ ⇒ [[$v\approx${n(sq(4.8e-16 / me), 2)}\Mms$]]`] },
  { sub: 'Une particule freinée' },
  { fig: F.cd({ W: 214, s: -1, n: ['A', 'B'], h: 60, hole: [1, 0], lf: [.1, .9], par: [[.06, .5, 1, '', 0, 'v_0', { c: F.VIO, L: 34 }], [.86, .5, 1, '', 180, 'F', { L: 26, vx: 4 }]] }), w: 80, cap: 'Un proton lancé vers la plaque positive est freiné' },
  { p: r`Une particule lancée contre la force électrostatique perd de l'énergie cinétique. Elle atteint la plaque seulement si $E_{c0}\ge|q|\,U$. Sinon, elle s'arrête puis repart en sens contraire.` },
  { v1: 1, tab: [['Situation', 'Travail', 'Énergie cinétique', 'Énergie potentielle'], ['Particule accélérée', r`$W>0$`, r`augmente de $|q|\,U$`, r`diminue de $|q|\,U$`], ['Particule freinée', r`$W<0$`, r`diminue de $|q|\,U$`, r`augmente de $|q|\,U$`], ['Déplacement sur une équipotentielle', r`$W=0$`, 'ne change pas', 'ne change pas']] },
  { exr: "Distance d'arrêt", q: r`Un proton d'énergie cinétique $240\eV$ entre par un trou de la plaque $A$. $U_{BA}=400\V$ et $d=5,0\cm$. Où s'arrête-t-il ?`, s: [r`$240\eV<400\eV$ : il n'atteint pas $B$. À l'arrêt, $e\,E\,x=E_{c0}$ ⇒ $x=d\cdot\dfrac{240}{400}$ ⇒ [[$x=3,0\cm$]]`] } ] } ];
const bilan = [['travail', r`$W=q\,\E\cdot\vec{AB}$`], ['travail et tension', r`$W=q\,U_{AB}$`], ['tension', r`$U_{AB}=V_A-V_B$`], ['champ', r`$E=\dfrac{U}{d}$`], ['énergie potentielle', r`$E_p=qV+C$`], ['variation', r`$\Delta E_p=-W$`], ['conservation', r`$E_c+E_p=\text{cte}$`], ['vitesse', r`$v=\sqrt{\dfrac{2|q|U}{m}}$`]];
const meth = [r`Repérer les plaques et le sens de $\E$ : des potentiels élevés vers les potentiels bas.`, r`Trouver le sens de $\F$ avec le signe de $q$ : la particule est-elle accélérée ou freinée ?`, r`Calculer $W=q\,U_{AB}$ en gardant tous les signes.`, r`Appliquer le théorème de l'énergie cinétique ou la conservation de $E_m$.`, r`Travailler en $\eV$, puis convertir en joules avant de calculer la vitesse.`];
const methT = "trouver la vitesse d'une particule chargée";
const flash = [r`Dans quel sens varie le potentiel quand on avance dans le sens de $\E$ ?`, r`Un proton traverse une tension de $300\V$ qui l'accélère. Énergie gagnée ?`, r`On multiplie la tension par $9$. Que devient la vitesse finale d'une particule partie du repos ?`, r`Une charge se déplace sur une équipotentielle. Que vaut le travail ?`];
const flashR = [r`il diminue`, r`$300\eV$`, r`multipliée par $3$`, r`$0$`];
for (const s of sec) s.b = s.b.filter(b => !b.v1 || process.argv[2] !== '2');
module.exports = { intro, sec, bilan, meth, methT, flash, flashR };
