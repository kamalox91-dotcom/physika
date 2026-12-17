const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $g=10\,\Nkg$ ; $R=8{,}31\,\Jmol$ ; pression atmosphérique $P_0=1{,}0\times10^5\,\Pa$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $\Delta U=W+Q$ ; $W=-P\Delta V$ pour une pression constante ; $\Delta U=C\,\Delta T$.`;
const ex = [];
// 1 piston lesté
{ const m = 2.0, S = 10e-4, P = Patm + m * g / S, d = 5e-2, dV = S * d, W = -P * dV, Q = 20, U = W + Q;
ex.push({ t: 'Piston lesté', s: 2, fig: F.piston({ gas: 'gaz', d: 'd', S: 'S', Text: 'air extérieur' }), w: 66, cap: 'Cylindre vertical : gaz sous un piston de masse $m$',
  intro: r`Un cylindre vertical contient un gaz fermé par un piston de masse $m=2{,}0\,\kg$ et de section $S=10\,\mathrm{cm}^2$, qui glisse sans frottement. L'air extérieur exerce la pression $P_0$. À l'équilibre, le gaz est à la pression $P$. On chauffe le gaz : le piston monte lentement de $d=5{,}0\,\mathrm{cm}$ et le gaz reçoit le transfert thermique $Q=20\,\J$.`,
  parts: [{ h: 'Partie A – Équilibre du piston', qs: [
    r`Faire le bilan des forces sur le piston.`,
    r`Écrire la condition d'équilibre et montrer que $P=P_0+\dfrac{mg}{S}$. Calculer $P$.`] }, { h: 'Partie B – Chauffage', qs: [
    r`La pression reste constante pendant la montée. Calculer $\Delta V$ puis le travail $W$ reçu par le gaz.`,
    r`Calculer $\Delta U$ du gaz et conclure sur l'évolution de sa température.`,
    r`Vérifier que $|W|$ est égal à la somme du travail nécessaire pour soulever le piston et de celui contre la pression atmosphérique.`] }],
  sol: [
    r`@Partie A`,
    r`**1.** Le piston est soumis à : son poids $\vec P_p$ (vertical vers le bas), la force pressante de l'air extérieur $\vec F_0$ (vers le bas) et la force pressante du gaz $\vec F$ (vers le haut).`,
    r`**2.** À l'équilibre : $F=mg+F_0$, soit $PS=mg+P_0S$ donc [[$P=P_0+\dfrac{mg}{S}$]] ; $P=1{,}0\times10^5+\dfrac{2{,}0\times10}{10\times10^{-4}}=$ [[$P=${sci(P, 2)}\,\Pa$]]`,
    r`@Partie B`,
    r`**3.** $\Delta V=S\,d=10\times10^{-4}\times5{,}0\times10^{-2}=$ [[$${sci(dV, 2)}\,\m^3$]] ; $W=-P\Delta V=-${sci(P, 2)}\times${sci(dV, 2)}=$ [[$W=${sig(W, 3)}\,\J$]]`,
    r`**4.** $\Delta U=W+Q=${sig(W, 3)}+20=$ [[$\Delta U=+${sig(U, 3)}\,\J$]] $>0$ : la température du gaz **augmente**.`,
    r`**5.** Poids du piston : $mg\,d=2{,}0\times10\times5{,}0\times10^{-2}=1{,}0\,\J$ ; contre l'atmosphère : $P_0Sd=1{,}0\times10^5\times10^{-3}\times5{,}0\times10^{-2}=5{,}0\,\J$ ; somme $=6{,}0\,\J$ [[$=|W|$]] : **vérifié**.`],
  aide: ["Piston lesté", "Équilibre : la force du gaz équilibre le poids du piston plus la force de l'air extérieur.", "P = P₀ + mg/S ; ΔV = S·d ; W = −P·ΔV ; puis ΔU = W + Q.", 'wpress'] }); }
