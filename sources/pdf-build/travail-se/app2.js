const { F, n, r, pi, w, sin, cos, RED, BLUE, GRN, VIO, serie } = require('./h'); const { ex, X } = serie();
const data = r`**Unités à connaître.** $1\kJ=10^3\J$ ; $1\MJ=10^6\J$ ; $1\kW=10^3\W$ ; $1\MW=10^6\W$ ; $1\,\mathrm{W}\cdot\mathrm h=3\,600\J$. On prend $g=10\Nkg$.`;
X('Trouver la grandeur manquante', 1, r`Dans chaque cas, une force constante agit sur un solide en translation rectiligne.`,
  [r`Calculer la grandeur manquante de chaque colonne.`, r`Dans quel cas la force s'oppose-t-elle au mouvement ?`],
  [r`(a) $W=20\times5,0\times\cos0\dg$ ⇒ [[$100\J$]] ; (b) $F=\dfrac{300}{10\times\cos60\dg}$ ⇒ [[$60\N$]] ; (c) $d=\dfrac{-240}{40\times\cos180\dg}$ ⇒ [[$6,0\m$]] ; (d) $\cos\alpha=\dfrac{0}{15\times8,0}=0$ ⇒ [[$\alpha=90\dg$]]`, r`Cas [[(c)]] : $\alpha=180\dg$, la force est de sens contraire au déplacement.`],
  ["Écris W = F·d·cos α et isole l'inconnue.", "Un travail nul avec F ≠ 0 et d ≠ 0 impose cos α = 0.", 'force'],
  { table: [['Cas', '(a)', '(b)', '(c)', '(d)'], ['$F$ (N)', '20', '?', '40', '15'], ['$d$ (m)', '5,0', '10', '?', '8,0'], ['$\\alpha$', '$0^\\circ$', '$60^\\circ$', '$180^\\circ$', '?'], ['$W$ (J)', '?', '300', '$-240$', '0']] });
X('Convertir et comparer', 1, r`On compare quelques appareils et machines.`,
  [r`Convertir en watt : $1,2\kW$ ; $2,5\MW$ ; $90\kJ$ par minute.`, r`Une bouilloire de $2,0\kW$ fonctionne $3,0\mn$. Quelle énergie reçoit-elle, en kJ ?`, r`Pendant combien de temps une lampe de $10\W$ consomme-t-elle la même énergie ?`, r`Exprimer $1\kWh$ en joule.`],
  [r`[[$1\,200\W$]] ; [[$2,5\times10^6\W$]] ; $\dfrac{90\,000}{60}$ ⇒ [[$1\,500\W$]]`, r`$W=\P\,\Delta t=2,0\times180$ ⇒ [[$360\kJ$]]`, r`$\Delta t=\dfrac{360\,000}{10}=36\,000\s$ ⇒ [[$10\h$]]`, r`$1\kWh=1\,000\times3\,600$ ⇒ [[$3,6\times10^6\J$]]`],
  ["1 W = 1 J par seconde ; 1 min = 60 s.", "W = P·Δt, donc Δt = {{W|P}} avec des unités cohérentes.", 'puiss'], { cols: 1 });
X('Glisser sans frottement', 1, r`Une caisse de $10\kg$ glisse sans frottement de $A$ à $B$ sur un plan incliné de longueur $AB=4,0\m$. L'angle d'inclinaison est $\alpha=30\dg$.`,
  [r`Calculer la dénivellation $h$ entre $A$ et $B$.`, r`Calculer le travail du poids. Est-il moteur ou résistant ?`, r`Que vaut le travail de la réaction du plan ? Justifier.`],
  [r`$h=AB\sin\alpha=4,0\times0,50$ ⇒ [[$h=2,0\m$]]`, r`$W(\vec P)=mgh=10\times10\times2,0$ ⇒ [[$+200\J$, moteur]]`, r`Sans frottement, $\vec R$ est perpendiculaire au plan, donc au déplacement ⇒ [[$W(\vec R)=0$]]`],
  ["Dans le triangle rectangle : sin α = {{h|AB}}.", "La caisse descend : le travail du poids est positif.", 'pente'],
  { w: 72, fig: F.inc({ sens: -1, al: 30, Lg: 140, fo: [['P', 'P', 34, RED], ['R', 'N', 34, BLUE]] }) });
