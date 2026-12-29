const { F, n, r, pi, sin, cos, RED, BLUE, GRN, VIO } = require('./h');
const intro = { sit: r`Deux camions identiques montent la même marchandise au même col. Le premier prend une route courte et raide, le second une route longue et douce. Le premier a besoin d'une plus grande force, le second roule plus longtemps. Lequel fournit le plus grand **travail** ? Lequel a besoin du moteur le plus **puissant** ? Pour répondre, on relie la force au déplacement, puis le travail à la durée.`,
  obj: [r`Calculer le travail d'une force constante avec un angle ou avec des coordonnées.`, r`Démontrer et utiliser l'expression du travail du poids.`, r`Calculer le travail d'une force dont la direction change.`, r`Établir le travail d'un moment constant et d'un couple.`, r`Relier puissance, force et vitesse, puis moment et vitesse angulaire.`] };
const sec = [
 { t: "Travail d'une force constante", b: [
  { sub: 'Déplacement rectiligne' },
  { p: r`Une force travaille si son point d'application se déplace et si elle n'est pas perpendiculaire au déplacement. Elle est **constante** si sa direction, son sens et sa valeur ne changent pas.` },
  { def: 'Travail', x: r`$W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}=F\times AB\times\cos\alpha$, avec $\alpha=(\vec F,\overrightarrow{AB})$. Unité : le **joule** (J) ; $1\J=1\Nm$.` },
  { fig: F.hor({ ob: 'caisse', a: 35, fo: [['F', 35, 50, RED], ['P', -90, 30, RED, { dx: 10, dy: -10 }], ['R_N', 90, 34, BLUE, { dx: -4 }], ['f', 180, 28, VIO]], d: 'AB' }), w: 86, cap: "Forces exercées sur une caisse tirée de A à B" },
  { tab: [['$\\alpha$', '$\\cos\\alpha$', 'Travail', 'Exemple'], ['$0\\le\\alpha<90^\\circ$', '$>0$', '$W>0$ : **moteur**', '$\\vec F$'], ['$90^\\circ$', '$0$', '$W=0$', '$\\vec P$ et $\\vec R_N$ sur un sol horizontal'], ['$90^\\circ<\\alpha\\le180^\\circ$', '$<0$', '$W<0$ : **résistant**', '$\\vec f$ : $W=-f\\,AB$']] },
  { prop: 'Avec les coordonnées', x: r`Dans un repère orthonormé : $W_{AB}(\vec F)=F_x\,(x_B-x_A)+F_y\,(y_B-y_A)+F_z\,(z_B-z_A)$.` },
  { exr: 'La force dans un repère', q: r`$\vec F(12\N\,;-5,0\N)$ s'applique de $A(0\,;3,0)$ à $B(4,0\,;1,0)$, en mètres. Calculer son travail et sa nature.`, s: [r`$W=12\times4,0+(-5,0)\times(1,0-3,0)=48+10$ ⇒ [[$W=58\J$]], moteur.`] },
  { sub: 'Déplacement curviligne' },
  { p: r`**Démonstration.** On découpe la trajectoire en petits segments : $W=\vec F\cdot\overrightarrow{AM_1}+\vec F\cdot\overrightarrow{M_1M_2}+\dots+\vec F\cdot\overrightarrow{M_nB}$. Comme $\vec F$ est constante, on la met en facteur, puis on applique la relation de Chasles.` },
  { prop: 'Indépendance du chemin', x: r`Pour une force **constante**, $W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}$, quel que soit le chemin suivi. Sur un trajet fermé, $W=0$.` } ] },
 { t: 'Travail du poids', b: [
  { p: r`Près de la Terre, $\vec P=m\vec g$ est constant. Avec un axe $Oz$ vertical orienté **vers le haut**, $\vec P=-mg\,\vec k$ et $W_{AB}(\vec P)=-mg\,(z_B-z_A)$.` },
  { fig: F.axez(), w: 76, cap: 'AB cos α = AH = z<sub>A</sub> − z<sub>B</sub>' },
  { prop: 'Travail du poids', x: r`$W_{AB}(\vec P)=mg\,(z_A-z_B)$. Il dépend seulement des altitudes de départ et d'arrivée : $+mgh$ en descente, $-mgh$ en montée.` },
  { warn: r`Si l'axe est orienté vers le bas, la relation devient $W=mg\,(z'_B-z'_A)$. La valeur du travail ne change pas.` },
  { tab: [['Situation', 'Dénivellation $h$'], ['Plan incliné de longueur $L$', '$h=L\\sin\\alpha$'], ['Pendule écarté de $\\alpha$, jusqu\'à la verticale', '$h=\\ell\\,(1-\\cos\\alpha)$'], ['Piste circulaire, depuis le rayon horizontal', '$h=R\\sin\\theta$']] },
  { fig: F.gout({ th: 50 }), w: 68, cap: 'Entre A et M, la dénivellation est R sin θ' } ] },
 { t: "Ensemble de forces et force non constante", b: [
  { prop: 'Somme des travaux', x: r`Pour un solide en translation : $\sum W_{AB}(\vec F_i)=\left(\sum\vec F_i\right)\cdot\overrightarrow{AB}$. Si le mouvement est **rectiligne uniforme**, $\sum\vec F_i=\vec0$ et la somme des travaux est nulle.` },
  { warn: r`La réciproque est fausse : une somme nulle entre $A$ et $B$ ne prouve pas que la vitesse est restée constante.` },
  { p: r`**Frottement sur une courbe.** $\vec f$ change de direction. Sur un petit segment $\delta s$, $\delta W=-f\,\delta s$. Si la **valeur** $f$ est constante, on additionne :` },
  { prop: 'Frottement', x: r`$W(\vec f)=-f\,L$, où $L$ est la longueur du chemin réellement parcouru.` },
  { p: r`**Force parallèle au déplacement, de valeur variable.** Sur un petit déplacement $\delta x$, le travail est $F\,\delta x$ : l'aire d'une fine bande. Le travail total est **l'aire sous la courbe** $F(x)$.` },
  { fig: F.gr({ xmax: 6, ymax: 100, xt: 1, yt: 20, mx: .2, my: 4, xlab: 'x (m)', ylab: 'F (N)', se: [{ p: [[0, 80], [2, 80], [6, 20]] }], ex: '' }), w: 74, cap: 'Aire : 80 × 2 + ½ (80 + 20) × 4 = 360 J' },
  { exr: 'La gouttière', q: r`Un palet de $100\g$ glisse sur un quart de cercle de rayon $R=0,80\m$, du rayon horizontal jusqu'au point le plus bas. Le frottement garde la valeur $f=0,20\N$. Calculer les travaux des trois forces.`, s: [r`$W(\vec P)=mgR=1,0\times0,80$ ⇒ [[$+0,80\J$]] ; $W(\vec R_N)=0$ car $\vec R_N$ est perpendiculaire à la vitesse`, r`$L=R\,\dfrac\pi2\approx1,26\m$ ; $W(\vec f)=-0,20\times1,26$ ⇒ [[$\approx-0,25\J$]]`] },
  { exr: 'La rampe', q: r`On hisse à vitesse constante une caisse de $90\kg$ sur une rampe de longueur $L=5,0\m$ et d'angle $\alpha=20\dg$. La force $\vec F$, parallèle à la rampe, vaut $380\N$. Déterminer $f$ ($g=10\Nkg$).`, s: [r`$W(\vec F)+W(\vec P)+W(\vec f)+W(\vec R_N)=0$ : $FL-mgL\sin\alpha-fL=0$`, r`$f=F-mg\sin\alpha=380-900\sin20\dg$ ⇒ [[$f\approx${n(380 - 900 * sin(20))}\N$]]`] } ] },
 { t: "Travail en rotation", b: [
  { p: r`Une force $\vec F$ perpendiculaire à l'axe a pour moment $\Mo_\Delta(\vec F)=\pm F\,d$, où $d$ est la distance entre l'axe et sa droite d'action. Seule la composante tangente au cercle travaille. Pour un petit angle $\delta\theta$, son point d'application parcourt $r\,\delta\theta$ et le travail vaut $F_t\,r\,\delta\theta=\Mo_\Delta(\vec F)\,\delta\theta$.` },
  { prop: 'Moment constant', x: r`$W(\vec F)=\Mo_\Delta(\vec F)\times\Delta\theta$, avec $\Mo$ en $\Nm$ et $\Delta\theta$ en **radian**.` },
  { def: 'Couple', x: r`Ensemble de forces dont la somme est nulle et qui fait tourner le solide. Pour deux forces de valeur $F$ dont les droites d'action sont distantes de $d$ : $\Mo_C=\pm F\,d$. Ce moment **ne dépend pas de l'axe**, s'il reste perpendiculaire au plan des forces.` },
  { p: r`**Démonstration.** Soit $I$ un point de $[AB]$ : $\Mo_I=F\times IA+F\times IB=F\,(IA+IB)=F\times AB=F\,d$. On obtient le même résultat pour tout point $I$ du segment.` },
  { fig: F.croix(), w: 64, cap: 'Même moment F d par rapport à O et à I' },
  { prop: "Travail d'un couple", x: r`$W=\Mo_C\,\Delta\theta$ pour un moment constant. En translation, le travail d'un couple est nul.` },
  { warn: r`Vitesse angulaire constante : la somme des moments est nulle. Si le moment varie avec $\theta$, le travail est l'aire sous la courbe $\Mo(\theta)$.` },
  { exr: 'Le treuil', q: r`Un moteur entraîne un tambour de rayon $r=12\cm$. Une charge de $250\kg$ monte de $9,0\m$ à vitesse constante. Calculer le moment du couple moteur et son travail.`, s: [r`$\Mo=mg\,r=2\,500\times0,12$ ⇒ [[$\Mo=300\Nm$]] ; $\Delta\theta=\dfrac hr=75\rad$`, r`$W=300\times75$ ⇒ [[$W=22,5\kJ$]] $=mgh$`] } ] },
 { t: "Puissance", b: [
  { def: 'Puissance moyenne', x: r`$\P_m=\dfrac{W}{\Delta t}$, en **watt** (W) ; $1\W$ correspond à $1\J$ par seconde.` },
  { def: 'Puissance instantanée', x: r`C'est la limite de $\dfrac{\delta W}{\delta t}$ quand $\delta t$ devient très petit.` },
  { prop: 'Expressions', x: r`Translation : $\delta W=\vec F\cdot\vec v\,\delta t$ ⇒ $\P=\vec F\cdot\vec v=F\,v\cos\alpha$. Rotation : $\delta W=\Mo\,\omega\,\delta t$ ⇒ $\P=\Mo\,\omega$.` },
  { tab: [['', 'Translation', 'Rotation'], ['Action', '$F$ (N)', '$\\mathcal M$ (N·m)'], ['Déplacement', '$AB$ (m)', '$\\Delta\\theta$ (rad)'], ['Vitesse', '$v$ (m·s$^{-1}$)', '$\\omega$ (rad·s$^{-1}$)'], ['Travail', '$F\\,AB\\cos\\alpha$', '$\\mathcal M\\,\\Delta\\theta$'], ['Puissance', '$F\\,v\\cos\\alpha$', '$\\mathcal M\\,\\omega$']] },
  { p: r`**Transmission.** Sans perte, un engrenage ou une courroie conserve la puissance : $\Mo_1\omega_1=\Mo_2\omega_2$. Réduire la vitesse augmente donc le moment. Avec des pertes, le **rendement** est $\eta=\dfrac{\P_u}{\P_r}<1$ (puissance utile sur puissance fournie à l'entrée).` },
  { warn: r`La puissance moyenne n'est pas, en général, la moyenne des puissances au début et à la fin. Pour une vitesse constante, $\P_m$ et $\P$ sont égales si la force est constante.` },
  { fig: F.engr(), w: 58, cap: 'La grande roue tourne moins vite, avec un moment plus grand' },
  { exr: 'La voiture', q: r`Une voiture de $1\,000\kg$ monte une côte de $6,0\,\%$ ($\sin\alpha=0,060$) à $72\kmh$. Les frottements valent $400\N$. Calculer la puissance motrice.`, s: [r`$F=mg\sin\alpha+f=600+400=1\,000\N$ ; $\P=F\,v=1\,000\times20$ ⇒ [[$\P=20\kW$]]`] } ] } ];
