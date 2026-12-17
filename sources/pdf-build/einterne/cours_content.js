const F = require('./ei_figs'); const r = String.raw;
const clapIsob = F.clap({ vmax: 6, pmax: 4, vt: 1, pt: 1, curves: [{ pts: [[3, 2], [5, 2]], arrow: true }], shade: [{ pts: [[3, 0], [3, 2], [5, 2], [5, 0]] }], points: [{ n: 'A', v: 3, p: 2 }, { n: 'B', v: 5, p: 2 }], W: 200, H: 130 });
const clapTrans = F.clap({ vmax: 6, pmax: 5, vt: 1, pt: 1, curves: [{ pts: F.iso(6, 1.5, 5), c: '#2563eb' }, { pts: [[1.5, 0.4], [1.5, 4]], c: '#16a34a', dash: '3 2' }, { pts: [[1.5, 2.2], [5, 2.2]], c: '#f58220', dash: '3 2' }], W: 200, H: 130 });
// sections communes
const sec = {};
sec.gaz = { n: 1, title: 'Description d\'un gaz : température, pression, gaz parfait', blocks: [
  { sub: 'Température et agitation thermique' },
  { p: r`Les molécules d'un gaz sont en mouvement incessant et désordonné : c'est l'**agitation thermique**. Plus elle est intense, plus la **température** du gaz est élevée.` },
  { fig: F.agit(), w: 86, cap: 'Agitation thermique à basse et à haute température' },
  { def: 'Échelle absolue', txt: r`La température absolue $T$ s'exprime en **kelvin** ($\K$) : $T(\K)=\theta(^\circ\mathrm C)+273$. Le zéro absolu, $T=0\,\K$, correspond à $\theta=-273^\circ\mathrm C$ : l'agitation thermique y est minimale. Une variation de $1\,\K$ est égale à une variation de $1\,^\circ\mathrm C$ : $\Delta T=\Delta\theta$.` },
  { sub: 'Pression et force pressante' },
  { fig: F.fpress(), w: 66, cap: 'Chocs des molécules sur une paroi' },
  { def: 'Pression', txt: r`Les chocs des molécules sur une paroi de surface $S$ exercent une **force pressante** $\vec F$ perpendiculaire à la paroi et dirigée vers l'extérieur du gaz. La pression est $P=\dfrac FS$ ($P$ en pascal $\mathrm{Pa}=\N\cdot\m^{-2}$, $F$ en newton, $S$ en $\m^2$).` },
  { p: r`Autres unités : $1\,\mathrm{bar}=10^5\,\Pa$ ; pression atmosphérique normale $\approx1{,}013\times10^5\,\Pa$ ; $1\,\mathrm{cm}^2=10^{-4}\,\m^2$ ; $1\,\mathrm L=10^{-3}\,\m^3$.` },
  { ex: r`Une force pressante de $300\,\N$ s'exerce sur $60\,\mathrm{cm}^2$ : $P=\dfrac{300}{60\times10^{-4}}=5{,}0\times10^4\,\Pa$.` },
  { sub: 'Le modèle du gaz parfait' },
  { prop: 'Équation d\'état', txt: r`Pour un gaz parfait : $PV=nRT$ avec $P$ en $\Pa$, $V$ en $\m^3$, $n$ en $\mol$, $T$ en $\K$ et $R=8{,}31\,\Jmol$.` },
  { list: [r`**Boyle-Mariotte** ($T$ et $n$ constants) : $PV=\text{cte}$ ;`, r`**À volume constant** : $\dfrac PT=\text{cte}$ ;`, r`**À pression constante** : $\dfrac VT=\text{cte}$ ;`, r`**Entre deux états** : $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$ ; **volume molaire** : $V_m=\dfrac{RT}{P}$.`] },
  { ex: r`$n=0{,}50\,\mol$, $V=12\,\mathrm L$, $T=300\,\K$ : $P=\dfrac{nRT}{V}=\dfrac{0{,}50\times8{,}31\times300}{12\times10^{-3}}\approx1{,}04\times10^5\,\Pa$.` },
  { exr: { t: 'pneu qui chauffe', q: r`Un pneu de volume constant contient de l'air à $P_1=2{,}2\,\mathrm{bar}$ et $\theta_1=15^\circ\mathrm C$. Après un trajet, $\theta_2=50^\circ\mathrm C$. Calculer la nouvelle pression $P_2$.`, sol: [r`Le volume et la quantité de matière sont constants : $\dfrac{P_1}{T_1}=\dfrac{P_2}{T_2}$ avec $T_1=288\,\K$ et $T_2=323\,\K$.`, r`$P_2=P_1\dfrac{T_2}{T_1}=2{,}2\times\dfrac{323}{288}\approx2{,}5\,\mathrm{bar}$.`] } },
  { exr: { t: 'loi de Boyle-Mariotte', q: r`Une seringue contient $20\,\mathrm{mL}$ d'air à $1{,}0\,\mathrm{bar}$. On enfonce lentement le piston jusqu'à $8{,}0\,\mathrm{mL}$ (température constante). Calculer la pression finale.`, sol: [r`$T$ et $n$ constants : $P_1V_1=P_2V_2$.`, r`$P_2=P_1\dfrac{V_1}{V_2}=1{,}0\times\dfrac{20}{8{,}0}=2{,}5\,\mathrm{bar}$.`] } }] };
