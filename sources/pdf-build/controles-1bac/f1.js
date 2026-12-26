const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const EB = 4 - .6 * Math.PI / 2, EC = EB - 1.2, CI = EC / 2, EB2 = EC - 1.2; let ph = .4; for (let i = 0; i < 60; i++) ph -= (4 * (1 - Math.cos(ph)) + .6 * ph - EB2) / (4 * Math.sin(ph) + .6);
const phd = ph * 180 / Math.PI, EB3 = EB2 - 1.2 * ph, dst = EB3 / .8, E = .45 * 3.61, Mf = (2 - E) / 5, T1 = 5 - .25 * 3.61, T2 = 6 + .3 * 3.61 / 4 / .5, Er = .005 * 90.25, th = Er / Mf;
function fig() {
  const w = world(62, 14, 74), a = seq(0, 90).map(t => [1 - cos(t), 1 - sin(t)]), xc = 2.5, xd = xc + 1.35 * cos(30), I = [xc + .929 * cos(30), .4645];
  let s = fill(w, [...a, [xc, 0], [xd, .675]], 82) + track(w, a, { c: S.RED }) + track(w, [[1, 0], [xc, 0]], { c: S.RED }) + track(w, [[xc, 0], [xd, .675]]);
  s += dash(...w.p(0, 1), ...w.p(1, 1)) + dash(...w.p(1, 1), ...w.p(1, 0)) + dash(...w.p(1, 1), ...w.p(...a[20])) + S.ARC(...w.p(1, 1), 15, 180, 225) + S.M(w.X(1) - 20, w.Y(1) + 11, 'θ', { color: S.RED }) + S.M(w.X(1) + 5, w.Y(.45), 'R') + S.BLOCK(w.X(.045), w.Y(.92), { rot: 78, w: 10, h: 7 });
  s += dash(...w.p(xc, 0), w.X(xc) + 66, w.Y(0)) + ang(...w.p(xc, 0), 18, 0, 30, '30°', 27, -4) + S.M(w.X(1.75), w.Y(0) - 7, 'f_2', { color: S.RED }) + S.M(w.X(.6), w.Y(-.06), 'f_1', { color: S.RED });
  s += dot(w, 0, 1, 'A', -6, 0) + dot(w, 1, 1, 'O', 6, -2) + dot(w, ...a[20], 'M', -5, 9) + dot(w, 1, 0, 'B', 0, 11) + dot(w, xc, 0, 'C', 0, 11) + dot(w, ...I, 'I', -2, -5) + dot(w, xd, .675, 'D', 6, 0);
  return S.SVG(w.X(xd) + 14, 88, s);
}
function figP() {
  let s = S.G(20, 100, 6) + S.L(60, 6, 60, 38, { w: 1.4 }) + S.C(60, 38, 26, { fill: '#e4ebf7', stroke: S.INK, w: 1.5 }) + S.C(60, 38, 13, { fill: '#fff', stroke: S.INK, w: 1.3 }) + S.C(60, 38, 1.8) + S.V(68, 35, '(Δ)', { size: 7 });
  s += S.L(34, 38, 34, 84) + S.R(26, 84, 16, 13, { fill: '#fde7c4' }) + S.T(34, 92, 'S_1', { bold: 1, size: 8 }) + S.L(73, 38, 73, 98) + S.R(65, 98, 16, 14, { fill: '#cfe3fb' }) + S.T(73, 106.5, 'S_2', { bold: 1, size: 8 });
  s += S.A(60, 38, 60 - 26 * cos(50), 38 - 26 * sin(50), { c: S.GRY, w: 1 }) + S.M(40, 33, 'R_1', { size: 8 }) + S.A(60, 38, 60 + 13 * cos(-60), 38 + 13 * sin(60), { c: S.GRY, w: 1 }) + S.M(64, 59, 'R_2', { size: 8 }) + S.A(20, 84, 20, 108, { c: S.BLUE }) + S.M(13, 99, 'v_1', { color: S.BLUE }) + S.A(89, 108, 89, 90, { c: S.BLUE }) + S.M(97, 101, 'v_2', { color: S.BLUE });
  return S.SVG(110, 114, s);
}
function figE() {
  const tube = (x, h, col, t1, t2) => S.R(x, 6, 20, 70, { fill: '#cfe3fb' }) + S.R(x, 6, 20, h, { fill: col, rx: 1.5 }) + S.V(x + 10, 86, t1, { size: 7 }) + S.V(x + 10, 95, t2, { size: 7 });
  return S.SVG(300, 98, S.R(4, 62, 292, 14, { fill: '#e2effc', rx: 1 }) + tube(40, 56, '#fdf0d5', 'avant : 108 mL', 'CO, H₂, O₂') + tube(140, 25, '#fdf0d5', 'après : 42 mL', 'CO₂ et O₂') + tube(240, 11, '#fdf0d5', 'après la potasse :', 'V = ?') + S.V(50, 31, 'gaz', { size: 6.8 }) + S.V(150, 21, 'gaz', { size: 6.8 }) + S.A(76, 34, 124, 34, { c: S.ORG }) + S.V(100, 29, 'étincelle', { size: 7.2 }) + S.A(176, 34, 224, 34, { c: S.ORG }) + S.V(200, 29, 'potasse', { size: 7.2 }));
}
module.exports = { meta, n: 1, titre: 'Sel de Glauber (hydrate, mélange) · gaz à l’eau dans l’eudiomètre · rampe circulaire rugueuse et aller-retour · poulie à deux gorges',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; O 16,0 ; Na 23,0 ; S 32,0. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: 'Le sel de Glauber', pts: '3,5', page: 1, left: 1,
      intro: r`Le sel de Glauber est du sulfate de sodium hydraté, de formule $\ce{Na2SO4,\,}n\,\ce{H2O}$ ($n$ entier). On en dissout $m=6,44\u{g}$ dans l'eau distillée pour obtenir $V=200\u{mL}$ de solution $(S)$. L'analyse donne $[\ce{Na+}]=0,20\u{mol\cdot L^{-1}}$.`,
      qs: [['0,75', "Écrire l'équation de la dissolution. Nommer et décrire brièvement ses trois étapes, en précisant le rôle de la polarité de l'eau."], ['0,5', r`Calculer la concentration $C$ de $(S)$ en soluté apporté et $[\ce{SO4^2-}]$.`], ['0,75', r`Déterminer la masse molaire du sel, puis l'entier $n$.`],
        ['1', r`On mélange $V_1=50\u{mL}$ de $(S)$ et $V_2=150\u{mL}$ de solution de chlorure de sodium à $C_2=0,10\u{mol\cdot L^{-1}}$. Calculer les concentrations de tous les ions et vérifier l'électroneutralité.`], ['0,5', r`Quelle masse de sulfate de sodium **anhydre** donnerait la même solution $(S)$ ?`]],
      sol: [r`$\ce{Na2SO4,\,}n\,\ce{H2O_{(s)}}\longrightarrow\ce{2Na+_{(aq)} + SO4^2-_{(aq)}}+n\,\ce{H2O_{(l)}}$.#**Dissociation** : les molécules d'eau, polaires, attirent les ions et affaiblissent la cohésion du cristal ; **solvatation** : chaque ion s'entoure de molécules d'eau orientées ; **dispersion** : les ions solvatés se répartissent dans la solution.`,
        r`$[\ce{Na+}]=2C$ ⇒ [[$C=0,10\u{mol\cdot L^{-1}}$]] ; $[\ce{SO4^2-}]=C$ ⇒ [[$0,10\u{mol\cdot L^{-1}}$]]`,
        r`$n_0=CV=0,10\times0,200=2,0\times10^{-2}\u{mol}$ ; $M=\dfrac{6,44}{2,0\times10^{-2}}$ ⇒ [[$M=322\u{g\cdot mol^{-1}}$]] ; $142+18n=322$ ⇒ [[$n=10$]]`,
        r`Volume total : $200\u{mL}$. $[\ce{Na+}]=\dfrac{0,20\times50+0,10\times150}{200}=$ [[$0,125$]] ; $[\ce{SO4^2-}]=\dfrac{0,10\times50}{200}=$ [[$0,025$]] ; $[\ce{Cl-}]=\dfrac{0,10\times150}{200}=$ [[$0,075$]] (en $\u{mol\cdot L^{-1}}$).#$2[\ce{SO4^2-}]+[\ce{Cl-}]=0,050+0,075=0,125=[\ce{Na+}]$ : **vérifié**.`,
        r`Même quantité de matière : $m'=2,0\times10^{-2}\times142$ ⇒ [[$m'=2,84\u{g}$]]`] },
    { t: "Le gaz à l'eau dans l'eudiomètre", pts: '3,5', page: 1,
      intro: r`Le « gaz à l'eau » est un mélange de monoxyde de carbone $\ce{CO}$ et de dihydrogène $\ce{H2}$. Dans un eudiomètre, on introduit $60\u{mL}$ de ce mélange ($a$ mmol de $\ce{CO}$ et $b$ mmol de $\ce{H2}$) et $48\u{mL}$ de dioxygène, en excès. Après l'étincelle et le retour aux conditions initiales, il reste $42\u{mL}$ de gaz. L'eau formée est liquide ; la potasse absorbe seulement $\ce{CO2}$.`,
      fig: figE(), w: 100,
      qs: [['0,5', "Écrire les équations des deux combustions."], ['0,75', r`Dresser le tableau d'avancement de la combustion de $\ce{CO}$ seule (on note $n_0$ la quantité initiale de $\ce{O2}$ et $x_1$ l'avancement).`], ['0,75', r`Montrer que la quantité de $\ce{O2}$ consommée par les deux réactions vaut $\dfrac{a+b}{2}$, quelle que soit la composition du mélange. La calculer.`],
        ['0,75', r`En déduire $a$ et $b$, puis le pourcentage en volume de $\ce{CO}$ dans le mélange.`], ['0,75', r`Calculer le volume $V$ lu après l'action de la potasse et la masse d'eau formée.`]],
      sol: [r`[[$\ce{2CO + O2 -> 2CO2}$]] et [[$\ce{2H2 + O2 -> 2H2O}$]]`,
        '§' + mmol(avance(['\\ce{2CO}', '\\ce{O2}', '\\ce{2CO2}'], 1, [['État initial', '$0$', '$a$', '$n_0$', '$0$'], ['En cours', '$x_1$', '$a-2x_1$', '$n_0-x_1$', '$2x_1$'], ['État final', '$x_{1max}$', '$a-2x_{1max}=0$', '$n_0-x_{1max}$', '$2x_{1max}=a$']])),
        r`$\ce{O2}$ en excès : $x_{1max}=\dfrac a2$ et, pour $\ce{H2}$, $x_{2max}=\dfrac b2$. $\ce{O2}$ consommé : $x_{1max}+x_{2max}=\dfrac{a+b}2$. Or $a+b=\dfrac{60}{24}=2,5\u{mmol}$ ⇒ [[$1,25\u{mmol}$]]`,
        r`$n_0=\dfrac{48}{24}=2,0\u{mmol}$ : il reste $0,75\u{mmol}$ de $\ce{O2}$. Gaz final : $\dfrac{42}{24}=1,75=a+0,75$ ⇒ [[$a=1,0\u{mmol}$]] et [[$b=1,5\u{mmol}$]] ; $\dfrac{1,0}{2,5}$ ⇒ [[40 % de CO]]`,
        r`Il ne reste que $\ce{O2}$ : $V=0,75\times24$ ⇒ [[$V=18\u{mL}$]] ; $n(\ce{H2O})=b$ : $m=1,5\times10^{-3}\times18$ ⇒ [[$m=27\u{mg}$]]`] },
    { t: 'Rampe circulaire et aller-retour', pts: '8', page: 2,
      intro: r`Un solide $(S)$ ponctuel, de masse $m=400\u{g}$, est lâché sans vitesse en $A$. Il parcourt, dans un plan vertical : un quart de cercle $AB$ de centre $O$ et de rayon $R=1,0\u{m}$, où le frottement, tangent à la piste, a l'intensité constante $f_1=0,60\u{N}$ ; $BC=1,5\u{m}$, horizontal, où $f_2=0,80\u{N}$ ; $CD$, lisse, incliné de 30°. $M$ est repéré par $\theta=\widehat{AOM}$.`,
      fig: fig(), w: 104,
      qs: [['1', r`Calculer le travail du poids et celui du frottement de $A$ à $B$.`, "L'aller"], ['1,25', r`Établir que $v_M=\sqrt{2R\left(g\sin\theta-\dfrac{f_1\,\theta}{m}\right)}$ (θ en rad).`], ['0,75', r`Calculer $v_B$.`], ['0,75', r`Calculer $v_C$.`], ['1', r`$(S)$ s'arrête en $I$ sur $CD$. Calculer $CI$.`],
        ['1', r`Montrer que $(S)$ repasse en $C$ avec la même vitesse, puis calculer sa vitesse en $B$ au retour.`, 'Le retour'], ['1,25', r`$(S)$ remonte sur l'arc jusqu'en $N$. On pose $\varphi=\widehat{BON}$. Établir l'équation vérifiée par $\varphi$ et montrer que $\varphi\approx0,45\u{rad}$ convient.`], ['1', r`Montrer que $(S)$ ne reste pas en $N$. Où s'arrête-t-il définitivement ?`]],
      sol: [r`$W(\vec P)=mgR$ ⇒ [[$4,0\u{J}$]] ; frottement tangent, sur un arc de longueur $\dfrac{\pi R}2$ : $W(\vec f_1)=-f_1\dfrac{\pi R}2$ ⇒ [[$-0,94\u{J}$]]`,
        r`De $A$ à $M$ : descente $R\sin\theta$, longueur de l'arc $R\theta$. TEC : $\dfrac12mv_M^2-0=mgR\sin\theta-f_1R\theta$, d'où la relation.`,
        r`$E_c(B)=4,0-0,942=${q(EB, 3, 'J')}$ ⇒ [[$v_B=${q(v(EB, .4), 3, 'm\\cdot s^{-1}')}$]]`, r`$E_c(C)=${n(EB, 3)}-0,80\times1,5=${q(EC, 3, 'J')}$ ⇒ [[$v_C=${q(v(EC, .4), 3, 'm\\cdot s^{-1}')}$]]`,
        r`$0-E_c(C)=-mg\,CI\sin30°$ ⇒ $CI=\dfrac{${n(EC, 3)}}{2,0}$ ⇒ [[$CI\approx${q(CI, 2, 'm')}$]]`,
        r`De $C$ à $I$ puis à $C$, le travail du poids est nul au total et la piste est lisse : $\Delta E_c=0$, **même vitesse**. $E_c'(B)=${n(EC, 3)}-1,2=${q(EB2, 3, 'J')}$ ⇒ [[$v_B'=${q(v(EB2, .4), 3, 'm\\cdot s^{-1}')}$]]`,
        r`$0-E_c'(B)=-mgR(1-\cos\varphi)-f_1R\varphi$ ⇒ [[$4,0(1-\cos\varphi)+0,60\,\varphi=${n(EB2, 3)}$]].#Pour $\varphi=0,45\u{rad}$ : $0,398+0,270=0,668\approx${n(EB2, 3)}$ : **convient** ($\varphi\approx26°$).`,
        r`En $N$ : $mg\sin\varphi\approx1,7\u{N}>f_1=0,60\u{N}$ : **il redescend**. $E_c''(B)=E_c'(B)-2f_1R\varphi\approx${n(EB2, 3)}-0,54=0,12\u{J}$ ; $d=\dfrac{0,12}{0,80}$ ⇒ [[$d\approx0,15\u{m}$]] : arrêt sur $[BC]$, à $15\u{cm}$ de $B$.`] },
    { t: 'La poulie à deux gorges', pts: '5', page: 2,
      intro: r`Une poulie à deux gorges, de rayons $R_1=20\u{cm}$ et $R_2=10\u{cm}$, tourne autour d'un axe horizontal $(\Delta)$ ; $J_\Delta=1,0\times10^{-2}\u{kg\cdot m^2}$. Deux fils inextensibles, de masse négligeable, enroulés en sens contraires, portent $(S_1)$, $m_1=500\u{g}$, et $(S_2)$, $m_2=600\u{g}$. On lâche le système sans vitesse ; $(S_1)$ descend de $h=1,0\u{m}$.`,
      fig: figP(), w: 43,
      qs: [['0,5', r`Exprimer $v_2$ et la montée $h_2$ de $(S_2)$ en fonction de $v_1$ et $h$.`], ['1,25', r`Sans frottement, montrer que $v_1=\sqrt{\dfrac{2gh\left(m_1-\frac{m_2}{2}\right)}{m_1+\frac{m_2}{4}+\frac{J_\Delta}{R_1^2}}}$ et calculer $v_1$.`], ['1', r`On mesure $v_1=1,9\u{m\cdot s^{-1}}$. Calculer le moment $\mathcal M_f$, supposé constant, du couple de frottement sur l'axe.`],
        ['1,25', r`Calculer alors les tensions $T_1$ et $T_2$ des deux fils.`], ['1', r`À cet instant, les deux fils se détachent. Combien de tours la poulie fait-elle encore ?`]],
      sol: [r`$\omega=\dfrac{v_1}{R_1}=\dfrac{v_2}{R_2}$ ⇒ [[$v_2=\dfrac{v_1}2$]] ; de même [[$h_2=\dfrac h2$]]`,
        r`TEC pour le système : $\dfrac12m_1v_1^2+\dfrac12m_2\dfrac{v_1^2}4+\dfrac12J_\Delta\dfrac{v_1^2}{R_1^2}=m_1gh-m_2g\dfrac h2$, d'où la relation. $v_1=\sqrt{\dfrac{2\times2,0}{0,50+0,15+0,25}}$ ⇒ [[$v_1=2,1\u{m\cdot s^{-1}}$]]`,
        r`$E_c=\dfrac12\times0,90\times1,9^2=${q(E, 3, 'J')}$ ; $\Delta\theta=\dfrac h{R_1}=5,0\u{rad}$ ; $${n(E, 3)}=2,0-\mathcal M_f\times5,0$ ⇒ [[$\mathcal M_f\approx${q(Mf, 2, 'N\\cdot m')}$]]`,
        r`$(S_1)$ seul : $\dfrac12m_1v_1^2=(m_1g-T_1)h$ ⇒ $T_1=5,0-0,90$ ⇒ [[$T_1=4,1\u{N}$]].#$(S_2)$ seul : $\dfrac12m_2v_2^2=(T_2-m_2g)\dfrac h2$ ⇒ $T_2=6,0+\dfrac{0,271}{0,50}$ ⇒ [[$T_2\approx6,5\u{N}$]]`,
        r`$\omega=\dfrac{1,9}{0,20}=9,5\u{rad\cdot s^{-1}}$ ; $0-\dfrac12J_\Delta\omega^2=-\mathcal M_f\,\alpha$ ⇒ $\alpha=\dfrac{${n(Er, 3)}}{${n(Mf, 3)}}=${n(th, 2)}\u{rad}$ ⇒ [[$\approx${n(th / 2 / Math.PI, 2)}\text{ tour}$]]`] },
  ] };
if (require.main === module) console.log({ EB, EC, CI, EB2, ph, phd, EB3, dst, E, Mf, T1, T2, th });
