const { sec, tx } = require('./build_cours'); const r = String.raw;
const pre = `<div class="obj"><b>Objectifs.</b> ${tx(r`Décrire un gaz (température, pression, gaz parfait) ; calculer le travail des forces de pression ; lire un diagramme de Clapeyron ; utiliser le premier principe $\Delta U=W+Q$ dans les transformations usuelles ; interpréter la conversion de l'énergie mécanique en énergie interne.`)}</div>
<section><h2><span class="n">0</span>Rappels</h2><div class="grid4">
<div class="card"><b>Travail d'une force constante.</b><br>${tx(r`$W(\vec F)=F\,d\cos\alpha$ en joule ; moteur si $W>0$, résistant si $W<0$.`)}</div>
<div class="card"><b>Énergies mécaniques.</b><br>${tx(r`$E_c=\dfrac12mv^2$ ; $E_{pp}=mgz$ ; $E_m=E_c+E_{pp}$ ; $\Delta E_c=\sum W$.`)}</div>
<div class="card"><b>Puissance.</b><br>${tx(r`$\mathcal P=\dfrac Wt$ en watt ($1\,\mathrm W=1\,\J\cdot\mathrm s^{-1}$).`)}</div>
<div class="card"><b>Unités à convertir.</b><br>${tx(r`$1\,\mathrm L=10^{-3}\,\m^3$ ; $1\,\mathrm{bar}=10^5\,\Pa$ ; $1\,\mathrm{cm}^2=10^{-4}\,\m^2$.`)}</div></div></section>
<div class="act"><h4>Activité : la pompe à vélo</h4>${tx(r`On bouche l'embout d'une pompe à vélo et on enfonce rapidement le piston : on sent la pompe chauffer. **1.** Le gaz reçoit-il du travail ou en cède-t-il ? **2.** A-t-il le temps de céder de la chaleur ? **3.** Que peut-on dire de son énergie interne, donc de sa température ? *(Réponses dans les sections 4 et 5.)*`)}</div>`;
const post = `<div class="obj" style="margin-top:2mm"><b>Méthode.</b> ${tx(r`① Identifier le système et la transformation ; ② convertir les unités ; ③ calculer $W$ (aire ou $-P\Delta V$) ; ④ calculer $\Delta U$ ($C\Delta T$, $\Delta U=0$ si isotherme) ; ⑤ en déduire $Q=\Delta U-W$ ; ⑥ vérifier les signes.`)}</div>`;
module.exports = { name: 'cours2', theme: 'cahier', footer: 'Cours — version cahier', pre, post, sections: [sec.gaz, sec.travail, sec.u, sec.premier, sec.conv] };
