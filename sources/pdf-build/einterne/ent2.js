const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $g=10\,\Nkg$ ; $R=8{,}31\,\Jmol$ ; $P_0=1{,}0\times10^5\,\Pa$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $\Delta U=W+Q$ ; $W=-P\Delta V$ (pression extérieure constante) ; $\Delta U=C\,\Delta T$ ($C$ donnée).`;
const ex = [];
// 1 flash
ex.push({ t: 'Questions flash', s: 1,
  intro: r`Répondre brièvement (une ligne de justification).`,
  parts: [{ qs: [
    r`Convertir $-20^\circ\mathrm C$ en kelvin et $0{,}75\,\mathrm{bar}$ en pascal.`,
    r`Une force de $120\,\N$ s'exerce perpendiculairement sur $40\,\mathrm{cm}^2$ : calculer la pression en pascal.`,
    r`À $T$ constante, on divise le volume d'un gaz par 3. Par combien est multipliée sa pression ?`,
    r`Un gaz cède $50\,\J$ de chaleur et reçoit $30\,\J$ de travail : calculer $\Delta U$. Sa température monte-t-elle ?`,
    r`Pour quel type de transformation a-t-on $\Delta U=Q$ ? Et $\Delta U=W$ ?`,
    r`Que représente le zéro absolu ? Donner sa valeur en degré Celsius.`] }],
  sol: [
    r`**1.** $T=-20+273=$ [[$253\,\K$]] ; $0{,}75\,\mathrm{bar}=$ [[$7{,}5\times10^4\,\Pa$]]`,
    r`**2.** $P=\dfrac FS=\dfrac{120}{40\times10^{-4}}=$ [[$3{,}0\times10^{4}\,\Pa$]]`,
    r`**3.** $PV=\text{cte}$ : si $V$ est divisé par 3, $P$ est [[multipliée par 3]].`,
    r`**4.** $\Delta U=W+Q=30-50=$ [[$-20\,\J$]] $<0$ : la température **baisse**.`,
    r`**5.** $\Delta U=Q$ pour une transformation **isochore** ($W=0$) ; $\Delta U=W$ pour une transformation **adiabatique** ($Q=0$).`,
    r`**6.** Le zéro absolu est la température $T=0\,\K$ (agitation thermique minimale) : [[$-273^\circ\mathrm C$]].`],
  aide: ["Questions flash", "T = θ + 273 ; P = F/S avec S en m².", "PV = cte à T constante ; ΔU = W + Q avec les signes de reçu/cédé.", 'pression'] });
// 2 pneus
{ const m = 1200, S = 150e-4, P = m * g / 4 / S;
ex.push({ t: 'Pneus d\'une voiture', s: 2,
  intro: r`Une voiture de masse $m=1\,200\,\kg$ est immobile sur un sol horizontal. Chacun de ses quatre pneus touche le sol sur une surface $S=150\,\mathrm{cm}^2$ ; on suppose le poids réparti également.`,
  parts: [{ qs: [
    r`Calculer le poids de la voiture et la force pressante exercée sur le sol par un pneu.`,
    r`Calculer la pression exercée par un pneu sur le sol, en pascal puis en bar.`,
    r`Le pneu est gonflé à une pression voisine de cette valeur (plus la pression atmosphérique). Pourquoi ? Que se passe-t-il si la pression diminue ?`] }],
  sol: [
    r`**1.** $P_{poids}=mg=1200\times10=$ [[$1{,}2\times10^4\,\N$]] ; par pneu : $F=\dfrac{1{,}2\times10^4}4=$ [[$3{,}0\times10^3\,\N$]]`,
    r`**2.** $P=\dfrac FS=\dfrac{3{,}0\times10^3}{150\times10^{-4}}=$ [[$P=${sci(P, 2)}\,\Pa$]] $=$ [[$${sig(P / 1e5, 2)}\,\mathrm{bar}$]]`,
    r`**3.** La pression de l'air du pneu équilibre la force qui lui est appliquée : elle doit être au moins égale à la pression exercée sur le sol. Si elle diminue, la surface de contact augmente (le pneu s'écrase) pour que $P=\dfrac FS$ reste égale à la pression de l'air.`],
  aide: ["Pneus d'une voiture", "Poids = mg ; il se répartit sur 4 pneus.", "P = F/S avec S en m² (1 cm² = 10⁻⁴ m²).", 'pression'] }); }
