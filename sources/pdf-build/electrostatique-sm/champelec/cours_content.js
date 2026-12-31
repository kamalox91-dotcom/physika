const { F, n, r, Fc, Ec, tan, atan, e0, k, sq } = require('../h'); const { SC, T, CH, PT, DS, A } = F;
const g = (s, x, w, h, y = 0) => s.replace('<svg class="fsvg"', `<svg x="${x}" y="${y}" width="${w}" height="${h}"`);
const intro = { sit: r`Salma frotte sa règle en plastique avec un pull en laine. Elle l'approche de petits morceaux de papier : ils sautent vers la règle avant même le contact. Quand elle attend quelques minutes, la règle n'attire presque plus rien. Quelle propriété la règle a-t-elle gagnée ? Comment peut-elle agir à distance ?`,
  obj: [r`Expliquer l'électrisation par un transfert d'électrons.`, r`Énoncer et appliquer la loi de Coulomb.`, r`Définir le vecteur champ électrostatique : $\E=\dfrac{\F}{q}$.`, r`Additionner les champs de deux charges ponctuelles.`, r`Lire un spectre et étudier une charge dans un champ uniforme.`] };
const sec = [
 { t: "L'électrisation de la matière", b: [
  { sub: 'Électrisation par frottement' },
  { p: r`Au départ, un corps est électriquement neutre : il contient autant de charges positives (protons) que de charges négatives (électrons). Le frottement fait passer des électrons d'un corps à l'autre.` },
  { fig: F.frot(), w: 104, cap: 'Le corps qui perd des électrons devient positif ; celui qui en gagne devient négatif' },
  { sub: 'Électrisation par contact et par influence' },
  { fig: SC(300, 134, F.eles(45, 0, { c: 'neutre' }) + F.eles(145, -1, { b: -1, top: 1, c: 'influence' }) + F.eles(245, -1, { c: 'après un contact' })), w: 92, cap: "Électroscope : les feuilles, de même signe, se repoussent" },
  { tab: [['Méthode', 'Ce qui se passe', 'Charge totale du corps'], ['frottement', "des électrons passent d'un corps à l'autre", 'elle change'], ['contact', 'un corps chargé cède ou prend des électrons', 'elle change'], ['influence', 'les électrons se déplacent dans le corps', 'elle reste nulle']] },
  { prop: 'Charge électrique', x: r`La charge $q$ se mesure en **coulombs** ($\Cb$). C'est un multiple entier de la charge élémentaire : [[$q=\pm N\cdot e$]] avec $e=1,6\times10^{-19}\Cb$.` },
  { prop: 'Conservation', x: r`La charge totale d'un système isolé se conserve. Deux sphères métalliques identiques mises en contact prennent la même charge : $q=\dfrac{q_A+q_B}{2}$.` },
  { exr: "Compter les électrons", q: r`Une règle frottée porte $q=-4,8\nC$. A-t-elle gagné ou perdu des électrons ? Combien ?`, s: [r`$q<0$ : elle en a **gagné**. $N=\dfrac{4,8\times10^{-9}}{1,6\times10^{-19}}$ ⇒ [[$N=3,0\times10^{10}$ électrons]]`] } ] },
 { t: 'La loi de Coulomb', b: [
  { p: r`Deux corps chargés agissent l'un sur l'autre à distance : c'est l'**interaction électrostatique**.` },
  { fig: F.mut([[1, 1], [-1, -1], [1, -1]]), w: 132, cap: r`Charges de même signe : répulsion ; charges de signes contraires : attraction` },
  { def: 'Loi de Coulomb', x: r`Deux charges ponctuelles immobiles $q_A$ et $q_B$, distantes de $d$ dans le vide, exercent l'une sur l'autre deux forces portées par la droite $(AB)$, de sens contraires et de même valeur : [[$F=k\cdot\dfrac{|q_A\cdot q_B|}{d^2}$]]` },
  { prop: 'Constante et unités', x: r`$k=\dfrac{1}{4\pi\varepsilon_0}=9,0\times10^9\,\mathrm{N\cdot m^2\cdot C^{-2}}$, où $\varepsilon_0$ est la permittivité du vide. $q$ en coulombs, $d$ en mètres, $F$ en newtons. Dans l'air, la valeur est presque la même.` },
  { prop: 'Forme vectorielle', x: r`Avec $\vec u$, vecteur unitaire dirigé de $A$ vers $B$ : $\F_{A\to B}=k\cdot\dfrac{q_A\cdot q_B}{d^2}\cdot\vec u=-\F_{B\to A}$. Le signe du produit $q_A\cdot q_B$ donne le sens.` },
  { exr: 'Appliquer la loi', q: r`$q_A=+20\nC$ et $q_B=-30\nC$ sont à $3,0\cm$. Caractériser les deux forces.`, s: [r`Signes contraires : attraction. $F=9,0\times10^9\times\dfrac{20\times30\times10^{-18}}{(3,0\times10^{-2})^2}$ ⇒ [[$F=${n(Fc(2e-8, 3e-8, .03) * 1e3, 2)}\mN$]] pour chacune des deux forces.`] },
  { sub: 'Comparer avec la gravitation' },
  { tab: [['', 'Force électrostatique', 'Force de gravitation'], ['Expression', r`$k\dfrac{|q_A\,q_B|}{d^2}$`, r`$G\dfrac{m_A\,m_B}{d^2}$`], ['Sens', 'attraction ou répulsion', 'toujours attraction'], ["Dans l'atome d'hydrogène", r`$8,2\times10^{-8}\N$`, r`$3,6\times10^{-47}\N$`]] },
  { warn: r`La force est divisée par $4$ quand la distance **double**. Convertir les distances en mètres **avant** de mettre au carré.` } ] },
 { t: 'Le champ électrostatique', b: [
  { def: 'Champ électrostatique', x: r`Une région de l'espace où une charge immobile subit une force électrostatique est le siège d'un champ électrostatique.` },
  { def: 'Vecteur champ', x: r`En un point $M$, une charge $q$ subit la force $\F$. Le vecteur champ en $M$ est [[$\E=\dfrac{\F}{q}$]] ; sa valeur s'exprime en $\NC$ (ou en $\Vm$). $\E$ ne dépend pas de la charge $q$ placée en $M$.` },
  { prop: 'Sens de la force', x: r`$\F=q\cdot\E$ : si $q>0$, $\F$ et $\E$ ont le **même sens** ; si $q<0$, ils sont de **sens contraires**. Valeur : $F=|q|\cdot E$.` },
  { sub: "Champ créé par une charge ponctuelle" },
  { fig: SC(300, 150, g(F.sp([[65, 65, 1]], { W: 130, pts: [{ x: 86, y: 50, l: 'M', v: 24, dx: -5, dy: -5 , o: { dx: -9, dy: 1 } }] }), 6, 130, 130) + g(F.sp([[65, 65, -1]], { W: 130, pts: [{ x: 108, y: 34, l: 'M', v: 26, dx: 7, dy: -3, o: { dx: -2, dy: 14 } }] }), 164, 130, 130) + T(71, 140, 'q > 0 : champ centrifuge', { size: 8.4 }) + T(229, 140, 'q < 0 : champ centripète', { size: 8.4 })), w: 100, cap: 'Le champ s’éloigne d’une charge positive et se dirige vers une charge négative' },
  { prop: 'Valeur du champ', x: r`À la distance $d$ d'une charge ponctuelle $q$ : [[$E=k\cdot\dfrac{|q|}{d^2}$]]. En vecteurs : $\E=k\cdot\dfrac{q}{d^2}\cdot\vec u$, avec $\vec u$ dirigé de la charge vers le point étudié.` },
  { warn: r`Dans $E=k\dfrac{|q|}{d^2}$, $q$ est la charge qui **crée** le champ. Dans $F=|q|\cdot E$, $q$ est la charge qui **subit** la force. Ce ne sont pas les mêmes charges.` },
  { exr: 'Champ puis force', q: r`$q=-6,0\nC$ est en $O$ et $OM=3,0\cm$. Calculer $E$ en $M$, puis la force sur un électron placé en $M$.`, s: [r`$E=\dfrac{9,0\times10^9\times6,0\times10^{-9}}{(3,0\times10^{-2})^2}$ ⇒ [[$E=${n(Ec(6e-9, .03), 2)}\NC$]], dirigé de $M$ vers $O$.`, r`$F=e\cdot E$ ⇒ [[$F=${n(Ec(6e-9, .03) * e0, 2)}\N$]], de sens contraire à $\E$ : l'électron est repoussé.`] } ] },
 { t: 'Superposition des champs et lignes de champ', b: [
  { prop: 'Principe de superposition', x: r`Le champ créé par plusieurs charges est la **somme vectorielle** des champs créés par chacune : [[$\E=\E_1+\E_2$]]` },
  { tab: [['Les deux champs sont…', 'Valeur du champ total'], ['de même sens', '$E=E_1+E_2$'], ['de sens contraires', '$E=|E_1-E_2|$'], ['perpendiculaires', r`$E=\sqrt{E_1^2+E_2^2}$`]] },
  { exr: 'Deux champs perpendiculaires', q: r`En $M$, une charge crée $E_1=6,0\times10^3\NC$ et une autre $E_2=8,0\times10^3\NC$, dans une direction perpendiculaire. Calculer $E$ et l'angle $\beta$ entre $\E$ et $\E_1$.`, s: [r`$E=\sqrt{6,0^2+8,0^2}\times10^3$ ⇒ [[$E=1,0\times10^4\NC$]] ; $\tan\beta=\dfrac{E_2}{E_1}$ ⇒ [[$\beta\approx53\dg$]]`] },
  { exr: 'Trouver un point de champ nul', q: r`$q_A=+4,0\nC$ et $q_B=+1,0\nC$, avec $AB=12\cm$. Où le champ est-il nul sur $(AB)$ ?`, s: [r`Entre $A$ et $B$, les champs sont opposés. On pose $x=AN$ : $\dfrac{4,0}{x^2}=\dfrac{1,0}{(12-x)^2}$ ⇒ $\dfrac2x=\dfrac{1}{12-x}$ ⇒ [[$AN=8,0\cm$]]`] },
  { sub: 'Lignes de champ' },
  { def: 'Ligne de champ', x: r`Une ligne de champ est tangente au vecteur $\E$ en chacun de ses points. Elle est orientée dans le sens de $\E$. L'ensemble des lignes forme le **spectre électrostatique**.` },
  { fig: SC(480, 152, g(F.sp([[75, 70, 1, 'A'], [155, 70, -1, 'B']], { H: 140, pts: [{ x: 115, y: 22, l: 'M', v: 30, dx: -9, dy: 2 }] }), 0, 230, 140) + g(F.sp([[75, 70, 1, 'A'], [155, 70, 1, 'B']], { H: 140 }), 250, 230, 140) + T(115, 150, 'charges opposées', { size: 9 }) + T(365, 150, 'charges égales', { size: 9 })), w: 146, cap: 'Spectres calculés de deux charges ponctuelles' },
  { prop: 'Lire un spectre', x: r`Les lignes **sortent** des charges positives et **arrivent** sur les charges négatives. Elles ne se coupent jamais. Elles sont serrées là où le champ est intense.` } ] },
 { t: 'Le champ électrostatique uniforme', b: [
  { def: 'Champ uniforme', x: r`Un champ est uniforme si $\E$ a la même direction, le même sens et la même valeur en tout point. Ses lignes sont des droites **parallèles**.` },
  { fig: F.plq({ v: 1, H: 104, in: CH(80, 29, 1, '', { r: 5 }) + A(85, 29, 112, 29, { c: F.RED, w: 2 }) + F.VL(120, 26, 'F', F.RED) + CH(112, 73, -1, '', { r: 5 }) + A(107, 73, 80, 73, { c: F.RED, w: 2 }) + F.VL(72, 70, 'F', F.RED) }), w: 72, cap: 'Entre deux plaques parallèles, le champ va de la plaque + vers la plaque −' },
  { sub: "Équilibre d'un pendule électrostatique" },
  { fig: F.plq({ v: 1, l: 0, H: 124, in: F.pen(86, 16, 66, 28, 1, { f: 1, P: 34 }) }), w: 66, cap: 'Trois forces : poids, tension du fil, force électrostatique' },
  { prop: "À l'équilibre", x: r`$\vec P+\vec T+\F=\vec0$. Avec $\E$ horizontal : [[$\tan\theta=\dfrac{F}{P}=\dfrac{|q|\cdot E}{m\cdot g}$]]` },
  { exr: "Mesurer une charge", q: r`$m=1,0\,\mathrm g$ ; $E=1,0\times10^5\NC$ ; on mesure $\theta=11\dg$ ; $g=10\Nkg$. Calculer $|q|$.`, s: [r`$|q|=\dfrac{m\,g\tan\theta}{E}=\dfrac{1,0\times10^{-2}\times\tan11\dg}{1,0\times10^5}$ ⇒ [[$|q|\approx${n(.01 * tan(11) / 1e5 * 1e9, 2)}\nC$]]`] },
  { exr: "Une goutte immobile", q: r`Entre deux plaques horizontales, une goutte de masse $3,2\times10^{-15}\kg$ portant $4$ électrons en excès reste immobile. Calculer $E$ et donner son sens.`, s: [r`$|q|E=mg$ ⇒ $E=\dfrac{3,2\times10^{-14}}{4\times1,6\times10^{-19}}$ ⇒ [[$E=${n(3.2e-14 / 6.4e-19, 2)}\NC$]]. La force est vers le haut et $q<0$ ⇒ $\E$ [[vers le bas]].`] } ] } ];
