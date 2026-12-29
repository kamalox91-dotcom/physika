// QCM, flashcards, essentiel, méthodes et aides de l'app
const fs = require('fs'); const names = { 'application-1': ['app1', 'Application 1'], 'application-2': ['app2', 'Application 2'], 'travail-1': ['trav1', 'Travail 1'], 'travail-2': ['trav2', 'Travail 2'], 'entrainement-1': ['ent1', 'Entraînement 1'], 'entrainement-2': ['ent2', 'Entraînement 2'] };
const K = '1bac/se/rotation', J = JSON.stringify; const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Lorsqu'une porte s'ouvre, sa poignée décrit :", ["une droite", "un arc de cercle centré sur l'axe des gonds", "un cercle centré sur la poignée"], 1, "Tout point hors de l'axe décrit un cercle centré sur l'axe, ici une partie de ce cercle."),
 q("La nacelle d'une grande roue, qui reste verticale, est en :", ["rotation autour du centre de la roue", "translation rectiligne", "translation circulaire"], 2, "Elle garde la même direction : c'est une translation, sur une trajectoire circulaire."),
 q("Pour deux points d'un même solide en rotation, la grandeur toujours égale est :", ["la vitesse angulaire", "la vitesse linéaire", "la distance parcourue"], 0, "Ils tournent du même angle pendant la même durée."),
 q("Un angle de 60° vaut en radian :", ["{{π|6}}", "{{π|3}}", "{{2π|3}}"], 1, "60 × {{π|180}} = {{π|3}}."),
 q("Un point à 40 cm de l'axe tourne de 0,50 rad. L'arc parcouru est :", ["20 m", "0,80 m", "0,20 m"], 2, "s = r·θ = 0,40 × 0,50 = 0,20 m."),
 q("Vrai ou faux : dans s = r·θ, on peut laisser θ en degrés.", ["Vrai", "Faux", "Seulement si r est en cm"], 1, "La relation est valable seulement avec θ en radian.", true),
 q("Un solide tourne de 6,0 rad en 1,5 s. Sa vitesse angulaire moyenne est :", ["4,0 rad·s^{−1}", "9,0 rad·s^{−1}", "0,25 rad·s^{−1}"], 0, "ω_{m} = {{Δθ|Δt}} = {{6,0|1,5}} = 4,0 rad·s^{−1}."),
 q("Un moteur tourne à 600 tr·min^{−1}. Sa fréquence est :", ["600 Hz", "10 Hz", "0,10 Hz"], 1, "600 tours en 60 s : 10 tours par seconde, soit 10 Hz."),
 q("La vitesse angulaire d'un solide qui tourne à 30 tr·min^{−1} est :", ["30 rad·s^{−1}", "0,50 rad·s^{−1}", "π rad·s^{−1}"], 2, "ω = 30 × {{π|30}} = π rad·s^{−1}."),
 q("Un point à 25 cm de l'axe tourne à 8,0 rad·s^{−1}. Sa vitesse est :", ["2,0 m·s^{−1}", "200 m·s^{−1}", "32 m·s^{−1}"], 0, "v = r·ω = 0,25 × 8,0 = 2,0 m·s^{−1}."),
 q("On rapproche un point de l'axe : sa distance est divisée par 3. Sa vitesse linéaire est :", ["multipliée par 3", "inchangée", "divisée par 3"], 2, "v = r·ω : v est proportionnelle à r."),
 q("Le vecteur vitesse d'un point d'un solide en rotation est :", ["dirigé vers l'axe", "tangent au cercle décrit", "parallèle à l'axe"], 1, "Il est perpendiculaire au rayon, dans le sens du mouvement."),
 q("Vrai ou faux : si θ(t) est une droite, la rotation est uniforme.", ["Vrai", "Faux", "Seulement si elle passe par l'origine"], 0, "La pente de la droite, donc ω, est constante ; l'ordonnée à l'origine est θ_{0}.", true),
 q("θ(t) = 5,0·t + 2,0 (rad et s). À t = 0, l'abscisse angulaire est :", ["0", "5,0 rad", "2,0 rad"], 2, "θ_{0} est l'ordonnée à l'origine : 2,0 rad."),
 q("Un solide a une période de 0,20 s. En 3,0 s, il effectue :", ["15 tours", "0,60 tour", "6 tours"], 0, "N = {{Δt|T}} = {{3,0|0,20}} = 15 tours."),
 q("Si la vitesse angulaire double, la période :", ["double", "est divisée par 2", "ne change pas"], 1, "T = {{2π|ω}}."),
 q("Une courroie relie une poulie de rayon 5 cm à une poulie de rayon 20 cm. La grande poulie tourne :", ["4 fois plus vite", "à la même vitesse angulaire", "4 fois moins vite"], 2, "R₁·ω₁ = R₂·ω₂ : le plus grand rayon a la plus petite vitesse angulaire."),
 q("Deux roues dentées en contact tournent :", ["en sens contraires", "dans le même sens", "toujours à la même vitesse angulaire"], 0, "Au point de contact, les dents ont la même vitesse ; les sens de rotation sont opposés."),
 q("Une roue de rayon 0,50 m roule sans glisser et fait 10 tours. Elle avance d'environ :", ["5,0 m", "31 m", "16 m"], 1, "d = 10 × 2π × 0,50 ≈ 31 m."),
 q("On trace la vitesse v des points d'un disque en fonction de r. La pente de la droite est :", ["la période", "le rayon du disque", "la vitesse angulaire"], 2, "v = ω·r : droite passant par l'origine, de pente ω.")];
