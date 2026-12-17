const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const ex = [];
// 10 trapèze detente
ex.push({ t: 'Une détente qui n\'est pas isotherme', s: 4,
  fig: F.clap({ vmax: 5, pmax: 5, vt: 1, pt: 1, curves: [{ pts: [[1, 4], [4, 1]], c: '#2563eb', arrow: true }], shade: [{ pts: [[1, 0], [1, 4], [4, 1], [4, 0]] }], points: [{ n: 'A', v: 1, p: 4, dx: 6 }, { n: 'C', v: 2.5, p: 2.5, dx: 6, dy: -4 }, { n: 'B', v: 4, p: 1 }], W: 230, H: 150 }), w: 84, cap: 'Détente AB suivant un segment de droite',
  intro: r`Un gaz parfait subit la détente $AB$ représentée par un segment de droite dans le diagramme de Clapeyron ci-contre. Pour ce gaz, $U=\dfrac32PV$ et $T_A=300\,\K$.`,
  parts: [{ h: 'Partie A – Travail et premier principe', qs: [
    r`Lire $P_A$, $V_A$, $P_B$, $V_B$. Calculer le travail reçu par le gaz (aire du trapèze).`,
    r`Calculer $U_A$ et $U_B$ puis $\Delta U_{AB}$. Que peut-on dire de $T_A$ et $T_B$ ?`,
    r`En déduire $Q_{AB}$.`] }, { h: 'Partie B – La transformation est-elle isotherme ?', qs: [
    r`Lire les coordonnées du point $C$ milieu du segment et calculer $\dfrac{P_CV_C}{T_C}=\dfrac{P_AV_A}{T_A}$ pour obtenir $T_C$.`,
    r`La température reste-t-elle constante pendant la transformation ? Comparer la courbe à une isotherme passant par $A$ et $B$.`] }],
  sol: [
    r`@Partie A`,
    r`**1.** $A(1{,}0\,\mathrm L ;\,4\,\mathrm{bar})$, $B(4{,}0\,\mathrm L ;\,1\,\mathrm{bar})$ ; aire $=\dfrac{(4+1)\times10^5}{2}\times3{,}0\times10^{-3}=750\,\J$ ; détente : [[$W_{AB}=-750\,\J$]]`,
    r`**2.** $U_A=\tfrac32\times4\times10^5\times10^{-3}=600\,\J$ ; $U_B=\tfrac32\times1\times10^5\times4\times10^{-3}=600\,\J$ ; [[$\Delta U_{AB}=0$]] ; comme $U$ ne dépend que de $T$ : $T_B=T_A=300\,\K$.`,
    r`**3.** $Q_{AB}=\Delta U-W=0+750=$ [[$+750\,\J$]] (reçu).`,
    r`@Partie B`,
    r`**4.** $C(2{,}5\,\mathrm L ;\,2{,}5\,\mathrm{bar})$ : $P_CV_C=6{,}25\,\mathrm{bar\cdot L}$ contre $4{,}0$ en $A$ : $T_C=300\times\dfrac{6{,}25}{4{,}0}=$ [[$T_C\approx469\,\K$]]`,
    r`**5.** $T$ **n'est pas constante** : elle monte jusqu'à $\approx469\,\K$ au milieu puis redescend à $300\,\K$. L'isotherme $PV=4$ passe **sous** le segment : seuls $A$ et $B$ sont à même température, donc $\Delta U_{AB}=0$ sans que la transformation soit isotherme.`],
  aide: ["Une détente qui n'est pas isotherme", "Aire du trapèze = (P_A + P_B)/2 × ΔV.", "ΔU = 0 si T_A = T_B ; ensuite Q = −W ; compare PV au milieu.", 'clap'] });