const bilan = [['force constante', r`$W=\vec F\cdot\overrightarrow{AB}$`], ['poids, $z$ vers le haut', r`$W=mg(z_A-z_B)$`], ['frottement', r`$W=-f\,L$`], ['uniforme', r`$\sum W=0$`], ['moment constant', r`$W=\Mo\,\Delta\theta$`], ['force variable', 'aire sous la courbe'], ['translation', r`$\P=\vec F\cdot\vec v$`], ['rotation', r`$\P=\Mo\,\omega$`]];
const meth = [r`Préciser le système, le référentiel et le sens positif.`, r`Faire le bilan des forces ; repérer celles qui ne travaillent pas.`, r`La force est-elle constante ? Produit scalaire. Sinon : petits déplacements ou aire.`, r`Écrire la relation littérale, vérifier le signe et l'unité.`, r`Mouvement uniforme : somme des travaux (ou des puissances) nulle.`];
const flash = [r`$\vec F(8,0\N\,;6,0\N)$ et $\overrightarrow{AB}(3,0\m\,;-4,0\m)$. Calculer $W_{AB}(\vec F)$.`, r`Un pendule de $200\g$ et de longueur $50\cm$ est lâché à $60\dg$ de la verticale. Travail du poids jusqu'à la verticale ?`, r`Un frottement de $2,0\N$ agit sur un demi-cercle de rayon $1,0\m$. Calculer son travail.`, r`Un moteur fournit $3,0\kW$ à $300\rads$. Calculer le moment du couple.`];
const flashR = [r`$0$`, r`$0,50\J$`, r`$-2\pi\approx-6,3\J$`, r`$10\Nm$`];
module.exports = { intro, sec, bilan, meth, flash, flashR };
