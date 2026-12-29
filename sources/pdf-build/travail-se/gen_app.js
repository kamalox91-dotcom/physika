// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/se/travail', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Une force constante de 20 N agit dans le sens du déplacement sur 5,0 m. Son travail vaut :", ["4,0 J", "100 J", "25 J"], 1, "W = F·AB·cos 0° = 20 × 5,0 = 100 J."),
 q("Le travail d'une force est nul si cette force est :", ["parallèle au déplacement", "opposée au déplacement", "perpendiculaire au déplacement"], 2, "cos 90° = 0."),
 q("Un travail négatif est un travail :", ["résistant", "moteur", "toujours nul"], 0, "La force s'oppose alors au mouvement."),
 q("L'unité du travail est :", ["le watt", "le joule", "le newton"], 1, "Le watt est l'unité de puissance ; 1 J = 1 N·m."),
 q("Vrai ou faux : le travail du poids dépend du chemin suivi.", ["Vrai", "Seulement en montée", "Faux"], 2, "W = mg(z_{A} − z_{B}) : seules les altitudes comptent.", true),
 q("Un sac de 10 kg monte de 2,0 m (g = 10 N·kg^{−1}). Le travail de son poids est :", ["−200 J", "+200 J", "−20 J"], 0, "W = 10 × 10 × (0 − 2,0) = −200 J."),
 q("Une force de 60 N fait un angle de 60° avec un déplacement de 10 m. Son travail est :", ["600 J", "300 J", "520 J"], 1, "W = 60 × 10 × cos 60° = 300 J."),
 q("Des frottements de 5,0 N agissent sur un chemin courbe de 30 m. Leur travail est :", ["0", "+150 J", "−150 J"], 2, "Ils s'opposent au mouvement tout le long du chemin : W = −f·L."),
 q("Un solide est en mouvement rectiligne uniforme. La somme des travaux des forces est :", ["nulle", "positive", "négative"], 0, "Principe d'inertie : la somme des forces est nulle."),
 q("Une caisse glisse sans frottement sur une pente. Quelle force travaille ?", ["la réaction du plan", "le poids", "les deux"], 1, "La réaction est perpendiculaire au plan, donc au déplacement."),
 q("Pour une même hauteur, une rampe plus longue et sans frottement demande :", ["moins de travail", "plus de travail", "une force plus petite"], 2, "Le travail m·g·h est le même ; la force F = {{m·g·h|L}} diminue."),
 q("Le moment d'une force de 30 N, perpendiculaire à une clé, à 20 cm de l'axe, est :", ["6,0 N·m", "600 N·m", "1,5 N·m"], 0, "M = F·d = 30 × 0,20 = 6,0 N·m."),
 q("Un couple de moment 2,0 N·m fait tourner un solide d'un tour. Son travail est :", ["2,0 J", "4π J", "720 J"], 1, "W = M·Δθ = 2,0 × 2π = 4π ≈ 12,6 J."),
 q("Vrai ou faux : un couple ne travaille jamais, car la somme de ses forces est nulle.", ["Vrai", "Seulement en translation rapide", "Faux"], 2, "Il fait tourner le solide : W = M·Δθ.", true),
 q("Une machine effectue 6,0 kJ en 20 s. Sa puissance moyenne est :", ["300 W", "120 W", "0,30 W"], 0, "P = {{W|Δt}} = {{6 000|20}} = 300 W."),
 q("Une force motrice de 400 N agit sur une voiture à 72 km·h^{−1}. Sa puissance est :", ["28,8 kW", "8,0 kW", "5,6 W"], 1, "72 km·h^{−1} = 20 m·s^{−1} ; P = 400 × 20 = 8,0 kW."),
 q("Un moteur exerce un couple de 5,0 N·m à 100 rad·s^{−1}. Sa puissance est :", ["20 W", "50 W", "500 W"], 2, "P = M·ω = 5,0 × 100 = 500 W."),
 q("Deux grues lèvent la même charge à la même hauteur, l'une deux fois plus vite. La plus rapide développe :", ["une puissance double", "un travail double", "une puissance deux fois plus petite"], 0, "Même travail, durée divisée par 2."),
 q("1 kWh est égal à :", ["1 000 J", "3,6×10^{6} J", "3 600 J"], 1, "1 000 W pendant 3 600 s."),
 q("On trace W(t) pour une machine de puissance constante. La pente de la droite est :", ["la force", "la vitesse", "la puissance"], 2, "W = P·t : la pente est P.")];