const FL = [
 ["Qu'est-ce qu'un solide indéformable ?", "Un solide dont la distance entre deux points quelconques ne change pas pendant le mouvement."],
 ["Que font les points de l'axe pendant une rotation ?", "Ils restent immobiles : v = 0."],
 ["Que décrit un point situé hors de l'axe ?", "Un cercle centré sur l'axe, dans un plan perpendiculaire à l'axe."],
 ["Comment reconnaître une translation ?", "Tout segment du solide garde la même direction ; tous les points ont le même vecteur vitesse."],
 ["Une translation peut-elle avoir une trajectoire circulaire ?", "Oui : la nacelle d'une grande roue est en translation circulaire."],
 ["Abscisse angulaire et abscisse curviligne ?", "θ est un angle orienté (rad) ; s est la mesure de l'arc (m)."],
 ["Relation entre s et θ ?", "s = r·θ, avec θ en radian."],
 ["Convertir des degrés en radians ?", "Multiplier par {{π|180}} ; 180° = π rad."],
 ["Vitesse angulaire moyenne ?", "ω_{m} = {{θ_{2} − θ_{1}|t_{2} − t_{1}}}, en rad·s^{−1}."],
 ["Vitesse angulaire sur un enregistrement ?", "ω_{i} ≈ {{θ_{i+1} − θ_{i−1}|2τ}}, τ étant la durée entre deux positions."],
 ["Relation entre v et ω ?", "v = r·ω, avec r en m et ω en rad·s^{−1}."],
 ["Comparer les vitesses de deux points d'un même solide ?", "{{v_{A}|v_{B}}} = {{r_{A}|r_{B}}} : la même ω se simplifie."],
 ["Direction du vecteur vitesse ?", "Tangente au cercle, donc perpendiculaire au rayon, dans le sens du mouvement."],
 ["Définition d'une rotation uniforme ?", "La vitesse angulaire ω est constante."],
 ["Équation horaire d'une rotation uniforme ?", "θ(t) = ω·t + θ_{0}."],
 ["Que lit-on sur le graphe θ(t) d'une rotation uniforme ?", "La pente donne ω ; l'ordonnée à l'origine donne θ_{0}."],
 ["Période T ?", "Durée d'un tour : T = {{2π|ω}}, en seconde."],
 ["Fréquence f ?", "Nombre de tours par seconde : f = {{1|T}} = {{ω|2π}}, en Hz."],
 ["Convertir des tr·min^{−1} en rad·s^{−1} ?", "Multiplier par {{π|30}}."],
 ["Courroie ou chaîne sans glissement ?", "Même vitesse au bord : R₁·ω₁ = R₂·ω₂, même sens de rotation."],
 ["Engrenage ?", "Z₁·ω₁ = Z₂·ω₂, sens de rotation contraires."],
 ["Roue qui roule sans glisser ?", "V = R·ω ; elle avance de 2π·R à chaque tour."]];
