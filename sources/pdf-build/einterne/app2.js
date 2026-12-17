const F = require('./ei_figs'), { g, R, sig, dec, sci } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $R=8{,}31\,\Jmol$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $g=10\,\Nkg$ ; premier principe $\Delta U=W+Q$ ; variation de température et énergie interne : $\Delta U=C\,\Delta T$ ($C$ capacité thermique du système, donnée).`;
const ex = [];
// 1 QCM
ex.push({ t: 'QCM : une seule réponse exacte', s: 1,
  intro: r`Choisir la bonne réponse et justifier en une phrase.`,
  parts: [{ qs: [
    r`Lors d'une transformation isochore d'un gaz : (a) $\Delta U=Q$ ; (b) $\Delta U=W$ ; (c) $\Delta U=0$.`,
    r`Lors d'une transformation adiabatique : (a) $W=0$ ; (b) $Q=0$ ; (c) $\Delta U=0$.`,
    r`Pour un gaz parfait, lors d'une transformation isotherme : (a) $\Delta U=0$ ; (b) $W=0$ ; (c) $Q=0$.`,
    r`Un gaz est comprimé à pression constante : son travail reçu est (a) négatif ; (b) nul ; (c) positif.`,
    r`Si la température d'un gaz parfait passe de $300\,\K$ à $600\,\K$ à volume constant, sa pression (a) double ; (b) est divisée par deux ; (c) reste constante.`] }],
  sol: [
    r`**1.** Réponse (a) : le volume est constant donc $W=-P\Delta V=0$ et $\Delta U=Q$.`,
    r`**2.** Réponse (b) : adiabatique signifie « sans transfert thermique » : $Q=0$.`,
    r`**3.** Réponse (a) : pour un gaz parfait $U$ ne dépend que de $T$ ; $T$ constante donc $\Delta U=0$.`,
    r`**4.** Réponse (c) : en compression $\Delta V<0$ donc $W=-P\Delta V>0$.`,
    r`**5.** Réponse (a) : $PV=nRT$ avec $V$ et $n$ constants donc $P$ est proportionnelle à $T$ (en kelvin) : $P$ **double**.`],
  aide: ["QCM : une seule réponse exacte", "Isochore : V constant ; adiabatique : Q = 0 ; isotherme : T constante.", "Revois W = −PΔV et PV = nRT pour la dernière question.", 'transf'] });
// 2 isobare
{ const P = 1.0e5, V1 = 2.0e-3, V2 = 3.0e-3, W = -P * (V2 - V1), Q = 350, U = W + Q;
ex.push({ t: 'Chauffage isobare', s: 2,
  intro: r`Un gaz est enfermé sous un piston mobile qui se déplace sans frottement ; la pression extérieure reste $P=1{,}0\times10^5\,\Pa$. On chauffe le gaz : son volume passe de $V_1=2{,}0\,\mathrm L$ à $V_2=3{,}0\,\mathrm L$ et il reçoit le transfert thermique $Q=350\,\J$.`,
  parts: [{ qs: [
    r`Quelle est la nature de la transformation ? Le gaz reçoit-il ou cède-t-il du travail ?`,
    r`Calculer le travail $W$ des forces de pression.`,
    r`Calculer $\Delta U$. La température du gaz augmente-t-elle ou diminue-t-elle ?`] }],
  sol: [
    r`**1.** La pression est constante : transformation **isobare**. Le volume augmente (détente) donc le gaz **cède** du travail.`,
    r`**2.** $W=-P(V_2-V_1)=-1{,}0\times10^5\times1{,}0\times10^{-3}=$ [[$W=${sig(W, 3)}\,\J$]]`,
    r`**3.** $\Delta U=W+Q=${sig(W, 3)}+350=$ [[$\Delta U=+${sig(U, 3)}\,\J$]] ; $\Delta U>0$ donc l'énergie interne, et la température, **augmentent**.`],
  aide: ["Chauffage isobare", "Isobare : P constante ; W = −P(V₂ − V₁) avec V en m³.", "ΔU = W + Q ; pour un gaz parfait ΔU > 0 signifie que T augmente.", 'wpress'] }); }
// 3 isochore
{ const P1 = 1.5e5, T1 = 300, T2 = 360, P2 = P1 * T2 / T1, Q = 120;
ex.push({ t: 'Bouteille rigide chauffée', s: 2, fig: F.bouteille(), w: 40,
  intro: r`Une bouteille rigide, fermée, contient un gaz parfait sous la pression $P_1=1{,}5\times10^5\,\Pa$ à $\theta_1=27^\circ\mathrm C$. On la chauffe : le gaz reçoit $Q=120\,\J$ et sa température devient $\theta_2=87^\circ\mathrm C$.`,
  parts: [{ qs: [
    r`Justifier que le travail reçu par le gaz est nul.`,
    r`Calculer $\Delta U$.`,
    r`En utilisant $PV=nRT$, calculer la pression finale $P_2$.`] }],
  sol: [
    r`**1.** La bouteille est rigide : $\Delta V=0$ donc $W=-P\Delta V=$ [[$0$]] (transformation **isochore**).`,
    r`**2.** $\Delta U=W+Q=0+120=$ [[$\Delta U=+120\,\J$]]`,
    r`**3.** $T_1=300\,\K$ et $T_2=87+273=360\,\K$. Comme $\dfrac PT=\dfrac{nR}V$ est constant : $P_2=P_1\dfrac{T_2}{T_1}=1{,}5\times10^5\times\dfrac{360}{300}=$ [[$P_2=${sci(P2, 2)}\,\Pa$]]`],
  aide: ["Bouteille rigide chauffée", "Volume constant → ΔV = 0 → W = 0, donc ΔU = Q.", "À n et V constants, P/T est constant (T en kelvin).", 'gp'] }); }
