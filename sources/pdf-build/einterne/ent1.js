const F = require('./ei_figs'), { g, R, Patm, sig, dec, sci } = require('./eilib'); const r = String.raw;
const DATA = r`Données : $g=10\,\Nkg$ ; $R=8{,}31\,\Jmol$ ; $P_0=1{,}0\times10^5\,\Pa$ ; $T(\K)=\theta(^\circ\mathrm C)+273$ ; $1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $\Delta U=W+Q$ ; $W=-P\Delta V$ (pression constante) ; $\Delta U=C\,\Delta T$ ($C$ donnée) ; pour un gaz parfait $U$ ne dépend que de $T$.`;
const ex = [];
// 1 V/F
ex.push({ t: 'Vrai ou faux, avec justification', s: 2,
  intro: r`Dire si chaque affirmation est vraie ou fausse et justifier brièvement.`,
  parts: [{ qs: [
    r`Si la température d'un gaz parfait double (en $^\circ\mathrm C$), sa pression double à volume constant.`,
    r`Le travail reçu par un gaz est nul lors d'une transformation isochore.`,
    r`Un gaz parfait peut recevoir de la chaleur sans que sa température change.`,
    r`Lors d'une transformation adiabatique, l'énergie interne du système reste constante.`,
    r`La variation d'énergie interne d'un gaz entre deux états ne dépend pas de la transformation suivie.`,
    r`Sur un diagramme de Clapeyron, l'aire sous la courbe représente le transfert thermique.`,
    r`Lorsque le travail des frottements dissipe de l'énergie mécanique, l'énergie totale n'est pas conservée.`,
    r`La pression d'un gaz augmente quand on diminue son volume à température constante.`] }],
  sol: [
    r`**1.** **Faux** : c'est la température en **kelvin** qui doit doubler ; $27^\circ\mathrm C\to54^\circ\mathrm C$ ne double pas $T$ ($300\,\K\to327\,\K$).`,
    r`**2.** **Vrai** : $\Delta V=0$ donc $W=-P\Delta V=0$.`,
    r`**3.** **Vrai** : en transformation isotherme d'un gaz parfait, $\Delta U=0$ donc $Q=-W$ : si le gaz se détend ($W<0$), il reçoit de la chaleur à $T$ constante.`,
    r`**4.** **Faux** : adiabatique veut dire $Q=0$, donc $\Delta U=W$ ; l'énergie interne varie si le travail est non nul.`,
    r`**5.** **Vrai** : $U$ est une fonction d'état ; seuls $W$ et $Q$ dépendent du chemin.`,
    r`**6.** **Faux** : l'aire représente la valeur absolue du **travail** $|W|$.`,
    r`**7.** **Faux** : l'énergie mécanique est transformée en énergie interne ; l'énergie **totale** (mécanique + interne) se conserve.`,
    r`**8.** **Vrai** : loi de Boyle-Mariotte, $PV=\text{cte}$ à $T$ et $n$ constants.`],
  aide: ["Vrai ou faux", "Température absolue en kelvin ; isochore : V constant ; adiabatique : Q = 0.", "U est une fonction d'état ; l'aire sous la courbe de Clapeyron donne |W|.", 'transf'] });
// 2 ventouse
{ const S = 25e-4, Pin = 0.2e5, Fm = (Patm - Pin) * S, M = Fm / g;
ex.push({ t: 'La ventouse', s: 2,
  intro: r`Une ventouse circulaire de section $S=25\,\mathrm{cm}^2$ est plaquée contre un mur lisse. On enlève une partie de l'air : la pression de l'air sous la ventouse est $P_{in}=0{,}20\,\mathrm{bar}$, la pression extérieure est $P_0=1{,}0\,\mathrm{bar}$.`,
  parts: [{ qs: [
    r`Calculer l'intensité de la force pressante exercée par l'air extérieur sur la ventouse, puis celle de l'air intérieur.`,
    r`En déduire l'intensité de la force résultante qui plaque la ventouse sur le mur.`,
    r`Si le poids de l'objet suspendu devait être équilibré uniquement par cette force (valeur de la force de frottement supposée égale à la force de plaquage), quelle masse maximale pourrait-on suspendre ?`] }],
  sol: [
    r`**1.** $F_{ext}=P_0S=1{,}0\times10^5\times25\times10^{-4}=$ [[$250\,\N$]] ; $F_{int}=P_{in}S=0{,}20\times10^5\times25\times10^{-4}=$ [[$50\,\N$]]`,
    r`**2.** $F=F_{ext}-F_{int}=$ [[$F=${sig(Fm, 3)}\,\N$]]`,
    r`**3.** $Mg=F$ donc $M=\dfrac Fg=\dfrac{${sig(Fm, 3)}}{10}=$ [[$M=${sig(M, 2)}\,\kg$]]`],
  aide: ["La ventouse", "F = P·S avec S en m² ; les deux forces pressantes sont opposées.", "Force résultante = F_ext − F_int ; M = F/g.", 'pression'] }); }
