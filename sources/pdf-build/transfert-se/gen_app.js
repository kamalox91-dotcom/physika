// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/se/transfert', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Un récepteur électrique :", ["fournit de l'énergie électrique au circuit", "reçoit de l'énergie électrique et la convertit", "crée de l'énergie"], 1, "Il convertit l'énergie électrique reçue en une autre forme."),
 q("En convention récepteur, la flèche de U_{AB} et celle du courant I ont :", ["des sens contraires", "le même sens", "des directions perpendiculaires"], 0, "Le courant va de A vers B ; la flèche de U_{AB} est dirigée vers A."),
 q("Une lampe reçoit 0,50 A sous 6,0 V. Sa puissance est :", ["12 W", "0,083 W", "3,0 W"], 2, "P = U·I = 6,0 × 0,50 = 3,0 W."),
 q("L'énergie électrique reçue pendant Δt s'écrit :", ["W = {{U·I|Δt}}", "W = U·I·Δt", "W = {{U|I}}·Δt"], 1, "Énergie = puissance × durée."),
 q("Vrai ou faux : le kilowattheure est une unité de puissance.", ["Vrai", "Faux"], 1, "C'est une énergie : 1 kWh = 3,6 × 10^{6} J.", true),
 q("Un four de 2 000 W fonctionne pendant 30 min. L'énergie reçue est :", ["1,0 kWh", "60 kWh", "4,0 kWh"], 0, "2,0 kW × 0,50 h = 1,0 kWh."),
 q("1 Wh est égal à :", ["1 000 J", "60 J", "3 600 J"], 2, "1 W pendant 3 600 s."),
 q("Pour un conducteur ohmique, la puissance dissipée par effet Joule est :", ["R·I", "R·I^{2}", "R^{2}·I"], 1, "P = U·I avec U = R·I."),
 q("L'intensité dans un conducteur ohmique est multipliée par 3. La puissance est multipliée par :", ["9", "3", "6"], 0, "La puissance est proportionnelle à I^{2}."),
 q("Un conducteur ohmique de 100 Ω est soumis à 20 V. Il dissipe :", ["5,0 W", "2 000 W", "4,0 W"], 2, "P = {{U^{2}|R}} = {{400|100}} = 4,0 W."),
 q("Vrai ou faux : on peut calculer la puissance reçue par un moteur avec {{U^{2}|R_{b}}}.", ["Vrai", "Faux"], 1, "Un moteur qui tourne ne suit pas la loi d'Ohm ; on utilise U·I.", true),
 q("Un moteur reçoit 20 W et dissipe 4 W par effet Joule. Sans autre perte, sa puissance mécanique est :", ["16 W", "24 W", "5 W"], 0, "20 − 4 = 16 W."),
 q("En convention générateur, le courant :", ["entre par la borne positive", "est nul", "sort par la borne positive"], 2, "Il sort par P et revient par N."),
 q("Une pile de tension 4,5 V débite 0,20 A pendant 10 s. Elle fournit :", ["0,90 J", "9,0 J", "90 J"], 1, "4,5 × 0,20 × 10 = 9,0 J."),
 q("Dans un circuit en série, la puissance fournie par le générateur est :", ["la somme des puissances reçues", "la plus grande des puissances reçues", "le produit des puissances reçues"], 0, "L'énergie se conserve."),
 q("Deux résistances R_{1} < R_{2} sont en série. Celle qui chauffe le plus est :", ["R_{1}", "les deux de la même façon", "R_{2}"], 2, "Même intensité : la puissance R·I^{2} est plus grande pour R_{2}."),
 q("Les mêmes résistances R_{1} < R_{2} sont en dérivation. Celle qui chauffe le plus est :", ["R_{2}", "R_{1}", "les deux de la même façon"], 1, "Même tension : {{U^{2}|R}} est plus grande pour la plus petite résistance."),
 q("On transporte une même puissance sous une tension 10 fois plus grande. Les pertes dans la ligne sont :", ["divisées par 10", "multipliées par 10", "divisées par 100"], 2, "L'intensité est divisée par 10 et les pertes varient comme I^{2}."),
 q("Des appareils de puissance totale 2 300 W sont branchés sous 230 V. L'intensité totale est :", ["10 A", "0,10 A", "23 A"], 0, "I = {{P|U}} = {{2 300|230}} = 10 A."),
 q("Un fusible protège une installation parce que :", ["il augmente la tension", "il fond par effet Joule quand le courant est trop grand", "il fournit de l'énergie"], 1, "Le circuit s'ouvre et les fils ne surchauffent pas.")];
