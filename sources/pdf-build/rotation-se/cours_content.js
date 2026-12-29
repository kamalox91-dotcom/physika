const F = require('./figs'), { n } = require('./lib'); const r = String.raw, pi = Math.PI;
const intro = { sit: r`Dans un manège, tous les chevaux font un tour pendant la même durée. Pourtant, les enfants assis au bord disent qu'ils vont « plus vite » que ceux du centre. Sur une montre, les trois aiguilles tournent autour du même axe, mais pas avec le même rythme. Comment décrire précisément le mouvement d'un solide qui tourne ? Il faut **deux vitesses** : une pour le solide entier, une autre pour chacun de ses points.`,
  obj: [r`Reconnaître un mouvement de rotation autour d'un axe fixe.`, r`Repérer un point par $\theta$ ou par $s$, et utiliser $s=r\theta$.`, r`Calculer $\omega$ et utiliser $v=r\omega$.`, r`Exploiter une rotation uniforme : $\theta(t)$, $T$ et $f$.`, r`Étudier une transmission : poulies, chaîne, engrenage.`] };
const sec = [
 { t: "Mouvement de rotation autour d'un axe fixe", b: [
  { sub: 'Solide indéformable' },
  { def: 'Solide indéformable', x: r`La distance entre deux points quelconques du solide ne change pas pendant le mouvement.` },
  { sub: 'Translation ou rotation ?' },
  { fig: F.quatre(), w: 140, cap: 'La porte, la grande roue et l\'aiguille tournent autour d\'un axe fixe ; la cabine est en translation' },
  { def: 'Translation', x: r`Tout segment du solide garde la même direction. À chaque instant, tous les points ont le **même vecteur vitesse**.` },
  { def: "Rotation autour d'un axe fixe", x: r`Les points de l'axe $(\Delta)$ sont immobiles ; tout autre point décrit un **cercle** centré sur l'axe, dans un plan perpendiculaire à $(\Delta)$. Son rayon $r$ est la distance du point à l'axe.` },
  { fig: F.axe(), w: 112, cap: "Les points A et B décrivent des cercles centrés sur l'axe (Δ)" },
  { warn: r`Une nacelle de grande roue décrit un cercle, mais elle reste verticale : elle est en **translation circulaire**. C'est la roue qui est en rotation.` } ] },
 { t: "Repérer un point du solide", b: [
  { p: r`On choisit une origine $M_0$ sur le cercle décrit par $M$ et un **sens positif**. La position de $M$ peut être repérée de deux façons :` },
  { fig: F.repere(), w: 82, cap: "θ : abscisse angulaire ; s : abscisse curviligne" },
  { tab: [['Grandeur', 'Définition', 'Unité'], ['Abscisse angulaire $\\theta$', 'angle orienté $(\\overrightarrow{OM_0},\\overrightarrow{OM})$', 'radian (rad)'], ['Abscisse curviligne $s$', "mesure algébrique de l'arc $M_0M$", 'mètre (m)']] },
  { prop: 'Relation entre $s$ et $\\theta$', x: r`$s=r\theta$, avec $s$ et $r$ en mètre et $\theta$ en **radian**.` },
  { tab: [['Degrés', '30', '45', '60', '90', '180', '360'], ['Radians', '$\\dfrac\\pi6$', '$\\dfrac\\pi4$', '$\\dfrac\\pi3$', '$\\dfrac\\pi2$', '$\\pi$', '$2\\pi$']] },
  { warn: r`Dans $s=r\theta$, l'angle n'est jamais en degré. Conversion : $\theta_{rad}=\theta_{deg}\times\dfrac{\pi}{180}$.` },
  { exr: 'La porte', q: r`Une porte de largeur $0,90\m$ s'ouvre de $60^\circ$. Quelle est la longueur de l'arc décrit par son bord ?`, s: [r`$60^\circ=\dfrac\pi3\rad$ ; $s=r\theta=0,90\times\dfrac\pi3$ ⇒ [[$s\approx${n(.3 * pi)}\m$]]`] } ] },
 { t: 'Vitesse angulaire et vitesse linéaire', b: [
  { sub: 'Vitesse angulaire' },
  { def: 'Vitesse angulaire moyenne', x: r`Entre les dates $t_1$ et $t_2$ : $\omega_m=\dfrac{\theta_2-\theta_1}{t_2-t_1}=\dfrac{\Delta\theta}{\Delta t}$, en $\rads$.` },
  { p: r`La vitesse angulaire **instantanée** $\omega$ est la valeur de ce quotient pour une durée très petite. Sur un enregistrement de positions prises toutes les $\tau$ secondes, on calcule :` },
  { html: `<div class="eq">$\\omega_i\\approx\\dfrac{\\theta_{i+1}-\\theta_{i-1}}{2\\tau}$</div>` },
  { fig: F.enreg(6, 40, 0, { ang: 'Δθ' }), w: 70, cap: "Positions de M à intervalles de temps égaux : ici, les angles sont égaux" },
  { prop: 'Propriété fondamentale', x: r`À chaque instant, **tous les points du solide ont la même vitesse angulaire** : ils tournent du même angle pendant la même durée.` },
  { sub: "Vitesse linéaire d'un point" },
  { p: r`Pendant une durée très petite $\Delta t$, le point $M$ parcourt l'arc $\Delta s=r\,\Delta\theta$. En divisant par $\Delta t$, on obtient $\dfrac{\Delta s}{\Delta t}=r\,\dfrac{\Delta\theta}{\Delta t}$ :` },
  { prop: 'Relation entre $v$ et $\\omega$', x: r`$v=r\omega$, avec $v$ en $\ms$, $r$ en m et $\omega$ en $\rads$. Le vecteur vitesse est **tangent** au cercle, dans le sens du mouvement.` },
  { fig: F.vit(), w: 76, cap: "A est deux fois plus loin de l'axe que B : sa vitesse est deux fois plus grande" },
  { exr: 'Le manège', q: r`Un manège tourne à $\omega=0,60\rads$. Comparer les vitesses de deux enfants assis à $2,0\m$ et à $5,0\m$ de l'axe.`, s: [r`$v_1=2,0\times0,60$ ⇒ [[$v_1=1,2\ms$]] ; $v_2=5,0\times0,60$ ⇒ [[$v_2=3,0\ms$]]`, r`Même vitesse angulaire, mais l'enfant le plus éloigné de l'axe a la plus grande vitesse linéaire.`] } ] },
 { t: 'Mouvement de rotation uniforme', b: [
  { def: 'Rotation uniforme', x: r`La vitesse angulaire $\omega$ est **constante**. Chaque point du solide a un mouvement circulaire uniforme.` },
  { sub: 'Équation horaire' },
  { prop: 'Équation horaire', x: r`$\theta(t)=\omega t+\theta_0$, où $\theta_0$ est l'abscisse angulaire à $t=0$. En multipliant par $r$ : $s(t)=vt+s_0$.` },
  { fig: F.th([{ pts: [[0, 1], [10, 6]], c: '#2563eb' }], { xmax: 10, ymax: 7, xt: 2, yt: 1, mx: .5, my: .25 }), w: 98, cap: 'Droite de pente ω = 0,50 rad·s⁻¹ et d\'ordonnée à l\'origine θ₀ = 1,0 rad' },
  { sub: 'Période et fréquence' },
  { def: 'Période $T$', x: r`Durée d'un tour complet, en seconde. Pour un tour, $\Delta\theta=2\pi$, donc $T=\dfrac{2\pi}\omega$.` },
  { def: 'Fréquence $f$', x: r`Nombre de tours par seconde, en hertz (Hz) : $f=\dfrac1T=\dfrac{\omega}{2\pi}$, donc $\omega=2\pi f$.` },
  { ex: r`**Conversion.** $1\trm=\dfrac{2\pi}{60}\rads=\dfrac{\pi}{30}\rads$. Un moteur à $1\,500\trm$ a une vitesse angulaire $\omega=50\pi\approx157\rads$ et une fréquence de $25\Hz$.` },
  { p: r`**Nombre de tours** effectués pendant $\Delta t$ : $N=\dfrac{\Delta\theta}{2\pi}=f\,\Delta t$.` },
  { exr: "L'aiguille des secondes", q: r`L'aiguille des secondes d'une horloge mesure $12\cm$. Calculer $T$, $\omega$ et la vitesse de son extrémité.`, s: [r`$T=60\s$ ; $\omega=\dfrac{2\pi}{60}$ ⇒ [[$\omega\approx0,105\rads$]] ; $v=0,12\times0,105$ ⇒ [[$v\approx1,26\times10^{-2}\ms$]]`] } ] },
 { t: 'Transmettre un mouvement de rotation', b: [
  { fig: F.courroie(2.6, 1, {}), w: 92, cap: 'Transmission par courroie : la petite poulie tourne le plus vite' },
  { tab: [['Situation', "Ce qui est égal", 'Relation', 'Sens'], ['Deux roues solidaires du même axe', 'la vitesse angulaire', '$\\omega_1=\\omega_2$', 'le même'], ['Courroie ou chaîne sans glissement', 'la vitesse linéaire au bord', '$R_1\\omega_1=R_2\\omega_2$', 'le même'], ['Engrenage ($Z$ : nombre de dents)', 'la vitesse linéaire au contact', '$Z_1\\omega_1=Z_2\\omega_2$', 'contraires']] },
  { fig: F.engr([12, 24]), w: 74, cap: 'Engrenage : B fait un tour quand A en fait deux, en sens contraire' },
  { prop: 'Roulement et enroulement sans glissement', x: r`Une roue de rayon $R$ qui roule sans glisser avance à la vitesse $V=R\omega$ : $2\pi R$ par tour. Une corde qui s'enroule sur un tambour avance aussi à la vitesse $R\omega$.` },
  { exr: 'Le vélo', q: r`Une roue de vélo de rayon $35\cm$ roule sans glisser à $\omega=16\rads$. Calculer la vitesse du vélo et la distance parcourue en $50$ tours.`, s: [r`$V=0,35\times16=5,6\ms$ ⇒ [[$V\approx20\kmh$]] ; $d=50\times2\pi\times0,35$ ⇒ [[$d\approx${n(35 * pi)}\m$]]`] } ] } ];
