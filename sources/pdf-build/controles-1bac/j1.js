const { meta, r, n, q, sin, cos, tan, plot, seq, S, box, dash, ang } = require('./se1'); const D = `$R=8,31\\u{J\\cdot K^{-1}\\cdot mol^{-1}}$ ; $N_A=6,02\\times10^{23}\\u{mol^{-1}}$ ; $T=\\theta+273$ (K et °C)`;
const figB = S.SVG(230, 78, S.PATH('M20,24 Q20,14 32,14 H58 Q70,14 70,24 V66 Q70,72 62,72 H28 Q20,72 20,66 Z', { fill: '#9ccaf0', w: 1.4 }) + S.R(38, 6, 14, 8, { fill: '#6b7280' }) + S.V(45, 42, 'butane', { size: 7.8 }) + S.V(45, 54, '12 kg', { size: 7.8 }) + S.PATH('M52,9 H96 V50 H112', { c: S.ORG, w: 2 }) + S.R(112, 46, 74, 26, { fill: '#e5e7eb' }) + S.L(126, 44, 172, 44, { w: 2 }) + [134, 142, 150, 158, 166].map(x => S.PATH(`M${x},43 q-3,-5 0,-10 q3,5 0,10`, { c: S.BLUE, w: 1.2 })).join('') + S.V(149, 62, 'cuisinière', { size: 7.6 }));
function figM() {
  const c = [80, 66]; let s = S.C(...c, 58, { fill: '#fdf3e0', stroke: S.INK, w: 1.4 }) + S.C(...c, 46, { fill: 'none', stroke: S.GRY, w: .7 }) + S.C(...c, 29, { fill: 'none', stroke: S.GRY, w: .7 }) + S.C(...c, 4, { fill: '#c62828', stroke: S.INK });
  for (let i = 0; i < 12; i++) s += S.C(...S.pol(...c, 46, 45 + 30 * i), 3, { fill: i ? '#cfe3fb' : S.BLUE, stroke: S.INK, w: .8 });
  s += S.C(...S.pol(...c, 29, 45), 3, { fill: S.GRN, stroke: S.INK, w: .8 }) + S.L(...c, ...S.pol(...c, 46, 45), { c: S.GRY, w: .8, dash: '2 2' }) + S.A(...c, 156, c[1], { c: S.GRY, w: .9 }) + S.M(158, c[1] + 9, 'x') + ang(...c, 15, 0, 45, 'θ₀', 23, -6).replace('θ₀', 'θ₀') + S.P(...S.pol(...c, 66, 45), 'A', { color: S.BLUE }) + S.P(c[0] + 13, c[1] - 26, 'B', { color: S.GRN }) + S.P(c[0] - 9, c[1] + 11, 'O') + S.A(...S.pol(...c, 66, 100), ...S.pol(...c, 66, 124), { c: S.ORG }) + S.M(c[0] - 46, 14, 'ω', { color: S.ORG });
  return S.SVG(172, 130, s);
}
function figH() {
  const c = [50, 50]; let s = S.C(...c, 44, { fill: '#fff', stroke: S.INK, w: 1.8 });
  for (let i = 1; i <= 12; i++) { const a = 90 - 30 * i, p = S.pol(...c, 34, a); s += S.L(...S.pol(...c, 44, a), ...S.pol(...c, 40, a), { w: 1 }) + S.V(p[0], p[1] + 2.6, String(i), { size: 7 }); }
  return S.SVG(100, 100, s + S.L(...c, ...S.pol(...c, 18, -30), { w: 3 }) + S.L(...c, ...S.pol(...c, 27, 90), { w: 2 }) + S.L(...S.pol(...c, 7, 270), ...S.pol(...c, 30, 90), { w: .8, c: S.RED }) + S.C(...c, 2.4));
}
module.exports = { meta, n: 1, titre: 'Le clou en fer (masse, atomes, volume) · la bouteille de butane · le manège : θ(t), vitesses, distances · les aiguilles d’une horloge',
  data: D + r`. Masses molaires (en $\u{g\cdot mol^{-1}}$) : H 1,0 ; C 12,0 ; Fe 56,0 ; Cu 63,5 ; air 29.`,
  ex: [
    { t: 'Combien d’atomes dans un clou ?', pts: '3,5', page: 1,
      intro: r`Un clou en fer pur a une masse $m=5,6\u{g}$. Masses volumiques : fer, $7,87\u{g\cdot cm^{-3}}$ ; cuivre, $8,96\u{g\cdot cm^{-3}}$.`,
      qs: [['0,75', "Calculer la quantité de matière de fer dans le clou."], ['0,5', "Calculer le nombre d'atomes de fer."], ['0,75', "Calculer la masse d'un seul atome de fer, en gramme."], ['0,75', "Calculer le volume du clou."], ['0,75', "Un clou en cuivre contient le même nombre d'atomes. Calculer sa masse et son volume. Comparer avec le clou en fer."]],
      sol: [r`$n=\dfrac mM=\dfrac{5,6}{56,0}$ ⇒ [[$n=0,10\u{mol}$]]`, r`$N=nN_A=0,10\times6,02\times10^{23}$ ⇒ [[$N\approx6,0\times10^{22}$]]`, r`$m_a=\dfrac M{N_A}=\dfrac{56,0}{6,02\times10^{23}}$ ⇒ [[$m_a\approx9,3\times10^{-23}\u{g}$]]`, r`$V=\dfrac m\rho=\dfrac{5,6}{7,87}$ ⇒ [[$V\approx0,71\u{cm^3}$]]`,
        r`Même nombre d'atomes, donc $n=0,10\u{mol}$ : $m'=0,10\times63,5$ ⇒ [[$m'\approx6,4\u{g}$]] ; $V'=\dfrac{6,35}{8,96}$ ⇒ [[$V'\approx0,71\u{cm^3}$]]. Même volume, mais le clou en cuivre est plus lourd.`] },
    { t: 'La bouteille de butane', pts: '3,5', page: 1,
      intro: r`Une bouteille contient $12\u{kg}$ de butane $\ce{C4H10}$, liquide sous pression. À la sortie, le butane est un gaz supposé parfait, à $20\u{°C}$ et $1,0\times10^5\u{Pa}$.`,
      fig: figB, w: 80,
      qs: [['0,75', "Calculer la quantité de matière de butane dans la bouteille."], ['0,75', "Calculer le volume molaire des gaz dans ces conditions, puis le volume total de gaz que l'on peut obtenir."], ['0,5', "Calculer la densité du butane par rapport à l'air. Où s'accumule-t-il en cas de fuite ?"], ['0,75', r`La cuisinière consomme $150\u{g}$ de butane par heure. Calculer la durée d'utilisation de la bouteille et le volume de gaz consommé en une heure.`],
        ['0,75', r`La bouteille « vide », de volume $26\u{L}$, contient encore du butane gazeux à $1,0\times10^5\u{Pa}$ et $20\u{°C}$. Calculer sa masse.`]],
      sol: [r`$M=4\times12,0+10\times1,0=58,0\u{g\cdot mol^{-1}}$ ; $n=\dfrac{12\,000}{58,0}$ ⇒ [[$n\approx207\u{mol}$]]`, r`$V_m=\dfrac{RT}P=\dfrac{8,31\times293}{1,0\times10^5}$ ⇒ [[$V_m\approx24,3\u{L\cdot mol^{-1}}$]] ; $V=nV_m$ ⇒ [[$V\approx5,0\u{m^3}$]]`, r`$d=\dfrac M{29}$ ⇒ [[$d=2,0$]] : plus dense que l'air, il s'accumule **au sol**.`,
        r`$\dfrac{12\,000}{150}$ ⇒ [[$80\u{h}$]] ; $n=\dfrac{150}{58,0}=2,59\u{mol}$ ⇒ [[$V\approx63\u{L}$]] par heure`, r`$n=\dfrac{PV}{RT}=\dfrac{1,0\times10^5\times26\times10^{-3}}{8,31\times293}=1,07\u{mol}$ ⇒ [[$m\approx62\u{g}$]]`] },
    { t: 'Le manège', pts: '8', page: 2,
      intro: r`Un manège tourne à $6,0$ tours par minute autour d'un axe vertical passant par $O$. Un cheval $A$ est à $4,0\u{m}$ de l'axe, un cheval $B$ à $2,5\u{m}$, sur le même rayon. À $t=0$, leur abscisse angulaire est $\theta_0=\dfrac\pi4$.`,
      fig: figM(), w: 74,
      qs: [['1', "Quelle est la nature du mouvement du manège ? Quelle est la trajectoire de chaque cheval ?"], ['1,25', "Calculer la vitesse angulaire du manège, sa période et sa fréquence."], ['1,25', r`Calculer les vitesses de $A$ et de $B$. Les comparer et conclure.`], ['1,25', r`Écrire l'équation horaire $\theta(t)$, puis l'équation $s(t)$ du cheval $A$.`],
        ['1', r`À quelle date $A$ passe-t-il pour la première fois par la position $\theta=\pi$ ?`], ['1,25', r`Une séance dure $3,0\u{min}$. Calculer le nombre de tours effectués et la distance parcourue par $A$.`], ['1', r`Pour la sécurité, aucun point ne doit dépasser $4,0\u{m\cdot s^{-1}}$. Le bord est à $5,0\u{m}$ de l'axe. Quel est le nombre maximal de tours par minute ?`]],
      sol: [r`Rotation **uniforme** autour d'un axe fixe. Chaque cheval décrit un **cercle** centré sur l'axe, de rayon $4,0\u{m}$ pour $A$ et $2,5\u{m}$ pour $B$.`, r`$\omega=\dfrac{2\pi\times6,0}{60}$ ⇒ [[$\omega\approx0,63\u{rad\cdot s^{-1}}$]] ; $T=\dfrac{2\pi}\omega$ ⇒ [[$T=10\u{s}$]] ; $f=\dfrac1T$ ⇒ [[$f=0,10\u{Hz}$]]`,
        r`$v=r\omega$ ⇒ [[$v_A\approx2,5\u{m\cdot s^{-1}}$]] ; [[$v_B\approx1,6\u{m\cdot s^{-1}}$]]. Même vitesse angulaire, mais le point le plus **éloigné de l'axe** est le plus rapide.`, r`$\theta=\omega t+\theta_0$ ⇒ [[$\theta(t)=0,63\,t+\dfrac\pi4$]] ; $s=r_A\theta$ ⇒ [[$s(t)\approx2,5\,t+3,1$]] ($s$ en m, $t$ en s)`,
        r`$\dfrac\pi5t+\dfrac\pi4=\pi$ ⇒ $t=\dfrac34\times5$ ⇒ [[$t\approx3,8\u{s}$]]`, r`$\dfrac{180}{10}$ ⇒ [[$18\text{ tours}$]] ; $d=18\times2\pi\times4,0$ ⇒ [[$d\approx4,5\times10^2\u{m}$]]`, r`$\omega_{max}=\dfrac{4,0}{5,0}=0,80\u{rad\cdot s^{-1}}$ ; $\dfrac{0,80\times60}{2\pi}$ ⇒ [[$\approx7,6$ tours par minute]]`] },
    { t: "Les aiguilles de l'horloge", pts: '5', page: 2,
      intro: r`On étudie les trois aiguilles d'une horloge, supposées en rotation uniforme. L'aiguille des minutes mesure $12\u{cm}$ et celle des secondes $13\u{cm}$. À $t=0$, il est midi : les trois aiguilles sont superposées.`,
      fig: figH(), w: 40,
      qs: [['1,25', "Calculer les vitesses angulaires des trois aiguilles."], ['1', "Calculer la vitesse de l'extrémité de l'aiguille des minutes et celle de l'aiguille des secondes."], ['0,75', "Quel est l'angle, en radian, entre l'aiguille des heures et celle des minutes à 4 heures ?"], ['0,75', "Écrire les équations horaires de l'aiguille des heures et de celle des minutes."],
        ['1,25', "À quelle heure ces deux aiguilles se superposent-elles de nouveau pour la première fois ?"]],
      sol: [r`Heures : $\omega_h=\dfrac{2\pi}{12\times3600}$ ⇒ [[$1,45\times10^{-4}\u{rad\cdot s^{-1}}$]] ; minutes : $\dfrac{2\pi}{3600}$ ⇒ [[$1,75\times10^{-3}\u{rad\cdot s^{-1}}$]] ; secondes : $\dfrac{2\pi}{60}$ ⇒ [[$0,105\u{rad\cdot s^{-1}}$]]`, r`$v=r\omega$ ; minutes : $0,12\times1,75\times10^{-3}$ ⇒ [[$2,1\times10^{-4}\u{m\cdot s^{-1}}$]] ; secondes ⇒ [[$1,4\times10^{-2}\u{m\cdot s^{-1}}$]]`,
        r`Entre deux heures successives : $\dfrac{2\pi}{12}$. À 4 h : $4\times\dfrac{2\pi}{12}$ ⇒ [[$\dfrac{2\pi}3\u{rad}$]] (120°)`, r`[[$\theta_h=1,45\times10^{-4}\,t$]] ; [[$\theta_m=1,75\times10^{-3}\,t$]]`,
        r`L'aiguille des minutes a fait un tour de plus : $\theta_m=\theta_h+2\pi$. Avec $t$ en heures : $2\pi t-\dfrac{2\pi}{12}t=2\pi$ ⇒ $t=\dfrac{12}{11}\u{h}$ ⇒ [[environ 1 h 5 min 27 s]]`] },
  ] };
if (require.main === module) console.log(12e3 / 58, 24.348 * 12e3 / 58, 150 / 58 * 24.35, 2600 / 8.31 / 293 * 58, 18 * 8 * Math.PI, .8 * 30 / Math.PI, 65.4545);