sec.travail = { n: 2, title: 'Travail des forces de pression', blocks: [
  { sub: 'Expression du travail' },
  { fig: F.piston({ gas: 'gaz', Fx: 'F', d: 'd', S: 'S' }), w: 64, cap: 'Gaz comprimé par un piston' },
  { p: r`Un gaz est enfermé sous un piston de section $S$. Le milieu extérieur exerce sur le piston la force $F=P_{ext}S$ et le déplace de $d$ dans le sens de la force : $W=F\,d=P_{ext}\,S\,d$. Or, en compression, $\Delta V=-S\,d$.` },
  { prop: 'Travail des forces de pression', txt: r`À pression extérieure constante : [[$W=-P\,\Delta V$]]. En **compression** ($\Delta V<0$) : $W>0$, le gaz **reçoit** du travail. En **détente** ($\Delta V>0$) : $W<0$, le gaz **cède** du travail. À volume constant : $W=0$. Unité : le joule ; $1\,\mathrm{bar\cdot L}=100\,\J$.` },
  { ex: r`Détente à $P=2{,}0\times10^5\,\Pa$ de $V_A=3{,}0\,\mathrm L$ à $V_B=5{,}0\,\mathrm L$ : $W=-2{,}0\times10^5\times2{,}0\times10^{-3}=-400\,\J$.` },
  { exr: { t: 'compression dans un cylindre', q: r`Un gaz sous un piston de section $S=25\,\mathrm{cm}^2$ est comprimé par la pression extérieure $P=1{,}0\times10^5\,\Pa$ ; le piston avance de $d=8{,}0\,\mathrm{cm}$. Calculer $W$.`, sol: [r`Force pressante : $F=PS=1{,}0\times10^5\times25\times10^{-4}=250\,\N$.`, r`Travail : $W=Fd=250\times8{,}0\times10^{-2}=+20\,\J$ (le gaz reçoit du travail).`, r`Vérification : $\Delta V=-Sd=-2{,}0\times10^{-4}\,\m^3$ et $-P\Delta V=+20\,\J$ ✔.`] } },
  { sub: 'Diagramme de Clapeyron' },
  { fig: clapIsob, w: 66, cap: 'Détente isobare AB : |W| = aire grisée' },
  { def: 'Diagramme de Clapeyron', txt: r`C'est la représentation de la pression $P$ en fonction du volume $V$ du gaz. Pour une transformation $A\to B$, la valeur absolue du travail est égale à l'**aire sous la courbe** : $|W|=\text{aire}$. Le signe est donné par le sens : $W<0$ si $V$ augmente, $W>0$ si $V$ diminue.` },
  { fig: clapTrans, w: 66, cap: 'Isotherme (bleu), isochore (vert), isobare (orange)' },
  { list: [r`**isobare** ($P$ constante) : segment horizontal, $W=-P\Delta V$ ;`, r`**isochore** ($V$ constant) : segment vertical, $W=0$ ;`, r`**isotherme** d'un gaz parfait : hyperbole $PV=\text{cte}$ ;`, r`**cycle** : $|W_{tot}|$ est l'aire intérieure du cycle.`] }] };
