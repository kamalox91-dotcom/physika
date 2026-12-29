// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/sm/travail', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("F(3 N ; 4 N) et AB(2 m ; −1 m). Le travail de la force est :", ["10 J", "2 J", "−2 J"], 1, "W = 3×2 + 4×(−1) = 2 J."),
 q("Une force constante agit sur un trajet fermé quelconque. Son travail est :", ["positif", "négatif", "nul"], 2, "W = F·AA = 0."),
 q("Un frottement de valeur constante f agit sur un cercle complet de rayon R. Son travail est :", ["−2π·R·f", "0", "−2·R·f"], 0, "Il s'oppose au mouvement sur toute la longueur 2π·R."),
 q("Vrai ou faux : si la somme des travaux est nulle entre A et B, la vitesse est restée constante.", ["Vrai", "Vrai en ligne droite seulement", "Faux"], 2, "Le solide a pu accélérer puis ralentir entre A et B.", true),
 q("L'axe Oz est orienté vers le bas. Le travail du poids s'écrit :", ["m·g·(z_{A} − z_{B})", "m·g·(z_{B} − z_{A})", "−m·g·(z_{B} − z_{A})"], 1, "Le poids est dans le sens de l'axe."),
 q("Un pendule de longueur ℓ passe de l'angle α à la verticale. La dénivellation est :", ["ℓ·(1 − cos α)", "ℓ·cos α", "ℓ·sin α"], 0, "Le point bas est à ℓ du point d'attache, le départ à ℓ·cos α."),
 q("Une bille descend une piste circulaire de rayon R depuis le rayon horizontal, d'un angle θ. Le travail du poids est :", ["m·g·R·cos θ", "m·g·R·(1 − sin θ)", "m·g·R·sin θ"], 2, "La dénivellation vaut R·sin θ."),
 q("Caisse tirée vers le haut d'un plan incliné à vitesse constante, avec une force parallèle :", ["F = m·g·sin α − f", "F = m·g·sin α + f", "F = m·g·cos α + f"], 1, "Le poids et le frottement sont tous deux résistants à la montée."),
 q("Un bloc descend seul une pente à vitesse constante. Pour le remonter à vitesse constante avec le même frottement, il faut :", ["F = 2·m·g·sin α", "F = m·g·sin α", "F = 0"], 0, "f = m·g·sin α, donc F = m·g·sin α + f."),
 q("Vrai ou faux : le moment d'un couple de forces dépend de la position de l'axe parallèle choisi.", ["Vrai", "Vrai si l'axe est entre les forces", "Faux"], 2, "Il vaut toujours F·d.", true),
 q("Le travail d'un couple sur un solide en translation est :", ["F·d", "nul", "2·F·d"], 1, "La somme des forces est nulle et tous les points ont le même déplacement."),
 q("Une force décroît régulièrement de 50 N à 10 N sur 4,0 m, dans le sens du mouvement. Son travail est :", ["120 J", "200 J", "40 J"], 0, "Aire du trapèze : {{50 + 10|2}} × 4,0 = 120 J."),
 q("Le moment d'un poids varie pendant qu'une barre bascule. Pour calculer son travail, on utilise :", ["M_{initial}·Δθ", "la dénivellation du centre de gravité", "la longueur de l'arc"], 1, "W = m·g·(z_{A} − z_{B}) reste valable pour G."),
 q("Une force de 200 N fait 60° avec une vitesse de 3,0 m·s^{−1}. Sa puissance est :", ["600 W", "520 W", "300 W"], 2, "P = 200 × 3,0 × cos 60° = 300 W."),
 q("Un réducteur sans perte divise la vitesse angulaire par 4. Le moment est :", ["multiplié par 4", "divisé par 4", "inchangé"], 0, "La puissance M·ω est conservée."),
 q("Un moteur de 314 W tourne à 600 tr·min^{−1}. Le moment du couple est proche de :", ["0,52 N·m", "5,0 N·m", "50 N·m"], 1, "ω = 20π ≈ 62,8 rad·s^{−1} ; M = {{314|62,8}} ≈ 5,0 N·m."),
 q("Deux appareils en série ont des rendements de 90 % et 80 %. Le rendement total est :", ["85 %", "70 %", "72 %"], 2, "0,90 × 0,80 = 0,72."),
 q("À vitesse constante, la résistance vaut f = k·v^{2}. Si la vitesse double, la puissance motrice est multipliée par :", ["8", "4", "2"], 0, "P = f·v = k·v^{3}."),
 q("Un ascenseur monte à vitesse constante. Dans le référentiel de la cabine, le travail du poids d'un passager est :", ["négatif", "nul", "positif"], 1, "Dans ce référentiel, le passager ne se déplace pas."),
 q("On trace F en fonction de sin α pour un chariot tiré à vitesse constante. L'ordonnée à l'origine est :", ["m·g", "la vitesse", "le frottement f"], 2, "F = m·g·sin α + f.")];
