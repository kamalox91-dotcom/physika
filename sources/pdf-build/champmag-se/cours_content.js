const { F, n, r } = require('./h'); const { MAG, VC, PT, DS, NDL } = F; const D = Math.PI / 180;
const intro = { sit: r`Salma cherche le nord avec la boussole de son grand-père. L'aiguille est stable. Quand elle approche son haut-parleur, l'aiguille tourne de $50\dg$ sans qu'aucun objet ne la touche. Elle éloigne le haut-parleur : l'aiguille revient. Qu'est-ce qui a changé autour de la boussole ? Et qu'est-ce qui l'oriente vers le nord quand il n'y a rien ?`,
  obj: [r`Reconnaître les pôles et les actions entre aimants.`, r`Décrire le vecteur champ magnétique $\B$.`, r`Lire un spectre et tracer des lignes de champ.`, r`Reconnaître un champ uniforme.`, r`Additionner deux champs.`, r`Décrire le champ magnétique terrestre.`] };
const sec = [
 { t: 'Les aimants', b: [
  { def: 'Aimant', x: r`Corps qui attire le fer, l'acier, le nickel et le cobalt. Il existe des aimants naturels (la magnétite) et des aimants artificiels : droits, en U, en anneau, en aiguille.` },
  { prop: 'Deux pôles', x: r`Un aimant a un pôle **nord (N)** et un pôle **sud (S)**, inséparables : un aimant coupé en deux donne deux aimants complets.` },
  { fig: F.SC(470, 44, MAG(46, 17, 0, { w: 50 }) + MAG(126, 17, 0, { w: 50 }) + F.A(74, 17, 86, 17, { c: F.GRN }) + F.A(98, 17, 86, 17, { c: F.GRN }) + F.T(86, 42, 'attraction', { size: 9, color: F.GRN }) + MAG(206, 17, 0, { w: 50 }) + MAG(296, 17, 180, { w: 50 }) + F.A(244, 17, 233, 17, { c: F.RED }) + F.A(258, 17, 269, 17, { c: F.RED }) + F.T(251, 42, 'répulsion', { size: 9, color: F.RED }) + MAG(368, 17, 0, { w: 44 }) + F.L(394, 17, 400, 17) + F.T(399, 21, '→', { size: 12 }) + MAG(424, 17, 0, { w: 26 }) + MAG(454, 17, 0, { w: 26 }) + F.T(410, 42, 'aimant coupé', { size: 9 })), w: 128, cap: 'Pôles de noms différents : attraction ; pôles de même nom : répulsion' },
  { p: r`Une **aiguille aimantée** est un petit aimant qui peut tourner. Loin de tout autre aimant, elle s'arrête suivant la direction nord-sud : son pôle nord est l'extrémité qui pointe vers le nord.` },
  { exr: "Aimant ou morceau de fer ?", q: r`Une barre $X$ attire les deux pôles d'une boussole. Une barre $Y$ attire l'un et repousse l'autre avec la même extrémité. Laquelle est un aimant ?`, s: [r`Seule la **répulsion** prouve qu'il y a deux aimants ⇒ [[$Y$ est l'aimant]], $X$ est une barre de fer.`] } ] },
 { t: 'Le vecteur champ magnétique', b: [
  { sub: 'Mise en évidence' },
  { p: r`Une aiguille aimantée placée près d'un aimant change de direction : l'aimant a modifié les propriétés de l'espace. On dit qu'il y règne un **champ magnétique**.` },
  { prop: "Expérience d'Œrsted (1820)", x: r`Un fil parcouru par un courant fait dévier une aiguille aimantée. Un courant électrique est donc aussi une **source de champ magnétique**. Si on inverse le courant, l'aiguille dévie dans l'autre sens.` },
  { fig: F.oer([{ a: 0, i: 0, t: 'circuit ouvert' }, { a: 50, i: 1, t: 'courant I' }, { a: -50, i: -1, t: 'courant inversé' }]), w: 118, cap: "L'aiguille est sous le fil, vue de dessus" },
  { sub: 'Caractéristiques' },
  { def: 'Vecteur champ magnétique', x: r`En un point $M$, $\B$ a pour **origine** $M$ ; pour **direction** celle de l'aiguille aimantée placée en $M$ ; pour **sens** celui qui va du pôle **sud** vers le pôle **nord** de l'aiguille ; pour **valeur** $B$, en **tesla** (T).` },
  { fig: F.SC(190, 78, DS(24, 60, 176, 60) + F.L(60 - F.dx(30, 40), 60 - F.dy(30, 40) - 6 + 6, 60, 60, { w: .1 }) + NDL(66, 52, 30, { s: 24, ns: 1 }) + VC(66, 52, 30, 78, 'B', { c: F.RED, w: 2.1 }) + F.T(66, 72, 'M', { bold: true, size: 9 })), w: 62, cap: "Le vecteur a la direction de l'aiguille et le sens sud → nord" },
  { p: r`La valeur se mesure avec un **teslamètre**. Sa sonde doit être bien orientée, car elle mesure une composante du champ.` },
  { fig: F.tesla('12,5', 'mT'), w: 66, cap: 'Teslamètre : 12,5 mT au point M' },
  { tab: [['Source', 'Terre', 'aimant de réfrigérateur', 'aimant droit (au contact)', 'aimant en U', 'IRM'], ['Ordre de grandeur', '$50\\uT$', '$5\\mT$', '$50\\mT$', '$0,1\\T$', '$1,5\\T$']] },
  { exr: 'Représenter un champ', q: r`En $M$, une aiguille est horizontale, son pôle nord est à gauche. Le teslamètre indique $6,0\mT$. Décrire $\B$ et donner sa longueur à l'échelle $1\cm$ pour $2,0\mT$.`, s: [r`Origine $M$ ; direction [[horizontale]] ; sens [[vers la gauche]] ; valeur [[$6,0\mT$]] ; longueur $\dfrac{6,0}{2,0}$ ⇒ [[$3,0\cm$]]`] } ] },
 { t: 'Les lignes de champ', b: [
  { def: 'Ligne de champ', x: r`Courbe tangente en chacun de ses points au vecteur $\B$. Elle est orientée dans le sens de $\B$. L'ensemble des lignes, dessiné par la limaille de fer, est le **spectre magnétique**.` },
  { fig: F.spD({ pts: [{ x: 125, y: 40, l: 'P', dy: -5 }], nd: [[214, 34], [36, 100]] }), w: 88, cap: "Spectre d'un aimant droit : les aiguilles sont tangentes aux lignes" },
  { prop: "À l'extérieur d'un aimant", x: r`Les lignes **sortent par le pôle nord** et **entrent par le pôle sud**. Deux lignes ne se coupent jamais. Le champ est plus intense là où les lignes sont **serrées**, près des pôles.` },
  { exr: 'Où est le pôle nord ?', q: r`Sur le spectre d'un aimant droit, une aiguille placée sur l'axe, à droite de l'aimant, a son pôle nord tourné vers l'aimant. Quel est le pôle droit de l'aimant ?`, s: [r`$\B$ est dirigé vers l'aimant : la ligne y entre ⇒ [[pôle sud]] à droite.`] } ] },
 { t: 'Le champ magnétique uniforme', b: [
  { def: 'Champ uniforme', x: r`Champ dont le vecteur $\B$ a la **même direction**, le **même sens** et la **même valeur** en tout point. Ses lignes sont des **droites parallèles** de même sens, régulièrement espacées.` },
  { p: r`On l'obtient entre les branches d'un **aimant en U**, loin des bords. Le champ y va du pôle nord vers le pôle sud.` },
  { fig: F.U({ lines: 1 }), w: 58, cap: 'Entre les branches : champ uniforme ; à côté : lignes courbées' },
  { exr: "Dans l'entrefer", q: r`Entre les branches d'un aimant en U, la sonde indique $80\mT$ en un point $M$. Que vaut le champ $1\cm$ plus loin, toujours entre les branches ? Et à l'extérieur ?`, s: [r`Champ uniforme ⇒ [[$80\mT$, même direction, même sens]]. À l'extérieur, il n'est plus uniforme et sa valeur [[diminue]].`] } ] },
 { t: 'La superposition des champs', b: [
  { prop: 'Somme vectorielle', x: r`Si plusieurs sources créent en $M$ les champs $\B_1$, $\B_2$…, le champ résultant est $\B=\B_1+\B_2+\dots$ Une aiguille placée en $M$ s'oriente suivant $\B$.` },
  { tab: [['Situation', 'Même sens', 'Sens contraires', 'Perpendiculaires'], ['Valeur de $B$', '$B_1+B_2$', '$|B_1-B_2|$', '$\\sqrt{B_1^2+B_2^2}$'], ['Direction', 'celle des deux champs', 'celle du plus grand', '$\\tan\\alpha=\\dfrac{B_2}{B_1}$']] },
  { fig: F.SC(260, 128, DS(20, 104, 244, 104) + DS(128, 40, 128, 126) + MAG(46, 104, 0, { l: 'aimant 1', ly: -14 }) + MAG(128, 28, 90, { w: 48, l: 'aimant 2', lx: 32, ly: -6 }) + VC(128, 104, 0, 78, 'B_1', { dy: 13 }) + VC(128, 104, 90, 39, 'B_2', { c: F.GRN, dx: -13, dy: 8 }) + VC(128, 104, 26.57, 87.2, 'B', { c: F.RED, w: 2.1 }) + DS(206, 104, 206, 65) + DS(128, 65, 206, 65) + F.AR(128, 104, 34, 0, 26.57, 'α') + PT(128, 104, 'M', { dx: -9, dy: 13 })), w: 78, cap: 'Champ résultant : diagonale du rectangle construit sur les deux champs' },
  { p: r`**Cas général.** On projette chaque champ sur deux axes perpendiculaires, puis $B=\sqrt{B_x^2+B_y^2}$.` },
  { warn: r`On n'ajoute les **valeurs** que si les champs ont la même direction et le même sens. Dans tous les autres cas, il faut un schéma.` },
  { exr: 'Deux aimants perpendiculaires', q: r`$B_1=6,0\mT$ (vers la droite) et $B_2=3,0\mT$ (vers le haut). Calculer $B$ et l'angle de l'aiguille avec l'horizontale.`, s: [r`$B=\sqrt{6,0^2+3,0^2}$ ⇒ [[$\approx${n(Math.hypot(6, 3))}\mT$]] ; $\tan\alpha=\dfrac{3,0}{6,0}$ ⇒ [[$\approx${n(Math.atan(.5) / D)}\dg$]]`] },
  { exr: 'Par projection', q: r`$B_1=5,0\mT$ suivant $(Mx)$ ; $B_2=4,0\mT$ à $60\dg$ de $(Mx)$. Calculer $B$.`, s: [r`$B_x=5,0+4,0\cos60\dg=7,0\mT$ ; $B_y=4,0\sin60\dg\approx3,46\mT$ ⇒ [[$B\approx${n(Math.hypot(7, 4 * Math.sin(60 * D)))}\mT$]]`] } ] },
 { t: 'Le champ magnétique terrestre', b: [
  { p: r`La Terre crée un champ semblable à celui d'un aimant droit placé en son centre et incliné d'environ $11\dg$ sur l'axe de rotation. Près du **nord géographique** se trouve un **pôle sud magnétique** : c'est pourquoi il attire le pôle nord de la boussole.` },
  { fig: F.terre(), w: 86, cap: "Modèle de l'aimant droit ; ce n'est pas un vrai aimant" },
  { def: 'Composantes', x: r`$\B_T=\B_H+\B_V$, avec $\B_H$ **horizontale** (celle qui oriente la boussole) et $\B_V$ **verticale**. Le plan vertical qui contient $\B_T$ est le **méridien magnétique**.` },
  { def: 'Inclinaison I', x: r`Angle entre l'horizontale et $\B_T$ : $B_H=B_T\cos I$ ; $B_V=B_T\sin I$ ; $\tan I=\dfrac{B_V}{B_H}$. Elle vaut $0\dg$ à l'équateur magnétique et $90\dg$ aux pôles magnétiques.` },
  { fig: F.incl({ I: 50 }), w: 70, cap: 'Dans le plan du méridien magnétique, hémisphère nord' },
  { def: 'Déclinaison D', x: r`Angle, dans le plan horizontal, entre le nord **géographique** et le nord **magnétique** indiqué par la boussole. Elle change selon le lieu et au cours des années.` },
  { fig: F.decl({ D: -12 }), w: 66, cap: 'Vue de dessus : ici, déclinaison vers l’ouest' },
  { prop: 'Déviation d’une boussole', x: r`Si une source crée un champ horizontal $\B_a$ perpendiculaire à $\B_H$, l'aiguille tourne d'un angle $\alpha$ tel que $\tan\alpha=\dfrac{B_a}{B_H}$.` },
  { exr: 'Inclinaison et composantes', q: r`En un lieu, $B_H=27\uT$ et $B_V=36\uT$. Calculer $B_T$ et $I$.`, s: [r`$B_T=\sqrt{27^2+36^2}$ ⇒ [[$45\uT$]] ; $\tan I=\dfrac{36}{27}$ ⇒ [[$\approx53,1\dg$]]`] },
  { exr: 'La boussole de Salma', q: r`$B_H=27\uT$ ; le champ du haut-parleur est perpendiculaire à $\B_H$ et l'aiguille dévie de $50\dg$. Calculer ce champ.`, s: [r`$B_a=B_H\tan50\dg$ ⇒ [[$\approx${n(27 * Math.tan(50 * D))}\uT$]] : il est du même ordre de grandeur que celui de la Terre.`] } ] } ];
