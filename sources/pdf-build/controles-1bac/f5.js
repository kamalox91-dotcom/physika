const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const a75 = 75 * Math.PI / 180, f = 3 * cos(75) / (Math.PI / 2 + a75), EB = 3.6 - f * 1.2 * Math.PI / 2, L = 3.6 / f;
const w0 = Math.sqrt(40 / 29), E8 = .5 * 29 * .64, Mf = (20 - E8) / (Math.PI / 2), Wm = 20 + Mf * Math.PI / 2, w1 = Math.sqrt(2 * (120 - Mf * Math.PI / 2) / 24);
const gC = plot({ W: 270, H: 112, l: 34, x: [0, 100, 20], y: [0, 14, 2], xl: 'V (mL)', yl: '1/[Cu²⁺] (L·mol⁻¹)', sub: 4, curves: [{ pts: [[0, 4], [100, 12]], marks: [0, 20, 40, 60, 80, 100].map(x => [x, 4 + .08 * x]) }] });
const gV = plot({ W: 230, H: 128, l: 28, x: [0, 1, .2], y: [0, 30, 5], xd: 1, xl: 'cos θ', yl: 'v² (m²·s⁻²)', sub: 5, curves: [{ pts: [[0, 4], [1, 28]], marks: [0, .2, .4, .6, .8, 1].map(c => [c, 4 + 24 * c]) }] });
function figB() {
  const w = world(44, 72, 76), R = 1.2, a = seq(-90, 90, 60).map(t => [R * sin(t), R - R * cos(t)]), M = [-R * sin(50), R - R * cos(50)], N = [R * sin(75), R - R * cos(75)];
  let s = S.PL([...a.map(p => w.p(...p)), w.p(1.42, R), w.p(1.42, -.14), w.p(-1.42, -.14), w.p(-1.42, R)], { c: 'none', w: 0, fill: '#eef1f5', close: true }) + track(w, [[-1.42, R], [-R, R]], { w: 1.6 }) + track(w, a) + track(w, [[R, R], [1.42, R]], { w: 1.6 });
  s += dash(...w.p(-R, R), ...w.p(R, R)) + dash(...w.p(0, R), ...w.p(0, 0)) + dash(...w.p(0, R), ...w.p(...M)) + S.ARC(...w.p(0, R), 18, 220, 270) + S.M(w.X(0) - 9, w.Y(R) + 26, 'θ', { color: S.RED }) + S.M(w.X(0) + 5, w.Y(.55), 'R') + S.C(w.X(-R) + 4, w.Y(R) + 1, 3.6, { fill: '#f59e0b', stroke: S.INK }) + S.A(w.X(-R) + 4, w.Y(R) + 6, w.X(-R) + 4, w.Y(R) + 22, { c: S.BLUE }) + S.M(w.X(-R) + 13, w.Y(R) + 18, 'v_A', { color: S.BLUE });
  s += dot(w, -R, R, 'A', -1, -5) + dot(w, 0, R, 'O', 0, -5) + dot(w, R, R, 'C', 1, -5) + dot(w, 0, 0, 'B', 0, 11) + dot(w, ...M, 'M', -3, 11) + S.L(w.X(N[0]) - 3, w.Y(N[1]), w.X(N[0]) + 3, w.Y(N[1]), { w: 1.4 }) + S.P(w.X(N[0]) + 8, w.Y(N[1]) + 5, 'N', { size: 8.6 });
  return S.SVG(140, 90, s);
}
function figG() {
  const O = [62, 74];
  let s = S.G(30, 210, 104) + S.R(54, 74, 16, 30, { fill: '#cbd5e1' }) + S.R(62, 71, 138, 6, { fill: '#fde3e1' }); for (let i = 0; i < 6; i++) s += S.R(74 + i * 22, 71, 11, 6, { fill: '#e2574c', stroke: 'none', sw: 0, rx: 0 });
  s += S.L(39, 74, 62, 74, { w: 3 }) + S.R(30, 65, 18, 18, { fill: '#4b5563' }) + S.C(...O, 3, { fill: '#fff', stroke: S.INK, w: 1.4 }) + S.P(62, 90, 'O') + S.P(205, 72, 'A', { size: 9 }) + S.C(131, 74, 2) + S.P(131, 87, 'G') + S.V(39, 60, 'contrepoids', { size: 7 });
  s += S.R(59, 4, 6, 66, { fill: 'none', stroke: S.GRY, sw: .8 }) + S.V(74, 11, 'position initiale (verticale)', { size: 7, anchor: 'start' }) + S.PATH('M72,20 A56,56 0 0 1 116,60', { c: S.BLUE, w: 1.1, dash: '4 2.5' }) + S.A(114.5, 55, 117, 63, { c: S.BLUE, w: 1.1 });
  return S.SVG(214, 112, s);
}
module.exports = { meta, n: 5, titre: 'Dilution progressive : 1/[Cu²⁺] = f(V) · la lampe à carbure (deux réactions liées) · demi-cylindre : v² = f(cos θ) · barrière automatique à contrepoids',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; O 16,0 ; Ca 40,0 ; $\ce{CuSO4},\;5\,\ce{H2O}$ 249,6. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Une dilution progressive', pts: '3,5', page: 1,
      intro: r`Un volume $V_0$ d'une solution bleue $(S_0)$ de sulfate de cuivre(II), de concentration $C_0$, est placé dans un grand bécher. On y ajoute peu à peu un volume $V$ d'eau distillée et on mesure $[\ce{Cu^2+}]$. **$C_0$ et $V_0$ sont inconnus.** On trace $\dfrac1{[\ce{Cu^2+}]}$ en fonction de $V$.`,
      fig: gC, w: 90,
      qs: [['0,75', r`Montrer que $\dfrac1{[\ce{Cu^2+}]}=\dfrac1{C_0}+\dfrac V{C_0V_0}$.`], ['1', r`Déterminer $C_0$ et $V_0$ à l'aide du graphe.`], ['0,5', r`$(S_0)$ a été préparée avec du sulfate de cuivre pentahydraté. Écrire l'équation de la dissolution et calculer la masse dissoute dans le volume $V_0$.`],
        ['0,5', r`Quel volume d'eau divise la concentration par 4 ?`], ['0,75', r`Au mélange obtenu pour $V=50\u{mL}$, on ajoute $100\u{mL}$ de sulfate de sodium à $0,050\u{mol\cdot L^{-1}}$. Calculer les concentrations des trois ions.`]],
      sol: [r`La quantité de $\ce{Cu^2+}$ se conserve : $C_0V_0=[\ce{Cu^2+}](V_0+V)$ ⇒ $\dfrac1{[\ce{Cu^2+}]}=\dfrac{V_0+V}{C_0V_0}$, d'où la relation.`,
        r`Ordonnée à l'origine : $\dfrac1{C_0}=4,0$ ⇒ [[$C_0=0,25\u{mol\cdot L^{-1}}$]]. Coefficient directeur : $\dfrac1{C_0V_0}=\dfrac{12-4,0}{0,100}=80\u{mol^{-1}}$ ⇒ $C_0V_0=1,25\times10^{-2}\u{mol}$ ⇒ [[$V_0=50\u{mL}$]]`,
        r`$\ce{CuSO4},\;5\,\ce{H2O_{(s)}}\longrightarrow\ce{Cu^2+_{(aq)} + SO4^2-_{(aq)} + 5H2O_{(l)}}$ ; $m=1,25\times10^{-2}\times249,6$ ⇒ [[$m=3,12\u{g}$]]`,
        r`$V_0+V=4V_0$ ⇒ $V=3V_0$ ⇒ [[$V=150\u{mL}$]]`,
        r`Volume total $200\u{mL}$ : $[\ce{Cu^2+}]=\dfrac{12,5}{200}=$ [[$0,0625$]] ; $[\ce{Na+}]=\dfrac{2\times0,050\times100}{200}=$ [[$0,050$]] ; $[\ce{SO4^2-}]=\dfrac{12,5+5,0}{200}=$ [[$0,0875$]] (en $\u{mol\cdot L^{-1}}$).#Contrôle : $2\times0,0625+0,050=0,175=2\times0,0875$.`] },
    { t: 'La lampe à carbure', pts: '3,5', page: 1,
      intro: r`Dans une lampe de spéléologue, l'eau (en excès) réagit avec le carbure de calcium impur : $\ce{CaC2_{(s)} + 2H2O_{(l)} -> C2H2_{(g)} + Ca(OH)2_{(s)}}$ (1). Avec $m_0=4,0\u{g}$ de carbure impur, on recueille $1,2\u{L}$ d'acétylène $\ce{C2H2}$. On brûle ensuite cet acétylène dans une enceinte contenant $12\u{L}$ d'air (20 % de $\ce{O2}$ en volume) : $\ce{C2H2_{(g)} + O2_{(g)} -> CO2_{(g)} + H2O_{(l)}}$ (2).`,
      qs: [['0,75', r`Montrer que la pureté du carbure (pourcentage massique en $\ce{CaC2}$) est 80 %.`], ['0,5', r`Calculer la masse d'hydroxyde de calcium formée.`], ['0,5', "Équilibrer l'équation (2) avec les plus petits nombres entiers."], ['1', r`Dresser le tableau d'avancement de la réaction (2) et déterminer $x_{max}$ et le réactif limitant.`],
        ['0,75', r`Calculer les volumes des gaz présents à la fin. Quel volume minimal d'air aurait permis de brûler tout l'acétylène ?`]],
      sol: [r`$n(\ce{C2H2})=\dfrac{1,2}{24}=0,050\u{mol}=n(\ce{CaC2})$ ; $m=0,050\times64,0=3,2\u{g}$ ; $\dfrac{3,2}{4,0}$ ⇒ [[80 %]]`, r`$n(\ce{Ca(OH)2})=0,050\u{mol}$ ; $m=0,050\times74,0$ ⇒ [[$m=3,7\u{g}$]]`, r`[[$\ce{2C2H2 + 5O2 -> 4CO2 + 2H2O}$]]`,
        r`$n_0(\ce{O2})=\dfrac{0,20\times12}{24}=0,10\u{mol}$.§` + avance(['\\ce{2C2H2}', '\\ce{5O2}', '\\ce{4CO2}', '\\ce{2H2O}'], 1, [['État initial', '$0$', '$0,050$', '$0,10$', '$0$', '$0$'], ['En cours', '$x$', '$0,050-2x$', '$0,10-5x$', '$4x$', '$2x$'], ['État final', '$x_{max}$', '$0,050-2x_{max}$', '$0,10-5x_{max}$', '$4x_{max}$', '$2x_{max}$']]) + '#' + r`$\ce{C2H2}$ limitant : $x_{max1}=0,025\u{mol}$ ; $\ce{O2}$ limitant : $x_{max2}=0,020\u{mol}$ ⇒ [[$x_{max}=0,020\u{mol}$]] ; réactif limitant : **le dioxygène**.`,
        r`$V(\ce{CO2})=0,080\times24$ ⇒ [[$1,9\u{L}$]] ; $V(\ce{C2H2})=0,010\times24$ ⇒ [[$0,24\u{L}$]] ; diazote : $0,80\times12$ ⇒ [[$9,6\u{L}$]].#Il faut $\dfrac52\times0,050=0,125\u{mol}$ de $\ce{O2}$, soit $3,0\u{L}$ ⇒ [[$V_{air}=15\u{L}$]]`] },
    { t: 'Une bille dans un demi-cylindre', pts: '7,5', page: 2,
      intro: r`Une bille ponctuelle, de masse $m=300\u{g}$, se déplace dans un plan vertical à l'intérieur d'un demi-cylindre $ABC$ de centre $O$ et de rayon $R$ **inconnu**. $M$ est repéré par $\theta=\widehat{BOM}$. **Première expérience** : la piste est lisse et la bille est lancée en $A$ vers le bas avec la vitesse $v_A$. Le graphe donne $v^2$ en fonction de $\cos\theta$ entre $A$ et $B$.`,
      figs: [{ svg: figB(), w: 78 }, { svg: gV, w: 80 }],
      qs: [['1', r`Montrer que $v^2=v_A^2+2gR\cos\theta$.`, 'Première expérience : piste lisse'], ['1', r`Déterminer $v_A$ et $R$ à l'aide du graphe.`], ['0,75', r`Lire $v_B^2$ et en déduire $v_B$.`], ['1,25', r`Montrer que la bille sort du demi-cylindre en $C$ et calculer sa vitesse en $C$. À quelle hauteur monte-t-elle au-dessus de $C$ ?`],
        ['1,25', r`La piste est maintenant rugueuse ; le frottement, tangent à la piste, a l'intensité constante $f$. Lâchée sans vitesse en $A$, la bille remonte jusqu'en $N$ tel que $\widehat{BON}=75°$. Montrer que $f=\dfrac{mg\cos75°}{\frac\pi2+\frac{5\pi}{12}}$ et calculer $f$.`, 'Deuxième expérience : piste rugueuse'],
        ['1,25', r`Calculer, dans la deuxième expérience, la vitesse de la bille à son premier passage en $B$.`], ['1', r`On admet que la bille finit par s'arrêter en $B$. Quelle distance totale a-t-elle parcourue ?`]],
      sol: [r`De $A$ à $M$, la bille descend de $R\cos\theta$ ; piste lisse : $W(\vec R)=0$. TEC : $\dfrac12mv^2-\dfrac12mv_A^2=mgR\cos\theta$, d'où la relation.`,
        r`En $A$, $\cos\theta=0$ : $v_A^2=4,0$ ⇒ [[$v_A=2,0\u{m\cdot s^{-1}}$]]. Coefficient directeur : $2gR=\dfrac{28-4,0}{1,0}=24$ ⇒ [[$R=1,2\u{m}$]]`,
        r`En $B$, $\cos\theta=1$ : $v_B^2=28$ ⇒ [[$v_B=5,3\u{m\cdot s^{-1}}$]]`,
        r`$A$ et $C$ sont au même niveau et la piste est lisse : $\Delta E_c=0$ ⇒ [[$v_C=v_A=2,0\u{m\cdot s^{-1}}$]] : la vitesse n'est pas nulle, **elle sort**, verticalement. $0-\dfrac12mv_C^2=-mgh$ ⇒ [[$h=0,20\u{m}$]]`,
        r`De $A$ à $N$, repos à repos : descente $R\cos75°$, arc $R\left(\dfrac\pi2+\dfrac{5\pi}{12}\right)$. $0=mgR\cos75°-fR\left(\dfrac\pi2+\dfrac{5\pi}{12}\right)$, d'où la relation. $f=\dfrac{0,776}{2,88}$ ⇒ [[$f\approx${q(f, 2, 'N')}$]]`,
        r`$\dfrac12mv_B'^2=mgR-fR\dfrac\pi2=3,60-${n(3.6 - EB, 3)}=${q(EB, 3, 'J')}$ ⇒ [[$v_B'=${q(v(EB, .3), 2, 'm\\cdot s^{-1}')}$]] (au lieu de $4,9$ sans frottement).`,
        r`Repos en $A$, repos en $B$ : $0=mgR-f\,\ell$ ⇒ $\ell=\dfrac{3,60}{${n(f, 3)}}$ ⇒ [[$\ell\approx${n(L, 2)}\u{m}$]], soit environ 3,5 fois la longueur du demi-cercle.`] },
    { t: 'La barrière automatique', pts: '5,5', page: 2,
      intro: r`Une barrière de parking est formée d'une barre homogène $OA$, de masse $m_1=8,0\u{kg}$ et de longueur $\ell=3,0\u{m}$, et d'un contrepoids ponctuel de masse $m_2=20\u{kg}$ fixé de l'autre côté, à $a=50\u{cm}$ de $O$. Elle tourne autour d'un axe horizontal passant par $O$. Moment d'inertie de la barre : $\dfrac13m_1\ell^2$. Elle bascule à partir de la position verticale, avec une vitesse initiale négligeable, jusqu'à l'horizontale.`,
      fig: figG(), w: 66,
      qs: [['0,5', r`Montrer que le moment d'inertie de l'ensemble vaut $29\u{kg\cdot m^2}$.`], ['1,25', r`Calculer le travail du poids de la barre et celui du poids du contrepoids pendant la descente.`], ['1', r`On néglige les frottements. Calculer la vitesse angulaire finale, puis la vitesse de $A$.`], ['1', r`En réalité $\omega=0,80\u{rad\cdot s^{-1}}$. Calculer le moment, supposé constant, du couple de frottement.`],
        ['0,75', r`Un moteur relève la barrière, sans énergie cinétique finale, en $6,0\u{s}$. Calculer sa puissance moyenne.`], ['1', r`Le contrepoids se détache. Calculer la vitesse de $A$ à l'arrivée (même frottement). Conclure.`]],
      sol: [r`$J_\Delta=\dfrac13\times8,0\times3,0^2+20\times0,50^2=24+5,0$ ⇒ [[$29\u{kg\cdot m^2}$]]`,
        r`$G$, milieu de $OA$, descend de $\dfrac\ell2=1,5\u{m}$ : $W_1=80\times1,5$ ⇒ [[$120\u{J}$]] ; le contrepoids monte de $a$ : $W_2=-200\times0,50$ ⇒ [[$-100\u{J}$]]`,
        r`$\dfrac12J_\Delta\omega^2=120-100=20\u{J}$ ⇒ [[$\omega=${q(w0, 2, 'rad\\cdot s^{-1}')}$]] ; $v_A=\ell\omega$ ⇒ [[$v_A\approx3,5\u{m\cdot s^{-1}}$]]`,
        r`$\dfrac12\times29\times0,80^2=${n(E8, 3)}\u{J}$ ; $${n(E8, 3)}=20-\mathcal M_f\dfrac\pi2$ ⇒ [[$\mathcal M_f\approx${n(Mf, 2)}\u{N\cdot m}$]]`,
        r`Du repos au repos : $0=W_m-20-\mathcal M_f\dfrac\pi2$ ⇒ $W_m=20+${n(20 - E8, 3)}=${n(Wm, 3)}\u{J}$ ; $\mathcal P=\dfrac{W_m}{6,0}$ ⇒ [[$\mathcal P\approx${n(Wm / 6, 2)}\u{W}$]]`,
        r`$J'=24\u{kg\cdot m^2}$ : $\dfrac12J'\omega'^2=120-10,7=109,3\u{J}$ ⇒ $\omega'=${n(w1, 3)}\u{rad\cdot s^{-1}}$ ⇒ [[$v_A'\approx${n(3 * w1, 2)}\u{m\cdot s^{-1}}$]], soit près de 4 fois plus vite que d'habitude ($2,4\u{m\cdot s^{-1}}$) : **dangereux**, le contrepoids est un organe de sécurité.`] },
  ] };
if (require.main === module) console.log({ f, EB, vb: v(EB, .3), L, dem: L / 1.2 / Math.PI, w0, E8, Mf, Wm, w1, vA: 3 * w1 });