sec.u = { n: 3, title: 'Énergie interne', blocks: [
  { def: 'Énergie interne', txt: r`L'**énergie interne** $U$ d'un système est la somme des énergies cinétiques microscopiques (agitation thermique) et des énergies potentielles d'interaction de ses particules. Elle s'exprime en joule.` },
  { prop: 'Propriétés', txt: r`• Pour un **gaz parfait**, $U$ ne dépend que de $T$ : si $T$ est constante, $\Delta U=0$. • Pour une variation de température sans changement d'état : $\Delta U=C\,\Delta T$ où $C$ est la **capacité thermique** du système ($\JK$), donnée par l'énoncé. • $U$ est une **fonction d'état** : $\Delta U$ ne dépend que de l'état initial et de l'état final, pas de la transformation suivie.` },
  { ex: r`Un bloc de cuivre ($C=77\,\JK$) dont la température passe de $20^\circ\mathrm C$ à $40^\circ\mathrm C$ : $\Delta U=77\times20=1{,}5\times10^3\,\J$.` },
  { p: r`**Interprétation microscopique.** Quand on chauffe un système, l'agitation de ses particules augmente : leur énergie cinétique microscopique croît, donc $U$ et $T$ augmentent. Pour un gaz parfait, on néglige les interactions entre molécules : $U$ ne dépend alors que de l'agitation, c'est-à-dire de $T$.` },
  { exr: { t: 'isotherme ou non ?', q: r`Un gaz passe de l'état $(P=4\,\mathrm{bar}\,;\,V=1\,\mathrm L)$ à l'état $(P=1\,\mathrm{bar}\,;\,V=4\,\mathrm L)$. Peut-on affirmer que $\Delta U=0$ ?`, sol: [r`$P_AV_A=4\,\mathrm{bar\cdot L}=P_BV_B$ donc $T_A=T_B$ (gaz parfait, $n$ constant).`, r`$U$ ne dépend que de $T$ : $\Delta U=0$ **même si** la transformation n'est pas isotherme entre-temps ($U$ est une fonction d'état).`] } }] };