// 3 ballon sonde
{ const P1 = 1.0, T1 = 290, V1 = 2.0, P2 = 0.30, T2 = 240, V2 = V1 * P1 / P2 * T2 / T1, n = P1 * 1e5 * V1 / (R * T1);
ex.push({ t: 'Ballon-sonde', s: 3,
  intro: r`Un ballon-sonde contient, au sol, un volume $V_1=2{,}0\,\mathrm{m^3}$ d'hélium (gaz parfait) à $P_1=1{,}0\,\mathrm{bar}$ et $\theta_1=17^\circ\mathrm C$. À l'altitude de $9\,\mathrm{km}$, la pression extérieure est $P_2=0{,}30\,\mathrm{bar}$ et la température $\theta_2=-33^\circ\mathrm C$. Le gaz est en équilibre de pression avec l'extérieur.`,
  parts: [{ qs: [
    r`Calculer la quantité de matière d'hélium dans le ballon.`,
    r`Montrer que $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$ et calculer le volume $V_2$ du ballon à $9\,\mathrm{km}$.`,
    r`Quelle est l'influence, sur $V_2$, de la baisse de pression ? de la baisse de température ?`,
    r`Le ballon peut se dilater jusqu'à $V_{max}=12\,\mathrm{m^3}$ avant d'éclater : à quelle pression extérieure, à température constante $T_2$, cela se produit-il ?`] }],
  sol: [
    r`**1.** $T_1=290\,\K$ ; $n=\dfrac{P_1V_1}{RT_1}=\dfrac{1{,}0\times10^5\times2{,}0}{8{,}31\times290}=$ [[$n\approx${sig(n, 3)}\,\mol$]]`,
    r`**2.** $n$ est constante : $\dfrac{P_1V_1}{T_1}=nR=\dfrac{P_2V_2}{T_2}$ ; $V_2=V_1\dfrac{P_1}{P_2}\dfrac{T_2}{T_1}=2{,}0\times\dfrac{1{,}0}{0{,}30}\times\dfrac{240}{290}=$ [[$V_2\approx${sig(V2, 3)}\,\mathrm{m^3}$]]`,
    r`**3.** La baisse de pression **augmente** $V$ (facteur $3{,}3$) ; la baisse de température le **diminue** (facteur $0{,}83$). L'effet de la pression l'emporte.`,
    r`**4.** $P=P_2\dfrac{V_2}{V_{max}}=0{,}30\times\dfrac{${sig(V2, 3)}}{12}=$ [[$P\approx${sig(P2 * V2 / 12, 2)}\,\mathrm{bar}$]]`],
  aide: ["Ballon-sonde", "n constante : P₁V₁/T₁ = P₂V₂/T₂ (T en kelvin).", "V₂ = V₁·(P₁/P₂)·(T₂/T₁) ; à T constante P·V = cte.", 'gp'] }); }