X('Trois chemins', 1, r`Un objet de masse $400\g$ va de $A$ à $B$ par trois chemins différents. La dénivellation est $h=1,5\m$.`,
  [r`Calculer le travail du poids pour le chemin 1.`, r`Donner, sans calcul, ce travail pour les chemins 2 et 3.`, r`Calculer le travail du poids si l'objet revient ensuite de $B$ à $A$, puis pour l'aller-retour.`],
  [r`$W_{AB}(\vec P)=mgh=0,400\times10\times1,5$ ⇒ [[$6,0\J$]]`, r`[[$6,0\J$]] aussi : ce travail ne dépend que des altitudes de $A$ et de $B$.`, r`Retour : [[$-6,0\J$]] ; aller-retour : [[$0$]]`],
  ["Le travail du poids ne dépend pas du chemin.", "Au retour, départ et arrivée sont échangés : le signe change.", 'poids'], { w: 76, fig: F.chemins() });
X("Le moteur d'une voiture", 2, r`Une voiture roule à la vitesse constante de $90\kmh$ sur une route horizontale. La force motrice, parallèle au déplacement, développe une puissance de $30\kW$.`,
  [r`Convertir la vitesse en $\ms$.`, r`Calculer la valeur de la force motrice.`, r`Calculer son travail sur un trajet de $10\km$.`, r`Quelle est la valeur des forces résistantes ? Justifier.`],
  [r`$v=\dfrac{90}{3,6}$ ⇒ [[$v=25\ms$]]`, r`$F=\dfrac{\P}{v}=\dfrac{30\,000}{25}$ ⇒ [[$F=1,2\times10^3\N$]]`, r`$W=F\,d=1\,200\times10\,000$ ⇒ [[$W=1,2\times10^7\J=12\MJ$]]`, r`Le mouvement est rectiligne et uniforme : les forces se compensent ⇒ [[$f=1,2\times10^3\N$]]`],
  ["Divise par 3,6 pour passer en m·s^{−1}.", "P = F·v lorsque la force est dans le sens du mouvement.", 'puiss'], { cols: 1 });
X('Pousser une porte', 2, r`On ouvre une porte d'un quart de tour en exerçant au point $M$ une force $\vec F$ de valeur $12\N$, qui reste perpendiculaire à la porte. On donne $d=OM=0,80\m$.`,
  [r`Calculer le moment de $\vec F$ par rapport à l'axe des gonds.`, r`Calculer le travail de $\vec F$.`, r`On pousse maintenant à $0,40\m$ de l'axe. Quelle force faut-il pour garder le même moment ? Le travail change-t-il ?`],
  [r`$\Mo=F\,d=12\times0,80$ ⇒ [[$\Mo=9,6\Nm$]]`, r`$W=\Mo\,\Delta\theta=9,6\times\dfrac\pi2$ ⇒ [[$W\approx${n(9.6 * pi / 2)}\J$]]`, r`$F'=\dfrac{9,6}{0,40}$ ⇒ [[$F'=24\N$]] ; même moment et même angle : [[même travail]].`],
  ["M = F·d ; W = M·Δθ avec Δθ en radian.", "Si d est divisée par 2, F doit être multipliée par 2.", 'moment'], { w: 66, fig: F.porte() });
X('Lire un graphe', 2, r`Un solide se déplace en ligne droite sur un sol horizontal. Le graphe donne les travaux de deux forces parallèles au déplacement, en fonction de la distance $d$ parcourue.`,
  [r`Quelle droite correspond à la force motrice ? à la force de frottement ?`, r`Calculer la valeur de chaque force à l'aide de la pente.`, r`Calculer la somme des deux travaux pour $d=10\m$. Le solide est-il en mouvement rectiligne uniforme ?`],
  [r`Droite (1) : travail positif, [[force motrice]] ; droite (2) : travail négatif, [[frottement]].`, r`$F=\dfrac{500}{10}$ ⇒ [[$F=50\N$]] ; $-f=\dfrac{-300}{10}$ ⇒ [[$f=30\N$]]`, r`$500-300$ ⇒ [[$+200\J$]]. La somme n'est pas nulle : les forces ne se compensent pas, [[le mouvement n'est pas uniforme]].`],
  ["Le signe du travail indique le rôle de la force.", "Pour une force parallèle au mouvement, W = ±F·d : la pente vaut ±F.", 'graphe'],
  { w: 74, fig: F.gr({ xmax: 10, ymin: -400, ymax: 600, xt: 2, yt: 200, xlab: 'd (m)', ylab: 'W (J)', se: [{ p: [[0, 0], [10, 500]], l: [6, 390, '(1)'] }, { p: [[0, 0], [10, -300]], c: RED, l: [6, -300, '(2)'] }] }) });
module.exports = { n: 2, theme: 'app', N: 2, label: "Série d'application n°2", data, ex };
