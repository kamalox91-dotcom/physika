// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/se/comportement', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("La tension aux bornes d'un générateur qui débite est :", ["U_{PN} = E + r·I", "U_{PN} = E − r·I", "U_{PN} = r·I"], 1, "La résistance interne fait baisser la tension de r·I."),
 q("La tension aux bornes d'un récepteur actif est :", ["U_{AB} = E' + r'·I", "U_{AB} = E' − r'·I", "U_{AB} = r'·I"], 0, "Il faut vaincre la f.c.é.m. et la résistance interne."),
 q("Un voltmètre idéal branché sur une pile isolée indique :", ["r·I", "0 V", "la f.é.m. E"], 2, "I = 0, donc U_{PN} = E."),
 q("Une pile (E = 9,0 V ; r = 2,0 Ω) débite 0,50 A. Sa tension est :", ["10 V", "8,0 V", "9,0 V"], 1, "9,0 − 2,0 × 0,50 = 8,0 V."),
 q("Dans la caractéristique U(I) d'un générateur, la pente vaut :", ["E", "r", "−r"], 2, "U_{PN} = E − r·I : la droite descend."),
 q("Vrai ou faux : un conducteur ohmique a une force contre-électromotrice nulle.", ["Vrai", "Faux"], 0, "U = R·I : toute l'énergie reçue devient thermique.", true),
 q("La puissance utile d'un moteur est :", ["U_{AB}·I", "r'·I^{2}", "E'·I"], 2, "U_{AB}·I = E'·I + r'·I^{2}."),
 q("Un moteur reçoit 12 V et sa f.c.é.m. est 9,0 V. Son rendement est :", ["75 %", "25 %", "133 %"], 0, "{{E'|U_{AB}}} = {{9,0|12}} = 0,75."),
 q("Le rendement d'un générateur est :", ["{{E|U_{PN}}}", "{{U_{PN}|E}}", "{{r·I|E}}"], 1, "Énergie fournie divisée par énergie totale."),
 q("Vrai ou faux : le rendement d'une pile augmente quand elle débite plus de courant.", ["Vrai", "Faux"], 1, "Le rendement 1 − {{r·I|E}} diminue quand I augmente.", true),
 q("La loi de Pouillet pour un générateur, un conducteur ohmique et un moteur en série est :", ["I = {{E + E'|R + r + r'}}", "I = {{E|R}} − E'", "I = {{E − E'|R + r + r'}}"], 2, "La f.c.é.m. se soustrait et les résistances s'ajoutent."),
 q("E = 12 V, E' = 6,0 V et la résistance totale vaut 12 Ω. L'intensité est :", ["0,50 A", "1,5 A", "2,0 A"], 0, "{{12 − 6,0|12}} = 0,50 A."),
 q("Dans ce même circuit, le rendement global est :", ["100 %", "50 %", "200 %"], 1, "{{E'|E}} = {{6,0|12}} = 0,50."),
 q("Un moteur est bloqué. Alors :", ["I = 0", "E' augmente", "E' = 0 et I devient très grande"], 2, "I = {{U|r'}} : le moteur chauffe et peut brûler."),
 q("La puissance fournie à un conducteur ohmique R est maximale quand :", ["R = r", "R = 0", "R est très grande"], 0, "Elle vaut alors {{E^{2}|4·r}}."),
 q("Quand la puissance fournie est maximale, le rendement du générateur est :", ["100 %", "50 %", "75 %"], 1, "Avec R = r, la moitié de l'énergie est dissipée dans le générateur."),
 q("Une pile (E = 4,5 V ; r = 1,5 Ω) est court-circuitée. L'intensité est :", ["0 A", "6,8 A", "3,0 A"], 2, "{{E|r}} = {{4,5|1,5}} = 3,0 A."),
 q("On branche une deuxième lampe en dérivation. L'intensité débitée par le générateur :", ["augmente", "diminue", "ne change pas"], 0, "La résistance équivalente diminue."),
 q("Un conducteur ohmique porte « 100 Ω ; 1,0 W ». Son intensité maximale est :", ["0,010 A", "0,10 A", "10 A"], 1, "√(0,010) = 0,10 A, car I^{2} = {{P|R}} = 0,010."),
 q("Une batterie (E = 12 V ; r = 0,10 Ω) est rechargée avec 10 A. La tension à ses bornes est :", ["11 V", "12 V", "13 V"], 2, "Elle est réceptrice : U = 12 + 0,10 × 10 = 13 V.")];