// 4 cycle tableau
{ ex.push({ t: 'Isotherme, isochore, adiabatique', s: 4,
  fig: F.clap({ vmax: 10, pmax: 2.5, vt: 1, pt: 0.5, curves: [{ pts: F.iso(8, 4, 8), c: '#2563eb', arrow: true }, { pts: [[8, 1], [8, 0.875]], c: '#f58220', arrow: true }, { pts: Array.from({ length: 25 }, (_, i) => { const v = 8 - 4 * i / 24; return [v, 0.875 * Math.pow(8 / v, 1.19)]; }), c: '#16a34a', arrow: true }], points: [{ n: 'A', v: 4, p: 2, dx: -12, dy: -5 }, { n: 'B', v: 8, p: 1, dy: -6 }, { n: 'C', v: 8, p: 0.875, dy: 14 }] }), w: 84, cap: 'Cycle ABCA',
  intro: r`Un gaz parfait décrit le cycle $A\to B\to C\to A$ : $AB$ est une détente isotherme à $T_A=400\,\K$ ($P_A=2{,}0\,\mathrm{bar}$, $V_A=4{,}0\,\mathrm L$, $V_B=8{,}0\,\mathrm L$) au cours de laquelle le gaz fournit le travail $|W_{AB}|=554\,\J$ ; $BC$ est un refroidissement isochore où le gaz cède $300\,\J$ ; $CA$ est une compression adiabatique. La capacité thermique du gaz est $C=6{,}0\,\JK$.`,
  parts: [{ h: 'Partie A – Transformation AB', qs: [
    r`Calculer $P_B$. Donner $W_{AB}$ (avec son signe), $\Delta U_{AB}$ puis $Q_{AB}$.`] }, { h: 'Partie B – Transformation BC', qs: [
    r`Donner $W_{BC}$ puis $\Delta U_{BC}$.`,
    r`Calculer $T_C$ (avec $\Delta U=C\Delta T$) puis $P_C$.`] }, { h: 'Partie C – Transformation CA et cycle', qs: [
    r`Donner $Q_{CA}$. Calculer $\Delta U_{CA}$ à l'aide de $C$, puis $W_{CA}$.`,
    r`Vérifier $P_AV_A/T_A=P_CV_C/T_C$.`,
    r`Calculer $W_{tot}$, $Q_{tot}$ et vérifier $W_{tot}+Q_{tot}=0$.`] }],
  sol: [
    r`@Partie A`,
    r`**1.** $P_B=P_A\dfrac{V_A}{V_B}=2{,}0\times\dfrac{4{,}0}{8{,}0}=$ [[$1{,}0\,\mathrm{bar}$]] ; détente : [[$W_{AB}=-554\,\J$]] ; [[$\Delta U_{AB}=0$]] (isotherme) ; $Q_{AB}=-W_{AB}=$ [[$+554\,\J$]]`,
    r`@Partie B`,
    r`**2.** Isochore : [[$W_{BC}=0$]] ; $\Delta U_{BC}=Q_{BC}=$ [[$-300\,\J$]]`,
    r`**3.** $\Delta T=\dfrac{-300}{6{,}0}=-50\,\K$ donc $T_C=400-50=$ [[$350\,\K$]] ; $P_C=P_B\dfrac{T_C}{T_B}=1{,}0\times\dfrac{350}{400}=$ [[$0{,}875\,\mathrm{bar}$]]`,
    r`@Partie C`,
    r`**4.** Adiabatique : [[$Q_{CA}=0$]] ; $\Delta U_{CA}=C(T_A-T_C)=6{,}0\times50=+300\,\J$ donc $W_{CA}=\Delta U_{CA}=$ [[$+300\,\J$]]`,
    r`**5.** $\dfrac{P_AV_A}{T_A}=\dfrac{2{,}0\times4{,}0}{400}=0{,}0200$ ; $\dfrac{P_CV_C}{T_C}=\dfrac{0{,}875\times8{,}0}{350}=0{,}0200$ ✔ (en $\mathrm{bar\cdot L\cdot K^{-1}}$)`,
    r`**6.** $W_{tot}=-554+0+300=$ [[$-254\,\J$]] ; $Q_{tot}=554-300+0=$ [[$+254\,\J$]] ; $W_{tot}+Q_{tot}=0=\Delta U_{cycle}$ ✔`],
  aide: ["Isotherme, isochore, adiabatique", "Isotherme : ΔU = 0 ; isochore : W = 0 ; adiabatique : Q = 0.", "ΔU = C·ΔT ; sur un cycle la somme des ΔU est nulle.", 'clap'] }); }
