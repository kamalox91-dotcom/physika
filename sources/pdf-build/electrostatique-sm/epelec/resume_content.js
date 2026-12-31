const { F, r, n, e0, sq } = require('../h'), { tx } = require('../lib'); const { SC, CH } = F;
const tb = x => `<table class="tb">${x.map((l, i) => `<tr>${l.map((c, j) => i && j ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`, TT = x => tb(x.map(l => l.map(tx)));
const fg = (a, b, c, d) => `<div class="du"><figure class="fig">${a}<figcaption>${b}</figcaption></figure><figure class="fig">${c}<figcaption>${d}</figcaption></figure></div>`;
const C = [
 ['#b45309', 'Travail', r`[[$W=q\,\E\cdot\vec{AB}$]]|Indépendant du **chemin** suivi`],
 ['#4338ca', 'Tension', r`[[$U_{AB}=V_A-V_B$]]|[[$W_{A\to B}=q\,U_{AB}$]]`],
 ['#0f766e', 'Champ et tension', r`[[$E=\dfrac{U}{d}$]] en $\Vm$|$\E$ va vers les potentiels **décroissants**`],
 ['#be123c', 'Équipotentielles', r`Même potentiel, perpendiculaires à $\E$`, F.cd({ W: 200, h: 48, eq: [[.25, '300 V'], [.5, '200 V'], [.75, '100 V']] }), 72],
 ['#7e22ce', 'Énergie potentielle', r`[[$E_p=q\,V+C$]]|[[$\Delta E_p=-W(\F)$]]`],
 ['#15803d', 'Conservation', r`[[$\dfrac12mv^2+qV=\text{cte}$]]|si le poids et les frottements sont négligés`],
 ['#0369a1', 'Électronvolt', r`[[$1\eV=1,6\times10^{-19}\J$]]|Charge $e$ sous $1\V$`],
 ['#c2410c', 'Accélération', r`[[$v=\sqrt{\dfrac{2|q|U}{m}}$]]`, F.cd({ W: 180, s: -1, l: 0, h: 40, hole: [0, 1], par: [[.06, .5, -1, '', 0, 'F', { vx: 4 }]] }), 62]];
C.forEach(c => c[2] = c[2].replace(/\$[^$]*\$/g, m => m.replace(/\|/g, '\\vert ')));
const FO = [[r`$W=q\,E\cdot AB\cdot\cos\alpha$`, 'travail, champ uniforme'], [r`$W_{A\to B}=q\,(V_A-V_B)$`, 'travail et potentiels'], [r`$U_{AB}=V_A-V_B$`, 'tension'], [r`$E=\dfrac Ud$`, 'champ entre deux plaques'], [r`$V(x)=E\,x$`, 'origine sur la plaque −'], [r`$E_p=q\,V+C$`, 'énergie potentielle'], [r`$\Delta E_p=-W(\F)$`, 'variation'], [r`$\dfrac12mv^2+qV=\text{cte}$`, 'énergie mécanique'], [r`$v=\sqrt{\dfrac{2|q|U}{m}}$`, 'départ sans vitesse']];
const map = [['#b45309', 'Travail', 'q × E × déplacement utile'], ['#4338ca', 'Potentiel', 'tension = différence'], ['#be123c', 'Équipotentielles', 'perpendiculaires à E'], ['#7e22ce', 'Énergie potentielle', 'q × V + constante'], ['#15803d', 'Conservation', 'Ec + Ep constante'], ['#0369a1', 'Électronvolt', '1,6·10⁻¹⁹ J']];
const blocs = [
 ['Deux graphes à connaître', fg(F.gs({ xmax: 5, ymax: 500, xt: 1, yt: 100, xlab: 'x (cm)', ylab: 'V (V)', se: [{ p: [[0, 0], [5, 400]] }] }), 'La pente du potentiel donne la valeur de E', F.gs({ xmax: 5, ymax: 500, xt: 1, yt: 100, xlab: 'x (cm)', ylab: 'énergie (eV)', se: [{ p: [[0, 400], [5, 400]], c: '#15803d', l: [4.5, 425, 'Em'] }, { p: [[0, 0], [5, 400]], l: [4.1, 250, 'Ep'] }, { p: [[0, 400], [5, 0]], c: '#c62828', l: [.9, 250, 'Ec'] }] }), 'Proton lâché en x = 5 cm : Ec + Ep reste constante')],
 ['Qui va où ? (départ sans vitesse)', TT([['Particule', 'Se dirige vers', r`$W(\F)$`, r`$E_p$`, r`$E_c$`], [r`$q>0$ (proton)`, 'les potentiels bas', 'positif', 'diminue', 'augmente'], [r`$q<0$ (électron)`, 'les potentiels élevés', 'positif', 'diminue', 'augmente']])],
 ['Pesanteur et électrostatique', TT([['', 'Pesanteur', 'Champ électrostatique uniforme'], ['Force constante', r`$\vec P=m\,\vec g$`, r`$\F=q\,\E$`], ['Énergie potentielle', r`$m\,g\,z+C$`, r`$q\,V+C$`], ['Surfaces sans travail', 'plans horizontaux', r`équipotentielles, $\perp$ à $\E$`]])]];
const EX = [r`$U=600\V$, $d=3,0\cm$ ⇒ [[$E=2,0\times10^4\Vm$]]`, r`$q=+2,0\nC$, $V_A=500\V$, $V_B=100\V$ ⇒ $W=q(V_A-V_B)$ ⇒ [[$W=8,0\times10^{-7}\J$]]`, r`Électron de $V=0$ à $V=200\V$ ⇒ [[$\Delta E_p=-200\eV$, $\Delta E_c=+200\eV$]]`, r`Ion $\ce{He^{2+}}$ accéléré par $5,0\,\mathrm{kV}$ ⇒ [[$E_c=10\keV=1,6\times10^{-15}\J$]]`, r`Proton de $300\eV$ freiné par $180\V$ ⇒ [[il reste $120\eV$]]`];
const pieges = [r`Oublier le **signe** de la charge dans $W=q\,U_{AB}$ et $E_p=qV$.`, r`Confondre $W=q(V_A-V_B)$ et $\Delta E_p=q(V_B-V_A)$.`, r`Garder les **eV** dans le calcul d'une vitesse.`, r`Croire qu'un électron va vers les potentiels décroissants.`, r`Oublier de convertir $d$ en mètres dans $E=\dfrac Ud$.`];
module.exports = { C, FO, EX, map, blocs, pieges, ctr: ['Énergie', 'potentielle'], A: '#4338ca', B: '#b45309', col: { d: '#312e81', s: '#eef2ff', t: '#e0e7ff', l: '#a5b4fc' } };