// 2 cycle rectangulaire
{ const f = (p, v) => 1.5 * p * 1e5 * v * 1e-3;
const UA = f(4, 2), UB = f(4, 6), UC = f(1, 6), UD = f(1, 2);
const WAB = -4e5 * 4e-3, WCD = 1e5 * 4e-3;
ex.push({ t: 'Transformations successives d\'un gaz parfait', s: 3,
  fig: F.clap({ vmax: 8, pmax: 5, vt: 1, pt: 1, curves: [{ pts: [[2, 4], [6, 4], [6, 1], [2, 1], [2, 4]], arrow: false }], shade: [{ pts: [[2, 1], [2, 4], [6, 4], [6, 1]] }], points: [{ n: 'A', v: 2, p: 4, dx: -12, dy: -5 }, { n: 'B', v: 6, p: 4 }, { n: 'C', v: 6, p: 1 }, { n: 'D', v: 2, p: 1, dx: -12, dy: -5 }] }), w: 84, cap: 'Cycle ABCDA dans le diagramme de Clapeyron',
  intro: r`Une quantité de gaz parfait subit la suite de transformations $A\to B\to C\to D\to A$ représentée ci-contre. Pour ce gaz, on donne l'énergie interne $U=\dfrac32\,PV$ (avec $P$ en pascal et $V$ en m$^3$, $U$ en joule).`,
  parts: [{ qs: [
    r`Nommer chacune des quatre transformations (isobare ou isochore).`,
    r`Lire les valeurs de $P$ et de $V$ en $A$, $B$, $C$, $D$, puis calculer $U_A$, $U_B$, $U_C$, $U_D$.`,
    r`Pour chaque transformation, calculer le travail $W$ reçu par le gaz.`,
    r`En déduire pour chaque transformation le transfert thermique $Q$ ; préciser s'il est reçu ou cédé.`,
    r`Calculer le travail total $W_{tot}$ et le transfert thermique total $Q_{tot}$ sur le cycle. Comparer $|W_{tot}|$ à l'aire du rectangle.`] }],
  sol: [
    r`**1.** $AB$ : $P$ constante, **isobare** ; $BC$ : $V$ constant, **isochore** ; $CD$ : **isobare** ; $DA$ : **isochore**.`,
    r`**2.** $A(2{,}0\,\mathrm L ;\,4\,\mathrm{bar})$, $B(6{,}0\,\mathrm L ;\,4\,\mathrm{bar})$, $C(6{,}0\,\mathrm L ;\,1\,\mathrm{bar})$, $D(2{,}0\,\mathrm L ;\,1\,\mathrm{bar})$. $U_A=\tfrac32\times4\times10^5\times2\times10^{-3}=$ [[$${UA}\,\J$]] ; $U_B=$ [[$${UB}\,\J$]] ; $U_C=$ [[$${UC}\,\J$]] ; $U_D=$ [[$${UD}\,\J$]]`.replace(/\$\{(\w+)\}/g, (_, k) => ({ UA, UB, UC, UD })[k]),
    r`**3.** $W_{AB}=-P\Delta V=-4\times10^5\times4\times10^{-3}=$ [[$-1600\,\J$]] ; $W_{BC}=$ [[$0$]] ; $W_{CD}=-1\times10^5\times(-4\times10^{-3})=$ [[$+400\,\J$]] ; $W_{DA}=$ [[$0$]]`,
    r`**4.** $Q=\Delta U-W$ : $Q_{AB}=${UB - UA}+1600=$ [[$+4000\,\J$]] (reçu) ; $Q_{BC}=${UC - UB}-0=$ [[$-2700\,\J$]] (cédé) ; $Q_{CD}=${UD - UC}-400=$ [[$-1000\,\J$]] (cédé) ; $Q_{DA}=${UA - UD}-0=$ [[$+900\,\J$]] (reçu)`.replace(/\{([^}]*)\}/g, (_, e) => e.includes('U') ? eval(e) : '{' + e + '}'),
    r`**5.** $W_{tot}=-1600+0+400+0=$ [[$-1200\,\J$]] ; $Q_{tot}=4000-2700-1000+900=$ [[$+1200\,\J$]] ; sur un cycle $\Delta U=0$ donc $W_{tot}+Q_{tot}=0$ ✔. Aire du rectangle $=(6-2)\times10^{-3}\times(4-1)\times10^5=1200\,\J=|W_{tot}|$ ✔`],
  aide: ["Transformations successives d'un gaz parfait", "AB et CD : P constante ; BC et DA : V constant.", "U = 3/2 PV ; W = −PΔV (nul si V constant) ; Q = ΔU − W.", 'clap'] }); }
