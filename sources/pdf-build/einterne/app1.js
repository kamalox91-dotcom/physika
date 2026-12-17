const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci, K } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $g=10\,\Nkg$ ; constante des gaz parfaits $R=8{,}31\,\Jmol$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; pression $P=\dfrac FS$ ; pour une pression constante $W=-P\,\Delta V$ ; premier principe $\Delta U=W+Q$.`;
const ex = [];
// 1 Vrai-faux
ex.push({ t: 'Vrai ou faux justifié', s: 1,
  intro: r`Répondre par « vrai » ou « faux » en justifiant.`,
  parts: [{ qs: [
    r`La pression d'un gaz est due aux chocs de ses molécules sur les parois du récipient.`,
    r`La force pressante exercée par un gaz sur une paroi est parallèle à cette paroi.`,
    r`Une température de $27^\circ\mathrm C$ correspond à $300\,\K$.`,
    r`Un gaz que l'on comprime reçoit de la part du milieu extérieur un travail positif.`,
    r`L'énergie interne d'un système qui ne reçoit ni travail ni transfert thermique varie.`,
    r`Le zéro absolu correspond à $0^\circ\mathrm C$.`] }],
  sol: [
    r`**1.** **Vrai** : la pression macroscopique résulte des chocs incessants des molécules sur la paroi.`,
    r`**2.** **Faux** : la force pressante est **perpendiculaire** à la paroi.`,
    r`**3.** **Vrai** : $T=27+273=$ [[$300\,\K$]]`,
    r`**4.** **Vrai** : en compression $\Delta V<0$ donc $W=-P\Delta V>0$ : le gaz reçoit du travail.`,
    r`**5.** **Faux** : $W=Q=0$ donc $\Delta U=W+Q=0$ : l'énergie interne est constante.`,
    r`**6.** **Faux** : le zéro absolu vaut $T=0\,\K$, soit $\theta=-273^\circ\mathrm C$.`],
  aide: ["Vrai ou faux justifié", "Chocs sur les parois → pression ; la force pressante est ⟂ à la paroi ; T = θ + 273.", "Compression : ΔV < 0 donc W > 0 ; ΔU = W + Q ; zéro absolu : 0 K = −273 °C.", 'pression'] });
// 2 conversions et pression
{ const F1 = 300, S = 60e-4, P = F1 / S;
ex.push({ t: 'Conversions et pression', s: 1,
  intro: r`Convertir : (a) $25^\circ\mathrm C$ en kelvin ; (b) $350\,\K$ en degrés Celsius ; (c) $1{,}5\,\mathrm L$ en $\m^3$ ; (d) $2{,}5\,\mathrm{bar}$ en pascal. Puis une force pressante d'intensité $F=300\,\N$ s'exerce perpendiculairement sur une surface $S=60\,\mathrm{cm}^2$.`,
  parts: [{ qs: [r`Réaliser les quatre conversions.`, r`Calculer la pression $P$ en pascal puis en bar.`] }],
  sol: [
    r`**1.** (a) $T=25+273=$ [[$298\,\K$]] ; (b) $\theta=350-273=$ [[$77^\circ\mathrm C$]] ; (c) $1{,}5\,\mathrm L=1{,}5\times10^{-3}\,\m^3$ ; (d) $2{,}5\,\mathrm{bar}=$ [[$2{,}5\times10^{5}\,\Pa$]]`,
    r`**2.** $S=60\times10^{-4}=6{,}0\times10^{-3}\,\m^2$ ; $P=\dfrac FS=\dfrac{300}{6{,}0\times10^{-3}}=$ [[$5{,}0\times10^{4}\,\Pa$]] $=$ [[$0{,}50\,\mathrm{bar}$]]`],
  aide: ["Conversions et pression", "T = θ + 273 ; 1 L = 10⁻³ m³ ; 1 bar = 10⁵ Pa ; 1 cm² = 10⁻⁴ m².", "P = F/S avec S en m² donne P en Pa ; puis divise par 10⁵ pour le bar.", 'pression'] }); }
