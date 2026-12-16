const f = require('./figsm'); const r = String.raw;
module.exports = { n: 2,
  data: r`Données : $g=10\,\Nkg$ sur la Terre ; axe $Oz$ vers le haut ; $E_c=\frac12mv^2$ ; $E_{pp}=mgz$ ; pour un solide en rotation autour d'un axe fixe $(\Delta)$ : $E_c=\frac12J_\Delta\omega^2$ et $v=r\omega$ pour un point à la distance $r$ de l'axe. Les frottements sont des forces d'intensité constante, opposées au mouvement ; la réaction d'un support lisse et la tension d'un fil ne travaillent pas ; les frottements de l'air sont négligés sauf indication contraire.`,
  ex: [
  { t: 'Sur la Terre et sur la Lune', s: 2,
    intro: r`Un astronaute lance verticalement vers le haut une pierre de masse $m=0{,}50\,\kg$ avec la vitesse $v_0=12\,\ms$, depuis le sol. On donne l'intensité de la pesanteur sur la Lune : $g_L=1{,}6\,\Nkg$. On compare le même lancer sur la Terre et sur la Lune.`,
    parts: [{ qs: [
      r`Calculer l'altitude maximale atteinte dans chaque cas.`,
      r`Calculer la vitesse de la pierre à $3{,}0\,\m$ d'altitude sur la Terre, puis sur la Lune.`,
      r`À quelle altitude l'énergie cinétique est-elle égale à l'énergie potentielle de pesanteur (référence : le sol), sur la Terre puis sur la Lune ?`,
      r`L'énergie mécanique de la pierre est-elle la même sur la Terre et sur la Lune ? Justifier.`] }] },
  { t: 'Vérifier la conservation avec un pendule', s: 3, fig: f.m2_pendule(), w: 46,
    intro: r`Une bille de masse $m=100\,\gr$ est suspendue à un fil de longueur $\ell=0{,}80\,\m$. On l'écarte de $\theta_0=60^\circ$ et on la lâche sans vitesse. Un dispositif mesure sa vitesse pour plusieurs valeurs de l'angle $\theta$ que fait le fil avec la verticale.`,
    table: [[r`$\theta$ (°)`, '60', '45', '30', '15', '0'], [r`$v$ ($\ms$)`, '0', '1,80', '2,40', '2,71', '2,80']],
    parts: [{ qs: [
      r`Exprimer l'altitude $z$ de la bille en fonction de $\ell$ et $\theta$ (référence : position la plus basse). Calculer $z$ pour chaque valeur de $\theta$.`,
      r`Calculer $E_c$, $E_{pp}$ et $E_m$ pour chaque position et présenter les résultats dans un tableau.`,
      r`L'énergie mécanique se conserve-t-elle exactement ? Calculer l'énergie dissipée entre $\theta=60^\circ$ et $\theta=0^\circ$.`,
      r`Calculer la valeur théorique de la vitesse en $\theta=0^\circ$ si l'énergie mécanique était conservée et la comparer à la valeur mesurée.`] }] },
  { t: 'Graphes énergétiques sur un plan incliné', s: 4, fig: f.m2_graph(), w: 66, cap: "Deux grandeurs énergétiques en fonction de l'abscisse $x$",
    intro: r`Un solide de masse $m=0{,}50\,\kg$ est lancé vers le haut depuis le bas $O$ d'un plan incliné d'un angle $\alpha$ ; $x$ est la distance parcourue sur le plan à partir de $O$. Les courbes $(a)$ et $(b)$ représentent, pour $0\le x\le1{,}6\,\m$, l'énergie cinétique et l'énergie potentielle de pesanteur (référence : $O$) du solide.`,
    parts: [{ qs: [
      r`Associer chaque courbe à la grandeur correspondante en justifiant. En déduire la vitesse initiale $v_0$.`,
      r`Déterminer, à partir de la courbe $(b)$, la valeur de $\sin\alpha$ puis de $\alpha$.`,
      r`Tracer, sur le graphe, l'énergie mécanique $E_m(x)$. Les frottements sont-ils négligeables ? Calculer leur intensité $f$.`,
      r`Le solide redescend. Calculer sa vitesse en repassant par $O$.`] }] },
  { t: 'Skateur dans un demi-cylindre', s: 3, fig: f.m2_demi(), w: 66,
    intro: r`Un skateur de masse $m=50\,\kg$ (assimilé à un point) est abandonné sans vitesse en $A$, au bord d'un demi-cylindre de centre $O$ et de rayon $R=3{,}0\,\m$ ; $O'$ est le point le plus bas. On prend $O'$ comme référence des altitudes.`,
    parts: [{ qs: [
      r`En négligeant les frottements, calculer sa vitesse en $O'$.`,
      r`Il passe en un point $M$ situé à $2{,}4\,\m$ au-dessus de $O'$. Calculer sa vitesse en $M$ et l'angle $\widehat{O'OM}$.`,
      r`On mesure en réalité $7{,}0\,\ms$ en $O'$. Calculer l'énergie dissipée par frottement entre $A$ et $O'$.`,
      r`Quelle altitude atteint-il de l'autre côté, sans nouvelle perte d'énergie après $O'$ ?`] }] },
  { t: 'Marteau-pilon', s: 3, fig: f.m2_marteau(), w: 50,
    intro: r`Un marteau de masse $m=400\,\kg$, guidé verticalement, est lâché sans vitesse d'une hauteur $h=2{,}0\,\m$ au-dessus de la tête d'un pieu. Il s'enfonce ensuite avec le pieu, dont on néglige la masse, de $d=5{,}0\,\mathrm{cm}$ dans le sol. On néglige les frottements dans les guides.`,
    parts: [{ qs: [
      r`Calculer la vitesse du marteau au moment où il atteint le pieu.`,
      r`En appliquant le théorème de l'énergie cinétique entre le départ et l'arrêt du marteau, calculer l'intensité moyenne $F$ de la résistance du sol.`,
      r`Calculer la chaleur dégagée au cours d'un coup. Combien de coups faut-il pour enfoncer le pieu de $3{,}0\,\m$ ?`] }] },
  { t: 'Le halfpipe', s: 5, fig: f.m2_halfpipe(), w: 108, cap: 'Le halfpipe : AB, BC, CD (échelle non respectée)',
    intro: r`Un snowboardeur de masse $m=70\,\kg$ (assimilé à un point) part sans vitesse du point $A$ d'un parcours situé dans un plan vertical : une pente $AB$ rectiligne de longueur $40\,\m$, inclinée de $\alpha=20^\circ$ (frottement $f=40\,\N$) ; un fond plat horizontal $BC=10\,\m$ (frottement $f'=60\,\N$) ; un quart de cercle lisse $CD$ de rayon $R=6{,}0\,\m$, dont $D$ est le bord supérieur. Référence des altitudes : $BC$.`,
    parts: [
      { h: 'Partie A : la pente AB', qs: [
        r`Calculer le travail du poids entre $A$ et $B$ puis l'énergie cinétique en $B$. En déduire $v_B$.`] },
      { h: 'Partie B : le fond plat BC', qs: [
        r`Calculer la chaleur dégagée sur $BC$ et la vitesse $v_C$ en $C$.`] },
      { h: 'Partie C : le quart de cercle CD', qs: [
        r`Calculer l'énergie cinétique puis la vitesse en $D$.`,
        r`En $D$ la vitesse est verticale ; quelle altitude $h'$ le snowboardeur atteint-il au-dessus de $D$ ?`] },
      { h: 'Partie D : le retour', qs: [
        r`Il retombe en $D$, redescend, repasse en $C$ puis traverse $BC$ en sens inverse. Quelle est son énergie cinétique en $B$ ?`,
        r`Jusqu'où remonte-t-il sur $AB$ ?`] }] },
  { t: 'Jouet et rampe', s: 4, fig: f.m2_jouet(), w: 92, cap: 'Le parcours ABCD du jouet',
    intro: r`Un jouet de masse $m=200\,\gr$ (assimilé à un point) est lancé en $A$ avec la vitesse $v_A=5{,}0\,\ms$ sur la piste horizontale $AB=1{,}5\,\m$, puis monte la rampe $BC=1{,}0\,\m$ inclinée de $30^\circ$ ; il quitte la rampe en $C$ et retombe au sol en $D$. Les frottements ont une intensité constante $f=0{,}50\,\N$ sur $AB$ et sur $BC$.`,
    parts: [
      { h: 'Partie A : la piste horizontale AB', qs: [
        r`Calculer l'énergie cinétique en $A$, la chaleur dégagée sur $AB$ puis la vitesse $v_B$.`] },
      { h: 'Partie B : la rampe BC', qs: [
        r`Calculer l'altitude de $C$ et en déduire la vitesse $v_C$ à la sortie de la rampe.`,
        r`Quelle vitesse minimale $v_A$ faut-il pour que le jouet atteigne $C$ ?`] },
      { h: 'Partie C : le vol', txt: r`Le jouet quitte la rampe en $C$ avec la vitesse $v_C$ dirigée à $30^\circ$ au-dessus de l'horizontale. \textbf{On admet que la composante horizontale de la vitesse reste constante en vol.}`, qs: [
        r`Calculer la vitesse au sommet de la trajectoire et l'altitude maximale atteinte au-dessus de $C$.`,
        r`Calculer la vitesse $v_D$ à l'arrivée au sol.`] }] },
  { t: "Seau et tambour d'un puits", s: 4, fig: f.m2_seau(), w: 50,
    intro: r`Un seau de masse $m=5{,}0\,\kg$ est suspendu à une corde enroulée sur un tambour de rayon $r=20\,\mathrm{cm}$ et de moment d'inertie $J_\Delta=0{,}20\,\kg\cdot\m^2$ par rapport à son axe. On lâche le seau sans vitesse, à $h=4{,}0\,\m$ au-dessus de l'eau ; la corde, de masse négligeable, ne glisse pas sur le tambour.`,
    parts: [{ qs: [
      r`Exprimer l'énergie cinétique du système $\{$seau + tambour$\}$ en fonction de $m$, $J_\Delta$, $r$ et $v$.`,
      r`Sans frottement, calculer la vitesse du seau et la vitesse angulaire du tambour quand le seau touche l'eau.`,
      r`En réalité, les frottements sur l'axe sont équivalents à un moment constant de $1{,}0\,\N\cdot\m$ ; le travail de ce moment est $W=M_f\,\Delta\theta$. Calculer l'angle $\Delta\theta$ dont tourne le tambour, puis la vitesse réelle d'arrivée du seau.`] }] },
  { t: 'Saut à ski', s: 5, fig: f.m2_saut(), w: 108, cap: 'Le tremplin ABCD et la réception E (échelle non respectée)',
    intro: r`Un skieur de masse $m=75\,\kg$ (équipement compris) part sans vitesse du point $A$. Le parcours est : la piste d'élan $AB=60\,\m$ inclinée de $35^\circ$ (frottement $f=45\,\N$) ; un arc de cercle $BC$ lisse de rayon $R=40\,\m$, tangent en $B$ à $AB$ et horizontal en $C$ ; le tremplin $CD=8{,}0\,\m$ lisse, incliné de $10^\circ$ vers le haut. Le skieur quitte le tremplin en $D$ et atterrit en $E$, point situé $12\,\m$ plus bas que $D$. Référence des altitudes : $C$.`,
    parts: [
      { h: "Partie A : la piste d'élan", qs: [r`Calculer l'énergie cinétique en $B$ puis $v_B$.`] },
      { h: "Partie B : l'arc de cercle", qs: [
        r`Montrer que la dénivellation entre $B$ et $C$ est $R(1-\cos35^\circ)$ et la calculer.`,
        r`Calculer la vitesse $v_C$.`] },
      { h: 'Partie C : le tremplin', qs: [
        r`Calculer la vitesse $v_D$ à la sortie, en $\kmh$.`] },
      { h: 'Partie D : le vol', txt: r`En $D$ la vitesse est inclinée de $10^\circ$ sur l'horizontale. \textbf{On admet que la composante horizontale de la vitesse reste constante pendant le vol.}`, qs: [
        r`Calculer la vitesse au sommet de la trajectoire et l'altitude maximale atteinte au-dessus de $D$.`,
        r`Calculer la vitesse $v_E$ à la réception.`] }] },
  { t: 'Circuit de la bille : bosses et zone rugueuse', s: 5, fig: f.m2_bille(), w: 112, cap: 'Profil du circuit (échelle non respectée)',
    intro: r`Une bille de masse $m=50\,\gr$ est lâchée sans vitesse en $A$, à $1{,}20\,\m$ au-dessus du point $B$ le plus bas du circuit. Le circuit comporte : une vallée $B$, une bosse $C$ culminant à $0{,}80\,\m$, une portion horizontale $EF=2{,}0\,\m$ où la bille subit une force de frottement $f=0{,}040\,\N$, puis une seconde bosse $G$ culminant à $1{,}10\,\m$. Tout le reste du circuit est lisse. Référence des altitudes : $B$.`,
    parts: [
      { h: 'Partie A : de A à la première bosse', qs: [
        r`Calculer l'énergie mécanique initiale puis la vitesse en $B$.`,
        r`Montrer que la bille franchit la bosse $C$ et calculer sa vitesse en $C$.`] },
      { h: 'Partie B : la zone rugueuse EF et la bosse G', qs: [
        r`Calculer l'énergie dissipée à chaque traversée de $EF$.`,
        r`Après la première traversée, peut-elle franchir $G$ ? Sinon, quelle altitude maximale atteint-elle sur $G$ ?`] },
      { h: 'Partie C : le va-et-vient', qs: [
        r`La bille revient en $E$ après avoir traversé $EF$ deux fois : franchit-elle alors la bosse $C$ ?`,
        r`Calculer la distance totale parcourue sur $EF$ avant l'arrêt de la bille et préciser où elle s'arrête.`] }] },
  { t: 'Tige pesante portant une bille', s: 4, fig: f.m2_tige(), w: 56,
    intro: r`Une tige homogène $OA$ de masse $M=0{,}40\,\kg$ et de longueur $\ell=0{,}60\,\m$ peut tourner dans un plan vertical autour d'un axe horizontal $(\Delta)$ passant par $O$. Une petite bille de masse $m=0{,}10\,\kg$ est fixée en $A$. Le moment d'inertie du système par rapport à $(\Delta)$ est $J_\Delta=\dfrac13M\ell^2+m\ell^2$. On lâche le système sans vitesse, la tige étant horizontale ; les frottements sont négligés.`,
    parts: [{ qs: [
      r`Calculer $J_\Delta$.`,
      r`Exprimer la variation d'énergie potentielle de pesanteur du système entre la position horizontale et la position où la tige fait l'angle $\theta$ sous l'horizontale ; le centre de gravité de la tige est en son milieu.`,
      r`Calculer la vitesse angulaire de la tige et la vitesse de la bille quand la tige est verticale.`,
      r`Calculer la vitesse angulaire pour $\theta=40^\circ$.`] }] },
  { t: "Volant d'inertie pour autobus", s: 4,
    intro: r`Pour récupérer l'énergie de freinage d'un autobus de masse $M=12\,\mathrm{t}$ roulant à $36\,\kmh$, on utilise un volant d'inertie : un cylindre plein de masse $200\,\kg$ et de rayon $0{,}50\,\m$, dont le moment d'inertie est $J_\Delta=\frac12 m R^2$. Avant le freinage, le volant tourne à $100\,\mathrm{rad\cdot s^{-1}}$.`,
    parts: [{ qs: [
      r`Calculer $J_\Delta$ puis l'énergie cinétique initiale du volant.`,
      r`Calculer l'énergie cinétique de l'autobus à $36\,\kmh$.`,
      r`Le système récupère $80\,\%$ de cette énergie dans le volant. Calculer la nouvelle vitesse angulaire, en $\mathrm{rad\cdot s^{-1}}$ puis en $\mathrm{tr\cdot min^{-1}}$.`] }] },
  ] };
