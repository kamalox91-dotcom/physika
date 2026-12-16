const f = require('./figsm'); const r = String.raw;
module.exports = { n: 1,
  data: r`Données : $g=10\,\Nkg$ ; axe $Oz$ vers le haut ; $E_c=\frac12mv^2$ ; $E_{pp}=mgz$ ; pour un solide en rotation autour d'un axe fixe $(\Delta)$ : $E_c=\frac12J_\Delta\omega^2$. Sauf indication contraire, les frottements sont des forces d'intensité constante, opposées au mouvement ; la réaction d'un support lisse et la tension d'un fil ne travaillent pas.`,
  ex: [
  { t: 'Montée sur un plan incliné rugueux', s: 3, fig: f.m1_plan(), w: 62,
    intro: r`Un solide ponctuel de masse $m=1{,}5\,\kg$ est lancé depuis le point $O$, au bas d'un plan incliné d'un angle $\alpha=25^\circ$ par rapport à l'horizontale, avec la vitesse $v_0=8{,}0\,\ms$ suivant la ligne de plus grande pente. Il est soumis à une force de frottement d'intensité $f=3{,}0\,\N$.`,
    parts: [{ qs: [
      r`Calculer l'énergie cinétique initiale du solide.`,
      r`En appliquant le théorème de l'énergie cinétique, calculer la distance $d$ parcourue sur le plan avant l'arrêt momentané du solide.`,
      r`Calculer l'altitude atteinte par le solide à cet instant et en déduire le travail du poids entre $O$ et ce point.`,
      r`Le solide redescend. Calculer sa vitesse en repassant par $O$. Que devient la différence entre $E_c(O)$ au départ et à l'arrivée ?`] }] },
  { t: "Graphes énergétiques d'un skieur", s: 3, fig: f.m1_graph1(), w: 70, cap: 'Énergies du skieur en fonction de la distance $d$ parcourue',
    intro: r`Un skieur de masse $m=75\,\kg$ descend sans vitesse initiale une piste rectiligne de longueur $200\,\m$, inclinée d'un angle $\alpha$. Les trois courbes donnent, en fonction de la distance $d$ parcourue, l'énergie cinétique, l'énergie potentielle de pesanteur (référence : le bas de la piste) et l'énergie mécanique du skieur.`,
    parts: [{ qs: [
      r`Attribuer, en justifiant, chaque courbe à la grandeur correspondante.`,
      r`Déterminer la dénivellation de la piste et en déduire l'angle $\alpha$.`,
      r`Les frottements sont-ils négligeables ? Calculer l'intensité $f$ de la force de frottement.`,
      r`Déterminer graphiquement, puis par le calcul, la vitesse du skieur à $d=100\,\m$ et en bas de la piste.`] }] },
  { t: 'Pendule arrêté par un clou', s: 3, fig: f.m1_pendule(), w: 58,
    intro: r`Une bille de masse $m=50\,\gr$ est fixée à l'extrémité d'un fil inextensible de longueur $\ell=1{,}0\,\m$ attaché en $O$. On écarte le fil de l'angle $\theta_0=45^\circ$ et on lâche la bille sans vitesse. Un clou $C$, situé sur la verticale de $O$ à $0{,}60\,\m$ sous $O$, bloque la partie haute du fil lorsque celui-ci devient vertical.`,
    parts: [{ qs: [
      r`Calculer l'altitude de départ de la bille par rapport à $B$, puis sa vitesse $v_B$ en $B$.`,
      r`La vitesse $v_B$ est-elle modifiée par la présence du clou ? Justifier.`,
      r`Après $B$ la bille décrit un arc de cercle de centre $C$. Calculer l'angle maximal $\theta'$ que fait alors le fil avec la verticale.`,
      r`Jusqu'à quelle distance de $O$ peut-on placer le clou pour que la bille ne dépasse pas l'horizontale passant par $C$ ?`] }] },
  { t: 'Le skatepark', s: 5, fig: f.m1_skatepark(), w: 110, cap: 'Le parcours ABCDE (échelle non respectée)',
    intro: r`Un skateur, assimilé à un point matériel de masse $m=60\,\kg$, part sans vitesse du point $A$ d'un parcours situé dans un plan vertical. Le niveau de la piste horizontale $BC$ est pris comme référence des altitudes. Le parcours comprend : un quart de cercle $AB$ lisse, de centre $O$ et de rayon $R=3{,}0\,\m$ ; une piste horizontale $BC=8{,}0\,\m$ rugueuse (frottement $f=30\,\N$) ; une rampe lisse $CD$ inclinée de $30^\circ$ dont l'extrémité $D$ est à $1{,}8\,\m$ au-dessus de $BC$ ; une plateforme horizontale $E$ rugueuse (frottement $f'=84\,\N$), située à $0{,}5\,\m$ au-dessus de $BC$.`,
    parts: [
      { h: 'Partie A : le quart de cercle AB', qs: [
        r`Pour une position $M$ telle que $\widehat{BOM}=\theta$, exprimer l'altitude $z_M$ puis la vitesse $v_M$ en fonction de $g$, $R$ et $\theta$.`,
        r`Calculer $v_B$, puis la vitesse du skateur pour $\theta=60^\circ$.`] },
      { h: 'Partie B : la piste horizontale BC', qs: [
        r`Calculer le travail de la force de frottement sur $BC$ et en déduire $E_c(C)$ puis $v_C$.`,
        r`Quelle altitude maximale atteindrait le skateur sur une rampe lisse très longue prolongeant $BC$ ?`] },
      { h: 'Partie C : la rampe CD', qs: [
        r`Calculer la longueur $CD$ et le travail du poids entre $C$ et $D$.`,
        r`En déduire la vitesse $v_D$ avec laquelle le skateur quitte la rampe.`] },
      { h: 'Partie D : le saut et la plateforme', txt: r`Le skateur quitte la rampe en $D$ avec la vitesse $v_D$ dirigée à $30^\circ$ au-dessus de l'horizontale. \textbf{On admet que la composante horizontale de la vitesse reste constante pendant le saut} ; les frottements de l'air sont négligés.`, qs: [
        r`Calculer la vitesse $v_S$ au sommet $S$ de la trajectoire, puis l'altitude de $S$.`,
        r`Calculer la vitesse $v_E$ à l'atterrissage en $E$.`,
        r`Sur la plateforme, quelle distance le skateur parcourt-il avant de s'arrêter ?`,
        r`Faire le bilan énergétique global : retrouver la chaleur totale dégagée à partir de $E_m(A)$ et de l'état final.`] }] },
  { t: 'Exploiter un graphe $v^2=f(d)$', s: 4, fig: f.m1_graph5(), w: 66, cap: 'Carré de la vitesse en fonction de la distance parcourue',
    intro: r`Un solide de masse $m=0{,}50\,\kg$, lâché sans vitesse initiale, glisse avec frottement le long d'un plan incliné de $30^\circ$. On mesure sa vitesse $v$ après qu'il a parcouru la distance $d$ suivant la ligne de plus grande pente ; on trace $v^2=f(d)$.`,
    parts: [{ qs: [
      r`Établir, par le théorème de l'énergie cinétique, que $v^2=2\left(g\sin\alpha-\dfrac fm\right)d$. Cette expression est-elle compatible avec l'allure du graphe ?`,
      r`Déterminer la pente de la droite et en déduire l'intensité $f$ de la force de frottement.`,
      r`Quelle serait la pente de la droite en l'absence de frottement ?`,
      r`Calculer la vitesse du solide après $3{,}0\,\m$ de descente.`] }] },
  { t: 'Va-et-vient sur une piste', s: 4, fig: f.m1_vaetvient(), w: 70,
    intro: r`Un solide de masse $m=2{,}0\,\kg$ est abandonné sans vitesse en $A$, à $1{,}5\,\m$ au-dessus du plan horizontal $BC$. Les parties $AB$ et $CD$ sont lisses ; sur $BC=2{,}0\,\m$, le solide subit un frottement $f=4{,}0\,\N$.`,
    parts: [{ qs: [
      r`Calculer sa vitesse en $B$, puis en $C$.`,
      r`Quelle altitude maximale atteint-il sur $CD$ ?`,
      r`Le solide redescend, traverse $BC$ puis remonte sur $AB$. À quelle altitude s'arrête-t-il momentanément ?`,
      r`Quelle est la distance totale parcourue sur $BC$ avant l'arrêt définitif ? Où le solide s'arrête-t-il ?`] }] },
  { t: 'Le traceur', s: 4, fig: f.m1_toits(), w: 100, cap: 'Parcours de toit en toit (échelle non respectée)',
    intro: r`Un traceur (pratiquant de parkour), de masse $m=70\,\kg$ avec son équipement, glisse depuis le repos au sommet $A$ d'un toit incliné de $30^\circ$ (frottement $f=90\,\N$, longueur $AB=5{,}0\,\m$), saute en $B$ vers un toit plat situé $3{,}0\,\m$ plus bas, atterrit en $C$ puis amortit sa réception par une roulade sur la distance $CD=6{,}0\,\m$. On néglige les frottements de l'air.`,
    parts: [
      { h: 'Partie A : la glissade', qs: [
        r`Calculer la dénivellation entre $A$ et $B$ puis l'énergie cinétique en $B$. En déduire $v_B$.`] },
      { h: 'Partie B : le saut', qs: [
        r`En appliquant le théorème de l'énergie cinétique entre $B$ et $C$, calculer la vitesse $v_C$ à l'atterrissage.`,
        r`Pour que $v_C$ ne dépasse pas $9{,}0\,\ms$, quelle dénivellation maximale ($B\to C$) faut-il respecter ?`] },
      { h: 'Partie C : la roulade', qs: [
        r`Il s'arrête en $D$. Calculer l'intensité moyenne $f'$ de la force de freinage et la comparer au poids du traceur.`] },
      { h: 'Partie D : bilan', qs: [
        r`Calculer la chaleur totale dégagée de $A$ à $D$. Vérifier qu'elle égale la perte d'énergie potentielle de pesanteur.`] }] },
  { t: 'Le plongeur', s: 3, fig: f.m1_plongeur(), w: 48,
    intro: r`Un plongeur de masse $m=65\,\kg$ s'élance verticalement vers le haut depuis une plateforme située à $10\,\m$ au-dessus de l'eau, avec la vitesse $v_0=3{,}0\,\ms$. On néglige les frottements de l'air. Dans l'eau, il s'arrête à la profondeur $d=3{,}0\,\m$ ; la résultante des forces exercées par l'eau est supposée constante et verticale.`,
    parts: [{ qs: [
      r`Calculer l'altitude maximale atteinte au-dessus de la plateforme.`,
      r`Calculer sa vitesse à l'arrivée à la surface de l'eau puis à $4{,}0\,\m$ au-dessus de celle-ci.`,
      r`Calculer l'intensité de la résultante des forces de l'eau et la comparer au poids du plongeur.`] }] },
  { t: 'Piste à trois zones', s: 5, fig: f.m1_piste3(), w: 62,
    intro: r`Un solide $S$ de masse $m=0{,}20\,\kg$, abandonné sans vitesse en $A$, parcourt la piste $ABCDE$ située dans un plan vertical : $AB$ rectiligne inclinée de $\alpha=35^\circ$, de longueur $5{,}0\,\m$ ; $BC$ arc de cercle lisse de rayon $R_1=2{,}5\,\m$, tangent en $B$ à $AB$ et dont $C$ est le point le plus bas ; $CD=2{,}0\,\m$ horizontal rugueux (frottement $f=0{,}60\,\N$) ; $DE$ quart de cercle lisse de rayon $R_2=1{,}2\,\m$. Les parties $AB$ et $BC$ sont lisses. Référence des altitudes : $CD$.`,
    parts: [
      { h: 'Zone 1 : AB et BC', qs: [
        r`Calculer l'altitude de $B$ puis celle de $A$.`,
        r`Calculer les vitesses $v_B$ et $v_C$.`] },
      { h: 'Zone 2 : CD', qs: [
        r`Calculer l'énergie cinétique du solide en $D$ et la chaleur dégagée sur $CD$.`] },
      { h: 'Zone 3 : DE et au-delà', qs: [
        r`Montrer que le solide atteint $E$ et calculer sa vitesse $v_E$.`,
        r`En $E$ la vitesse est verticale ; le solide s'élève en l'air. Calculer l'altitude maximale atteinte au-dessus de $E$.`,
        r`Il retombe, repasse en $E$, $D$, $C$ puis remonte. Jusqu'à quelle distance de $B$, sur $AB$, remonte-t-il ?`] }] },
  { t: 'Roue de Maxwell', s: 4, fig: f.m1_maxwell(), w: 52,
    intro: r`Une roue de Maxwell, de masse $m=0{,}40\,\kg$, est suspendue par deux fils enroulés sur son axe de rayon $r=5{,}0\,\mathrm{mm}$. Son moment d'inertie par rapport à l'axe de rotation est $J_\Delta=2{,}0\times10^{-3}\,\kg\cdot\m^2$. Abandonnée sans vitesse, elle descend de la hauteur $h=0{,}90\,\m$ ; les fils se déroulent sans glisser : $v=r\omega$.`,
    parts: [{ qs: [
      r`Exprimer l'énergie cinétique de la roue en fonction de $m$, $J_\Delta$, $r$ et $v$.`,
      r`En supposant les frottements négligeables, calculer la vitesse $v$ du centre de la roue et sa vitesse angulaire $\omega$ en bas.`,
      r`Quel pourcentage de l'énergie cinétique correspond à la rotation ? Pourquoi la roue descend-elle lentement ?`,
      r`Après avoir atteint le bas, la roue remonte jusqu'à $0{,}10\,\m$ sous sa position de départ. Calculer l'énergie dissipée au cours de l'aller-retour.`] }] },
  { t: "Parcours d'un skieur : problème type contrôle", s: 5, fig: f.m1_skieur(), w: 120, cap: 'Parcours ABCDE du skieur (échelle non respectée)',
    intro: r`Un skieur de masse $m=60\,\kg$ part sans vitesse du point $A$, situé à $20\,\m$ au-dessus du plan horizontal $BC$. Il descend la piste rectiligne $AB$ de longueur $40\,\m$ (frottement $f=50\,\N$), traverse la partie horizontale $BC=20\,\m$ (frottement $f'=100\,\N$), puis monte sur le tremplin circulaire lisse $CD$, de rayon $R=10\,\m$, et le quitte en $D$ où le rayon fait un angle de $60^\circ$ avec la verticale. Il retombe en $E$ sur une plateforme horizontale située $3{,}0\,\m$ sous $BC$. Référence des altitudes : $BC$.`,
    parts: [
      { h: 'Partie A : la descente AB', qs: [
        r`Calculer l'angle $\alpha$ de la piste $AB$. Calculer $E_c(B)$ et $v_B$.`] },
      { h: 'Partie B : la piste BC', qs: [
        r`Calculer la vitesse $v_C$ en $C$ et la chaleur dégagée de $A$ à $C$.`] },
      { h: 'Partie C : le tremplin CD', qs: [
        r`Montrer que l'altitude de $D$ est $z_D=R(1-\cos60^\circ)$ puis calculer $v_D$.`] },
      { h: 'Partie D : le saut', txt: r`En $D$, la vitesse est tangente au cercle, donc inclinée de $60^\circ$ sur l'horizontale. \textbf{On admet que la composante horizontale de la vitesse reste constante en vol} ; les frottements de l'air sont négligés.`, qs: [
        r`Calculer la vitesse au sommet $S$ de la trajectoire et l'altitude maximale atteinte.`,
        r`Calculer la vitesse $v_E$ à l'arrivée en $E$.`,
        r`Sur la plateforme, un frottement de $350\,\N$ l'arrête. Calculer la distance d'arrêt.`] }] },
  ] };
{ const m = module.exports, mid = m.ex.slice(5, 9); m.ex = [...m.ex.slice(0, 5), ...[3, 1, 0, 2].map(i => mid[i]), ...m.ex.slice(9)]; }
