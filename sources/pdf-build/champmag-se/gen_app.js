// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/se/champmag', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Quand on approche deux pôles nord :", ["ils se repoussent", "ils s'attirent", "il ne se passe rien"], 0, "Deux pôles de même nom se repoussent."),
 q("On coupe un aimant droit en deux. On obtient :", ["un pôle nord seul et un pôle sud seul", "deux morceaux non aimantés", "deux aimants complets"], 2, "Les pôles d'un aimant sont inséparables."),
 q("L'unité du champ magnétique est :", ["le newton", "le tesla", "l'ampère"], 1, "Le tesla, de symbole T."),
 q("Le vecteur champ magnétique a le sens :", ["nord vers sud de l'aiguille", "sud vers nord de l'aiguille", "de l'est vers l'ouest"], 1, "Il va du pôle sud vers le pôle nord de l'aiguille aimantée."),
 q("Vrai ou faux : un aimant attire tous les métaux.", ["Vrai", "Faux"], 1, "Le cuivre et l'aluminium, par exemple, ne sont pas attirés.", true),
 q("L'expérience d'Œrsted montre que :", ["un aimant crée un courant continu", "un courant crée un champ magnétique", "la Terre est chargée"], 1, "L'aiguille dévie près d'un fil parcouru par un courant."),
 q("À l'extérieur d'un aimant, les lignes de champ vont :", ["du nord vers le sud", "du sud vers le nord", "dans les deux sens"], 0, "Elles sortent par le pôle nord et entrent par le pôle sud."),
 q("Là où les lignes de champ sont serrées, le champ est :", ["nul", "faible", "intense"], 2, "C'est le cas près des pôles."),
 q("Vrai ou faux : deux lignes de champ ne se coupent jamais.", ["Vrai", "Faux"], 0, "En un point, le champ a une seule direction.", true),
 q("Entre les branches d'un aimant en U, le champ est :", ["nul", "uniforme", "circulaire"], 1, "Même direction, même sens et même valeur en tout point."),
 q("B_{1} = 5 mT et B_{2} = 3 mT, même direction et même sens. Le champ résultant vaut :", ["2 mT", "15 mT", "8 mT"], 2, "On ajoute les valeurs : 5 + 3 = 8 mT."),
 q("B_{1} = 5 mT et B_{2} = 3 mT, sens contraires. Le champ résultant vaut :", ["2 mT", "8 mT", "4 mT"], 0, "5 − 3 = 2 mT, dans le sens de B_{1}."),
 q("Deux champs perpendiculaires valent 6 mT et 8 mT. Le champ résultant vaut :", ["14 mT", "2 mT", "10 mT"], 2, "√(36 + 64) = 10 mT."),
 q("Deux champs de même valeur B_{0} font un angle de 120°. Le champ résultant vaut :", ["2·B_{0}", "B_{0}", "0"], 1, "2·B_{0}·cos 60° = B_{0}."),
 q("Une valeur de 50 µT est égale à :", ["5,0 × 10^{−5} T", "5,0 × 10^{−2} T", "5,0 × 10^{−8} T"], 0, "50 × 10^{−6} T = 5,0 × 10^{−5} T."),
 q("Près du nord géographique se trouve :", ["un pôle nord magnétique", "l'équateur magnétique", "un pôle sud magnétique"], 2, "Il attire le pôle nord de la boussole."),
 q("L'inclinaison est l'angle entre :", ["les deux nords", "l'horizontale et le champ terrestre", "la verticale et l'axe de la Terre"], 1, "Dans le plan du méridien magnétique."),
 q("La composante horizontale du champ terrestre est :", ["B_{T}·cos I", "B_{T}·sin I", "B_{T}·tan I"], 0, "Côté adjacent à l'angle I."),
 q("Une boussole horizontale s'oriente suivant :", ["la composante verticale", "la composante horizontale", "l'axe de rotation de la Terre"], 1, "Son aiguille tourne dans un plan horizontal."),
 q("Un aimant crée un champ égal à B_{H} et perpendiculaire à B_{H}. La boussole dévie de :", ["90°", "30°", "45°"], 2, "tan α = {{B_{H}|B_{H}}} = 1.")];
