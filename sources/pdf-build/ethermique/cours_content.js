const F = require('./figs'), { K, n } = require('./lib'); const r = String.raw; const { ce, Lf } = K;
const intro = { sit: r`En plein été, le sable de la plage brûle les pieds alors que la mer reste fraîche : pourtant, le Soleil leur a envoyé la même énergie. Une goutte d'eau à $100\dC$ pique un peu, mais la vapeur à $100\dC$ brûle gravement. Et un seul glaçon rafraîchit mieux qu'un grand volume d'eau froide. Une même grandeur explique ces trois faits : la **chaleur**.`,
  obj: [r`Distinguer température, chaleur et énergie interne ; donner le sens du transfert.`, r`Reconnaître la conduction, la convection et le rayonnement.`, r`Utiliser $Q=mc\,\Delta\theta$ et la capacité thermique d'un corps.`, r`Établir et exploiter une équation calorimétrique.`, r`Traiter les changements d'état avec $Q=mL$.`] };
const tEx = (.2 * 4180 * 20 + 57 * 20 + .15 * 460 * 100) / (.2 * 4180 + 57 + .15 * 460);
const sec = [
 { t: 'Température, chaleur et énergie interne', b: [
  { sub: 'Le sens du transfert thermique' },
  { p: r`On met en contact un corps chaud et un corps froid dans une enceinte isolée. Le corps chaud se refroidit, le corps froid se réchauffe, puis leurs températures deviennent **égales** et ne varient plus.` },
  { fig: F.sens(), w: 104, cap: "Transfert spontané de chaleur, puis équilibre thermique" },
  { def: 'Chaleur', x: r`La chaleur (ou transfert thermique) $Q$ est l'**énergie** transférée d'un corps à un autre sous l'effet d'une différence de température. Elle s'exprime en joule (J).` },
  { prop: 'Équilibre thermique', x: r`La chaleur passe **spontanément du corps chaud vers le corps froid**. Le transfert s'arrête lorsque les deux corps ont la même température.` },
  { warn: r`Un corps ne « contient » pas de la chaleur : il possède une **énergie interne** $U$. La **température** décrit son état (agitation des particules), la **chaleur** est une énergie échangée.` },
  { sub: 'Deux façons de faire varier la température' },
  { p: r`On peut réchauffer ses mains près d'un feu (**chaleur** $Q$) ou en les frottant (**travail** $W$). Dans les deux cas, l'énergie interne augmente. Le premier principe, vu dans la leçon précédente, réunit ces deux transferts :` },
  { prop: 'Premier principe', x: r`$\Delta U=W+Q$, avec $W>0$ et $Q>0$ s'ils sont **reçus** par le système, négatifs s'ils sont **cédés**. Sans travail échangé : $\Delta U=Q$.` },
  { fig: F.puis(), w: 88, cap: "D'où peut venir l'énergie thermique ?" } ] },
 { t: 'Les trois modes de transfert thermique', b: [
  { fig: F.modes(), w: 148, cap: 'Conduction, convection et rayonnement' },
  { tab: [['Mode', "Comment l'énergie se transmet", 'Où ?', 'Exemple'], ['Conduction', 'de proche en proche, sans déplacement de matière', 'surtout dans les solides', "manche d'une cuillère"], ['Convection', 'par le mouvement de la matière', 'liquides et gaz', 'eau dans une casserole'], ['Rayonnement', 'par des ondes électromagnétiques', 'même dans le vide', 'Soleil → Terre']] },
  { p: r`**Conducteurs et isolants.** Les métaux conduisent bien la chaleur. Le bois, le liège, la laine et surtout l'**air immobile** la conduisent mal : ce sont des isolants thermiques.` },
  { ex: r`**La bouteille thermos** limite les trois modes à la fois : le vide entre les parois empêche la conduction et la convection, les parois argentées réfléchissent le rayonnement, le bouchon isolant ferme le haut.` } ] },
 { t: 'Chaleur et variation de température', b: [
  { sub: 'Capacité thermique massique' },
  { p: r`L'expérience montre que la chaleur nécessaire pour chauffer un corps, sans changement d'état, est proportionnelle à sa masse et à l'élévation de température ; elle dépend aussi de la nature du corps.` },
  { prop: 'Chaleur échangée sans changement d’état', x: r`[[$Q=m\,c\,(\theta_f-\theta_i)$]] avec $Q$ en J, $m$ en kg, $\theta$ en °C (ou en K) et $c$ en $\JkgK$.` },
  { def: 'Capacité thermique massique', x: r`$c$ est la chaleur à fournir à $1\kg$ d'un corps pour élever sa température de $1\dC$ (ou de $1\Kk$).` },
  { tab: [['Corps', 'eau', 'glace', 'air', 'aluminium', 'fer', 'cuivre', 'plomb'], ['$c$ $(\\JkgK)$', '4180', '2100', '1000', '900', '460', '390', '130']] },
  { p: r`Si $\theta_f>\theta_i$ : $Q>0$, le corps **reçoit** de la chaleur. Si $\theta_f<\theta_i$ : $Q<0$, il en **cède**.` },
  { warn: r`$\Delta\theta=\Delta T$ : une **variation** de température a la même valeur en °C et en K. On n'ajoute donc pas 273 dans $Q=mc\,\Delta\theta$.` },
  { exr: "Chauffer de l'eau", q: r`Quelle chaleur faut-il fournir à $2,0\L$ d'eau pour passer de $20\dC$ à $75\dC$ ?`, s: [r`$m=2,0\kg$ et $\Delta\theta=75-20=55\dC$.`, r`$Q=mc\,\Delta\theta=2,0\times4180\times55$ ⇒ [[$Q\approx${n(2 * ce * 55)}\J$]]. $Q>0$ : l'eau reçoit bien de la chaleur.`] },
  { sub: "Capacité thermique d'un corps" },
  { def: 'Capacité thermique', x: r`$C=m\,c$, en $\JK$. Pour un système de plusieurs corps à la même température, les capacités **s'ajoutent** : $C=m_1c_1+m_2c_2+\dots$ et $Q=C\,\Delta\theta$.` },
  { ex: r`Une casserole en aluminium de $0,50\kg$ contenant $1,0\kg$ d'eau a la capacité thermique $C=0,50\times900+1,0\times4180=4630\JK$.` } ] },
 { t: 'La calorimétrie', b: [
  { fig: F.calo({ bloc: 'corps étudié' }), w: 84, cap: 'Le calorimètre limite les échanges avec le milieu extérieur' },
  { p: r`Un **calorimètre** est une enceinte isolée thermiquement. Le vase intérieur, l'agitateur et le thermomètre participent aux échanges : on note $C$ (ou $\mu$) leur capacité thermique totale.` },
  { prop: 'Équation calorimétrique', x: r`Dans un système isolé thermiquement, sans travail échangé, la somme algébrique des chaleurs échangées est nulle : [[$Q_1+Q_2+Q_3+\dots=0$]]` },
  { p: r`**Pourquoi ?** Le système est isolé : $\Delta U=0$. Chaque corps vérifie $\Delta U_i=Q_i$, donc $\sum Q_i=0$ : ce que les uns cèdent, les autres le reçoivent.` },
  { sub: 'La méthode des mélanges' },
  { p: r`Un calorimètre $(C)$ contient une masse $m_1$ d'eau, l'ensemble étant à $\theta_1$. On y plonge un corps $(m_2,\ c_2)$ à $\theta_2$. L'équilibre s'établit à $\theta_f$ :` },
  { html: r`<div class="eq">$(m_1c_{eau}+C)(\theta_f-\theta_1)+m_2c_2(\theta_f-\theta_2)=0$</div>` },
  { list: [r`**Température finale** : $\theta_f=\dfrac{(m_1c_{eau}+C)\theta_1+m_2c_2\theta_2}{m_1c_{eau}+C+m_2c_2}$`, r`**Capacité massique d'un corps** : $c_2=\dfrac{(m_1c_{eau}+C)(\theta_f-\theta_1)}{m_2(\theta_2-\theta_f)}$`, r`**Capacité du calorimètre** (on ajoute de l'eau chaude) : $C=m_2c_{eau}\dfrac{\theta_2-\theta_f}{\theta_f-\theta_1}-m_1c_{eau}$`] },
  { exr: 'Du fer dans l’eau', q: r`Un calorimètre ($C=57\JK$) contient $200\g$ d'eau à $20\dC$. On y plonge $150\g$ de fer à $100\dC$. Calculer $\theta_f$.`, s: [r`Eau + calorimètre : $0,200\times4180+57=893\JK$ ; fer : $0,150\times460=69\JK$.`, r`$\theta_f=\dfrac{893\times20+69\times100}{893+69}$ ⇒ [[$\theta_f\approx${n(tEx)}\dC$]]`, r`**Vérification** : $20<\theta_f<100$, et plus proche de $20\dC$, car l'eau a la plus grande capacité thermique.`] } ] },
 { t: "Les changements d'état", b: [
  { fig: F.etats(), w: 124, cap: "Les changements d'état physique" },
  { prop: 'Palier de température', x: r`Sous une pression constante, le changement d'état d'un **corps pur** se fait à **température constante**, bien que le corps échange de la chaleur. Pour l'eau, sous la pression atmosphérique normale : $0\dC$ (fusion) et $100\dC$ (vaporisation).` },
  { p: r`La chaleur reçue pendant le palier ne sert pas à augmenter l'agitation des particules, mais à **rompre les liaisons** entre elles : l'énergie interne augmente, la température reste la même.` },
  { def: 'Chaleur latente massique', x: r`$L$ est la chaleur nécessaire pour changer l'état de $1\kg$ d'un corps pur, à température et pression constantes. Unité : $\Jkg$. [[$Q=\pm\,m\,L$]]` },
  { tab: [['Changement', 'Chaleur échangée', "Pour l'eau"], ['fusion', '$Q=+mL_f$', '$L_f=3,35\\times10^5\\Jkg$'], ['solidification', '$Q=-mL_f$', 'même valeur, signe opposé'], ['vaporisation', '$Q=+mL_v$', '$L_v=2,26\\times10^6\\Jkg$'], ['liquéfaction', '$Q=-mL_v$', 'même valeur, signe opposé']] },
  { sub: 'La courbe de chauffage' },
  { fig: F.chauf(), w: 104, cap: "Température de l'eau en fonction de la chaleur reçue (allure)" },
  { p: r`Parties inclinées : $Q=mc\,\Delta\theta$, un seul état. Paliers : $Q=mL$, **deux états** coexistent. La chaleur totale est la **somme** des chaleurs de chaque étape.` },
  { exr: 'De la glace à l’eau tiède', q: r`Calculer la chaleur nécessaire pour transformer $100\g$ de glace à $-10\dC$ en eau à $30\dC$.`, s: [r`Glace, de $-10$ à $0\dC$ : $Q_1=0,100\times2100\times10=2100\J$`, r`Fusion à $0\dC$ : $Q_2=0,100\times3,35\times10^5=33\,500\J$`, r`Eau, de $0$ à $30\dC$ : $Q_3=0,100\times4180\times30=12\,540\J$`, r`$Q=Q_1+Q_2+Q_3$ ⇒ [[$Q\approx4,81\times10^4\J$]]`] },
  { warn: r`**Glace dans l'eau : l'état final n'est pas connu d'avance.** On compare la chaleur que l'eau peut céder jusqu'à $0\dC$ avec celle qu'il faut pour réchauffer puis fondre toute la glace. Si elle ne suffit pas, il reste de la glace et $\theta_f=0\dC$.` },
  { exr: "L'état final", q: r`On mélange $200\g$ d'eau à $20\dC$ et $100\g$ de glace à $0\dC$ dans une enceinte isolée. Quel est l'état final ?`, s: [r`Eau jusqu'à $0\dC$ : $0,200\times4180\times20=16\,720\J$ ; fusion totale : $0,100\times3,35\times10^5=33\,500\J$.`, r`$16\,720<33\,500$ : fusion **partielle** ⇒ [[$\theta_f=0\dC$]] ; masse fondue : $\dfrac{16\,720}{3,35\times10^5}$ ⇒ [[$\approx${n(16720 / Lf * 1e3)}\g$]]`] } ] },
 { t: 'Puissance, rendement et conversions', b: [
  { prop: 'Puissance thermique', x: r`$\P=\dfrac{Q}{\Delta t}$, en watt ($1\W=1\,\mathrm{J\cdot s^{-1}}$). Un appareil électrique de puissance $\P$ consomme $E=\P\,\Delta t$ ; $1\kWh=3,6\times10^6\J$.` }, { def: 'Rendement', x: r`$\eta=\dfrac{Q_{utile}}{E}$ : c'est la part de l'énergie fournie réellement reçue par le corps à chauffer ($\eta\le1$).` },
  { list: [r`**Avec des pertes** de puissance $p$ : $(\P-p)\,\Delta t=mc\,\Delta\theta$ (ou $mL$ pendant un palier).`, r`**Frottements et chocs** : l'énergie mécanique perdue devient de l'énergie thermique, $|\Delta E_m|=mc\,\Delta\theta$ si le corps la reçoit entièrement.`] },
  { exr: 'La bouilloire', q: r`Une bouilloire de $1\,800\W$ porte $1,2\L$ d'eau de $20$ à $100\dC$ en $4\mn\,10\s$. Calculer son rendement.`, s: [r`$Q=1,2\times4180\times80\approx${n(1.2 * ce * 80)}\J$ ; $E=1\,800\times250=4,50\times10^5\J$.`, r`$\eta=\dfrac QE$ ⇒ [[$\eta\approx${Math.round(1.2 * ce * 80 / 4500)}\text{ \%}$]] ; le reste chauffe l'appareil et l'air.`] } ] },
];
const bilan = [[r`Sans changement d'état`, r`$Q=mc(\theta_f-\theta_i)$`], [r`Changement d'état`, r`$Q=\pm mL$`], [r`Système isolé`, r`$\sum Q_i=0$`], [r`Puissance`, r`$Q=\P\,\Delta t$`]];
const meth = [r`Définir le système (tous les corps qui échangent, avec le calorimètre).`, r`Pour chaque corps, noter l'état initial, l'état final et les étapes.`, r`Écrire $Q$ pour chaque étape avec son signe : $mc\,\Delta\theta$ ou $\pm mL$.`, r`Écrire $\sum Q_i=0$, puis isoler l'inconnue **avant** l'application numérique.`, r`Vérifier : unités (kg, J), $\theta_f$ entre les températures extrêmes, état final possible.`];
const flash = [r`Un corps de $0,50\kg$ reçoit $4,5\times10^3\J$ et s'échauffe de $10\dC$. Quelle est sa capacité thermique massique ?`, r`On mélange $100\g$ d'eau à $80\dC$ et $300\g$ d'eau à $20\dC$. Quelle est la température finale ?`, r`Quelle chaleur cède $10\g$ de vapeur à $100\dC$ qui se liquéfie, sans refroidir ?`];
const flashR = [r`$c=900\JkgK$ (aluminium)`, r`$\theta_f=35\dC$`, r`$2,26\times10^4\J$`];
module.exports = { intro, sec, bilan, meth, flash, flashR };
