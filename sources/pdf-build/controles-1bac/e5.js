const { meta, r, n, q, sin, cos, tan, plot, world, seq, track, fill, dot, avance, S, box, dash, ang, v, g } = require('./se');
const I = t => 25 * (1 - Math.exp(-t / 11)), ts = [0, 5, 10, 20, 40, 90], Iv = ts.map(t => +I(t).toFixed(1)), ns = 12000 * sin(4), dp = 375000 / (6000 - ns), vi = Math.sqrt(625 - 5 * 75);
const vth = Math.sqrt(2 * 3 / 2), los = 3 - 2.25, T2 = 8 - .8 * 2.25 / 2, dm = 1.125 / 5.75;
function figCar() {
  let s = S.G(4, 176, 60) + S.PATH('M16,50 V41 Q17,38 24,37 L33,27 Q35,25 39,25 H57 Q61,25 63,27 L72,37 Q82,38 83,43 V50 Z', { fill: '#cfe3fb', w: 1.3 }) + S.PATH('M36,36 L41,29 H49 V36 Z M52,36 V29 H57 L63,36 Z', { fill: '#fff', w: .9 }) + [30, 69].map(x => S.C(x, 52, 7.2, { fill: '#4b5563', stroke: S.INK, w: 1.2 }) + S.C(x, 52, 2.6, { fill: '#fff' })).join('');
  s += S.A(84, 36, 112, 36, { c: S.BLUE }) + S.M(106, 31, 'v_0', { color: S.BLUE }) + S.A(49, 66.5, 20, 66.5, { c: S.RED, w: 1.8 }) + S.M(14, 71, 'f', { color: S.RED }) + S.PL([[150, 60], [150, 34], [170, 34], [170, 60]], { fill: '#f6c9a0', w: 1.2 }) + S.V(160, 29, 'obstacle', { size: 7.4 }) + S.DIMH(76, 84, 150, 'd', { m: 1, size: 9 });
  return S.SVG(180, 82, s);
}
const gV = plot({ W: 250, H: 122, l: 32, x: [0, 150, 25], y: [0, 750, 125], xl: 'd (m)', yl: 'v² (m²·s⁻²)', sub: 5, curves: [{ pts: [[0, 625], [62.5, 0]], lab: [22, 260, '(1)'] }, { pts: [[0, 625], [125, 0]], c: S.GRN, lab: [82, 290, '(2)'] }] });
function figI() {
  const L = 132, x0 = 10, y0 = 92, X = d => x0 + d * cos(30), Y = d => y0 - d * sin(30), px = X(L) + 11, py = Y(L) - 5, R = 11;
  let s = S.PL([[x0, y0], [X(L), Y(L)], [X(L), y0]], { fill: '#eef1f5', close: 1, w: 1.4 }) + S.L(X(L), Y(L), px, py, { w: 2.4 });
  const nx = -sin(30), ny = -cos(30), b = 58;
  s += S.L(X(b + 10) + nx * 6, Y(b + 10) + ny * 6, px + nx * R, py + ny * R, { w: 1.1 }) + S.BLOCK(X(b), Y(b), { rot: -30, w: 20, h: 12 }) + S.C(px, py, R, { fill: '#e4ebf7', stroke: S.INK, w: 1.4 }) + S.C(px, py, 1.7) + S.L(px + R, py, px + R, 52, { w: 1.1 }) + S.R(px + R - 8, 52, 16, 15, { fill: '#cfe3fb' }) + S.T(px + R, 62.5, 'S_2', { bold: 1, size: 8 }) + S.T(X(b) - 12, Y(b) - 13, 'S_1', { bold: 1, size: 8.6 });
  s += S.G(px + R - 16, px + R + 34, y0) + S.DIMV(px + R + 17, 67, y0, 'h', { side: 'right', m: 1, size: 9 }) + S.ARC(x0, y0, 24, 0, 30) + S.V(x0 + 34, y0 - 5, '30°', { size: 7.4, color: S.RED });
  return S.SVG(px + R + 40, 98, s);
}
module.exports = { meta, n: 5, titre: 'Chlorure d’aluminium (bilan de masse) · suivi de la formation du diiode · freinage : v² = f(d) · plan incliné et poulie',
  data: r`Masses molaires (en $\u{g\cdot mol^{-1}}$) : Al 27,0 ; Cl 35,5. Volume molaire des gaz : $V_m=24\u{L\cdot mol^{-1}}$. On prend $g=10\u{N\cdot kg^{-1}}$.`,
  ex: [
    { t: "Synthèse du chlorure d'aluminium", pts: '3,5', page: 1,
      intro: r`On chauffe $m=5,4\u{g}$ de poudre d'aluminium dans un ballon fermé contenant $V=4,8\u{L}$ de dichlore gazeux. Il se forme du chlorure d'aluminium solide : $\ce{Al_{(s)} + Cl2_{(g)} -> AlCl3_{(s)}}$ (équation à équilibrer).`,
      qs: [['0,75', "Équilibrer l'équation, puis calculer les quantités de matière initiales des réactifs."], ['0,75', "Dresser le tableau d'avancement."], ['0,5', r`Déterminer $x_{max}$ et le réactif limitant.`], ['0,5', "Calculer la masse de chlorure d'aluminium formée et la masse d'aluminium restante."],
        ['0,5', "Vérifier que la masse totale du système se conserve."], ['0,5', "Quel volume de dichlore faut-il ajouter pour consommer tout l'aluminium ?"]],
      sol: [r`[[$\ce{2Al + 3Cl2 -> 2AlCl3}$]] ; $n_0(\ce{Al})=\dfrac{5,4}{27,0}$ ⇒ [[$0,20\u{mol}$]] ; $n_0(\ce{Cl2})=\dfrac{4,8}{24}$ ⇒ [[$0,20\u{mol}$]]`,
        '§' + avance(['\\ce{2Al}', '\\ce{3Cl2}', '\\ce{2AlCl3}'], 1, [['État initial', '$0$', '$0,20$', '$0,20$', '$0$'], ['En cours', '$x$', '$0,20-2x$', '$0,20-3x$', '$2x$'], ['État final', '$x_{max}$', '$0,20-2x_{max}$', '$0,20-3x_{max}$', '$2x_{max}$']]),
        r`$\ce{Al}$ limitant : $x_{max1}=0,10\u{mol}$ ; $\ce{Cl2}$ limitant : $x_{max2}=\dfrac{0,20}{3}=0,067\u{mol}$ ⇒ [[$x_{max}=6,7\times10^{-2}\u{mol}$]] ; réactif limitant : **le dichlore**.`,
        r`$m(\ce{AlCl3})=2x_{max}\times133,5$ ⇒ [[$17,8\u{g}$]] ; $n(\ce{Al})=0,20-0,133=0,067\u{mol}$ ⇒ [[$m(\ce{Al})=1,8\u{g}$]]`,
        r`Au début : $5,4+0,20\times71,0=5,4+14,2=19,6\u{g}$. À la fin : $17,8+1,8=19,6\u{g}$ : **la masse se conserve**.`,
        r`Pour $0,20\u{mol}$ d'aluminium il faut $\dfrac32\times0,20=0,30\u{mol}$ de $\ce{Cl2}$. Il manque $0,10\u{mol}$ ⇒ [[$V=2,4\u{L}$]]`] },
    { t: 'Suivi de la formation du diiode', pts: '3,5', page: 1, left: 1,
      intro: r`À $t=0$, on mélange $V_1=50\u{mL}$ de solution d'iodure de potassium $(\ce{K+}+\ce{I-})$ à $0,40\u{mol\cdot L^{-1}}$ et $V_2=50\u{mL}$ de solution de peroxodisulfate de potassium $(2\,\ce{K+}+\ce{S2O8^2-})$ à $0,050\u{mol\cdot L^{-1}}$. L'équation est : $\ce{S2O8^2-_{(aq)} + 2I-_{(aq)} -> I2_{(aq)} + 2SO4^2-_{(aq)}}$. On mesure la concentration du diiode, seule espèce colorée :`,
      table: [['$t$ (min)', ...ts.map(String)], ['$[\\ce{I2}]$ ($\\u{mmol\\cdot L^{-1}}$)', ...Iv.map(a => a.toFixed(1).replace('.', ','))]],
      qs: [['0,5', r`Calculer les quantités de matière initiales des ions $\ce{I-}$ et $\ce{S2O8^2-}$.`], ['0,75', "Dresser le tableau d'avancement."], ['0,5', r`Déterminer $x_{max}$ et le réactif limitant.`],
        ['0,75', r`Exprimer $x$ en fonction de $[\ce{I2}]$ et du volume total. Calculer $x$ à $t=10\u{min}$, puis les quantités de $\ce{I-}$ et de $\ce{S2O8^2-}$ à cet instant.`],
        ['0,5', r`La transformation est-elle terminée à $t=90\u{min}$ ? Justifier.`], ['0,5', r`Calculer les concentrations des ions $\ce{I-}$ et $\ce{SO4^2-}$ à l'état final.`]],
      sol: [r`$n_0(\ce{I-})=0,40\times0,050$ ⇒ [[$2,0\times10^{-2}\u{mol}$]] ; $n_0(\ce{S2O8^2-})=0,050\times0,050$ ⇒ [[$2,5\times10^{-3}\u{mol}$]]`,
        '§' + avance(['\\ce{S2O8^2-}', '\\ce{2I-}', '\\ce{I2}', '\\ce{2SO4^2-}'], 1, [['État initial', '$0$', '$2,5\\cdot10^{-3}$', '$2,0\\cdot10^{-2}$', '$0$', '$0$'], ['En cours', '$x$', '$2,5\\cdot10^{-3}-x$', '$2,0\\cdot10^{-2}-2x$', '$x$', '$2x$'], ['État final', '$x_{max}$', '$2,5\\cdot10^{-3}-x_{max}$', '$2,0\\cdot10^{-2}-2x_{max}$', '$x_{max}$', '$2x_{max}$']]),
        r`$\ce{S2O8^2-}$ limitant : $x_{max1}=2,5\times10^{-3}\u{mol}$ ; $\ce{I-}$ limitant : $x_{max2}=1,0\times10^{-2}\u{mol}$ ⇒ [[$x_{max}=2,5\times10^{-3}\u{mol}$]] ; réactif limitant : $\ce{S2O8^2-}$.`,
        r`$n(\ce{I2})=x$ ⇒ [[$x=[\ce{I2}]\,(V_1+V_2)$ ]]. À $10\u{min}$ : $x=${n(Iv[2], 3)}\times10^{-3}\times0,100$ ⇒ [[$x\approx${q(Iv[2] * 1e-4, 2, 'mol')}$]].#$n(\ce{I-})=2,0\times10^{-2}-2x\approx${q(.02 - 2e-4 * Iv[2], 2, 'mol')}$ ; $n(\ce{S2O8^2-})=2,5\times10^{-3}-x\approx${q(2.5e-3 - 1e-4 * Iv[2], 2, 'mol')}$.`,
        r`À $90\u{min}$ : $x=25,0\times10^{-3}\times0,100=2,5\times10^{-3}\u{mol}=x_{max}$ : **oui, elle est terminée**.`,
        r`$[\ce{I-}]=\dfrac{2,0\times10^{-2}-5,0\times10^{-3}}{0,100}$ ⇒ [[$0,15\u{mol\cdot L^{-1}}$]] ; $[\ce{SO4^2-}]=\dfrac{2x_{max}}{0,100}$ ⇒ [[$0,050\u{mol\cdot L^{-1}}$]]`] },
    { t: "Distance d'arrêt d'une voiture", pts: '7,5', page: 2,
      intro: r`Une voiture de masse $m=1200\u{kg}$ roule à $v_0=90\u{km\cdot h^{-1}}$ sur une route horizontale. Le conducteur freine : l'ensemble des frottements équivaut à une force constante $\vec f$, opposée au mouvement. Le graphe donne $v^2$ en fonction de la distance $d$ parcourue depuis le début du freinage, sur route sèche et sur route mouillée. On néglige le mouvement propre des roues.`,
      figs: [{ svg: figCar(), w: 78 }, { svg: gV, w: 88 }],
      qs: [['1', r`Faire le bilan des forces exercées sur la voiture pendant le freinage. Préciser le travail de chacune.`, 'Le freinage'], ['1,25', r`Montrer que $v^2=v_0^2-\dfrac{2f}{m}\,d$. Justifier l'allure du graphe.`],
        ['1,25', r`Attribuer chaque droite à un état de la route, en justifiant. Calculer l'intensité $f$ dans chaque cas.`], ['1', r`Le conducteur réagit pendant $1,0\u{s}$ avant de freiner. Calculer la distance d'arrêt totale sur chaque route.`, 'Sécurité routière'],
        ['1', r`Sur route mouillée, un obstacle apparaît à $100\u{m}$. À quelle vitesse la voiture le heurte-t-elle, en tenant compte du temps de réaction ?`], ['0,75', r`De quelle hauteur faudrait-il laisser tomber la voiture, sans vitesse initiale, pour qu'elle atteigne cette vitesse ?`],
        ['1,25', r`La voiture freine maintenant sur une route sèche en **descente** de 4°. Établir l'expression de la distance de freinage, puis la calculer.`]],
      sol: [r`$\vec P$ et la composante normale $\vec R_N$ sont perpendiculaires au déplacement : travaux **nuls**. $\vec f$ est opposée au mouvement : $W(\vec f)=-f\,d$, **résistant**.`,
        r`TEC : $\dfrac12mv^2-\dfrac12mv_0^2=-f\,d$, d'où la relation. $v^2$ est une fonction affine décroissante de $d$ : deux **segments de droite** de même ordonnée à l'origine $v_0^2=625\u{m^2\cdot s^{-2}}$.`,
        r`Sur route sèche, le frottement est plus grand et l'arrêt plus court : (1) **sèche**, (2) **mouillée**. $v=0$ ⇒ $f=\dfrac{mv_0^2}{2d}$. (1) : $f=\dfrac{1200\times625}{2\times62,5}$ ⇒ [[$f_1=6,0\times10^3\u{N}$]] ; (2) : $d=125\u{m}$ ⇒ [[$f_2=3,0\times10^3\u{N}$]]`,
        r`Pendant la réaction : $25\times1,0=25\u{m}$. Route sèche : $25+62,5$ ⇒ [[$87,5\u{m}$]] ; route mouillée : $25+125$ ⇒ [[$150\u{m}$]]`,
        r`Il reste $75\u{m}$ de freinage : $v^2=625-\dfrac{2\times3000}{1200}\times75=250$ ⇒ [[$v\approx${n(vi, 3)}\u{m\cdot s^{-1}}$]], soit environ $57\u{km\cdot h^{-1}}$.`,
        r`Chute libre : $\dfrac12mv^2=mgh$ ⇒ $h=\dfrac{v^2}{2g}=\dfrac{250}{20}$ ⇒ [[$h=12,5\u{m}$]]`,
        r`Le poids est moteur : $0-\dfrac12mv_0^2=mgd'\sin4°-f_1d'$ ⇒ [[$d'=\dfrac{mv_0^2}{2(f_1-mg\sin4°)}$]] ; $d'=\dfrac{375\,000}{6000-837}$ ⇒ [[$d'\approx${n(dp, 2)}\u{m}$]]`] },
    { t: 'Plan incliné et poulie', pts: '5,5', page: 2,
      intro: r`Un fil inextensible, de masse négligeable, relie $(S_1)$, de masse $m_1=1,0\u{kg}$, posé sur un plan incliné de 30°, à $(S_2)$, de masse $m_2=0,80\u{kg}$. Il passe sans glisser sur une poulie de rayon $r=10\u{cm}$ et de moment d'inertie $J_\Delta=2,0\times10^{-3}\u{kg\cdot m^2}$. On lâche le système sans vitesse ; $(S_2)$ descend de $h=1,0\u{m}$ et touche le sol.`,
      fig: figI(), w: 66,
      qs: [['1', r`Calculer les travaux des poids de $(S_1)$ et de $(S_2)$ pendant cette descente.`], ['1,5', r`On néglige les frottements. Montrer que la vitesse de $(S_2)$ au sol est $v=\sqrt{\dfrac{2gh(m_2-m_1\sin30°)}{m_1+m_2+J_\Delta/r^2}}$. Calculer $v$.`],
        ['1', r`En réalité $v=1,5\u{m\cdot s^{-1}}$, à cause du frottement $f$ du plan sur $(S_1)$. Calculer $f$.`], ['1', r`Dans ce cas, calculer la tension du fil du côté de $(S_2)$.`],
        ['1', r`$(S_2)$ s'arrête au sol et le fil se détend. Quelle distance $(S_1)$ parcourt-il encore vers le haut ?`]],
      sol: [r`$W(\vec P_1)=-m_1gh\sin30°$ ⇒ [[$-5,0\u{J}$]] ; $W(\vec P_2)=m_2gh$ ⇒ [[$8,0\u{J}$]]`,
        r`TEC : $\dfrac12m_1v^2+\dfrac12m_2v^2+\dfrac12J_\Delta\omega^2=m_2gh-m_1gh\sin30°$ avec $\omega=\dfrac vr$, d'où la relation. $v=\sqrt{\dfrac{2\times3,0}{1,0+0,80+0,20}}$ ⇒ [[$v=${q(vth, 2, 'm\\cdot s^{-1}')}$]]`,
        r`$E_c=\dfrac12\times2,0\times1,5^2=2,25\u{J}$ ; $2,25=3,0-f\,h$ ⇒ [[$f=0,75\u{N}$]]`,
        r`$(S_2)$ seul : $\dfrac12m_2v^2-0=m_2gh-T_2h$ ⇒ $T_2=8,0-0,90$ ⇒ [[$T_2=7,1\u{N}$]]`,
        r`$(S_1)$ seul : $0-\dfrac12m_1v^2=-(m_1g\sin30°+f)\,d$ ⇒ $d=\dfrac{1,125}{5,75}$ ⇒ [[$d\approx0,20\u{m}$]]`] },
  ] };
if (require.main === module) console.log({ Iv, dp, vi, kmh: vi * 3.6, vth, T2, dm });