// 3 seringue
{ const P1 = 1.0e5, V1 = 20e-6, V2 = 8e-6, P2 = P1 * V1 / V2, S = 2.0e-4, F1 = (P2 - Patm) * S;
ex.push({ t: 'Seringue bouchée', s: 2,
  intro: r`Une seringue de section $S=2{,}0\,\mathrm{cm}^2$ contient $V_1=20\,\mathrm{mL}$ d'air à la pression atmosphérique $P_0$. On bouche l'embout puis on enfonce lentement le piston (la température reste constante) jusqu'à $V_2=8{,}0\,\mathrm{mL}$. On admet que l'air se comporte comme un gaz parfait.`,
  parts: [{ qs: [
    r`Calculer la pression $P_2$ de l'air emprisonné.`,
    r`Le piston est en équilibre : écrire la relation entre $F$ (force exercée par la main), $P_2$, $P_0$ et $S$, puis calculer $F$.`,
    r`Calculer la variation de longueur de la colonne d'air. Quel est l'ordre de grandeur du déplacement du piston ?`,
    r`Quelle est la variation d'énergie interne $\Delta U$ de l'air ? Que peut-on dire de $W$ et $Q$ ?`] }],
  sol: [
    r`**1.** Boyle-Mariotte : $P_1V_1=P_2V_2$ avec $P_1=P_0$ : $P_2=1{,}0\times10^5\times\dfrac{20}{8{,}0}=$ [[$P_2=${sci(P2, 2)}\,\Pa$]]`,
    r`**2.** Sur le piston : force de la main $F$ et force de l'air extérieur $P_0S$ vers l'intérieur, force du gaz $P_2S$ vers l'extérieur : $F+P_0S=P_2S$ donc $F=(P_2-P_0)S=(${sci(P2, 2)}-1{,}0\times10^5)\times2{,}0\times10^{-4}=$ [[$F=${sig(F1, 2)}\,\N$]]`,
    r`**3.** $\Delta V=-12\,\mathrm{mL}=-12\times10^{-6}\,\m^3$ ; $d=\dfrac{|\Delta V|}{S}=\dfrac{12\times10^{-6}}{2{,}0\times10^{-4}}=$ [[$6{,}0\times10^{-2}\,\m$]] soit $6{,}0\,\mathrm{cm}$.`,
    r`**4.** Gaz parfait à $T$ constante : [[$\Delta U=0$]], donc $W=-Q$ : le travail reçu par l'air est intégralement cédé sous forme de chaleur ($W>0$, $Q<0$).`],
  aide: ["Seringue bouchée", "Gaz parfait à T constante : P₁V₁ = P₂V₂.", "Équilibre du piston : F + P₀S = P₂S ; ΔU = 0 pour un gaz parfait isotherme.", 'iso'] }); }
// 4 marteau
{ const m = 5.0, h = 1.2, N = 30, eta = 0.8, W = N * m * g * h * eta, C = 450, dT = W / C;
ex.push({ t: 'Forger un bloc de plomb', s: 3, fig: F.marteau(), w: 46,
  intro: r`Un forgeron laisse tomber $N=30$ fois un marteau de masse $m=5{,}0\,\kg$ d'une hauteur $h=1{,}2\,\m$ sur un bloc de plomb posé sur une enclume. À chaque choc, le marteau s'arrête (vitesse nulle après le choc). On admet que $80\,\%$ de l'énergie mécanique du marteau est transformée en énergie interne du bloc, dont la capacité thermique est $C=450\,\JK$. Le bloc n'échange pas de chaleur avec l'extérieur.`,
  parts: [{ qs: [
    r`Calculer la vitesse du marteau juste avant un choc (chute libre, $g=10\,\Nkg$).`,
    r`Calculer l'énergie cinétique $E_c$ du marteau juste avant le choc. La comparer à $mgh$.`,
    r`Calculer l'énergie transformée en énergie interne pour un choc, puis pour les $N$ chocs.`,
    r`En déduire l'élévation de température du bloc.`,
    r`Pourquoi l'énergie mécanique ne se conserve-t-elle pas au cours du choc ?`] }],
  sol: [
    r`**1.** Conservation de l'énergie mécanique en chute libre : $v=\sqrt{2gh}=\sqrt{2\times10\times1{,}2}=$ [[$v\approx${sig(Math.sqrt(2 * g * h), 3)}\,\ms$]]`,
    r`**2.** $E_c=\dfrac12mv^2=\dfrac12\times5{,}0\times24=$ [[$${sig(m * g * h, 3)}\,\J$]] $=mgh=5{,}0\times10\times1{,}2$ ✔ (conservation de l'énergie mécanique pendant la chute).`,
    r`**3.** Un choc : $0{,}80\times${sig(m * g * h, 3)}=${sig(0.8 * m * g * h, 3)}\,\J$ ; pour $N=30$ chocs : [[$\Delta U=${sig(W, 3)}\,\J$]]`,
    r`**4.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{${sig(W, 3)}}{450}=$ [[$\Delta T\approx${sig(dT, 2)}\,\K$]]`,
    r`**5.** Lors du choc, l'énergie cinétique est transformée (déformation, échauffement) en **énergie interne** du bloc et de l'enclume : l'énergie mécanique diminue, mais l'énergie totale se conserve.`],
  aide: ["Forger un bloc de plomb", "En chute libre l'énergie mécanique se conserve : mgh = ½mv².", "Énergie reçue par le bloc : 80 % de Ec par choc, puis ΔT = ΔU / C.", 'joule'] }); }