// 5 Joule rendement
{ const m = 20, h = 1.5, N = 40, W = N * m * g * h, C = 2400, dT = 4.5, dU = C * dT, eta = dU / W;
ex.push({ t: 'Joule : l\'énergie perdue', s: 3, fig: F.joule(), w: 52,
  intro: r`Dans une version de l'expérience de Joule, une masse $m=20\,\kg$ descend $N=40$ fois d'une hauteur $h=1{,}5\,\m$ en entraînant des pales dans un calorimètre isolé. L'ensemble {eau + calorimètre} a une capacité thermique $C=2{,}4\times10^3\,\JK$ ; on mesure à la fin l'élévation de température $\Delta T=4{,}5\,\K$.`,
  parts: [{ qs: [
    r`Calculer l'énergie potentielle perdue par la masse au total.`,
    r`Calculer la variation d'énergie interne $\Delta U$ de l'ensemble.`,
    r`Comparer les deux valeurs. Calculer le rendement $\eta=\dfrac{\Delta U}{W}$ de la conversion.`,
    r`Proposer deux causes possibles de la différence (frottements de l'axe, énergie cinétique résiduelle de la masse, etc.).`] }],
  sol: [
    r`**1.** $W=Nmgh=40\times20\times10\times1{,}5=$ [[$W=${sig(W, 3)}\,\J$]]`,
    r`**2.** $\Delta U=C\Delta T=2{,}4\times10^3\times4{,}5=$ [[$\Delta U=${sig(dU, 3)}\,\J$]]`,
    r`**3.** $\Delta U<W$ ; $\eta=\dfrac{${sig(dU, 3)}}{${sig(W, 3)}}=$ [[$\eta=${sig(eta * 100, 2)}\,\%$]]`,
    r`**4.** Une partie de l'énergie se retrouve ailleurs : énergie cinétique de la masse à l'arrivée (elle touche le sol avec une vitesse non nulle), frottements de l'axe qui échauffent l'air et le support, pertes thermiques résiduelles.`],
  aide: ["Joule : l'énergie perdue", "W = N·m·g·h ; ΔU = C·ΔT.", "Rendement = ΔU / W ; pense aux frottements.", 'joule'] }); }
// 6 ajout masse
{ const S = 50e-4, mp = 5, M = 20, V1 = 2.0e-3, P1 = Patm + mp * g / S, P2 = Patm + (mp + M) * g / S, V2 = P1 * V1 / P2, dV = V2 - V1, d = -dV / S, W = -P2 * dV;
ex.push({ t: 'On ajoute une masse sur le piston', s: 4, fig: F.piston({ gas: 'gaz', F: 'M', S: 'S' }), w: 62,
  intro: r`Un cylindre vertical contient un gaz parfait sous un piston de masse $m=5{,}0\,\kg$ et de section $S=50\,\mathrm{cm}^2$ (frottements négligeables). L'air extérieur est à $P_0$. Le volume initial est $V_1=2{,}0\,\mathrm L$. On pose une masse $M=20\,\kg$ sur le piston : le piston descend, puis se stabilise ; la température finale est égale à la température initiale (le gaz est resté en contact thermique avec l'extérieur).`,
  parts: [{ h: 'Partie A – États d\'équilibre', qs: [
    r`Calculer la pression $P_1$ du gaz avant l'ajout de $M$, puis la pression $P_2$ après.`,
    r`Calculer le volume final $V_2$ (loi de Boyle-Mariotte).`,
    r`Calculer la distance $d$ dont le piston est descendu.`] }, { h: 'Partie B – Énergie', qs: [
    r`On admet que le gaz reçoit pendant la compression le travail $W=-P_2(V_2-V_1)$. Calculer $W$.`,
    r`Calculer $\Delta U$, puis le transfert thermique $Q$.`,
    r`Vérifier que $W=(m+M)g\,d+P_0Sd$ : à quoi correspondent les deux termes ?`] }],
  sol: [
    r`@Partie A`,
    r`**1.** Équilibre du piston : $P_1S=mg+P_0S$ donc [[$P_1=P_0+\dfrac{mg}S=${sci(P1, 3)}\,\Pa$]] ; $P_2=P_0+\dfrac{(m+M)g}S=$ [[$P_2=${sci(P2, 2)}\,\Pa$]]`,
    r`**2.** $T$ constante : $P_1V_1=P_2V_2$ donc $V_2=V_1\dfrac{P_1}{P_2}=2{,}0\times\dfrac{${sci(P1, 3)}}{${sci(P2, 2)}}=$ [[$V_2\approx${sig(V2 * 1e3, 3)}\,\mathrm L$]]`,
    r`**3.** $d=\dfrac{|\Delta V|}{S}=\dfrac{${sig(-dV * 1e3, 3)}\times10^{-3}}{50\times10^{-4}}=$ [[$d\approx${sig(d * 100, 3)}\,\mathrm{cm}$]]`,
    r`@Partie B`,
    r`**4.** $W=-P_2\Delta V=${sci(P2, 2)}\times${sig(-dV * 1e3, 3)}\times10^{-3}=$ [[$W\approx+${sig(W, 3)}\,\J$]]`,
    r`**5.** Isotherme d'un gaz parfait : [[$\Delta U=0$]] donc $Q=-W=$ [[$Q\approx-${sig(W, 3)}\,\J$]] (le gaz cède de la chaleur).`,
    r`**6.** $(m+M)gd=250\times${sig(d, 3)}\approx${sig(250 * d, 3)}\,\J$ (travail du poids du piston et de la masse) ; $P_0Sd=1{,}0\times10^5\times50\times10^{-4}\times${sig(d, 3)}\approx${sig(Patm * S * d, 3)}\,\J$ (travail de l'air extérieur) ; somme $\approx${sig(250 * d + Patm * S * d, 3)}\,\J=W$ ✔`],
  aide: ["On ajoute une masse sur le piston", "Équilibre du piston : P = P₀ + (poids)/S.", "À T constante P₁V₁ = P₂V₂ ; d = |ΔV|/S ; ΔU = 0 donc Q = −W.", 'wpress'] }); }