// 11 etats tableau
{ const n = 0.12, nR = n * R; const st = [['A', 1.0, 3.0], ['B', 2.0, 1.5], ['C', 2.0, 3.0], ['D', 1.0, 6.0], ['E', 3.0, 1.0]]; const T = st.map(s => s[1] * 1e5 * s[2] * 1e-3 / nR);
ex.push({ t: 'Cinq états d\'une même quantité de gaz', s: 3,
  intro: r`Une quantité $n=0{,}12\,\mol$ de gaz parfait peut se trouver dans cinq états $A$ à $E$ (voir tableau). On donne $U=\dfrac32PV$.`,
  table: [[r`État`, 'A', 'B', 'C', 'D', 'E'], [r`$P$ (bar)`, '1,0', '2,0', '2,0', '1,0', '3,0'], [r`$V$ (L)`, '3,0', '1,5', '3,0', '6,0', '1,0']],
  parts: [{ qs: [
    r`Calculer la température de chaque état.`,
    r`Quels états sont à la même température ? Dessiner qualitativement l'allure de l'isotherme correspondante.`,
    r`Nommer les transformations $A\to C$, $B\to C$ et $A\to D$.`,
    r`Pour $A\to C$ et pour $A\to D$, calculer $\Delta U$, $W$ et $Q$.`] }],
  sol: [
    r`**1.** $T=\dfrac{PV}{nR}$ : $T_A=\dfrac{1{,}0\times10^5\times3{,}0\times10^{-3}}{0{,}12\times8{,}31}=$ [[$${sig(T[0], 3)}\,\K$]] ; $T_B=$ [[$${sig(T[1], 3)}\,\K$]] ; $T_C=$ [[$${sig(T[2], 3)}\,\K$]] ; $T_D=$ [[$${sig(T[3], 3)}\,\K$]] ; $T_E=$ [[$${sig(T[4], 3)}\,\K$]]`,
    r`**2.** $A$, $B$, $E$ ($PV=3{,}0\,\mathrm{bar\cdot L}$, $T\approx300\,\K$) et $C$, $D$ ($PV=6{,}0$, $T\approx600\,\K$). L'isotherme est une hyperbole $P=\dfrac{\text{cte}}V$ ; celle de $C$ et $D$ est au-dessus de celle de $A$, $B$, $E$.`,
    r`**3.** $A\to C$ : $V$ constant, **isochore** ; $B\to C$ : $P$ constante, **isobare** ; $A\to D$ : $P$ constante, **isobare**.`,
    r`**4.** $U_A=450\,\J$, $U_C=U_D=900\,\J$ donc $\Delta U=+450\,\J$ dans les deux cas. $A\to C$ : [[$W=0$]], [[$Q=+450\,\J$]] ; $A\to D$ : $W=-1{,}0\times10^5\times3{,}0\times10^{-3}=$ [[$-300\,\J$]], $Q=450+300=$ [[$+750\,\J$]]`],
  aide: ["Cinq états d'une même quantité de gaz", "T = PV/(nR) avec P en Pa, V en m³.", "Même PV → même T ; ΔU = 3/2 Δ(PV).", 'gp'] }); }
// 12 chute d'eau
{ const h = 50, dm = 200, Pw = dm * g * h, C = 4.2e3, dT = g * h / C;
ex.push({ t: 'Au pied d\'une chute d\'eau', s: 3,
  intro: r`Une cascade a une hauteur $h=50\,\m$. Chaque seconde, $200\,\kg$ d'eau tombent. À l'arrivée, l'eau est brassée et s'immobilise dans le bassin sans rebond. On suppose que toute l'énergie mécanique est transformée en énergie interne de l'eau. Pour $1{,}0\,\kg$ d'eau, la capacité thermique est $C=4{,}2\times10^3\,\JK$.`,
  parts: [{ qs: [
    r`Calculer l'énergie potentielle perdue par $1{,}0\,\kg$ d'eau lors de la chute.`,
    r`Calculer l'élévation de température de cette eau.`,
    r`Calculer la puissance mécanique « dissipée » par la cascade.`,
    r`Pourquoi ne peut-on pas ressentir cet échauffement en se baignant ?`] }],
  sol: [
    r`**1.** $E_p=mgh=1{,}0\times10\times50=$ [[$500\,\J$]]`,
    r`**2.** $\Delta U=500\,\J$ ; $\Delta T=\dfrac{500}{4{,}2\times10^3}=$ [[$\Delta T\approx${sig(dT, 2)}\,\K$]]`,
    r`**3.** $\mathcal P=\dfrac{E}{t}=200\times10\times50=$ [[$1{,}0\times10^5\,\mathrm W$]] $=100\,\mathrm{kW}$`,
    r`**4.** L'élévation de température ($\approx0{,}12\,\K$) est très faible ; de plus l'eau échange de la chaleur avec l'air et les berges et se mélange à l'eau du bassin.`],
  aide: ["Au pied d'une chute d'eau", "Ep = mgh pour chaque kg ; ΔU = Ep (tout est transformé).", "ΔT = ΔU / C ; puissance = énergie par seconde.", 'joule'] }); }