const ESS = [
 "Rotation autour d'un axe fixe : les points de l'axe sont immobiles, les autres décrivent des cercles centrés sur l'axe.",
 "Repérage : s = r·θ, avec θ en radian (180° = π rad).",
 "ω est la même pour tous les points du solide ; v = r·ω dépend de la distance à l'axe, et le vecteur vitesse est tangent au cercle.",
 "Rotation uniforme : ω constante et θ(t) = ω·t + θ_{0}, une droite de pente ω.",
 "T = {{2π|ω}} ; f = {{1|T}} ; 1 tr·min^{−1} = {{π|30}} rad·s^{−1} ; nombre de tours = f·Δt.",
 "Courroie ou chaîne : R₁·ω₁ = R₂·ω₂ ; engrenage : Z₁·ω₁ = Z₂·ω₂ ; roulement sans glissement : V = R·ω."];
const m = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 m('def', "Reconnaître une rotation", "On décrit le mouvement d'un solide et on demande sa nature.", ["Chercher s'il existe un axe dont les points sont immobiles.", "Suivre un segment du solide : garde-t-il la même direction ?", "Oui : translation (rectiligne, curviligne ou circulaire). Non : rotation."], "La cabine d'ascenseur garde sa direction : translation. La porte tourne autour des gonds : rotation.", "Une trajectoire circulaire ne suffit pas : la nacelle d'une grande roue est en translation."),
 m('conv', "Convertir angles et vitesses de rotation", "On donne des degrés, des tours, des tr·min^{−1} ou des Hz.", ["Degrés → radians : multiplier par {{π|180}}.", "Tours → radians : multiplier par 2π.", "tr·min^{−1} → rad·s^{−1} : multiplier par {{π|30}}.", "ω = 2π·f et T = {{1|f}}."], "900 tr·min^{−1} : f = 15 Hz, ω = 30π ≈ 94,2 rad·s^{−1}, T ≈ 0,067 s.", "Utiliser directement des tr·min^{−1} dans v = r·ω."),
 m('vit', "Calculer un arc ou une vitesse linéaire", "On étudie un point à la distance r de l'axe.", ["Convertir r en mètre et ω en rad·s^{−1}.", "Arc : s = r·θ. Vitesse : v = r·ω.", "Deux points du même solide : écrire le rapport des vitesses, ω se simplifie.", "Vecteur vitesse : perpendiculaire au rayon, dans le sens du mouvement."], "r = 20 cm et ω = 15 rad·s^{−1} : v = 0,20 × 15 = 3,0 m·s^{−1}.", "Prendre le diamètre au lieu du rayon."),
 m('horaire', "Écrire ou utiliser une équation horaire", "La rotation est uniforme et on cherche une position ou une date.", ["Écrire θ(t) = ω·t + θ_{0}.", "Trouver ω (signe selon le sens) et θ_{0} (position à t = 0).", "Pour une date, résoudre θ(t) = valeur donnée.", "Pour une rencontre, égaler les deux équations horaires."], "θ(t) = 2,0·t + 1,0 : θ = 7,0 rad à t = 3,0 s.", "Oublier θ_{0}, ou prendre ω positive pour un solide qui tourne dans le sens négatif."),
 m('tours', "Compter des tours et des passages", "On cherche une période, un nombre de tours ou la durée entre deux passages.", ["Durée d'un tour : T = {{2π|ω}}.", "Nombre de tours : N = {{Δθ|2π}} = {{Δt|T}}.", "Une fraction de tour correspond à la même fraction de période.", "Deux mobiles sont de nouveau alignés quand l'un a tourné de 2π de plus que l'autre."], "Un phare de période 10 s éclaire un bateau 6 fois par minute.", "Croire que deux angles différents repèrent toujours deux positions différentes : 2π rad ramène au même point."),
 m('transm', "Étudier une transmission", "Une rotation passe d'une roue à une autre.", ["Même axe : même ω.", "Courroie ou chaîne : R₁·ω₁ = R₂·ω₂, même sens.", "Engrenage : Z₁·ω₁ = Z₂·ω₂, sens contraires.", "On peut remplacer ω par N en tr·min^{−1} des deux côtés de l'égalité."], "R₁ = 4 cm, R₂ = 12 cm, N₁ = 300 tr·min^{−1} : N₂ = 100 tr·min^{−1}.", "Inverser le rapport : la petite roue tourne toujours le plus vite."),
 m('roule', "Roue qui roule, corde qui s'enroule", "Une rotation fait avancer un objet sans glissement.", ["Vitesse d'avancement : V = R·ω.", "Distance ou longueur enroulée : L = R·θ, soit 2π·R par tour.", "Nombre de tours : N = {{L|2π·R}}.", "Vérifier l'hypothèse « sans glissement »."], "R = 0,40 m et V = 10 m·s^{−1} : ω = 25 rad·s^{−1}.", "Oublier de convertir les km·h^{−1} en m·s^{−1} (diviser par 3,6)."),
 m('graphe', "Exploiter un graphe ou un enregistrement", "On donne θ(t), v(r) ou des positions successives.", ["Lire les grandeurs et les unités des axes.", "θ(t) : la pente est ω, l'ordonnée à l'origine est θ_{0}.", "v(r) : la pente est ω, avec r en mètre.", "Enregistrement : des angles égaux pendant des durées égales montrent une rotation uniforme."], "θ passe de 1,0 à 7,0 rad en 10 s : ω = {{7,0 − 1,0|10}} = 0,60 rad·s^{−1}.", "Calculer {{θ|t}} avec un seul point quand la droite ne passe pas par l'origine.")];