// 3 tableau gaz parfait
{ const R_ = R; const rows = [
  { n: 0.20, V: 5.0e-3, T: 300, P: null }, { n: 0.50, V: null, T: 350, P: 2.0e5 }, { n: null, V: 10e-3, T: 400, P: 3.0e5 }, { n: 1.0, V: 25e-3, T: null, P: 1.0e5 }];
const sol = [rows[0].n * R_ * 300 / 5e-3, 0.5 * R_ * 350 / 2e5, 3e5 * 10e-3 / (R_ * 400), 1e5 * 25e-3 / (1 * R_)];
ex.push({ t: 'Tableau de gaz parfaits', s: 2,
  intro: r`Compléter le tableau pour quatre échantillons de gaz parfait (utiliser $PV=nRT$).`,
  table: [[r`Cas`, r`$n$ (mol)`, r`$V$ (L)`, r`$T$ (K)`, r`$P$ (bar)`], ['a', '0,20', '5,0', '300', '?'], ['b', '0,50', '?', '350', '2,0'], ['c', '?', '10', '400', '3,0'], ['d', '1,0', '25', '?', '1,0']],
  parts: [{ qs: [
    r`Calculer l'inconnue pour chacun des quatre cas, en précisant les conversions.`,
    r`Dans le cas $a$, le gaz est chauffé à volume constant jusqu'à $T'=450\,\K$ : calculer la nouvelle pression.`] }],
  sol: [
    r`**1.** (a) $P=\dfrac{nRT}{V}=\dfrac{0{,}20\times8{,}31\times300}{5{,}0\times10^{-3}}=$ [[$${sig(sol[0] / 1e5, 3)}\,\mathrm{bar}$]] ; (b) $V=\dfrac{nRT}P=\dfrac{0{,}50\times8{,}31\times350}{2{,}0\times10^5}=$ [[$${sig(sol[1] * 1e3, 3)}\,\mathrm L$]] ; (c) $n=\dfrac{PV}{RT}=\dfrac{3{,}0\times10^5\times10\times10^{-3}}{8{,}31\times400}=$ [[$${sig(sol[2], 3)}\,\mol$]] ; (d) $T=\dfrac{PV}{nR}=\dfrac{1{,}0\times10^5\times25\times10^{-3}}{1{,}0\times8{,}31}=$ [[$${sig(sol[3], 3)}\,\K$]] soit $${sig(sol[3] - 273, 2)}^\circ\mathrm C$.`,
    r`**2.** $V$ et $n$ constants : $P'=P\dfrac{T'}T=${sig(sol[0] / 1e5, 3)}\times\dfrac{450}{300}=$ [[$${sig(sol[0] / 1e5 * 1.5, 3)}\,\mathrm{bar}$]]`],
  aide: ["Tableau de gaz parfaits", "Convertis V en m³ et P en pascal avant d'appliquer PV = nRT.", "À V et n constants : P'/P = T'/T.", 'gp'] }); }