const FL = [
 ["Définition du travail d'une force constante ?", "Le produit scalaire de la force et du déplacement : W = F·AB·cos α."],
 ["Travail avec les coordonnées ?", "W = F_{x}·(x_{B} − x_{A}) + F_{y}·(y_{B} − y_{A})."],
 ["Pourquoi le travail d'une force constante ne dépend-il pas du chemin ?", "On met la force en facteur et on applique la relation de Chasles."],
 ["Travail d'une force constante sur un trajet fermé ?", "Nul."],
 ["Travail du poids, axe vers le haut ?", "W = m·g·(z_{A} − z_{B})."],
 ["Et si l'axe est orienté vers le bas ?", "W = m·g·(z_{B} − z_{A}) : même valeur du travail."],
 ["Dénivellation d'un pendule entre l'angle α et la verticale ?", "h = ℓ·(1 − cos α)."],
 ["Dénivellation sur un cercle, depuis le rayon horizontal ?", "h = R·sin θ."],
 ["Un frottement de valeur constante est-il une force constante ?", "Non sur une courbe : sa direction change."],
 ["Travail d'un frottement de valeur constante ?", "W = −f·L, avec L la longueur du chemin."],
 ["Un frottement peut-il être moteur ?", "Oui : celui qui entraîne une caisse posée sur un camion en côte."],
 ["Force variable parallèle au déplacement : comment calculer W ?", "Par l'aire sous la courbe F(x)."],
 ["Mouvement rectiligne uniforme ?", "La somme des forces est nulle, donc la somme des travaux aussi."],
 ["La réciproque est-elle vraie ?", "Non : une somme nulle entre deux points ne prouve pas que la vitesse est constante."],
 ["Moment d'un couple de deux forces ?", "M = F·d, identique pour tous les axes parallèles."],
 ["Travail d'un moment constant ?", "W = M·Δθ, avec Δθ en radian."],
 ["Et si le moment varie ?", "On prend l'aire sous la courbe M(θ), ou la dénivellation s'il s'agit du poids."],
 ["Puissance instantanée en translation ?", "P = F·v·cos α."],
 ["Puissance d'un couple ?", "P = M·ω."],
 ["Que fait un réducteur sans perte ?", "Il diminue ω et augmente M : M_{1}·ω_{1} = M_{2}·ω_{2}."],
 ["Rendement ?", "η = {{P utile|P reçue}}, toujours inférieur à 1 en réalité."],
 ["Rendement de deux étages en série ?", "Le produit des deux rendements."]];