// 3 gaz parfait
{ const n1 = 0.5, V1 = 12e-3, T1 = 300, P1 = n1 * R * T1 / V1, P2 = 2e5, V2 = 5e-3, T2 = K(27), n2 = P2 * V2 / (R * T2);
ex.push({ t: 'Équation des gaz parfaits', s: 2,
  intro: r`(a) $n=0{,}50\,\mol$ de gaz parfait occupe $V=12{,}0\,\mathrm L$ à $T=300\,\K$. (b) Un gaz parfait est sous $P=2{,}0\,\mathrm{bar}$ dans un volume de $5{,}0\,\mathrm L$ à $27^\circ\mathrm C$.`,
  parts: [{ qs: [r`Calculer la pression du gaz dans le cas (a), en pascal puis en bar.`, r`Calculer la quantité de matière du gaz dans le cas (b).`] }],
  sol: [
    r`**1.** $P=\dfrac{nRT}{V}=\dfrac{0{,}50\times8{,}31\times300}{12{,}0\times10^{-3}}$ $\Rightarrow$ [[$P\approx ${sci(P1,3)}\,\Pa$]] $\approx$ [[$${sig(P1 / 1e5, 3)}\,\mathrm{bar}$]]`,
    r`**2.** $T=27+273=300\,\K$ ; $n=\dfrac{PV}{RT}=\dfrac{2{,}0\times10^5\times5{,}0\times10^{-3}}{8{,}31\times300}$ $\Rightarrow$ [[$n\approx${sig(n2,3)}\,\mol$]]`],
  aide: ["Équation des gaz parfaits", "Convertis d'abord : V en m³, T en kelvin, P en pascal.", "P = nRT/V ; n = PV/(RT) ; attention : 1 bar = 10⁵ Pa.", 'gp'] }); }
// 4 piston travail
{ const P = 1.0e5, S = 25e-4, d = 8e-2, F1 = P * S, W = F1 * d, dV = -S * d;
ex.push({ t: 'Compression dans un cylindre', s: 2, fig: F.piston({ gas: 'gaz', Fx: 'F', d: 'd', S: 'S' }), w: 70, cap: 'Gaz enfermé sous un piston',
  intro: r`Un gaz est enfermé dans un cylindre fermé par un piston de section $S=25\,\mathrm{cm}^2$. Le milieu extérieur exerce sur le piston la pression constante $P=1{,}0\times10^5\,\Pa$. Le piston avance de $d=8{,}0\,\mathrm{cm}$ en comprimant le gaz.`,
  parts: [{ qs: [
    r`Calculer l'intensité de la force pressante $F$ exercée sur le piston.`,
    r`Calculer le travail $W=F\,d$ reçu par le gaz.`,
    r`Calculer la variation de volume $\Delta V$ du gaz et vérifier que $W=-P\,\Delta V$.`] }],
  sol: [
    r`**1.** $F=PS=1{,}0\times10^5\times25\times10^{-4}=$ [[$F=${sig(F1,3)}\,\N$]]`,
    r`**2.** Le déplacement est dans le sens de la force : $W=Fd=${sig(F1,3)}\times8{,}0\times10^{-2}=$ [[$W=${sig(W,3)}\,\J$]] (travail reçu, positif).`,
    r`**3.** $\Delta V=-S\,d=-25\times10^{-4}\times8{,}0\times10^{-2}=$ [[$\Delta V=-2{,}0\times10^{-4}\,\m^3$]] ; $-P\Delta V=-1{,}0\times10^5\times(-2{,}0\times10^{-4})=${sig(W,3)}\,\J$ $=W$ : **relation vérifiée**.`],
  aide: ["Compression dans un cylindre", "F = P·S avec S en m² ; le déplacement est dans le sens de F : W = F·d.", "ΔV = −S·d (volume qui diminue) ; −PΔV = P·S·d = F·d.", 'wpress'] }); }
// 6 premier principe tableau
ex.push({ t: 'Premier principe : compléter un tableau', s: 2,
  intro: r`Compléter le tableau suivant à l'aide du premier principe $\Delta U=W+Q$ (toutes les grandeurs en joule, positives si elles sont reçues par le système).`,
  table: [[r`Cas`, 'a', 'b', 'c', 'd', 'e'], [r`$W$ (J)`, '+40', '−25', '+15', '0', '+12'], [r`$Q$ (J)`, '−10', '+60', '?', '−80', '?'], [r`$\Delta U$ (J)`, '?', '?', '+50', '?', '0']],
  parts: [{ qs: [r`Déterminer les valeurs manquantes dans chaque cas.`, r`Pour chaque cas, préciser si le système reçoit ou cède de l'énergie sous forme de travail et sous forme de transfert thermique.`] }],
  sol: [
    r`**1.** (a) $\Delta U=40-10=$ [[$+30\,\J$]] ; (b) $\Delta U=-25+60=$ [[$+35\,\J$]] ; (c) $Q=\Delta U-W=50-15=$ [[$+35\,\J$]] ; (d) $\Delta U=0-80=$ [[$-80\,\J$]] ; (e) $Q=0-12=$ [[$-12\,\J$]]`,
    r`**2.** Signe $+$ : énergie **reçue**, signe $-$ : énergie **cédée**. (a) reçoit du travail, cède de la chaleur ; (b) cède du travail, reçoit de la chaleur ; (c) reçoit les deux ; (d) ne reçoit pas de travail, cède de la chaleur ; (e) reçoit du travail et cède de la chaleur (transformation sans variation de $U$).`],
  aide: ["Premier principe", "ΔU = W + Q ; signe + = énergie reçue par le système, signe − = cédée.", "Isole l'inconnue : Q = ΔU − W ou W = ΔU − Q.", 'premier'] });