// 4 parcours cycle
{ ex.push({ t: 'Un gaz parcourt trois transformations', s: 4,
  fig: F.clap({ vmax: 12, pmax: 1.5, vt: 2, pt: 0.5, curves: [{ pts: [[5, 1], [10, 1]], c: '#2563eb', arrow: true }, { pts: [[10, 1], [10, 0.5]], c: '#f58220', arrow: true }, { pts: F.iso(5, 5, 10), c: '#16a34a', arrow: true }], points: [{ n: '1', v: 5, p: 1, dx: -10, dy: -6 }, { n: '2', v: 10, p: 1 }, { n: '3', v: 10, p: 0.5, dy: 12 }] }), w: 84, cap: 'Cycle 1→2→3→1',
  intro: r`Un gaz parfait ($n=0{,}20\,\mol$) est dans l'état 1 : $P_1=1{,}0\,\mathrm{bar}$, $V_1=5{,}0\,\mathrm L$, $T_1=300\,\K$. Il subit : $1\to2$ chauffage à pression constante jusqu'à $V_2=10\,\mathrm L$ ; $2\to3$ refroidissement à volume constant jusqu'à $T_3=T_1$ ; $3\to1$ compression à température constante jusqu'à l'état 1 (travail reçu $W_{31}=+347\,\J$). La capacité thermique du gaz est $C=2{,}5\,\JK$.`,
  parts: [{ h: 'Partie A – États du gaz', qs: [
    r`Calculer $T_2$, puis $P_3$ (avec $\dfrac{PV}T=\text{cte}$).`,
    r`Nommer les trois transformations.`] }, { h: 'Partie B – Bilans', qs: [
    r`Calculer $W_{12}$ et $W_{23}$.`,
    r`Calculer $\Delta U_{12}$, $\Delta U_{23}$ et $\Delta U_{31}$ ; vérifier que la somme est nulle.`,
    r`Calculer $Q_{12}$, $Q_{23}$ et $Q_{31}$ en précisant s'ils sont reçus ou cédés.`] }, { h: 'Partie C – Cycle', qs: [
    r`Calculer $W_{tot}$ et $Q_{tot}$. Le gaz fournit-il globalement du travail à l'extérieur ?`,
    r`Comparer $|W_{tot}|$ à l'aire délimitée par le cycle sur le diagramme (ordre de grandeur en carreaux de $100\,\J$).`] }],
  sol: [
    r`@Partie A`,
    r`**1.** $T_2=T_1\dfrac{V_2}{V_1}=300\times2=$ [[$600\,\K$]] (isobare) ; $T_3=300\,\K$, $V_3=10\,\mathrm L$ : $P_3=P_1\dfrac{V_1}{V_3}\dfrac{T_3}{T_1}=1{,}0\times\dfrac{5{,}0}{10}=$ [[$0{,}50\,\mathrm{bar}$]]`,
    r`**2.** $1\to2$ : **isobare** ; $2\to3$ : **isochore** ; $3\to1$ : **isotherme**.`,
    r`@Partie B`,
    r`**3.** $W_{12}=-P_1(V_2-V_1)=-1{,}0\times10^5\times5{,}0\times10^{-3}=$ [[$-500\,\J$]] ; $W_{23}=$ [[$0$]]`,
    r`**4.** $\Delta U_{12}=C\Delta T=2{,}5\times300=$ [[$+750\,\J$]] ; $\Delta U_{23}=2{,}5\times(-300)=$ [[$-750\,\J$]] ; $\Delta U_{31}=$ [[$0$]] ; somme $=0$ ✔`,
    r`**5.** $Q_{12}=\Delta U-W=750+500=$ [[$+1250\,\J$]] (reçu) ; $Q_{23}=-750-0=$ [[$-750\,\J$]] (cédé) ; $Q_{31}=0-347=$ [[$-347\,\J$]] (cédé)`,
    r`@Partie C`,
    r`**6.** $W_{tot}=-500+0+347=$ [[$-153\,\J$]] : le gaz **fournit** du travail ; $Q_{tot}=1250-750-347=$ [[$+153\,\J$]] ; $W_{tot}+Q_{tot}=0=\Delta U_{cycle}$ ✔`,
    r`**7.** Le cycle a pour aire environ $1{,}5$ carreau ($1\,\mathrm{bar}\times1\,\mathrm L=100\,\J$) soit $\approx150\,\J\approx|W_{tot}|$ ✔`],
  aide: ["Un gaz parcourt trois transformations", "Isobare : V/T constant ; isochore : W = 0 ; isotherme : ΔU = 0.", "ΔU = C·ΔT ; Q = ΔU − W ; sur un cycle ΔU = 0.", 'clap'] }); }