const bilan = [['repérage', r`$s=r\theta$`], ['vitesse linéaire', r`$v=r\omega$`], ['vitesse angulaire', r`$\omega_m=\dfrac{\Delta\theta}{\Delta t}$`], ['équation horaire', r`$\theta=\omega t+\theta_0$`], ['période', r`$T=\dfrac{2\pi}\omega$`], ['fréquence', r`$f=\dfrac1T=\dfrac\omega{2\pi}$`], ['conversion', r`$1\trm=\dfrac\pi{30}\rads$`], ['courroie', r`$R_1\omega_1=R_2\omega_2$`]];
const meth = [r`Repérer l'axe, choisir l'origine et le sens positif.`, r`Convertir : $\trm$ en $\rads$, cm en m, degrés en radians.`, r`Grandeur du **solide** ($\omega$, $T$, $f$) ou d'un **point** ($s$, $v$) ?`, r`Écrire la relation littérale, isoler l'inconnue, puis calculer.`, r`Vérifier : unité, ordre de grandeur, sens de rotation.`];
const flash = [r`Un solide tourne à $90\trm$. Calculer $f$, $T$ et $\omega$.`, r`Un point à $25\cm$ de l'axe a une vitesse de $2,0\ms$. Calculer $\omega$.`, r`$\theta(t)=3,0\,t+0,20$ : quel angle est parcouru entre $t=0$ et $t=2,0\s$ ?`, r`Deux poulies de rayons $4\cm$ et $12\cm$ sont reliées par une courroie. La petite fait $6$ tours : combien de tours fait la grande ?`];
const flashR = [r`$f=1,5\Hz$ ; $T\approx0,67\s$ ; $\omega=3\pi\approx9,42\rads$`, r`$\omega=8,0\rads$`, r`$\Delta\theta=6,0\rad$`, r`$2$ tours`];
module.exports = { intro, sec, bilan, meth, flash, flashR };