// 7 isobare clapeyron
{ const P = 2.0e5, V1 = 3e-3, V2 = 5e-3, W = -P * (V2 - V1), Q = 700;
ex.push({ t: 'Détente isobare sur un diagramme', s: 2,
  fig: F.clap({ vmax: 6, pmax: 4, vt: 1, pt: 1, curves: [{ pts: [[3, 2], [5, 2]], arrow: true }], shade: [{ pts: [[3, 0], [3, 2], [5, 2], [5, 0]] }], points: [{ n: 'A', v: 3, p: 2 }, { n: 'B', v: 5, p: 2 }] }), w: 76, cap: 'Transformation AB dans le diagramme de Clapeyron',
  intro: r`Un gaz subit la transformation $AB$ représentée dans le diagramme de Clapeyron $P=f(V)$ ci-dessous. Au cours de cette transformation, il reçoit le transfert thermique $Q=+700\,\J$.`,
  parts: [{ qs: [
    r`Lire les valeurs de $P$, $V_A$ et $V_B$. La transformation est-elle une compression ou une détente ?`,
    r`Calculer l'aire sous la courbe et en déduire le travail $W$ reçu par le gaz.`,
    r`Calculer $\Delta U$ entre $A$ et $B$.`] }],
  sol: [
    r`**1.** $P=2{,}0\,\mathrm{bar}=2{,}0\times10^5\,\Pa$ (constante), $V_A=3{,}0\,\mathrm L$, $V_B=5{,}0\,\mathrm L$ : le volume augmente, c'est une **détente isobare**.`,
    r`**2.** Aire $=P(V_B-V_A)=2{,}0\times10^5\times2{,}0\times10^{-3}=400\,\J$ ; en détente le gaz cède du travail : [[$W=-400\,\J$]]`,
    r`**3.** $\Delta U=W+Q=-400+700=$ [[$+300\,\J$]]`],
  aide: ["Détente isobare sur un diagramme", "Lis P (constante) et les volumes en litres ; convertis en m³.", "|W| = aire sous la courbe ; détente → W < 0 ; puis ΔU = W + Q.", 'clap'] }); }
// 8 cuivre
{ const C = 77, W = 1540, dT = W / C;
ex.push({ t: 'Marteler un bloc de cuivre', s: 2, fig: F.marteau(), w: 46,
  intro: r`Un bloc de cuivre de capacité thermique $C=77\,\JK$ est frappé à coups de marteau sur une enclume. Pendant l'opération, le bloc reçoit au total le travail $W=1540\,\J$ et ne cède aucune chaleur au milieu extérieur ($Q=0$). On donne : $\Delta U=C\,\Delta T$.`,
  parts: [{ qs: [
    r`Calculer la variation d'énergie interne $\Delta U$ du bloc.`,
    r`En déduire l'élévation de température $\Delta T$ du bloc, en kelvin puis en degré Celsius.`] }],
  sol: [
    r`**1.** $Q=0$ : $\Delta U=W+Q=$ [[$\Delta U=1540\,\J$]]`,
    r`**2.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{1540}{77}=$ [[$\Delta T=${sig(dT,2)}\,\K$]] ; une variation en kelvin est égale à la variation en degré Celsius : $\Delta\theta=$ [[$${sig(dT,2)}^\circ\mathrm C$]]`],
  aide: ["Marteler un bloc de cuivre", "Q = 0 : tout le travail reçu augmente l'énergie interne.", "ΔT = ΔU / C ; un écart de 1 K vaut un écart de 1 °C.", 'joule'] }); }
module.exports = { n: 1, theme: 'app', label: "Série d'application n°1", title: 'Travail et énergie interne', data: DATA, ex };