sec.premier = { n: 4, title: 'Premier principe de la thermodynamique', blocks: [
  { sub: 'Les deux modes de transfert d\'énergie' },
  { p: r`Un système peut échanger de l'énergie avec l'extérieur de deux façons : le **travail** $W$ (échange ordonné, associé à une force et un déplacement : force pressante sur un piston, frottements) et le **transfert thermique** $Q$ (appelé aussi chaleur : échange désordonné dû à une différence de température). Convention : une énergie **reçue** par le système est comptée **positive**, une énergie **cédée** est négative.` },
  { fig: F.signes(), w: 82, cap: 'Convention de signes' },
  { prop: 'Premier principe', txt: r`Pour un système au repos macroscopique, la variation de son énergie interne entre deux états est [[$\Delta U=W+Q$]]. L'énergie ne se crée pas : elle s'échange ou se transforme.` },
  { sub: 'Transformations particulières' },
  { tab: [['Transformation', 'Condition', 'W', 'Q', '$\\Delta U$'], ['Isochore', '$V$ constant', '$0$', '$\\Delta U$', '$Q$'], ['Isobare', '$P$ constante', '$-P\\Delta V$', '$\\Delta U-W$', '$W+Q$'], ['Isotherme (gaz parfait)', '$T$ constante', '$-Q$', '$-W$', '$0$'], ['Adiabatique', '$Q=0$', '$\\Delta U$', '$0$', '$W$']] },
  { warn: r`Adiabatique ne veut pas dire « sans changement de température » : une compression adiabatique **échauffe** le gaz ($\Delta U=W>0$). C'est l'isotherme qui garde $T$ constante.` },
  { ex: r`Un gaz reçoit $W=+120\,\J$ et $Q=-45\,\J$ : $\Delta U=120-45=+75\,\J$ ; son énergie interne augmente, donc sa température aussi.` },
  { exr: { t: 'chauffage isochore', q: r`Un gaz enfermé dans une enceinte rigide reçoit $Q=120\,\J$. Calculer $W$ et $\Delta U$.`, sol: [r`Volume constant : $\Delta V=0$ donc $W=-P\Delta V=0$.`, r`$\Delta U=W+Q=0+120=+120\,\J$ : toute la chaleur reçue augmente l'énergie interne.`] } },
  { exr: { t: 'compression isotherme', q: r`Un gaz parfait est comprimé lentement à température constante : il reçoit $W=+660\,\J$. Calculer $\Delta U$ et $Q$.`, sol: [r`Gaz parfait à $T$ constante : $\Delta U=0$.`, r`$Q=\Delta U-W=-660\,\J$ : le gaz cède de la chaleur au milieu extérieur.`] } },
  { exr: { t: 'compression adiabatique', q: r`Une pompe calorifugée comprime un gaz de capacité thermique $C=12{,}5\,\JK$ : il reçoit $W=180\,\J$. Calculer $\Delta U$ et l'élévation de température.`, sol: [r`Adiabatique : $Q=0$ donc $\Delta U=W=180\,\J$.`, r`$\Delta T=\dfrac{\Delta U}{C}=\dfrac{180}{12{,}5}\approx14{,}4\,\K$.`] } }] };
sec.conv = { n: 5, title: 'Conversion du travail mécanique en énergie interne', blocks: [
  { p: r`Quand un solide glisse avec frottements, quand un marteau frappe une enclume, ou quand une masse qui tombe entraîne des pales dans l'eau, de l'énergie mécanique **disparaît** : le système {corps + support} s'échauffe, son énergie interne augmente.` },
  { fig: F.joule(), w: 62, cap: 'Expérience de Joule : une masse qui tombe échauffe l\'eau' },
  { prop: 'Bilan énergétique', txt: r`Si le système {solide + support} est isolé : $\Delta E_m+\Delta U=0$, soit $\Delta U=-\Delta E_m=-W(\vec f)>0$. L'énergie mécanique n'est **pas conservée** mais l'énergie **totale** (mécanique + interne) l'est. Dans l'expérience de Joule : $\Delta U=N\,mgh=C\,\Delta T$.` },
  { ex: r`Un palet de $2{,}0\,\kg$ lancé à $3{,}0\,\ms$ s'arrête par frottements : $\Delta U=\dfrac12mv^2=9{,}0\,\J$ ; avec $C=4{,}5\,\JK$ : $\Delta T=\dfrac{9{,}0}{4{,}5}=2{,}0\,\K$.` },
  { exr: { t: 'expérience de Joule', q: r`Une masse $m=10\,\kg$ tombe $N=20$ fois de $h=2{,}0\,\m$ en entraînant des pales dans un calorimètre isolé de capacité thermique $C=2{,}1\times10^3\,\JK$. Calculer l'élévation de température.`, sol: [r`Travail transmis : $W=N\,mgh=20\times10\times10\times2{,}0=4\,000\,\J$.`, r`Calorimètre isolé : $Q=0$ donc $\Delta U=W=4\,000\,\J$.`, r`$\Delta T=\dfrac{\Delta U}{C}=\dfrac{4\,000}{2{,}1\times10^3}\approx1{,}9\,\K$.`] } },
  { p: r`**Rendement de la conversion.** En pratique une partie de l'énergie mécanique est perdue (frottements de l'axe, énergie cinétique résiduelle). On définit $\eta=\dfrac{\Delta U}{W}<1$.` }] };
module.exports = { sec, F };