const bilan = [['sens de $\\B$', r`sud → nord de l'aiguille`], ['unité', r`tesla (T)`], ['superposition', r`$\B=\B_1+\B_2$`], ['perpendiculaires', r`$B=\sqrt{B_1^2+B_2^2}$`], ['composante horizontale', r`$B_H=B_T\cos I$`], ['composante verticale', r`$B_V=B_T\sin I$`], ['inclinaison', r`$\tan I=\dfrac{B_V}{B_H}$`], ['déviation', r`$\tan\alpha=\dfrac{B_a}{B_H}$`]];
const meth = [r`Repérer les sources et le point $M$.`, r`Pour chaque aimant, tracer $\B$ : il s'éloigne d'un pôle nord et va vers un pôle sud.`, r`Construire la somme à l'échelle.`, r`Calculer $B$ : addition, soustraction, Pythagore ou projection.`, r`Calculer l'angle avec la tangente et dessiner l'aiguille.`];
const flash = [r`Convertir $0,25\mT$ en tesla.`, r`$B_1=8,0\mT$ et $B_2=6,0\mT$ sont perpendiculaires. Calculer $B$.`, r`$B_T=50\uT$ et $I=60\dg$. Calculer $B_H$.`, r`Quel pôle magnétique se trouve près du nord géographique ?`];
const flashR = [r`$2,5\times10^{-4}\T$`, r`$10\mT$`, r`$25\uT$`, r`un pôle sud`];
module.exports = { intro, sec, bilan, meth, flash, flashR };