const FL = [
 ["Quels corps un aimant attire-t-il ?", "Le fer, l'acier, le nickel et le cobalt."],
 ["Que font deux pôles de même nom ?", "Ils se repoussent."],
 ["Peut-on isoler un pôle nord ?", "Non : les pôles sont inséparables."],
 ["Comment met-on en évidence un champ magnétique ?", "Avec une aiguille aimantée : elle dévie."],
 ["Que montre l'expérience d'Œrsted ?", "Un courant électrique crée un champ magnétique."],
 ["Direction du vecteur champ magnétique ?", "Celle de l'aiguille aimantée placée au point étudié."],
 ["Sens du vecteur champ magnétique ?", "Du pôle sud vers le pôle nord de l'aiguille."],
 ["Unité et appareil de mesure ?", "Le tesla (T) ; le teslamètre."],
 ["Qu'est-ce qu'une ligne de champ ?", "Une courbe tangente en chaque point au vecteur champ, orientée dans son sens."],
 ["Qu'est-ce qu'un spectre magnétique ?", "L'ensemble des lignes de champ, dessiné par la limaille de fer."],
 ["Sens des lignes à l'extérieur d'un aimant ?", "Du pôle nord vers le pôle sud."],
 ["Où le champ d'un aimant droit est-il le plus intense ?", "Près des pôles : les lignes y sont serrées."],
 ["Qu'est-ce qu'un champ uniforme ?", "Même direction, même sens, même valeur en tout point ; lignes parallèles."],
 ["Où trouve-t-on un champ uniforme ?", "Entre les branches d'un aimant en U."],
 ["Principe de superposition ?", "Le champ résultant est la somme vectorielle des champs."],
 ["Deux champs perpendiculaires ?", "B = √(B_{1}^{2} + B_{2}^{2}) ; tan α = {{B_{2}|B_{1}}}."],
 ["Ordre de grandeur du champ terrestre ?", "Environ 50 µT, soit 5 × 10^{−5} T."],
 ["Quel pôle magnétique est près du nord géographique ?", "Un pôle sud magnétique."],
 ["Qu'est-ce que l'inclinaison I ?", "L'angle entre l'horizontale et le champ terrestre."],
 ["Qu'est-ce que la déclinaison D ?", "L'angle entre le nord géographique et le nord magnétique."],
 ["Composantes du champ terrestre ?", "B_{H} = B_{T}·cos I ; B_{V} = B_{T}·sin I."],
 ["Déviation d'une boussole ?", "tan α = {{B_{a}|B_{H}}} si les deux champs sont perpendiculaires."]];