// 5 plan incliné frottements
{ const m = 5, h = 2.0, v = 4.0, Ep = m * g * h, Ec = 0.5 * m * v * v, dU = Ep - Ec, C = 12, dT = dU / C;
ex.push({ t: 'Glissade avec frottements', s: 3,
  intro: r`Un bloc de masse $m=5{,}0\,\kg$, lâché sans vitesse initiale en haut d'un plan incliné, glisse avec frottements et arrive au bas, situé $h=2{,}0\,\m$ plus bas, avec la vitesse $v=4{,}0\,\ms$. Le système {bloc + plan} a une capacité thermique $C=12\,\JK$ et n'échange pas de chaleur avec l'extérieur.`,
  parts: [{ h: 'Partie A – Bilan mécanique', qs: [
    r`Calculer la variation d'énergie potentielle de pesanteur du bloc, puis son énergie cinétique finale.`,
    r`Calculer la variation d'énergie mécanique du bloc. Que peut-on en conclure ?`,
    r`Calculer le travail de la force de frottement sachant que $\Delta E_m=W(\vec f)$.`] }, { h: 'Partie B – Énergie interne', qs: [
    r`Quelle quantité d'énergie a été transformée en énergie interne du système {bloc + plan} ?`,
    r`Calculer l'élévation de température du système.`] }],
  sol: [
    r`@Partie A`,
    r`**1.** $\Delta E_{pp}=-mgh=-5{,}0\times10\times2{,}0=$ [[$-${sig(Ep, 3)}\,\J$]] ; $E_c=\dfrac12mv^2=\dfrac12\times5{,}0\times4{,}0^2=$ [[$${sig(Ec, 3)}\,\J$]]`,
    r`**2.** $\Delta E_m=\Delta E_c+\Delta E_{pp}=${sig(Ec, 3)}-${sig(Ep, 3)}=$ [[$-${sig(dU, 3)}\,\J$]] : l'énergie mécanique **n'est pas conservée** (frottements).`,
    r`**3.** $W(\vec f)=\Delta E_m=$ [[$-${sig(dU, 3)}\,\J$]]`,
    r`@Partie B`,
    r`**4.** L'énergie mécanique perdue est transformée en énergie interne : [[$\Delta U=${sig(dU, 3)}\,\J$]]`,
    r`**5.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{${sig(dU, 3)}}{12}=$ [[$\Delta T=${sig(dT, 3)}\,\K$]]`],
  aide: ["Glissade avec frottements", "Em = Ec + Epp ; ΔEm = W(f) < 0 avec frottements.", "L'énergie mécanique perdue devient énergie interne ; ΔT = ΔU / C.", 'joule'] }); }
// 6 pompe adiabatique
{ const P1 = 1e5, V1 = 0.10e-3, P2 = 6e5, V2 = 0.025e-3, U1 = 1.5 * P1 * V1, U2 = 1.5 * P2 * V2, T1 = 293, T2 = T1 * P2 * V2 / (P1 * V1);
ex.push({ t: 'La pompe à vélo chauffe', s: 3, fig: F.pompe(), w: 60,
  intro: r`Dans une pompe à vélo, on comprime très rapidement l'air emprisonné : $V_1=0{,}10\,\mathrm L$ à $P_1=1{,}0\,\mathrm{bar}$ et $\theta_1=20^\circ\mathrm C$, puis $V_2=0{,}025\,\mathrm L$ à $P_2=6{,}0\,\mathrm{bar}$. La compression est si rapide qu'on peut la considérer adiabatique. On donne $U=\dfrac32PV$.`,
  parts: [{ qs: [
    r`Calculer $U_1$ et $U_2$, puis $\Delta U$.`,
    r`En déduire le travail reçu par l'air et préciser $Q$.`,
    r`Calculer la température finale $T_2$ à partir de $\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}$ et l'élévation de température.`,
    r`Pourquoi, si l'on attend, la température de l'air diminue-t-elle ensuite ? Quel est le signe de $Q$ pendant ce refroidissement ?`] }],
  sol: [
    r`**1.** $U_1=\tfrac32\times1{,}0\times10^5\times0{,}10\times10^{-3}=$ [[$${sig(U1, 3)}\,\J$]] ; $U_2=\tfrac32\times6{,}0\times10^5\times0{,}025\times10^{-3}=$ [[$${sig(U2, 3)}\,\J$]] ; [[$\Delta U=+${sig(U2 - U1, 3)}\,\J$]]`,
    r`**2.** Adiabatique : $Q=0$ donc $W=\Delta U=$ [[$+${sig(U2 - U1, 3)}\,\J$]] (reçu).`,
    r`**3.** $T_2=T_1\dfrac{P_2V_2}{P_1V_1}=293\times\dfrac{6{,}0\times0{,}025}{1{,}0\times0{,}10}=$ [[$T_2\approx${sig(T2, 3)}\,\K$]] soit $\Delta T\approx${sig(T2 - T1, 3)}\,\K$.`,
    r`**4.** L'air chaud est plus chaud que le milieu extérieur : il cède de la chaleur ($Q<0$) aux parois ; son énergie interne et sa température diminuent.`],
  aide: ["La pompe à vélo chauffe", "U = 3/2 PV ; adiabatique : Q = 0 donc W = ΔU.", "T₂ = T₁·(P₂V₂)/(P₁V₁) avec T en kelvin.", 'transf'] }); }