const fa = s => { if (/\//.test(s)) console.log('barre :', s); return s; };
const refs = {}, aid = {}; for (const [k, [m, nm]] of Object.entries(names)) aid[k] = require('./' + m).ex.map((e, i) => { const id = e.aide[3]; if (!METH.find(x => x.id === id)) console.log('id inconnu', id); ((refs[id] ??= {})[nm] ??= []).push(i + 1); return [e.t.replace(/’/g, "'"), fa(e.aide[1]), fa(e.aide[2]), id]; });
const arr = (n, l) => `${n}['${K}'] = [\n` + l.map(x => ' ' + x).join(',\n') + '\n];\n';
fs.writeFileSync('qcm_rse.txt', `'${K}': [\n` + QCM.map(x => ` {q:${J(x.q)}, c:${J(x.c)}, r:${x.r}, e:${J(x.e)}${x.vf ? ', vf:true' : ''}}`).join(',\n') + '\n],\n');
fs.writeFileSync('extras_rse.txt', `\n/* ===== 1ère Bac SE – Physique – Rotation d'un solide autour d'un axe fixe ===== */\n` + arr('FLASH', FL.map(x => `{r:${J(x[0])}, v:${J(x[1])}}`)) + arr('ESSENTIEL', ESS.map(x => J(x))) + arr('METHODES', METH.map(m => `{id:${J(m.id)}, titre:${J(m.titre)}, quand:${J(m.quand)},\n  etapes:${J(m.etapes)},\n  exemple:${J(m.exemple)},\n  piege:${J(m.piege)}, ex:${J(Object.entries(refs[m.id] || {}).map(([a, b]) => `${a} : Ex ${b.join(', ')}`).join(' · '))}}`)) + `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + J(a)).join(',\n') + '\n ]').join(',\n') + `\n};\nSIMS['${K}'] = 'rot';\n`);
console.log(QCM.length, FL.length, ESS.length, 'réponses', QCM.map(x => x.r).join(''), 'méthodes sans exercice :', METH.filter(m => !refs[m.id]).map(m => m.id));
