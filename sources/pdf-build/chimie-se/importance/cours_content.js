const { F, n, r } = require('../h');
const intro = { sit: r`Ce matin, Hajar lit l'étiquette de son eau minérale. À la radio, on annonce que l'air de la ville est pollué. À midi, son père reçoit une analyse de sang : son taux de glucose est trop élevé, le médecin change son traitement. Le soir, elle nage dans une piscine où un agent teste l'eau.`,
  obj: [r`Donner les buts de la mesure en chimie.`, r`Lire une étiquette et une analyse.`, r`Calculer une concentration et une densité.`, r`Choisir une technique de mesure adaptée.`] };
const sec = [
 { t: 'Pourquoi mesurer en chimie ?', b: [
  { sub: 'Mesurer pour informer' },
  { p: r`Le fabricant doit indiquer la composition de ses produits : nature et masse, ou concentration, des espèces chimiques. Le **consommateur** peut alors choisir.` },
  { fig: F.SC(300, 92, F.BOU(40, 84, 1.05, F.W1, 'EAU') + F.ETI(94, 6, 196, 'Composition moyenne (mg·L^{−1})', [['Calcium Ca^{2+}', '95'], ['Sodium Na^{+}', '11'], ['Nitrate NO_{3}^{−}', '3'], ['Hydrogénocarbonate HCO_{3}^{−}', '310']], { rh: 14 })), w: 92, cap: "Une étiquette donne les concentrations massiques des ions" },
  { sub: 'Mesurer pour surveiller et protéger' },
  { p: r`On contrôle l'eau potable, l'air, les aliments, l'eau des piscines. On compare chaque résultat à une **norme** (valeur à ne pas dépasser, ou intervalle).` },
  { tab: [['Produit', 'Grandeur mesurée', 'Valeur attendue'], ['eau potable', "concentration en ions nitrate", r`$50\mgL$ au maximum`], ['lait de vache frais', 'pH', r`entre $6,5$ et $6,7$`], ['lait entier pur', 'densité', r`entre $1,030$ et $1,034$`], ['eau de piscine', 'pH', r`entre $7,2$ et $7,6$`]] },
  { sub: 'Mesurer pour agir' },
  { p: r`Une analyse de sang permet de découvrir un déséquilibre. Le médecin choisit alors un **traitement**, puis il fait une nouvelle mesure pour vérifier son effet.` },
  { fig: F.SC(270, 100, F.JAU(60, 20, 150, .4, 1.8, .7, 1.1, 1.52, 'glucose', 'g·L^{−1}') + F.JAU(60, 70, 150, 2.5, 6.5, 3.5, 5, 4.3, 'potassium', 'mmol·L^{−1}')), w: 86, cap: 'La zone verte est l’intervalle normal : ici, le glucose est trop élevé' },
  { exr: 'Reconnaître le but', q: r`Donner le but de chaque mesure de la situation de départ.`, s: [r`Étiquette : [[informer]] ; pollution de l'air et piscine : [[surveiller et protéger]] ; analyse de sang : [[agir]].`] } ] },
 { t: 'Les grandeurs mesurées', b: [
  { def: 'Concentration massique', x: r`Masse de soluté dissous par litre de solution : [[$C_m=\dfrac{m}{V}$]], avec $m$ en g, $V$ en L et $C_m$ en $\gL$.` },
  { def: 'Concentration molaire', x: r`Quantité de matière de soluté par litre de solution : [[$C=\dfrac{n}{V}$]] en $\molL$. Comme $m=n\cdot M$ : [[$C_m=C\cdot M$]].` },
  { fig: F.SC(280, 86, F.BAL(40, 74, '9,0 g') + F.A(78, 58, 100, 58) + F.FIO(130, 80, .95, .35, '#fde68a') + F.A(156, 58, 178, 58) + F.FIO(206, 80, .95, 1, '#fef3c7', { v: '500 mL', j: 1 })), w: 86, cap: 'Peser le soluté, le dissoudre, compléter jusqu’au trait de jauge puis agiter' },
  { exr: 'Une solution de glucose', q: r`On dissout $9,0\g$ de glucose ($M=180\gmol$) pour obtenir $500\mL$ de solution. Calculer $C_m$ et $C$.`, s: [r`$C_m=\dfrac{9,0}{0,500}$ ⇒ [[$18\gL$]] ; $C=\dfrac{C_m}{M}=\dfrac{18}{180}$ ⇒ [[$0,10\molL$]]`] },
  { def: 'Densité', x: r`Pour un liquide ou un solide, quotient de la masse d'un volume du corps par la masse du **même volume** d'eau : [[$d=\dfrac{m}{m_e}=\dfrac{\rho}{\rho_e}$]]. Elle n'a **pas d'unité**. $\rho_e=1,00\gmL$.` },
  { exr: 'Le lait est-il pur ?', q: r`$50,0\mL$ de lait ont une masse de $51,6\g$. Calculer la densité et conclure.`, s: [r`$m_e=50,0\g$ ; $d=\dfrac{51,6}{50,0}$ ⇒ [[$1,032$]] : entre $1,030$ et $1,034$, [[le lait est conforme]].`] },
  { def: 'pH', x: r`Nombre sans unité, compris entre $0$ et $14$ pour les solutions courantes, qui repère l'acidité : solution **acide** si $pH<7$, **neutre** si $pH=7$, **basique** si $pH>7$ (à $25\dC$).` },
  { fig: F.SC(260, 56, F.PH(18, 24, 224, [[2.4, 'citron'], [6.6, 'lait'], [8.6, 'eau de mer'], [12, 'savon noir']])), w: 96, cap: 'Échelle de pH et quelques ordres de grandeur' } ] },
 { t: 'Les techniques de mesure', b: [
  { p: r`Le choix dépend du but : une réponse rapide ou une valeur exacte, un suivi permanent ou un contrôle, un échantillon à garder ou non.` },
  { tab: [['On compare', 'Première technique', 'Deuxième technique'], ['la précision', '**approximative** : papier pH, bandelette, éprouvette', '**précise** : pH-mètre, balance, fiole jaugée'], ['la durée', '**en continu** : sonde, détecteur, station', '**par prélèvement** : échantillon analysé plus tard'], ["l'échantillon", '**destructive** : une réaction le transforme', '**non destructive** : il reste intact (masse, pH, densité)']] },
  { fig: F.SC(330, 78, F.PH(14, 24, 200, [[7, 'papier pH : environ 7']]) + F.R(244, 6, 76, 40, { fill: '#1e3a8a', rx: 6 }) + F.R(251, 11, 62, 18, { fill: '#d9f99d', sw: .8 }) + F.CT(282, 24.5, '7,24', { size: 12, bold: true }) + F.CT(282, 41, 'pH-mètre', { size: 8, color: '#fff' }) + F.CT(114, 68, 'approximatif et rapide', { size: 9, color: F.ORG, bold: true }) + F.CT(282, 68, 'précis', { size: 9, color: F.GRN, bold: true })), w: 104, cap: 'Même solution, deux techniques' },
  { warn: r`Une valeur est inutile sans son **unité** et sans la **norme** à laquelle on la compare.` },
  { def: 'Écart relatif', x: r`Pour comparer une valeur mesurée $x$ à une valeur de référence $x_0$ : [[$\dfrac{|x-x_0|}{x_0}$]], exprimé en pourcentage.` },
  { exr: 'Bandelette ou appareil', q: r`Une bandelette donne $25\mgL$ de nitrate, un appareil précis donne $31\mgL$. Calculer l'écart relatif. La bandelette suffit-elle pour savoir si l'eau respecte la norme de $50\mgL$ ?`, s: [r`$\dfrac{31-25}{31}$ ⇒ [[$\approx19\,\%$]]. Les deux valeurs sont loin sous $50\mgL$ ⇒ [[la bandelette suffit ici]].`] } ] } ];