const FL = [
 ["Que signifie f.é.m. ?", "Force électromotrice E, en volt : tension du générateur quand I = 0."],
 ["Que signifie f.c.é.m. ?", "Force contre-électromotrice E', en volt, d'un récepteur actif."],
 ["Loi d'Ohm d'un générateur ?", "U_{PN} = E − r·I."],
 ["Loi d'Ohm d'un récepteur ?", "U_{AB} = E' + r'·I."],
 ["Puissance totale d'un générateur ?", "E·I."],
 ["Puissance fournie au circuit ?", "U_{PN}·I = E·I − r·I^{2}."],
 ["Puissance reçue par un récepteur ?", "U_{AB}·I = E'·I + r'·I^{2}."],
 ["Puissance utile d'un récepteur ?", "E'·I : mécanique ou chimique."],
 ["Rendement d'un générateur ?", "{{U_{PN}|E}}."],
 ["Rendement d'un récepteur ?", "{{E'|U_{AB}}}."],
 ["Rendement global d'un circuit ?", "{{E'|E}}."],
 ["Loi de Pouillet ?", "I = {{E − E'|R + r + r'}} dans un circuit en série."],
 ["f.c.é.m. d'un conducteur ohmique ?", "Elle est nulle."],
 ["Que lit-on sur la caractéristique d'un générateur ?", "L'ordonnée à l'origine donne E ; la pente est −r."],
 ["Que lit-on sur la caractéristique d'un récepteur ?", "Le prolongement jusqu'à I = 0 donne E' ; la pente est r'."],
 ["Qu'est-ce que le point de fonctionnement ?", "L'intersection des caractéristiques du générateur et du récepteur."],
 ["Condition de puissance fournie maximale ?", "R = r, avec un rendement de 50 %."],
 ["Puissance maximale fournie ?", "{{E^{2}|4·r}}."],
 ["Intensité de court-circuit ?", "I = {{E|r}} : dangereuse."],
 ["Que se passe-t-il si un moteur est bloqué ?", "E' = 0 : l'intensité est très grande et le moteur chauffe."],
 ["Résistance équivalente en dérivation ?", "R_{eq} = {{R_{1}·R_{2}|R_{1} + R_{2}}}."],
 ["Limite d'un conducteur ohmique ?", "R·I^{2} ne doit pas dépasser P_{max}."]];