const ESS = [
 "Force constante : W = F·AB·cos α = F_{x}·Δx + F_{y}·Δy. Le travail ne dépend pas du chemin et il est nul sur un trajet fermé.",
 "Poids, axe vers le haut : W = m·g·(z_{A} − z_{B}). Dénivellations utiles : L·sin α ; ℓ·(1 − cos α) ; R·sin θ.",
 "Frottement de valeur constante : W = −f·L. Force variable parallèle au déplacement : aire sous la courbe F(x).",
 "Mouvement rectiligne uniforme : somme des travaux nulle. Rotation uniforme : somme des moments nulle.",
 "Moment constant ou couple : W = M·Δθ (en radian). Le moment d'un couple, F·d, ne dépend pas de l'axe.",
 "Puissance : P_{m} = {{W|Δt}} ; P = F·v·cos α ; P = M·ω. Une transmission sans perte conserve la puissance."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('force', "Utiliser W = F·AB·cos α", "On connaît trois grandeurs parmi F, AB, α et W.", ["Tracer la force et le déplacement à partir du même point.", "Repérer l'angle entre les deux vecteurs.", "Écrire la relation, puis isoler l'inconnue.", "Contrôler le signe : angle obtus, travail négatif."], "W = −300 J, AB = 4,0 m, α = 120° : F = {{−300|4,0 × (−0,50)}} = 150 N.", "Prendre l'angle avec l'horizontale quand le déplacement est incliné."),
 m('coord', "Travailler avec les coordonnées", "La force et les points sont donnés dans un repère, ou le déplacement est oblique.", ["Choisir un repère orthonormé.", "Écrire les coordonnées de la force et du déplacement.", "Calculer W = F_{x}·Δx + F_{y}·Δy.", "Pour l'angle : cos α = {{W|F·AB}}."], "F(30 N ; 40 N), AB(5 m ; 3 m) : W = 150 + 120 = 270 J.", "Oublier le signe d'une coordonnée."),
 m('signe', "Justifier le signe d'un travail", "On demande si une force est motrice, résistante ou sans travail.", ["Préciser le référentiel.", "Chercher si le point d'application se déplace.", "Comparer la direction de la force et celle du déplacement.", "Conclure avec le signe de cos α."], "Caisse posée sur un camion en côte : le frottement du plancher est moteur.", "Affirmer que tout frottement est résistant."),
 m('poids', "Calculer le travail du poids", "Un solide change d'altitude, sur un chemin quelconque.", ["Orienter l'axe vertical et l'écrire.", "Repérer les altitudes du centre de gravité.", "Écrire W = m·g·(z_{A} − z_{B}).", "Exprimer la dénivellation avec les angles et les longueurs."], "Barre de longueur ℓ qui passe de la verticale à l'angle θ : W = m·g·{{ℓ|2}}·(1 − cos θ).", "Utiliser l'extrémité de la barre au lieu de son centre de gravité."),
 m('pente', "Étudier un plan incliné", "Un solide monte ou descend une pente.", ["Faire un bilan des forces et dessiner f opposé au mouvement.", "Écrire les travaux sur une longueur L, avec h = L·sin α.", "Écrire que la somme est nulle si la vitesse est constante.", "Projeter sur la normale au plan pour trouver R_{N}."], "Montée : F = m·g·sin α + f. Descente uniforme sans traction : f = m·g·sin α.", "Garder le même sens pour f à la montée et à la descente."),
 m('courbe', "Trajet curviligne", "Le solide suit un arc, un relief ou une courbe quelconque.", ["La force est-elle constante ? Alors W = F·AB, en ligne droite de A à B.", "Sinon, découper le trajet en petits segments.", "Écrire le petit travail, puis additionner.", "Frottement de valeur constante : W = −f·L ; arc : L = R·θ."], "Quart de cercle, R = 0,80 m, f = 0,20 N : W = −0,20 × 0,80 × {{π|2}} ≈ −0,25 J.", "Multiplier f par la distance AB en ligne droite."),
 m('total', "Utiliser une somme de travaux nulle", "Le mouvement est rectiligne uniforme, avec un ou plusieurs solides.", ["Choisir un système et faire son bilan.", "Écrire la somme des travaux pour chaque solide.", "Fil inextensible : même déplacement ; poulie idéale : même tension.", "Additionner pour éliminer la tension."], "S₂ suspendu qui tire S₁ sur une pente : m_{2} = m_{1}·sin α + {{f|g}}.", "Appliquer la relation quand la vitesse varie."),
 m('moment', "Travail et puissance en rotation", "Treuil, couple, engrenage, frein, barre articulée…", ["Calculer chaque moment : force × bras de levier.", "Moment constant : W = M·Δθ ; P = M·ω, en radian.", "Rotation uniforme : somme des moments nulle.", "Transmission : M_{1}·ω_{1} = M_{2}·ω_{2}, ou multiplier par le rendement."], "Tambour r = 12 cm, charge 2 500 N : M = 300 N·m ; pour 75 rad, W = 22,5 kJ.", "Utiliser W = M·Δθ avec un moment qui dépend de θ."),
 m('puiss', "Calculer et comparer des puissances", "On donne une durée, une vitesse, un débit ou un rendement.", ["Puissance moyenne : diviser le travail par la durée.", "Puissance instantanée : P = F·v·cos α ou M·ω.", "Débit : calculer le travail pour une seconde.", "Rendement : puissance utile divisée par puissance fournie."], "Débit D élevé de h : P = ρ·g·h·D.", "Prendre la moyenne des puissances au début et à la fin."),
 m('graphe', "Exploiter un graphe", "On donne F(x), M(θ), W(θ), P(v) ou une droite d'ajustement.", ["Écrire la relation théorique entre les grandeurs.", "La comparer à y = a·x + b.", "Pente : calculer avec deux points éloignés de la droite, avec l'unité.", "F(x) ou M(θ) : l'aire est un travail."], "F = m·g·sin α + f : la pente donne m·g, l'ordonnée à l'origine donne f.", "Utiliser un point de mesure qui n'est pas sur la droite.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_tsm.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_tsm.txt', `\n/* ===== 1ère Bac SM – Physique – Travail et puissance d'une force ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'trav';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