// 5 tableau isotherme
{ const rows = [[1.0, 4.0], [2.0, 2.0], [4.0, 1.0], [5.0, 0.80], [8.0, 0.50]];
ex.push({ t: 'Exploiter une série de mesures', s: 3,
  fig: F.clap({ vmax: 8, pmax: 4, vt: 1, pt: 1, curves: [{ pts: F.iso(4, 1, 8), c: '#2563eb' }], points: rows.map((q, i) => ({ n: '', v: q[0], p: q[1] })), W: 220, H: 140 }), w: 74, cap: 'Mesures de $P$ en fonction de $V$',
  intro: r`Un expérimentateur comprime lentement, à température constante, une même quantité d'air et relève la pression en fonction du volume.`,
  table: [[r`$V$ (L)`, '1,0', '2,0', '4,0', '5,0', '8,0'], [r`$P$ (bar)`, '4,0', '2,0', '1,0', '0,80', '0,50']],
  parts: [{ qs: [
    r`Calculer le produit $PV$ pour chaque mesure (en $\mathrm{bar\cdot L}$). Que constate-t-on ? Énoncer la loi vérifiée.`,
    r`Quelle grandeur faut-il porter en abscisse pour obtenir une droite passant par l'origine ? Quelle est alors la signification de la pente ?`,
    r`Convertir le produit $PV$ en joule et calculer la quantité de matière d'air sachant que $T=300\,\K$.`,
    r`Le gaz passe de $V=8{,}0\,\mathrm L$ à $V=1{,}0\,\mathrm L$. Quelle est la valeur de $\Delta U$ ? Que vaut $Q$ si l'on sait que $W=+830\,\J$ ?`] }],
  sol: [
    r`**1.** $PV=4{,}0\ ;\ 4{,}0\ ;\ 4{,}0\ ;\ 4{,}0\ ;\ 4{,}0\,\mathrm{bar\cdot L}$ : le produit est [[constant]] : loi de **Boyle-Mariotte** ($PV=\text{cte}$ à $T$ et $n$ constants).`,
    r`**2.** On porte $\dfrac1V$ en abscisse : $P=\dfrac{nRT}{V}=nRT\times\dfrac1V$ ; la droite passe par l'origine et sa pente vaut [[$nRT$]].`,
    r`**3.** $PV=4{,}0\times10^5\times10^{-3}=400\,\J=nRT$ donc $n=\dfrac{400}{8{,}31\times300}=$ [[$n\approx${sig(400 / (R * 300), 2)}\,\mol$]]`,
    r`**4.** Gaz parfait à $T$ constante : [[$\Delta U=0$]] ; $Q=-W=$ [[$-830\,\J$]] (chaleur cédée).`],
  aide: ["Exploiter une série de mesures", "Calcule P×V pour chaque colonne du tableau.", "P = nRT × (1/V) : droite en fonction de 1/V ; 1 bar·L = 100 J.", 'iso'] }); }
ex.push(...require('./add1'));
module.exports = { n: 1, theme: 'trav', label: 'Série de travail n°1', title: 'Travail et énergie interne', data: DATA, ex };