const FL = [
 ["Quand une force travaille-t-elle ?", "Quand son point d'application se déplace et qu'elle n'est pas perpendiculaire au déplacement."],
 ["Qu'est-ce qu'une force constante ?", "Sa direction, son sens et sa valeur ne changent pas."],
 ["Travail d'une force constante ?", "W = F·AB·cos α, en joule, avec α l'angle entre la force et le déplacement."],
 ["Travail moteur ?", "W > 0 : l'angle est aigu, la force favorise le mouvement."],
 ["Travail résistant ?", "W < 0 : l'angle est obtus, la force s'oppose au mouvement."],
 ["Pourquoi la réaction normale ne travaille-t-elle pas ?", "Elle est perpendiculaire au support, donc au déplacement : cos 90° = 0."],
 ["Travail du poids ?", "W = m·g·(z_{A} − z_{B}), avec l'axe vertical dirigé vers le haut."],
 ["De quoi dépend le travail du poids ?", "Du poids et des altitudes de départ et d'arrivée, pas du chemin."],
 ["Travail du poids sur un trajet fermé ?", "Nul : départ et arrivée ont la même altitude."],
 ["Travail d'un frottement de valeur constante f ?", "W = −f·L, où L est la longueur du chemin parcouru."],
 ["Somme des travaux si la vitesse est constante en ligne droite ?", "Nulle : les forces se compensent."],
 ["Dénivellation sur un plan incliné ?", "h = L·sin α."],
 ["Tirer une caisse sur une rampe à vitesse constante ?", "F·L = m·g·h + f·L."],
 ["Moment d'une force ?", "M = F·d, en N·m ; d est la distance entre l'axe et la droite d'action."],
 ["Qu'est-ce qu'un couple de deux forces ?", "Deux forces parallèles, de sens contraires et de même valeur, sur deux droites différentes."],
 ["Moment d'un couple ?", "M = F·d, où d est la distance entre les deux droites d'action."],
 ["Travail d'un moment constant ?", "W = M·Δθ, avec Δθ en radian."],
 ["Angle pour N tours ?", "Δθ = 2π·N."],
 ["Puissance moyenne ?", "P_{m} = {{W|Δt}}, en watt ; 1 W = 1 J par seconde."],
 ["Puissance d'une force en translation ?", "P = F·v·cos α, avec v en m·s^{−1}."],
 ["Puissance d'un couple ?", "P = M·ω, avec ω en rad·s^{−1}."],
 ["Combien de joules dans 1 kWh ?", "3,6×10^{6} J."]];