const ESS = [
 "Un aimant a deux pôles inséparables ; même nom : répulsion ; noms différents : attraction.",
 "Le champ magnétique en M : direction de l'aiguille aimantée, sens sud vers nord de l'aiguille, valeur en tesla.",
 "Les lignes de champ sortent du pôle nord et entrent par le pôle sud ; plus elles sont serrées, plus le champ est intense.",
 "Champ uniforme : même direction, même sens, même valeur ; exemple : entre les branches d'un aimant en U.",
 "Superposition : somme vectorielle ; champs perpendiculaires : B = √(B_{1}^{2} + B_{2}^{2}).",
 "Champ terrestre : B_{H} = B_{T}·cos I et B_{V} = B_{T}·sin I ; boussole déviée : tan α = {{B_{a}|B_{H}}}."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('pole', "Trouver les pôles d'un aimant", "Les pôles ne sont pas marqués.", ["Observer une aiguille aimantée ou un second aimant.", "Son nord s'éloigne de l'aimant : la face est un pôle nord.", "Son nord pointe vers l'aimant : la face est un pôle sud.", "Seule la répulsion prouve qu'il y a deux aimants."], "Sur l'axe, le nord de l'aiguille pointe vers l'aimant : cette face est un pôle sud.", "Croire que l'attraction suffit pour reconnaître un aimant."),
 m('vect', "Décrire et représenter un champ", "On donne l'aiguille et la valeur du champ.", ["Origine : le point M.", "Direction : l'axe de l'aiguille.", "Sens : du sud vers le nord de l'aiguille.", "Longueur : valeur divisée par l'échelle."], "B = 6,0 mT, échelle 1 cm pour 2,0 mT : vecteur de 3,0 cm.", "Dessiner le vecteur du nord vers le sud de l'aiguille."),
 m('conv', "Convertir, comparer et lire un graphe", "On donne des valeurs en mT, en µT ou une courbe.", ["1 mT = 10^{−3} T et 1 µT = 10^{−6} T.", "Mettre les valeurs dans la même unité.", "Comparer par un quotient.", "Sur un graphe : tracer les traits de lecture."], "0,10 T divisé par 50 µT : {{0,10|5,0 × 10^{−5}}} = 2 000.", "Comparer des mT et des µT sans convertir."),
 m('lign', "Exploiter un spectre", "On donne des lignes de champ.", ["Orienter les lignes : du nord vers le sud à l'extérieur.", "Tracer le champ tangent à la ligne.", "Comparer l'écartement des lignes.", "Lignes parallèles : champ uniforme."], "Des lignes qui s'écartent entre deux aimants : pôles de même nom, donc répulsion.", "Dessiner deux lignes qui se coupent."),
 m('unif', "Étudier un aimant en U", "Le point est entre les branches.", ["Repérer les pôles.", "Tracer des droites parallèles du nord vers le sud.", "Donner le même vecteur en tout point.", "Ajouter les autres champs s'il y en a."], "80 mT en M : 80 mT aussi 1 cm plus loin, entre les branches.", "Appliquer l'uniformité à l'extérieur de l'aimant."),
 m('supe', "Additionner deux champs", "Deux sources agissent au même point.", ["Tracer chaque champ avec son sens.", "Même sens : ajouter ; sens contraires : soustraire.", "Perpendiculaires : Pythagore, puis tangente.", "L'aiguille s'oriente suivant la somme."], "6,0 et 2,5 mT perpendiculaires : B = 6,5 mT et tan α = {{2,5|6,0}}, soit 22,6°.", "Ajouter les valeurs de deux champs perpendiculaires."),
 m('proj', "Additionner par projection", "L'angle entre les champs n'est ni 0°, ni 90°, ni 180°.", ["Choisir deux axes perpendiculaires.", "Projeter chaque champ : cosinus et sinus.", "Additionner les composantes avec leur signe.", "Calculer √(B_{x}^{2} + B_{y}^{2}) et l'angle."], "4,0 et 3,0 mT à 60° : B_{x} = 5,5, B_{y} = 2,6, donc B ≈ 6,1 mT.", "Oublier le signe d'une composante."),
 m('devi', "Étudier une boussole déviée", "Un champ perpendiculaire s'ajoute à B_{H}.", ["Tracer B_{H} et le champ ajouté.", "Écrire tan α = {{B_{a}|B_{H}}}.", "Calculer l'angle ou le champ inconnu.", "Indiquer le côté de la déviation."], "B_{H} = 20 µT et B_{a} = 15 µT : tan α = 0,75, donc α ≈ 36,9°.", "Dire que l'angle double quand le champ double."),
 m('terre', "Étudier le champ terrestre", "On parle d'inclinaison ou de déclinaison.", ["Dessiner le plan vertical du méridien magnétique.", "B_{H} = B_{T}·cos I ; B_{V} = B_{T}·sin I.", "tan I = {{B_{V}|B_{H}}}.", "Déclinaison : corriger la direction de la boussole."], "B_{T} = 44 µT et I = 50° : B_{H} ≈ 28,3 µT et B_{V} ≈ 33,7 µT.", "Confondre l'inclinaison et la déclinaison.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_mag.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_mag.txt', `\n/* ===== 1ère Bac SE – Physique – Champ magnétique ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'aimant';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