// 7 pistolet
{ const mp = 0.5e-3, v = 150, Ec = 0.5 * mp * v * v, C = 0.12, dT = -Ec / C;
ex.push({ t: 'Pistolet à air comprimé', s: 3,
  intro: r`Dans un pistolet à air comprimé, le gaz se détend très rapidement en poussant un plomb de masse $m=0{,}50\,\mathrm g$ qui quitte le canon avec la vitesse $v=150\,\ms$. On suppose que tout le travail cédé par le gaz sert à donner de l'énergie cinétique au plomb, que la détente est adiabatique et que la capacité thermique du gaz est $C=0{,}12\,\JK$.`,
  parts: [{ qs: [
    r`Calculer l'énergie cinétique du plomb à la sortie du canon (en joule).`,
    r`En déduire le travail $W$ reçu par le gaz, avec son signe.`,
    r`Donner $Q$ et $\Delta U$ du gaz.`,
    r`Calculer la variation de température du gaz. Commenter.`] }],
  sol: [
    r`**1.** $E_c=\dfrac12mv^2=\dfrac12\times0{,}50\times10^{-3}\times150^2=$ [[$E_c\approx${sig(Ec, 3)}\,\J$]]`,
    r`**2.** Le gaz cède cette énergie : [[$W=-${sig(Ec, 3)}\,\J$]].`,
    r`**3.** Adiabatique : [[$Q=0$]] ; $\Delta U=W=$ [[$-${sig(Ec, 3)}\,\J$]]`,
    r`**4.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{-${sig(Ec, 3)}}{0{,}12}=$ [[$\Delta T\approx${sig(dT, 2)}\,\K$]] : le gaz se refroidit nettement (la détente rapide fait baisser la température).`],
  aide: ["Pistolet à air comprimé", "Ec = ½mv² avec m en kg.", "Q = 0 donc ΔU = W = −Ec ; ΔT = ΔU / C.", 'transf'] }); }