// 4 isotherme
{ const P1 = 1.0e5, V1 = 6e-3, V2 = 2e-3, P2 = P1 * V1 / V2, T = 300, n = P1 * V1 / (R * T);
ex.push({ t: 'Compression isotherme', s: 3, fig: F.piston({ gas: 'gaz', Fx: 'F' }), w: 58,
  intro: r`Une quantité $n$ de gaz parfait à $T=300\,\K$, sous $P_1=1{,}0\times10^5\,\Pa$, occupe $V_1=6{,}0\,\mathrm L$. On le comprime lentement, à température constante, jusqu'à $V_2=2{,}0\,\mathrm L$. Le gaz reçoit au cours de cette compression le travail $W=+660\,\J$.`,
  parts: [{ qs: [
    r`Calculer la quantité de matière $n$ du gaz.`,
    r`Calculer la pression finale $P_2$ à l'aide de la loi de Boyle-Mariotte.`,
    r`Quelle est la variation d'énergie interne $\Delta U$ ? En déduire le transfert thermique $Q$ et son sens.`] }],
  sol: [
    r`**1.** $n=\dfrac{P_1V_1}{RT}=\dfrac{1{,}0\times10^5\times6{,}0\times10^{-3}}{8{,}31\times300}=$ [[$n\approx${sig(n, 2)}\,\mol$]]`,
    r`**2.** $P_1V_1=P_2V_2$ donc $P_2=P_1\dfrac{V_1}{V_2}=1{,}0\times10^5\times\dfrac{6{,}0}{2{,}0}=$ [[$P_2=${sci(P2, 2)}\,\Pa$]]`,
    r`**3.** Gaz parfait à $T$ constante : [[$\Delta U=0$]]. Donc $Q=\Delta U-W=0-660=$ [[$Q=-660\,\J$]] : le gaz **cède** de la chaleur au milieu extérieur.`],
  aide: ["Compression isotherme", "n = PV/(RT) ; Boyle-Mariotte : P₁V₁ = P₂V₂.", "Gaz parfait, T constante → ΔU = 0 donc Q = −W.", 'iso'] }); }
// 5 adiabatique
{ const W = 180, C = 12.5, dT = W / C;
ex.push({ t: 'Compression adiabatique', s: 2,
  intro: r`Un gaz de capacité thermique $C=12{,}5\,\JK$ est comprimé rapidement dans une pompe parfaitement calorifugée. Pendant la compression, il reçoit le travail $W=180\,\J$.`,
  parts: [{ qs: [
    r`Quelle est la valeur de $Q$ ? Justifier.`,
    r`Calculer $\Delta U$.`,
    r`Calculer l'élévation de température $\Delta T$ du gaz, avec $\Delta U=C\,\Delta T$.`] }],
  sol: [
    r`**1.** La pompe est calorifugée (adiabatique) : [[$Q=0$]].`,
    r`**2.** $\Delta U=W+Q=180+0=$ [[$\Delta U=180\,\J$]]`,
    r`**3.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{180}{12{,}5}=$ [[$\Delta T=${sig(dT, 3)}\,\K$]]`],
  aide: ["Compression adiabatique", "Calorifugé → Q = 0 ; donc ΔU = W.", "ΔT = ΔU / C.", 'transf'] }); }
// 7 Joule
{ const m = 10, h = 2.0, N = 20, W = N * m * g * h, C = 2100, dT = W / C;
ex.push({ t: 'Expérience de Joule', s: 3, fig: F.joule(), w: 50,
  intro: r`Dans l'expérience de Joule, une masse $m=10\,\kg$ descend d'une hauteur $h=2{,}0\,\m$ en faisant tourner des pales dans un calorimètre rempli d'eau ; on répète la descente $N=20$ fois. L'ensemble {eau + calorimètre + pales} a la capacité thermique $C=2{,}1\times10^{3}\,\JK$. On suppose les frottements de l'axe négligeables et on admet que tout le travail du poids est transmis au système.`,
  parts: [{ qs: [
    r`Calculer le travail du poids pour une descente, puis pour les $N$ descentes.`,
    r`Calculer $\Delta U$ du système (calorimètre isolé : $Q=0$).`,
    r`En déduire l'élévation de température obtenue.`] }],
  sol: [
    r`**1.** Une descente : $W_1=mgh=10\times10\times2{,}0=200\,\J$ ; pour $N=20$ descentes : [[$W=${sig(W, 3)}\,\J$]]`,
    r`**2.** $\Delta U=W+Q=${sig(W, 3)}+0=$ [[$\Delta U=${sig(W, 3)}\,\J$]]`,
    r`**3.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{${sig(W, 3)}}{2{,}1\times10^3}=$ [[$\Delta T\approx${sig(dT, 2)}\,\K$]]`],
  aide: ["Expérience de Joule", "Travail du poids pour une descente : W = mgh.", "Calorimètre isolé : Q = 0 ; ΔT = ΔU / C.", 'joule'] }); }
module.exports = { n: 2, theme: 'app', label: "Série d'application n°2", title: 'Travail et énergie interne', data: DATA, ex };
