const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, mmol } = require('./sm');
const EA = 78.75, WAB = 7000 * sin(35) - 600, EB = EA + WAB, vB = v(EB, 70), EC = EB + 4200 * (1 - cos(35)), vC = v(EC, 70), ED = 1260, f2 = (EC - ED) / 12, up = 1400 * sin(20), EE = ED - up, vE = v(EE, 70), f2m = (EC - up) / 12, EF = EE + 1750, vF = v(EF, 70), Rw = 700 + EF / 1.2, Es = EA + 7000 * sin(35) - 2500 + 4200 * (1 - cos(35)), ds = Es / f2;
const Pp = 20 * 100 + .5 * 20 * 9, Pmm = Pp / .7, Mp = Pmm / (1450 * Math.PI / 30), H = 10 * sin(35) + 6 * (1 - cos(35)) - 2 * sin(20) + 2.5, WP = 700 * H, Wf = -600 - f2 * 12;
const nA = 1e5 * 1.5e-3 / (8.31 * 300), nB = .8e5 * 1e-3 / (8.31 * 300);
function fig() {
  const w = world(12.6, 34, 46), R = 6, xb = 10 * cos(35), O = [xb + R * sin(35), R], arc = seq(35, 0).map(t => [O[0] - R * sin(t), R - R * cos(t)]), zA = arc[0][1] + 10 * sin(35), xc = O[0], xd = xc + 7, xe = xd + 2.6 * cos(20), ze = 2.6 * sin(20), zp = ze - 2.5, yB = w.Y(zp);
  // meme echelle partout sauf CD et DE (schema non a l'echelle)
  const W = world(9.6, 34, 78), p = (x, z) => W.p(x, z);
  let s = S.PL([...[[0, zA], ...arc, [xd, 0], [xe, ze]].map(q => p(...q)), p(xe, zp - 1.6), p(0, zp - 1.6)], { c: 'none', w: 0, fill: '#eef1f5', close: true }) + S.PL([p(xe, zp), p(xe + 8, zp), p(xe + 8, zp - 1.6), p(xe, zp - 1.6)], { c: 'none', w: 0, fill: '#bfdcf7', close: true }) + S.PL([p(xe, ze), p(xe, zp - 1.6), p(xe + 8, zp - 1.6), p(xe + 8, zp + .4)], { w: 1.6 }) + S.L(...p(xe, zp), ...p(xe + 8, zp), { c: S.BLUE, w: 1 });
  s += track(W, [[0, zA], arc[0]], { c: S.RED }) + track(W, arc) + track(W, [[xc, 0], [xd, 0]], { c: S.RED }) + track(W, [[xd, 0], [xe, ze]]);
  const vx = 4.6, vz = 1.9, tf = (vz + Math.sqrt(vz * vz + 20 * 2.5)) / 10, fl = seq(0, tf).map(t => [xe + vx * t, ze + vz * t - 5 * t * t]), Fp = fl[40];
  s += S.PL(fl.map(q => p(...q)), { c: S.BLUE, w: 1.2, dash: '4 2.5' });
  const a = p(2.1, zA - 1.47); s += `<g transform="translate(${a[0]} ${a[1]}) rotate(35)"><ellipse cx="0" cy="-3.4" rx="8" ry="3.2" fill="#f59e0b" stroke="${S.INK}"/></g>` + S.C(a[0] + 3, a[1] - 11, 3.2, { fill: '#fde7c4', stroke: S.INK }) + S.L(a[0] + 2.4, a[1] - 8, a[0] + 1, a[1] - 3, { c: S.BLUE, w: 2.2 });
  s += dash(...p(arc[0][0], arc[0][1]), p(arc[0][0], 0)[0] - 40, p(0, arc[0][1])[1]) + ang(...p(...arc[0]), 20, 145, 180, '35°', -29, -4) + dash(...p(...O), ...p(...arc[0])) + dash(...p(...O), ...p(xc, 0)) + dash(...p(...O), ...p(...arc[20])) + S.ARC(...p(...O), 22, 252.5, 270) + S.M(p(...O)[0] - 5, p(...O)[1] + 31, 'θ', { color: S.RED }) + S.M(p(...O)[0] + 5, p(...O)[1] + 30, 'r');
  s += dash(...p(xd, 0), ...p(xe + 1.2, 0)) + ang(...p(xd, 0), 17, 0, 20, '20°', 8, -13) + S.DIMV(p(xe + 7.2, 0)[0], p(0, ze)[1], p(0, zp)[1], '2,5 m', { size: 7.4 }) + dash(...p(xe, ze), ...p(xe + 7.6, ze)) + S.V(p(xe + 2.1, 0)[0], p(0, zp - 1.1)[1], 'bassin', { size: 7.2 });
  // pompe
  s += S.PL([[p(0, 0)[0] - 10, p(0, zp)[1] + 4], [p(0, 0)[0] - 10, p(0, zA)[1] - 6], [p(0, 0)[0] - 1, p(0, zA)[1] - 6]], { c: S.BLUE, w: 3 }) + S.C(p(0, 0)[0] - 10, p(0, zp)[1] + 2, 7, { fill: '#e4ebf7', stroke: S.INK, w: 1.3 }) + S.V(p(0, 0)[0] - 10, p(0, zp)[1] + 17, 'pompe', { size: 7.2 });
  s += dot(W, 0, zA, 'A', 6, 14) + dot(W, ...arc[0], 'B', -6, 9) + dot(W, ...arc[20], 'M', -4, 10) + dot(W, xc, 0, 'C', 0, 11) + dot(W, xd, 0, 'D', 0, 11) + dot(W, xe, ze, 'E', -2, -5) + dot(W, Fp[0], zp, 'F', 0, 11) + S.P(p(...O)[0] + 6, p(...O)[1] + 1, 'O') + S.V((p(xc, 0)[0] + p(xd, 0)[0]) / 2, p(0, 0)[1] - 4, 'freinage', { size: 7, color: S.RED });
  return S.SVG(p(xe + 8, 0)[0] + 6, p(0, zp)[1] + 22, s);
}
function figBa() {
  const b = (x, r, col, t1, t2) => S.C(x, 44, r, { fill: col, stroke: S.INK, w: 1.4 }) + S.T(x, 42, t1, { bold: 1, size: 9 }) + S.V(x, 53, t2, { size: 7.4 });
  let s = S.L(70, 41, 146, 41, { w: 1.3 }) + S.L(70, 47, 146, 47, { w: 1.3 }) + b(44, 32, '#e2effc', 'NH₃', '1,5 L') + b(172, 27, '#fdf0d5', 'HCl', '1,0 L') + S.R(104, 38, 8, 12, { fill: '#8a94a6', rx: 1 }) + S.L(108, 38, 108, 30, { w: 1.6 }) + S.L(102, 30, 114, 30, { w: 2.2 }) + S.V(108, 25, 'robinet', { size: 7.4 }) + S.V(44, 88, 'ballon A', { size: 7.6 }) + S.V(172, 84, 'ballon B', { size: 7.6 });
  return S.SVG(206, 92, s);
}
module.exports = { meta, n: 6, titre: 'L’alun de potassium (hydrate, mélange équivalent) · ammoniac et chlorure d’hydrogène : deux ballons reliés · parc aquatique : pompe, toboggan, freinage, saut et bassin (un seul parcours)',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; N 14,0 ; O 16,0 ; Cl 35,5 ; alun $\ce{KAl(SO4)2},\;12\,\ce{H2O}$ 474. $R=8,31\u{Pa\cdot m^3\cdot mol^{-1}\cdot K^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: "L'alun de potassium", pts: '3,5', page: 1,
      intro: r`L'alun, utilisé pour clarifier l'eau et arrêter les petits saignements, est un solide ionique de formule $\ce{KAl(SO4)2},\;12\,\ce{H2O}$. On en dissout $m=9,48\u{g}$ dans l'eau distillée pour obtenir $V=200\u{mL}$ de solution $(S)$. On suppose que les ions ne réagissent pas entre eux.`,
      qs: [['0,5', "Écrire l'équation de la dissolution. Quel est le pourcentage massique d'eau dans l'alun ?"], ['0,75', "Calculer les concentrations effectives des trois ions."], ['0,5', "Vérifier que la solution est électriquement neutre."],
        ['1,25', r`On veut obtenir une solution **identique** à $(S)$, de même volume, en mélangeant un volume $V_1$ de sulfate de potassium à $C_1=0,20\u{mol\cdot L^{-1}}$, un volume $V_2$ de sulfate d'aluminium $(2\,\ce{Al^3+}+3\,\ce{SO4^2-})$ à $C_2=0,10\u{mol\cdot L^{-1}}$ et de l'eau. Calculer $V_1$, $V_2$ et le volume d'eau. Vérifier que $[\ce{SO4^2-}]$ est bien la même.`], ['0,5', r`Quel volume d'eau faut-il ajouter à $50\u{mL}$ de $(S)$ pour que $[\ce{SO4^2-}]=0,040\u{mol\cdot L^{-1}}$ ?`]],
      sol: [r`$\ce{KAl(SO4)2},\;12\,\ce{H2O_{(s)}}\longrightarrow\ce{K+_{(aq)} + Al^3+_{(aq)} + 2SO4^2-_{(aq)} + 12H2O_{(l)}}$ ; $\dfrac{12\times18,0}{474}$ ⇒ [[45,6 %]]`,
        r`$n=\dfrac{9,48}{474}=0,020\u{mol}$ ; $C=\dfrac nV=0,10\u{mol\cdot L^{-1}}$ ⇒ $[\ce{K+}]=$ [[$0,10$]] ; $[\ce{Al^3+}]=$ [[$0,10$]] ; $[\ce{SO4^2-}]=2C=$ [[$0,20$]] (en $\u{mol\cdot L^{-1}}$).`,
        r`$[\ce{K+}]+3[\ce{Al^3+}]=0,10+0,30=0,40$ et $2[\ce{SO4^2-}]=0,40$ : **neutre**.`,
        r`Il faut $0,020\u{mol}$ de $\ce{K+}$ : $2C_1V_1=0,020$ ⇒ [[$V_1=50\u{mL}$]] ; $0,020\u{mol}$ de $\ce{Al^3+}$ : $2C_2V_2=0,020$ ⇒ [[$V_2=100\u{mL}$]] ; eau : [[$50\u{mL}$]].#$n(\ce{SO4^2-})=C_1V_1+3C_2V_2=0,010+0,030=0,040\u{mol}$, soit $\dfrac{0,040}{0,200}=0,20\u{mol\cdot L^{-1}}$ : **vérifié**.`,
        r`La concentration est divisée par 5 : volume final $250\u{mL}$ ⇒ ajouter [[$200\u{mL}$]]`] },
    { t: 'Deux ballons reliés', pts: '3,5', page: 1,
      intro: r`Le ballon A, de volume $V_A=1,5\u{L}$, contient de l'ammoniac sous la pression $P_A=1,0\times10^5\u{Pa}$. Le ballon B, de volume $V_B=1,0\u{L}$, contient du chlorure d'hydrogène sous la pression $P_B=8,0\times10^4\u{Pa}$. On ouvre le robinet : une fumée blanche de chlorure d'ammonium apparaît, $\ce{NH3_{(g)} + HCl_{(g)} -> NH4Cl_{(s)}}$. La température finale est égale à la température initiale $T=300\u{K}$. On néglige le volume du solide et du tube.`,
      fig: figBa(), w: 78,
      qs: [['0,5', "Calculer les quantités de matière initiales des deux gaz."], ['0,75', "Dresser le tableau d'avancement."], ['0,75', r`Déterminer $x_{max}$ et le réactif limitant. En déduire la masse de chlorure d'ammonium formée.`], ['1', r`Montrer que la pression finale est $P_f=\dfrac{P_AV_A-P_BV_B}{V_A+V_B}$ et la calculer.`],
        ['0,5', r`Quelle valeur de $P_B$ donnerait une pression finale pratiquement nulle ? Interpréter.`]],
      sol: [r`$n=\dfrac{PV}{RT}$ : $n(\ce{NH3})=\dfrac{1,0\times10^5\times1,5\times10^{-3}}{8,31\times300}$ ⇒ [[$6,0\times10^{-2}\u{mol}$]] ; $n(\ce{HCl})$ ⇒ [[$3,2\times10^{-2}\u{mol}$]]`,
        '§' + avance(['\\ce{NH3}', '\\ce{HCl}', '\\ce{NH4Cl}'], 1, [['État initial', '$0$', '$6,0\\cdot10^{-2}$', '$3,2\\cdot10^{-2}$', '$0$'], ['En cours', '$x$', '$6,0\\cdot10^{-2}-x$', '$3,2\\cdot10^{-2}-x$', '$x$'], ['État final', '$x_{max}$', '$6,0\\cdot10^{-2}-x_{max}$', '$3,2\\cdot10^{-2}-x_{max}$', '$x_{max}$']]),
        r`$\ce{NH3}$ limitant : $x_{max1}=6,0\times10^{-2}\u{mol}$ ; $\ce{HCl}$ limitant : $x_{max2}=3,2\times10^{-2}\u{mol}$ ⇒ [[$x_{max}=3,2\times10^{-2}\u{mol}$]] ; réactif limitant : $\ce{HCl}$. $m=x_{max}\times53,5$ ⇒ [[$m\approx1,7\u{g}$]]`,
        r`Il ne reste que l'ammoniac : $n_f=\dfrac{P_AV_A}{RT}-\dfrac{P_BV_B}{RT}$, dans le volume $V_A+V_B$ : $P_f=\dfrac{n_fRT}{V_A+V_B}$, d'où la relation. $P_f=\dfrac{150-80}{2,5\times10^{-3}}$ ⇒ [[$P_f=2,8\times10^4\u{Pa}$]]`,
        r`$P_BV_B=P_AV_A$ ⇒ [[$P_B=1,5\times10^5\u{Pa}$]] : mélange **stœchiométrique**, tous les gaz deviennent solides.`] },
    { t: 'Le parc aquatique', pts: '13', page: 2,
      intro: r`Un enfant et sa bouée forment un solide ponctuel de masse $m=70\u{kg}$. Il part de $A$ avec la vitesse $v_A=1,5\u{m\cdot s^{-1}}$ et suit : $AB=10\u{m}$, incliné de 35°, arrosé (frottement $f_1=60\u{N}$) ; l'arc lisse $BC$ de centre $O$ et de rayon $r=6,0\u{m}$ ; $CD=12\u{m}$, horizontal, où l'eau le freine avec une force constante $f_2$ ; $DE=2,0\u{m}$, lisse, incliné de 20°. Il quitte la piste en $E$ et touche l'eau du bassin en $F$, à $2,5\u{m}$ au-dessous de $E$. Le schéma n'est pas à l'échelle.`,
      fig: fig(), w: 142,
      qs: [['1,25', r`Une pompe élève chaque minute $1200\u{L}$ d'eau de $10\u{m}$ et la rejette en haut à $3,0\u{m\cdot s^{-1}}$. L'eau du bassin est au repos. Calculer la puissance utile de la pompe (1 L d'eau a une masse de $1\u{kg}$).`, 'La pompe'], ['1', r`Le rendement est 70 % et le moteur tourne à $1450\u{tr\cdot min^{-1}}$. Calculer la puissance du moteur et le moment de son couple.`],
        ['1,25', r`Montrer que $v_B=\sqrt{v_A^2+2\,AB\left(g\sin35°-\dfrac{f_1}m\right)}$ et calculer $v_B$.`, 'La descente ABC'], ['1,25', r`Un point $M$ de l'arc est repéré par $\theta=\widehat{COM}$. Exprimer $v_M$ en fonction de $v_B$, $g$, $r$ et θ, puis calculer $v_C$.`],
        ['1', r`On mesure $v_D=6,0\u{m\cdot s^{-1}}$. Calculer $f_2$.`, 'Freinage et saut'], ['1', r`Calculer $v_E$.`], ['1', r`Quelle est la plus grande valeur de $f_2$ qui permet encore d'atteindre $E$ ?`], ['1,25', r`L'air est négligé. Calculer $v_F$. Dépend-elle de l'inclinaison de la vitesse en $E$ ?`],
        ['1,25', r`L'ensemble s'arrête après s'être enfoncé verticalement de $1,2\u{m}$. Calculer la force verticale moyenne exercée par l'eau.`], ['1,25', r`Un jour, $AB$ n'est pas arrosé : $f_1$ devient $250\u{N}$, sans autre changement. Montrer que l'enfant s'arrête sur $CD$ et préciser où.`, 'Sécurité et bilan'],
        ['1,5', r`Dans le cas normal, calculer le travail total du poids et celui des frottements entre $A$ et $F$. Vérifier le théorème de l'énergie cinétique entre $A$ et $F$.`]],
      sol: [r`Chaque seconde : $20\u{kg}$. TEC : $W=mgh+\dfrac12mv^2=20\times10\times10+\dfrac12\times20\times9,0=2090\u{J}$ ⇒ [[$\mathcal P_u=2,09\u{kW}$]]`,
        r`$\mathcal P=\dfrac{2090}{0,70}$ ⇒ [[$\mathcal P\approx3,0\u{kW}$]] ; $\omega=\dfrac{2\pi\times1450}{60}=152\u{rad\cdot s^{-1}}$ ; $\mathcal M=\dfrac{\mathcal P}\omega$ ⇒ [[$\mathcal M\approx${n(Mp, 2)}\u{N\cdot m}$]]`,
        r`$\dfrac12mv_B^2-\dfrac12mv_A^2=mg\,AB\sin35°-f_1AB$, d'où la relation. $v_B=\sqrt{2,25+20\times(5,74-0,857)}$ ⇒ [[$v_B=${q(vB, 3, 'm\\cdot s^{-1}')}$]]`,
        r`De $B$ à $M$, la descente vaut $r(\cos\theta-\cos35°)$ ⇒ [[$v_M=\sqrt{v_B^2+2gr(\cos\theta-\cos35°)}$]]. En $C$, $\theta=0$ : $v_C=\sqrt{${n(vB * vB, 3)}+120\times0,181}$ ⇒ [[$v_C=${q(vC, 3, 'm\\cdot s^{-1}')}$]]`,
        r`$E_c(D)-E_c(C)=-f_2\,CD$ ⇒ $f_2=\dfrac{${n(EC, 3)}-1,26\times10^3}{12}$ ⇒ [[$f_2\approx${q(f2, 2, 'N')}$]]`.replace('4,25\\times10^{3}', '4,25\\times10^3'),
        r`$\dfrac12mv_E^2=1260-mg\,DE\sin20°=1260-479=${n(EE, 3)}\u{J}$ ⇒ [[$v_E=${q(vE, 2, 'm\\cdot s^{-1}')}$]]`,
        r`Cas limite $v_E=0$ : il faut $E_c(D)=479\u{J}$ ⇒ $f_{2max}=\dfrac{4253-479}{12}$ ⇒ [[$f_{2max}\approx${q(f2m, 3, 'N')}$]]`,
        r`Seul le poids travaille : $\dfrac12mv_F^2=${n(EE, 3)}+70\times10\times2,5=2531\u{J}$ ⇒ [[$v_F=${q(vF, 2, 'm\\cdot s^{-1}')}$]]. **Non** : le travail du poids ne dépend que de la dénivellation.`,
        r`$0-2531=(mg-F_e)\times1,2$ ⇒ $F_e=700+2109$ ⇒ [[$F_e\approx${q(Rw, 2, 'N')}$]], vers le haut.`,
        r`$E_c(C)=78,75+4015-2500+759=${q(Es, 4, 'J')}$. Distance d'arrêt sur $CD$ : $\dfrac{${n(Es, 4)}}{${n(f2, 3)}}\approx${n(ds, 2)}\u{m}<12\u{m}$ ⇒ [[arrêt sur $CD$, à $${n(ds, 2)}\u{m}$ de $C$]]`,
        r`Dénivellation de $A$ à $F$ : $5,74+1,09-0,68+2,5=8,64\u{m}$ ⇒ [[$W(\vec P)\approx6,05\times10^3\u{J}$]] ; frottements : $-600-${n(f2, 3)}\times12$ ⇒ [[$\approx-3,59\times10^3\u{J}$]].#$\sum W\approx2,45\times10^3\u{J}$ et $E_c(F)-E_c(A)=2531-79\approx2,45\times10^3\u{J}$ : **vérifié**.`] },
  ] };
if (require.main === module) console.log({ EB, vB, EC, vC, f2, EE, vE, f2m, EF, vF, Rw, Es, ds, Pmm, Mp, H, WP, Wf, s: WP + Wf, dE: EF - EA, nA, nB, m: nB * 53.5 });