// 8 tube retourné
{ const m = 0.2, L = 1.0, N = 100, C = 26, dU = N * m * g * L, dT = dU / C;
ex.push({ t: 'Le tube retourné', s: 3,
  intro: r`On enferme des grains de plomb de masse totale $m=0{,}20\,\kg$ dans un tube vertical de longueur $L=1{,}0\,\m$. On retourne le tube $N=100$ fois : à chaque retournement, les grains tombent de la hauteur $L$ puis s'immobilisent en bas du tube sans rebondir. La capacité thermique de l'ensemble est $C=26\,\JK$ ; on néglige les échanges de chaleur.`,
  parts: [{ qs: [
    r`Calculer l'énergie potentielle perdue lors d'une chute. Que devient cette énergie à l'arrêt des grains ?`,
    r`Calculer la variation d'énergie interne après $N$ retournements.`,
    r`Calculer l'élévation de température.`,
    r`Combien de retournements faudrait-il pour obtenir une élévation de $10\,\K$ ?`] }],
  sol: [
    r`**1.** $mgL=0{,}20\times10\times1{,}0=$ [[$2{,}0\,\J$]] ; à l'arrêt, l'énergie cinétique est transformée en **énergie interne** (chocs, échauffement des grains).`,
    r`**2.** $\Delta U=N\,mgL=100\times2{,}0=$ [[$\Delta U=${sig(dU, 3)}\,\J$]]`,
    r`**3.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{${sig(dU, 3)}}{26}=$ [[$\Delta T\approx${sig(dT, 2)}\,\K$]]`,
    r`**4.** $N'=\dfrac{C\,\Delta T'}{mgL}=\dfrac{26\times10}{2{,}0}=$ [[$N'=130$]] retournements.`],
  aide: ["Le tube retourné", "Energie potentielle perdue par chute : mgL.", "N chutes : ΔU = N·mgL ; ΔT = ΔU / C.", 'joule'] }); }
// 9 reservoir
{ const V = 50e-3, P1 = 1e5, P2 = 8e5, T = 293, n = (P2 - P1) * V / (R * T), Vair = n * R * T / 1e5, N = Vair / 2e-3;
ex.push({ t: 'Gonfler un réservoir', s: 3,
  intro: r`Un compresseur de garage remplit un réservoir de volume $V=50\,\mathrm L$ initialement rempli d'air à $P_1=1{,}0\,\mathrm{bar}$. À la fin, la pression est $P_2=8{,}0\,\mathrm{bar}$ ; la température de l'air est la même au début et à la fin ($\theta=20^\circ\mathrm C$). Chaque coup de piston de la pompe aspire un volume $v=2{,}0\,\mathrm L$ d'air pris à la pression atmosphérique ($1{,}0\,\mathrm{bar}$, $20^\circ\mathrm C$).`,
  parts: [{ qs: [
    r`Calculer la quantité de matière d'air présente dans le réservoir au début, puis à la fin.`,
    r`En déduire la quantité de matière d'air ajoutée.`,
    r`Quel volume occuperait cet air à la pression atmosphérique ?`,
    r`Combien de coups de piston faut-il donner ?`] }],
  sol: [
    r`**1.** $T=293\,\K$ ; $n_1=\dfrac{P_1V}{RT}=\dfrac{1{,}0\times10^5\times50\times10^{-3}}{8{,}31\times293}=$ [[$${sig(P1 * V / (R * T), 3)}\,\mol$]] ; $n_2=\dfrac{P_2V}{RT}=$ [[$${sig(P2 * V / (R * T), 3)}\,\mol$]]`,
    r`**2.** $\Delta n=n_2-n_1=$ [[$${sig(n, 3)}\,\mol$]]`,
    r`**3.** $V'=\dfrac{\Delta nRT}{P_0}=\dfrac{(P_2-P_1)V}{P_0}=7{,}0\times50=$ [[$${sig(Vair * 1e3, 3)}\,\mathrm L$]] à $1{,}0\,\mathrm{bar}$.`,
    r`**4.** $N=\dfrac{V'}{v}=\dfrac{350}{2{,}0}=$ [[$${sig(N, 3)}$ coups]]`],
  aide: ["Gonfler un réservoir", "n = PV/(RT) au début et à la fin, T constante.", "Volume ajouté à 1 bar = Δn·RT/P₀ ; divise par 2 L par coup.", 'gp'] }); }
ex.push(...require('./adde2'));
module.exports = { n: 2, theme: 'e2', label: "Série d'entraînement n°2", title: 'Travail et énergie interne', data: DATA, ex };