const FL = [
 ["Qu'est-ce qu'un récepteur ?", "Un dipôle qui reçoit de l'énergie électrique et la convertit."],
 ["Qu'est-ce qu'un générateur ?", "Un dipôle qui fournit de l'énergie électrique au circuit."],
 ["Convention récepteur ?", "U_{AB} et I ont des sens contraires."],
 ["Convention générateur ?", "U_{PN} et I ont le même sens ; le courant sort par P."],
 ["Puissance reçue par un récepteur ?", "P = U_{AB}·I, en watt."],
 ["Énergie reçue par un récepteur ?", "W = U_{AB}·I·Δt, en joule."],
 ["Loi d'Ohm ?", "U_{AB} = R·I, pour un conducteur ohmique."],
 ["Loi de Joule ?", "W = R·I^{2}·Δt."],
 ["Deux expressions de la puissance Joule ?", "P = R·I^{2} = {{U^{2}|R}}, pour un conducteur ohmique."],
 ["1 Wh en joules ?", "3 600 J."],
 ["1 kWh en joules ?", "3,6 × 10^{6} J."],
 ["Puissance fournie par un générateur ?", "P = U_{PN}·I."],
 ["Bilan de puissance d'un circuit ?", "Puissance fournie = somme des puissances reçues."],
 ["Grandeur commune en série ?", "L'intensité I."],
 ["Grandeur commune en dérivation ?", "La tension U."],
 ["Conversion dans un moteur ?", "Énergie électrique → énergie mécanique + énergie thermique."],
 ["Conversion dans un électrolyseur ?", "Énergie électrique → énergie chimique + énergie thermique."],
 ["Puissance Joule dans le bobinage d'un moteur ?", "R_{b}·I^{2}."],
 ["Trois applications utiles de l'effet Joule ?", "Radiateur, bouilloire, fusible."],
 ["Un inconvénient de l'effet Joule ?", "Les pertes dans les lignes et l'échauffement des appareils."],
 ["Pourquoi la haute tension ?", "Pour la même puissance, I est plus petite, donc les pertes r·I^{2} aussi."],
 ["Que signifie « 230 V ; 60 W » ?", "Sous 230 V, l'appareil reçoit une puissance de 60 W."]];