// 13 cocotte
{ const S = 500e-4, P = 2.0e5, F1 = (P - Patm) * S, Ss = 0.20e-4, m = (P - Patm) * Ss / g;
ex.push({ t: 'La cocotte-minute', s: 3,
  intro: r`Le couvercle d'une cocotte-minute a une surface $S=500\,\mathrm{cm}^2$. La pression de la vapeur à l'intérieur est $P=2{,}0\,\mathrm{bar}$ ; la pression extérieure est $P_0=1{,}0\,\mathrm{bar}$. Une soupape de section $s=0{,}20\,\mathrm{cm}^2$ est fermée par une masse $m$ posée dessus : elle laisse échapper la vapeur lorsque la pression dépasse $2{,}0\,\mathrm{bar}$.`,
  parts: [{ qs: [
    r`Calculer l'intensité de la force pressante de la vapeur sur le couvercle et celle de l'air extérieur. Quelle est la force résultante qui tend à soulever le couvercle ?`,
    r`Pourquoi la fermeture du couvercle doit-elle être très solide ?`,
    r`Écrire la condition d'équilibre de la soupape à la limite de l'ouverture et en déduire la masse $m$.`] }],
  sol: [
    r`**1.** $F_{int}=PS=2{,}0\times10^5\times500\times10^{-4}=1{,}0\times10^4\,\N$ ; $F_{ext}=P_0S=5{,}0\times10^3\,\N$ ; résultante $=$ [[$F=${sig(F1, 2)}\,\N$]] vers le haut.`,
    r`**2.** Une force de l'ordre de $5\times10^3\,\N$ (le poids d'une masse de $500\,\kg$) pousse le couvercle : il faut une fermeture très résistante.`,
    r`**3.** À la limite : $P s=P_0s+mg$ donc $m=\dfrac{(P-P_0)s}{g}=\dfrac{1{,}0\times10^5\times0{,}20\times10^{-4}}{10}=$ [[$m=${sig(m * 1000, 3)}\,\mathrm g$]]`],
  aide: ["La cocotte-minute", "F = P·S pour l'intérieur et pour l'extérieur.", "Équilibre de la soupape : (P − P₀)s = mg.", 'pression'] }); }
// 14 protocole Boyle
ex.push({ t: 'Vérifier la loi de Boyle-Mariotte', s: 3,
  intro: r`On dispose d'une seringue graduée contenant de l'air, d'un capteur de pression relié à l'embout et d'un thermomètre. On souhaite vérifier expérimentalement que $PV$ est constant à température constante.`,
  table: [[r`$V$ (mL)`, '20', '16', '12', '10', '8,0'], [r`$P$ (bar)`, '1,00', '1,25', '1,67', '2,00', '2,50']],
  parts: [{ qs: [
    r`Décrire le protocole : précautions à prendre pour que la température et la quantité de gaz restent constantes.`,
    r`Calculer $PV$ pour chaque mesure en $\mathrm{bar\cdot mL}$. Conclure.`,
    r`Quelle courbe faut-il tracer pour que les points soient alignés ? Calculer sa pente.`,
    r`Exprimer la pente en joule et en déduire la quantité de matière d'air emprisonnée à $20^\circ\mathrm C$.`] }],
  sol: [
    r`**1.** Étanchéité de l'embout ; enfoncer le piston **lentement** (laisser l'air revenir à la température du laboratoire entre deux mesures) ; relever la température ; ne pas toucher la seringue avec les mains ; attendre la stabilisation de la pression.`,
    r`**2.** $PV=20{,}0\ ;\ 20{,}0\ ;\ 20{,}0\ ;\ 20{,}0\ ;\ 20{,}0\,\mathrm{bar\cdot mL}$ : le produit est constant (aux incertitudes près) : **loi de Boyle-Mariotte** vérifiée.`,
    r`**3.** On trace $P=f\!\left(\dfrac1V\right)$ : droite passant par l'origine, de pente $a=PV=$ [[$20\,\mathrm{bar\cdot mL}$]].`,
    r`**4.** $20\,\mathrm{bar\cdot mL}=20\times10^5\times10^{-6}=2{,}0\,\J=nRT$ donc $n=\dfrac{2{,}0}{8{,}31\times293}=$ [[$n\approx8{,}2\times10^{-4}\,\mol$]]`],
  aide: ["Vérifier la loi de Boyle-Mariotte", "Pour rester à T constante : mouvement lent du piston.", "P = a·(1/V) avec a = nRT ; 1 bar·mL = 0,1 J.", 'iso'] });
module.exports = ex;