const ESS = [
 "Force constante, translation : W = F·AB·cos α, en joule. W > 0 : moteur ; W < 0 : résistant ; W = 0 si la force est perpendiculaire au déplacement.",
 "Travail du poids : W = m·g·(z_{A} − z_{B}). Il ne dépend pas du chemin suivi.",
 "Frottement de valeur constante : W = −f·L, avec L la longueur du chemin.",
 "Mouvement rectiligne uniforme : la somme des travaux des forces est nulle.",
 "Rotation, moment constant : W = M·Δθ, avec Δθ en radian. Moment d'une force ou d'un couple : M = F·d.",
 "Puissance : P_{m} = {{W|Δt}} ; translation : P = F·v·cos α ; rotation : P = M·ω."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('force', "Calculer le travail d'une force constante", "On connaît la force, le déplacement et leur angle.", ["Tracer la force et le déplacement à partir du même point.", "Repérer l'angle α entre les deux.", "Écrire W = F·AB·cos α, avec AB en mètre.", "Isoler F, AB ou cos α si l'un d'eux est inconnu."], "F = 40 N, AB = 5,0 m, α = 60° : W = 40 × 5,0 × 0,50 = 100 J.", "Prendre l'angle avec la verticale au lieu de l'angle avec le déplacement."),
 m('signe', "Prévoir le signe d'un travail", "On demande si une force est motrice ou résistante.", ["Comparer le sens de la force et celui du mouvement.", "Angle aigu : W > 0, moteur.", "Angle droit : W = 0.", "Angle obtus : W < 0, résistant."], "Un parachutiste descend : le poids est moteur, la force de l'air est résistante.", "Croire que le travail du poids est toujours positif : il est négatif en montée."),
 m('poids', "Calculer le travail du poids", "Un objet monte, descend ou suit un chemin quelconque.", ["Choisir un axe vertical dirigé vers le haut.", "Repérer l'altitude de départ z_{A} et celle d'arrivée z_{B}.", "Écrire W = m·g·(z_{A} − z_{B}), avec m en kg.", "Contrôler le signe : positif en descente, négatif en montée."], "m = 2,0 kg, de 5,0 m à 1,0 m : W = 20 × 4,0 = +80 J.", "Utiliser la longueur du chemin au lieu de la dénivellation."),
 m('total', "Trouver une force avec la somme des travaux", "Le mouvement est rectiligne et uniforme et une force est inconnue.", ["Faire le bilan des forces.", "Écrire que la somme des travaux est nulle.", "Remplacer chaque travail par son expression, avec son signe.", "Isoler la force inconnue."], "Sol horizontal, F parallèle au mouvement : F·d − f·d = 0, donc F = f.", "Appliquer cette relation quand la vitesse varie."),
 m('pente', "Étudier un plan incliné", "Un solide monte ou descend une pente.", ["Calculer la dénivellation : h = L·sin α. Pente de 6 % : h = 0,06·L.", "Poids : W = −m·g·h en montée, +m·g·h en descente.", "Frottements : W = −f·L ; réaction normale : 0.", "Vitesse constante : la somme est nulle."], "Montée, m = 50 kg, L = 4,0 m, h = 1,0 m, f = 75 N : F = {{500 + 300|4,0}} = 200 N.", "Confondre la longueur L et la hauteur h."),
 m('moment', "Travail et puissance en rotation", "Clé, treuil, volant, moteur, meule…", ["Moment : M = F·d, avec d en mètre.", "Angle en radian : Δθ = 2π·N pour N tours.", "Travail : W = M·Δθ.", "Puissance : P = M·ω, avec ω = {{2π·N|60}} si N est en tr·min^{−1}."], "M = 10 N·m à 300 tr·min^{−1} : ω = 10π rad·s^{−1}, P ≈ 314 W.", "Laisser l'angle en tours ou la vitesse en tr·min^{−1}."),
 m('puiss', "Calculer une puissance", "On donne une durée ou une vitesse.", ["Durée connue : P_{m} = {{W|Δt}}, avec Δt en seconde.", "Vitesse connue : P = F·v·cos α.", "Convertir : 1 kW = 1 000 W ; km·h^{−1} divisé par 3,6.", "Énergie : W = P·Δt ; 1 kWh = 3,6×10^{6} J."], "Charge de 500 kg élevée à 0,40 m·s^{−1} : P = 5 000 × 0,40 = 2,0 kW.", "Mélanger kW et seconde, ou km·h^{−1} et newton."),
 m('graphe', "Exploiter un graphe", "On donne W(d), W(t), P(v), F(x) ou P(t).", ["Lire les grandeurs et leurs unités.", "W(d) : la pente est la force ; P(v) : la pente est la force motrice.", "W(t) : la pente est la puissance.", "F(x) ou P(t) par paliers : l'aire des rectangles est un travail."], "W passe de 0 à 500 J en 10 m : F = {{500|10}} = 50 N.", "Oublier de convertir les kW ou les kJ de l'axe vertical.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_trv.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_trv.txt', `\n/* ===== 1ère Bac SE – Physique – Travail et puissance d'une force ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'trav';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