const bilan = [['charge', r`$q=\pm N\cdot e$`], ['loi de Coulomb', r`$F=k\dfrac{|q_Aq_B|}{d^2}$`], ['vecteur champ', r`$\E=\dfrac{\F}{q}$`], ["champ d'une charge", r`$E=k\dfrac{|q|}{d^2}$`], ['superposition', r`$\E=\E_1+\E_2$`], ['force sur une charge', r`$\F=q\cdot\E$`], ['pendule', r`$\tan\theta=\dfrac{|q|E}{mg}$`], ['goutte immobile', r`$|q|\,E=m\,g$`]];
const meth = [r`Faire un schéma et noter le signe de chaque charge.`, r`Tracer au point étudié le champ de chaque charge : il s'éloigne d'une charge $+$ et va vers une charge $-$.`, r`Calculer les valeurs avec $E=k\dfrac{|q|}{d^2}$, en unités SI.`, r`Faire la somme vectorielle : addition, soustraction, Pythagore ou projection.`, r`Conclure pour la force : $\F=q\cdot\E$, en tenant compte du signe de $q$.`];
const methT = 'trouver le champ créé par deux charges';
const flash = [r`La distance entre deux charges est divisée par $3$. Que devient la force ?`, r`Dans quel sens pointe le champ d'une charge négative ?`, r`Un électron est dans un champ dirigé vers la droite. Sens de la force ?`, r`Que vaut le champ au milieu de deux charges égales ?`];
const flashR = [r`multipliée par $9$`, r`vers la charge`, r`vers la gauche`, r`$0$`];
module.exports = { intro, sec, bilan, meth, methT, flash, flashR };