const ESS = [
 "Générateur : U_{PN} = E − r·I ; bilan : E·I = U_{PN}·I + r·I^{2} ; rendement {{U_{PN}|E}}.",
 "Récepteur : U_{AB} = E' + r'·I ; bilan : U_{AB}·I = E'·I + r'·I^{2} ; rendement {{E'|U_{AB}}}.",
 "Loi de Pouillet, circuit en série : I = {{E − E'|R + r + r'}}.",
 "Rendement global : {{E'|E}} ; tout le reste est dissipé par effet Joule.",
 "Puissance fournie à un conducteur ohmique : maximale pour R = r ; elle vaut {{E^{2}|4·r}}.",
 "Dangers : court-circuit (I = {{E|r}}), moteur bloqué (E' = 0), P_{max} dépassée."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('param', "Trouver E et r ou E' et r'", "On donne deux mesures ou une caractéristique.", ["Écrire la loi d'Ohm du dipôle.", "Écrire les deux mesures et soustraire : on trouve la résistance.", "Remplacer pour trouver la f.é.m. ou la f.c.é.m.", "Avec un graphe : ordonnée à l'origine et pente."], "Pile : 5,6 V pour 0,20 A et 5,2 V pour 0,40 A : r = {{0,4|0,20}} = 2,0 Ω et E = 6,0 V.", "Lire E' sur le premier point au lieu de prolonger la droite."),
 m('gene', "Étudier un générateur", "Une pile ou une batterie débite un courant.", ["Tension : U_{PN} = E − r·I.", "Puissance totale : E·I.", "Puissance fournie : U_{PN}·I ; dissipée : r·I^{2}.", "Vérifier que la somme est exacte."], "E = 12 V, r = 0,50 Ω, I = 4,0 A : U = 10 V ; 48 = 40 + 8,0 W.", "Écrire U_{PN} = E alors que le générateur débite."),
 m('rece', "Étudier un moteur, un électrolyseur ou une batterie en charge", "Le dipôle a une f.c.é.m.", ["Tension : U_{AB} = E' + r'·I.", "Puissance reçue : U_{AB}·I.", "Puissance utile : E'·I ; dissipée : r'·I^{2}.", "Si le moteur est bloqué : E' = 0."], "E' = 10 V, r' = 1,0 Ω, I = 2,0 A : U = 12 V ; 24 = 20 + 4,0 W.", "Utiliser E − r·I pour une batterie en charge."),
 m('rend', "Calculer un rendement", "On demande une efficacité ou un pourcentage.", ["Choisir le système : générateur, récepteur ou circuit entier.", "Écrire : énergie utile divisée par énergie totale reçue ou produite.", "Simplifier par I·Δt.", "Vérifier que le résultat est inférieur à 1."], "E = 12 V, U = 10 V, E' = 8,0 V : {{10|12}} = 83 % ; {{8,0|10}} = 80 % ; {{8,0|12}} = 67 %.", "Additionner les rendements au lieu de les multiplier."),
 m('pouillet', "Appliquer la loi de Pouillet", "Le circuit est en série et on cherche I.", ["Repérer générateurs et récepteurs.", "Numérateur : somme des f.é.m. moins somme des f.c.é.m.", "Dénominateur : somme de toutes les résistances.", "Vérifier que le numérateur est positif."], "E = 9,0 V, E' = 3,0 V, R = 9,0 Ω, r = r' = 1,5 Ω : I = {{6,0|12}} = 0,50 A.", "Oublier r ou r' dans la somme."),
 m('bilan', "Faire le bilan d'un circuit complet", "On demande la répartition de l'énergie.", ["Calculer I, puis E·I.", "Calculer la puissance utile E'·I.", "Calculer l'effet Joule dans chaque résistance.", "Contrôler : totale = utile + effet Joule."], "E = 9,0 V, E' = 3,0 V, I = 0,50 A, résistance totale 12 Ω : 4,5 = 1,5 + 3,0 W.", "Compter deux fois la puissance fournie U_{PN}·I."),
 m('asso', "Comparer série et dérivation", "Plusieurs conducteurs ohmiques sont associés.", ["Calculer R_{eq} pour chaque montage.", "Calculer I = {{E|R_{eq} + r}}.", "Calculer U_{PN} = E − r·I.", "Comparer les puissances et les rendements."], "E = 12 V, r = 1,0 Ω, deux 10 Ω en dérivation : R_{eq} = 5,0 Ω et I = 2,0 A.", "Garder la même tension après avoir ajouté une branche."),
 m('pmax', "Trouver la puissance maximale", "La résistance extérieure est réglable.", ["Écrire P = {{R·E^{2}|(R + r)^{2}}}.", "Le maximum est obtenu pour R = r.", "Calculer {{E^{2}|4·r}}.", "Donner le rendement : 50 %."], "E = 6,0 V, r = 3,0 Ω : P_{max} = {{36|12}} = 3,0 W.", "Croire que la puissance maximale donne le meilleur rendement."),
 m('limite', "Respecter les limites de fonctionnement", "On donne une puissance ou une intensité maximale.", ["Conducteur ohmique : I_{max}^{2} = {{P_{max}|R}}.", "Tension : U_{max} = R·I_{max}.", "Générateur : comparer I à I_{max}.", "Court-circuit : I = {{E|r}}."], "R = 40 Ω, P_{max} = 0,40 W : I_{max} = 0,10 A et U_{max} = 4,0 V.", "Oublier la racine carrée.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_com.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_com.txt', `\n/* ===== 1ère Bac SE – Physique – Comportement global d'un circuit électrique ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'pouillet';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