// 7 isochore P-T
{ const tab = [0, 20, 40, 60, 80].map(t => [t, 1.0 * (1 + t / 273)]);
ex.push({ t: 'Pression d\'un gaz à volume constant', s: 3,
  intro: r`On chauffe un gaz de volume et de quantité de matière constants et on mesure sa pression à plusieurs températures.`,
  table: [[r`$\theta$ ($^\circ$C)`, '0', '20', '40', '60', '80'], [r`$T$ (K)`, '273', '293', '313', '333', '353'], [r`$P$ (bar)`, '1,00', '1,07', '1,15', '1,22', '1,29']],
  parts: [{ qs: [
    r`Calculer $\dfrac PT$ pour chaque mesure (en $10^{-3}\,\mathrm{bar\cdot K^{-1}}$). Que constate-t-on ? Retrouver ce résultat avec $PV=nRT$.`,
    r`Quelle droite obtient-on en portant $P$ en fonction de $T$ ? Quelle est la valeur de $P$ pour $T=0\,\K$ ?`,
    r`En portant $P$ en fonction de $\theta$, on obtient une droite qui coupe l'axe des températures pour $P=0$. Calculer la valeur de $\theta_0$ correspondante à l'aide de $T=\theta+273$. Que représente-t-elle ?`,
    r`Calculer la pression à $\theta=150^\circ\mathrm C$ et la quantité de matière si $V=10\,\mathrm L$ (utiliser la mesure à $0^\circ\mathrm C$).`] }],
  sol: [
    r`**1.** $\dfrac PT=3{,}66\ ;\ 3{,}65\ ;\ 3{,}67\ ;\ 3{,}66\ ;\ 3{,}65\ (\times10^{-3}\,\mathrm{bar\cdot K^{-1}})$ : le rapport est **constant** ($\approx3{,}66\times10^{-3}$). Avec $PV=nRT$ : $\dfrac PT=\dfrac{nR}V=\text{cte}$ si $n$ et $V$ sont constants.`,
    r`**2.** Une droite **passant par l'origine** ; pour $T=0\,\K$ : [[$P=0$]].`,
    r`**3.** $P=0\Rightarrow T=0\,\K\Rightarrow\theta_0=0-273=$ [[$-273^\circ\mathrm C$]] : c'est le **zéro absolu**.`,
    r`**4.** $T=423\,\K$ : $P=3{,}66\times10^{-3}\times423=$ [[$1{,}55\,\mathrm{bar}$]] ; $n=\dfrac{PV}{RT}=\dfrac{1{,}0\times10^5\times10\times10^{-3}}{8{,}31\times273}=$ [[$n\approx${sig(1e5 * 10e-3 / (R * 273), 2)}\,\mol$]]`],
  aide: ["Pression d'un gaz à volume constant", "Calcule P/T avec T en kelvin pour chaque mesure.", "P = (nR/V)·T : droite par l'origine ; P = 0 ⟺ T = 0 K.", 'gp'] }); }