const ESS = [
 "Récepteur : U_{AB} et I de sens contraires ; il reçoit P = U_{AB}·I et W = U_{AB}·I·Δt.",
 "Générateur : U_{PN} et I de même sens ; il fournit P = U_{PN}·I et W = U_{PN}·I·Δt.",
 "Loi de Joule, conducteur ohmique : W = R·I^{2}·Δt et P = R·I^{2} = {{U^{2}|R}}.",
 "Bilan : puissance fournie = somme des puissances reçues, en série comme en dérivation.",
 "Moteur : il reçoit U·I et dissipe R_{b}·I^{2} dans son bobinage ; le reste est surtout mécanique.",
 "Unités : watt × seconde = joule ; kilowatt × heure = kWh ; 1 kWh = 3,6 × 10^{6} J."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('conv', "Reconnaître un générateur ou un récepteur", "On donne un schéma ou le sens du courant.", ["Repérer les bornes et le sens du courant.", "Tracer la flèche de la tension positive.", "Même sens : générateur ; sens contraires : récepteur.", "Nommer la conversion d'énergie."], "Batterie en charge : le courant entre par la borne positive, elle est récepteur.", "Croire qu'une batterie est toujours un générateur."),
 m('puis', "Calculer une puissance ou une intensité", "On connaît deux grandeurs parmi P, U et I.", ["Vérifier que U est la tension aux bornes du dipôle étudié.", "Convertir en volt, ampère et watt.", "Écrire P = U·I et isoler l'inconnue.", "Contrôler l'ordre de grandeur."], "Radiateur 1 150 W sous 230 V : I = {{1 150|230}} = 5,0 A.", "Utiliser la tension du générateur pour un dipôle d'un circuit en série."),
 m('ener', "Calculer une énergie", "On donne une puissance et une durée.", ["Choisir l'unité du résultat : J ou kWh.", "Pour des joules : watt et seconde.", "Pour des kWh : kilowatt et heure.", "Écrire W = P·Δt et calculer."], "1,5 kW pendant 20 min : W = 1,5 × {{20|60}} = 0,50 kWh = 1,8 MJ.", "Multiplier des watts par des minutes."),
 m('joule', "Utiliser la loi de Joule", "Le dipôle est un conducteur ohmique, un fil ou un bobinage.", ["Vérifier que le dipôle est un conducteur ohmique.", "Intensité connue ou commune : P = R·I^{2}.", "Tension connue ou commune : P = {{U^{2}|R}}.", "Multiplier par la durée pour l'énergie."], "R = 50 Ω, I = 0,40 A : P = 50 × 0,16 = 8,0 W.", "Oublier le carré ou utiliser {{U^{2}|R}} pour un moteur."),
 m('bilan', "Faire un bilan de puissance", "Le circuit contient plusieurs dipôles.", ["Repérer le générateur et tous les récepteurs.", "Noter la grandeur commune de chaque branche.", "Écrire : puissance fournie = somme des puissances reçues.", "Isoler l'inconnue, puis vérifier les tensions ou les intensités."], "Pile 12 V, 0,50 A, lampe de 4,0 W en série avec R : P_{R} = 6,0 − 4,0 = 2,0 W.", "Oublier un dipôle ou les fils résistants."),
 m('moteur', "Étudier un moteur ou un électrolyseur", "Le récepteur ne convertit pas toute l'énergie en énergie thermique.", ["Puissance reçue : P = U·I.", "Effet Joule : R_{b}·I^{2}.", "Le reste est utile, sauf d'autres pertes citées.", "Charge soulevée à vitesse constante : puissance utile = m·g·v."], "12 V, 2,0 A, R_{b} = 1,0 Ω : 24 − 4,0 = 20 W.", "Écrire U = R_{b}·I pour un moteur qui tourne."),
 m('graphe', "Exploiter un graphe de puissance", "On donne P en fonction de I, de I^{2} ou du temps.", ["Lire les grandeurs et les unités des axes.", "P en fonction de I^{2} : la pente est R.", "P en fonction du temps : l'aire est l'énergie.", "Découper l'aire en rectangles et en triangles."], "2,0 kW pendant 15 min puis 0,50 kW pendant 30 min : 0,50 + 0,25 = 0,75 kWh.", "Mélanger des kilowatts et des minutes."),
 m('ligne', "Étudier une ligne ou une rallonge", "Les fils ont une résistance non négligeable.", ["Compter la résistance des deux fils : aller et retour.", "Trouver l'intensité dans la ligne.", "Tension perdue : r·I ; puissance perdue : r·I^{2}.", "Comparer à la puissance fournie."], "r = 2,0 Ω, I = 10 A : 20 V et 200 W perdus.", "Calculer la perte avec {{U^{2}|r}}, U étant la tension totale."),
 m('maison', "Étudier une installation domestique", "Plusieurs appareils sont en dérivation sous 230 V.", ["Additionner les puissances des appareils allumés.", "Calculer I = {{P|U}} et comparer au calibre.", "Calculer l'énergie de chaque appareil en kWh.", "Prix = énergie totale × prix du kWh."], "1 840 W sous 230 V : 8,0 A ; un fusible de 10 A convient.", "Additionner les puissances d'appareils qui ne marchent pas ensemble.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_tre.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_tre.txt', `\n/* ===== 1ère Bac SE – Physique – Transfert d'énergie dans un circuit électrique ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'joule';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