const bilan = [['but 1', 'informer'], ['but 2', 'surveiller et protéger'], ['but 3', 'agir'], ['concentration massique', r`$C_m=\dfrac{m}{V}$`], ['concentration molaire', r`$C=\dfrac{n}{V}$`], ['lien', r`$C_m=C\cdot M$`], ['densité', r`$d=\dfrac{m}{m_e}$`], ['écart relatif', r`$\dfrac{|x-x_0|}{x_0}$`]];
const meth = [r`Repérer la grandeur mesurée et son unité.`, r`Convertir pour avoir la même unité que la norme.`, r`Comparer à la valeur limite ou à l'intervalle.`, r`Conclure par une phrase : conforme ou non.`, r`Donner le but de la mesure et la décision à prendre.`];
const flash = [r`Convertir $0,045\gL$ en $\mgL$.`, r`$C=0,20\molL$ et $M=40\gmol$. Calculer $C_m$.`, r`$20\mL$ d'huile pèsent $18,4\g$. Calculer la densité.`, r`Une sonde plongée dans une rivière mesure-t-elle en continu ou par prélèvement ?`];
const flashR = [r`$45\mgL$`, r`$8,0\gL$`, r`$0,92$`, r`en continu`];
module.exports = { intro, sec, bilan, meth, methT: 'interpréter un résultat de mesure', flash, flashR };