// 8 detente dans le vide
{ const P1 = 2.0e5, V1 = 3e-3, V2 = 1e-3, P2 = P1 * V1 / (V1 + V2);
ex.push({ t: 'Détente dans le vide', s: 3,
  intro: r`Deux récipients rigides et calorifugés sont reliés par un robinet fermé. Le premier, de volume $V_1=3{,}0\,\mathrm L$, contient un gaz parfait à $P_1=2{,}0\,\mathrm{bar}$ et $T_1=300\,\K$ ; le second, de volume $V_2=1{,}0\,\mathrm L$, est vide. On ouvre le robinet : le gaz occupe les deux récipients et on attend l'équilibre.`,
  parts: [{ qs: [
    r`Les parois sont rigides et fixes : que vaut le travail $W$ reçu par le gaz ? Que vaut $Q$ ?`,
    r`En déduire $\Delta U$. Que peut-on dire de la température finale du gaz parfait ?`,
    r`Calculer la pression finale $P_f$.`,
    r`Comparer cette détente à une détente isotherme réversible : le gaz a-t-il fourni du travail ici ?`] }],
  sol: [
    r`**1.** Parois rigides : $W=$ [[$0$]] (volume total constant, et le gaz ne repousse aucun piston) ; parois calorifugées : [[$Q=0$]].`,
    r`**2.** $\Delta U=W+Q=$ [[$0$]] ; pour un gaz parfait $U$ ne dépend que de $T$ donc [[$T_f=T_1=300\,\K$]].`,
    r`**3.** $T$ constante : $P_1V_1=P_fV_f$ avec $V_f=V_1+V_2=4{,}0\,\mathrm L$ : $P_f=2{,}0\times\dfrac{3{,}0}{4{,}0}=$ [[$P_f=${sig(P2 / 1e5, 3)}\,\mathrm{bar}$]]`,
    r`**4.** Non : $W=0$ (le gaz se détend dans le vide sans pousser de piston) ; dans une détente isotherme avec piston, il fournirait du travail $|W|$ et recevrait la chaleur $Q=-W$.`],
  aide: ["Détente dans le vide", "Parois rigides : W = 0 ; calorifugé : Q = 0.", "ΔU = 0 → T constante (gaz parfait) ; P₁V₁ = P_f(V₁ + V₂).", 'transf'] }); }
// 9 détente rapide
{ const W = -240, C = 20, dT = W / C;
ex.push({ t: 'Bouteille qui se vide', s: 3,
  intro: r`On ouvre brusquement le robinet d'une bouteille d'air comprimé : le gaz restant dans la bouteille se détend très vite en repoussant l'air extérieur ; on observe que la bouteille se refroidit. On modélise la masse de gaz restant : détente adiabatique, travail reçu $W=-240\,\J$, capacité thermique $C=20\,\JK$.`,
  parts: [{ qs: [
    r`Justifier que la transformation soit considérée comme adiabatique.`,
    r`Donner $Q$, puis calculer $\Delta U$ du gaz.`,
    r`Calculer la variation de température du gaz.`,
    r`Expliquer à l'aide du premier principe pourquoi la bouteille se refroidit, puis pourquoi elle se réchauffe lentement ensuite.`] }],
  sol: [
    r`**1.** La détente est trop rapide pour que des échanges de chaleur avec le milieu extérieur aient le temps de se produire : [[$Q\approx0$]].`,
    r`**2.** $Q=0$ donc $\Delta U=W=$ [[$-240\,\J$]].`,
    r`**3.** $\Delta T=\dfrac{\Delta U}{C}=\dfrac{-240}{20}=$ [[$\Delta T=${sig(dT, 2)}\,\K$]]`,
    r`**4.** Le gaz cède du travail ($W<0$) sans recevoir de chaleur : $\Delta U<0$ donc $T$ diminue. Ensuite, le gaz plus froid que l'extérieur reçoit de la chaleur ($Q>0$, $W\approx0$) : $\Delta U>0$, il se réchauffe.`],
  aide: ["Bouteille qui se vide", "Transformation très rapide : Q ≈ 0 donc ΔU = W.", "W < 0 donc ΔU < 0 ; ΔT = ΔU / C.", 'transf'] }); }
ex.push(...require('./adde1'));
module.exports = { n: 1, theme: 'e1', label: "Série d'entraînement n°1", title: 'Travail et énergie interne', data: DATA, ex };
