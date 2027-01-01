/* PhysiKa – outils pour comprendre et réviser (aucune donnée envoyée, rien n'est suivi).
   Mini-notation utilisée dans les textes (convertie à l'affichage) :
     u_C  ->  u indice C        x^{2}  ->  exposant        {{a|b}}  ->  fraction a sur b (empilée)
*/

/* Flashcards : r = recto (question), v = verso (réponse) */
const FLASH = {
'2bac/pc/rc': [
 {r:"Relation entre l'intensité i et la charge q du condensateur (convention récepteur) ?", v:"i = {{dq|dt}}  (q : charge de l'armature où arrive le courant)"},
 {r:"Relation entre la charge q et la tension u_C ?", v:"q = C·u_C  (C en farads F, q en coulombs C)"},
 {r:"Charge par un générateur de courant I_0 (condensateur initialement déchargé) ?", v:"q = I_0·t  et  u_C = {{I_0|C}}·t  → droite de pente {{I_0|C}}"},
 {r:"Capacité équivalente de deux condensateurs en parallèle ?", v:"C_éq = C_1 + C_2  (elle augmente)"},
 {r:"Capacité équivalente de deux condensateurs en série ?", v:"{{1|C_éq}} = {{1|C_1}} + {{1|C_2}}  (elle diminue)"},
 {r:"Équation différentielle de la charge sous une tension E ?", v:"RC·{{du_C|dt}} + u_C = E"},
 {r:"Solution de l'équation de charge (u_C(0) = 0) ?", v:"u_C(t) = E·(1 − e^{−t/τ})  avec  τ = RC"},
 {r:"Équation différentielle de la décharge ?", v:"RC·{{du_C|dt}} + u_C = 0"},
 {r:"Solution de la décharge (u_C(0) = E) ?", v:"u_C(t) = E·e^{−t/τ}"},
 {r:"Que vaut u_C à t = τ pendant la charge ? pendant la décharge ?", v:"Charge : 0,63·E (63 %).  Décharge : 0,37·E (37 %)."},
 {r:"Comment lire τ avec la tangente à l'origine ?", v:"La tangente à l'origine de u_C(t) coupe l'asymptote (u = E en charge, u = 0 en décharge) à la date t = τ."},
 {r:"Au bout de combien de temps la charge est-elle pratiquement terminée ?", v:"Vers t = 5τ : u_C ≈ 0,99·E (régime permanent)."},
 {r:"Expression de i(t) pendant la charge ?", v:"i(t) = {{E|R}}·e^{−t/τ}  ;  I_0 = {{E|R}} à t = 0^{+}"},
 {r:"Signe de i pendant la décharge (même orientation que la charge) ?", v:"i < 0 : le courant circule en sens inverse ; i(t) = −{{E|R}}·e^{−t/τ}"},
 {r:"Quelle grandeur est continue aux bornes d'un condensateur ?", v:"La tension u_C (et donc la charge q). L'intensité i, elle, peut changer brusquement."},
 {r:"Énergie emmagasinée dans un condensateur ?", v:"E_e = ½·C·u_C^{2} = {{q^{2}|2C}}  (en joules)"},
 {r:"Si on double la tension, l'énergie est multipliée par… ?", v:"Par 4, car E_e est proportionnelle à u_C^{2}."},
 {r:"Analyse dimensionnelle de τ = RC ?", v:"[R] = {{V|A}}, [C] = {{A·s|V}} → [RC] = s : τ est un temps."},
 {r:"Date t_{1/2} où u_C = {{E|2}} pendant la charge ?", v:"t_{1/2} = τ·ln2 ≈ 0,69·τ"},
 {r:"Comportement d'un condensateur chargé en régime permanent ?", v:"i = 0 : il se comporte comme un interrupteur ouvert ; u_C = E et u_R = 0."},
 {r:"Influence de R et de C sur la charge ?", v:"τ = RC augmente avec R et avec C : la charge est plus lente. La valeur finale E ne change pas."},
 {r:"Courbe {{du_C|dt}} = f(u_C) en charge : quelle allure ?", v:"Une droite de pente −{{1|τ}} qui coupe l'axe des u_C en u_C = E."}
]};

/* L'essentiel (première étape de la révision express) */
const ESSENTIEL = {
'2bac/pc/rc': [
 "i = {{dq|dt}}  et  q = C·u_C ; la tension u_C est toujours continue.",
 "Charge sous E : RC·{{du_C|dt}} + u_C = E  →  u_C = E·(1 − e^{−t/τ}).",
 "Décharge : RC·{{du_C|dt}} + u_C = 0  →  u_C = E·e^{−t/τ}.",
 "τ = RC : 63 % de E en charge, 37 % en décharge ; tangente à l'origine ; régime permanent vers 5τ.",
 "i(t) = ±{{E|R}}·e^{−t/τ} : maximale à t = 0^{+}, nulle en régime permanent.",
 "Énergie : E_e = ½·C·u_C^{2} ; parallèle : C_1 + C_2 ; série : {{1|C_éq}} = {{1|C_1}} + {{1|C_2}}."
]};

/* Fiches méthode : quand l'utiliser, étapes, exemple, piège, où s'entraîner */
const METHODES = {
'2bac/pc/rc': [
 {id:'tau', titre:"Déterminer la constante de temps τ", quand:"Une courbe u_C(t), u_R(t) ou i(t) est donnée, ou bien R et C sont connus.",
  etapes:["Par le calcul : τ = R·C (R en Ω, C en F → τ en s).",
   "Méthode des 63 % (charge) : lire la date où u_C = 0,63·E.",
   "Méthode des 37 % (décharge, ou i(t), ou u_R(t) en charge) : lire la date où la grandeur vaut 0,37 de sa valeur initiale.",
   "Tangente à l'origine : elle coupe l'asymptote finale à t = τ.",
   "Si on connaît t_{1/2} (valeur à moitié) : τ = {{t_{1/2}|ln2}}."],
  exemple:"Charge sous E = 10 V : u_C = 6,3 V à t = 4,0 ms, donc τ = 4,0 ms. Avec R = 1,0 kΩ : C = {{τ|R}} = 4,0 µF.",
  piege:"Prendre 63 % de la valeur finale et non de la valeur lue au bout de l'écran ; convertir les ms et les µF avant de calculer.",
  ex:"Application 1 : Ex 6 · Application 2 : Ex 3 et 6 · Travail 1 : Ex 2, 3, 6"},
 {id:'eqdiff', titre:"Établir l'équation différentielle", quand:"« Établir l'équation vérifiée par u_C (ou q, u_R, i) ».",
  etapes:["Faire le schéma, orienter i et flécher u_R et u_C en convention récepteur.",
   "Écrire la loi d'additivité des tensions : u_R + u_C = E (charge) ou u_R + u_C = 0 (décharge).",
   "Écrire u_R = R·i et i = {{dq|dt}} = C·{{du_C|dt}}.",
   "Remplacer pour n'avoir qu'une seule inconnue : RC·{{du_C|dt}} + u_C = E."],
  exemple:"En q : R·{{dq|dt}} + {{q|C}} = E. En i : on dérive R·i + {{q|C}} = E → RC·{{di|dt}} + i = 0. En u_R (charge) : RC·{{du_R|dt}} + u_R = 0. En décharge : même forme avec 0 au second membre.",
  piege:"Oublier le signe : en décharge, le second membre est 0 et non E. Toujours partir de la loi des mailles.",
  ex:"Application 1 : Ex 7 · Application 2 : Ex 5 · Travail 1 : Ex 7, 8, 9 · Travail 2 : Ex 3, 5, 11 · Entraînement 1 : Ex 7, 8 · Entraînement 2 : Ex 1, 4, 9, 10"},
 {id:'solution', titre:"Vérifier une solution et trouver A, B, τ", quand:"On donne u_C(t) = A·e^{−t/τ} + B et on demande les constantes.",
  etapes:["Calculer {{du_C|dt}} = −{{A|τ}}·e^{−t/τ}.",
   "Remplacer dans l'équation différentielle et regrouper : A·e^{−t/τ}·(1 − {{RC|τ}}) + B = E.",
   "L'égalité est vraie à chaque instant : B = E et τ = RC.",
   "Utiliser la condition initiale (continuité de u_C) : u_C(0) = A + B, d'où A."],
  exemple:"Charge depuis u_C(0) = 0 : A + E = 0 donc A = −E et u_C = E·(1 − e^{−t/τ}).",
  piege:"Ne pas prendre u_C(0) = 0 quand le condensateur était déjà chargé (échelon de E_1 vers E_2 : u_C(0) = E_1).",
  ex:"Application 1 : Ex 7 · Travail 1 : Ex 3 · Entraînement 2 : Ex 6"},
 {id:'courant', titre:"Charge par un générateur de courant", quand:"Un générateur débite une intensité constante I_0 ; la courbe u_C(t) est une droite.",
  etapes:["q = I_0·t (car i = {{dq|dt}} = I_0 est constante).",
   "u_C = {{q|C}} = {{I_0|C}}·t : droite passant par l'origine.",
   "Mesurer la pente k de la droite (deux points éloignés).",
   "En déduire C = {{I_0|k}}."],
  exemple:"I_0 = 20 µA et u_C = 5,0 V à 25 s : k = 0,20 V/s, d'où C = {{20×10^{−6}|0,20}} = 1,0×10^{−4} F = 100 µF.",
  piege:"La pente s'exprime en V/s : convertir I_0 en ampères. Ne pas confondre cette droite avec une charge sous tension constante.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 1 · Entraînement 1 : Ex 5"},
 {id:'date', titre:"Calculer une date avec ln", quand:"« À quelle date u_C atteint-elle la valeur U ? »",
  etapes:["Écrire l'expression de u_C(t) (charge ou décharge).",
   "Isoler l'exponentielle : charge → e^{−t/τ} = 1 − {{U|E}} ; décharge → e^{−t/τ} = {{U|E}}.",
   "Prendre le logarithme : charge → t = τ·ln{{E|E − U}} ; décharge → t = τ·ln{{E|U}}.",
   "Faire l'application numérique avec τ en secondes."],
  exemple:"Décharge de 10 V jusqu'à 2,0 V avec τ = 20 ms : t = 20×ln5 ≈ 32 ms.",
  piege:"ln d'un nombre inférieur à 1 est négatif : écrire la fraction dans le bon sens pour obtenir une date positive.",
  ex:"Application 2 : Ex 3 et 8 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1 et 5"},
 {id:'droite', titre:"Exploiter la courbe {{du_C|dt}} = f(u_C)", quand:"Un logiciel trace la dérivée en fonction de la tension.",
  etapes:["Écrire l'équation différentielle sous la forme {{du_C|dt}} = −{{1|τ}}·u_C + {{E|τ}} (charge) ou {{du_C|dt}} = −{{1|τ}}·u_C (décharge).",
   "Reconnaître une droite : y = a·x + b.",
   "La pente vaut a = −{{1|τ}}, d'où τ = −{{1|a}}.",
   "En charge, la droite coupe l'axe des tensions en u_C = E."],
  exemple:"Pente −250 s^{−1} : τ = {{1|250}} = 4,0 ms.",
  piege:"La pente se calcule avec les unités des axes (V/s divisé par V = s^{−1}).",
  ex:"Travail 1 : Ex 5 · Entraînement 2 : Ex 2"},
 {id:'energie', titre:"Énergie et bilan énergétique", quand:"Énergie stockée, cédée ou dissipée par effet Joule.",
  etapes:["Énergie à un instant : E_e = ½·C·u_C^{2}.",
   "Énergie cédée entre deux dates = E_e(t_1) − E_e(t_2).",
   "Pendant une décharge complète, toute l'énergie initiale est dissipée dans le conducteur ohmique.",
   "Bilan de charge (si W = E·Q est donnée) : énergie Joule = W − ½·C·E^{2} = ½·C·E^{2}."],
  exemple:"C = 220 µF sous 12 V : E_e = ½ × 220×10^{−6} × 12^{2} ≈ 16 mJ.",
  piege:"u_C est au carré : si la tension est divisée par 2, l'énergie est divisée par 4.",
  ex:"Application 1 : Ex 8 · Travail 1 : Ex 3 · Travail 2 : Ex 4 et 6"},
 {id:'assoc', titre:"Associations de condensateurs", quand:"Plusieurs condensateurs en série ou en parallèle.",
  etapes:["Parallèle : C_éq = C_1 + C_2 (même tension pour tous).",
   "Série : {{1|C_éq}} = {{1|C_1}} + {{1|C_2}} (même charge pour tous).",
   "Nouvelle constante de temps : τ' = R·C_éq.",
   "Comparer : parallèle → charge plus lente mais plus d'énergie ; série → charge plus rapide."],
  exemple:"C_1 = 6,0 µF et C_2 = 12 µF en série : C_éq = {{6,0×12|6,0 + 12}} = 4,0 µF.",
  piege:"Ne pas inverser les formules des condensateurs et des résistances : c'est l'inverse.",
  ex:"Application 1 : Ex 4 · Travail 1 : Ex 4 · Travail 2 : Ex 1"}
]};

/* Coup de pouce par série : [titre, indice 1, indice 2, fiche méthode liée] */
const AIDES = {
'2bac/pc/rc': {
 'application-1': [
  ["Vrai ou faux", "Revois les définitions : unité de C, continuité de u_C, valeur de u_C à t = τ.", "Pendant la charge, i diminue (i = {{E|R}}·e^{−t/τ}). L'énergie dépend de u_C^{2}, pas de u_C."],
  ["Charge et tension", "Utilise q = C·u_C avec C en farads.", "Les deux armatures portent des charges opposées : q_B = −q_A. Puis u = {{q|C}}."],
  ["Charge à courant constant", "Avec I_0 constante : q = I_0·t.", "C = {{q|u_C}} ; puis t = {{C·u|I_0}}.", 'courant'],
  ["Associations", "Parallèle : on additionne les capacités ; série : on additionne les inverses.", "Trois identiques en série donnent {{C|3}} ; en parallèle 3C."],
  ["Constante de temps", "[R] = {{V|A}} et [C] = {{A·s|V}}.", "Charge pratiquement terminée vers 5τ ; R = {{τ|C}}.", 'tau'],
  ["Exploiter une courbe de charge", "E est la valeur de l'asymptote horizontale.", "Cherche la date où u_C = 0,63·E, puis C = {{τ|R}}.", 'tau'],
  ["Équation différentielle", "Pars de la loi d'additivité : u_R + u_C = E.", "Remplace u_R = R·C·{{du_C|dt}}, puis injecte la solution proposée.", 'eqdiff'],
  ["Énergie emmagasinée", "E_e = ½·C·u_C^{2} avec C en F.", "Tension divisée par 2 → énergie divisée par 4. Pour la dernière question : u = √({{2E_e|C}}).", 'energie']
 ],
 'application-2': [
  ["QCM", "Charge en coulombs ; en régime permanent i = 0.", "τ = RC est proportionnelle à C ; E_e = ½·C·U^{2}."],
  ["Charge et intensité", "i = {{dq|dt}} : dérive q(t).", "Courant constant → générateur de courant ; u_C = {{q|C}}.", 'courant'],
  ["Courbe de décharge", "E = valeur à t = 0.", "Date où u_C = 0,37·E → τ ; puis R = {{τ|C}} et t = τ·ln{{E|U}}.", 'date'],
  ["Intensité pendant la charge", "τ = RC et I_0 = {{E|R}}.", "À t = τ : i = 0,37·I_0 ; u_C = 0,63·E et u_R = 0,37·E.", 'tau'],
  ["Équation de la décharge", "Loi des mailles sans générateur : u_R + u_C = 0.", "i = C·{{du_C|dt}} est négative : le courant circule dans l'autre sens.", 'eqdiff'],
  ["Influence de la résistance", "Lis τ sur chaque courbe (63 % de E).", "R = {{τ|C}} : la courbe la plus lente correspond à la plus grande résistance.", 'tau'],
  ["Flash", "Prêt après environ 5τ.", "E_e = ½·C·U^{2} puis P = {{E_e|Δt}}.", 'energie'],
  ["Charge à moitié", "Écris E·(1 − e^{−t/τ}) = {{E|2}}.", "e^{−t/τ} = ½ donc t = τ·ln2. À t = τ : u_C = 0,63·E → énergie ≈ 0,63^{2} ≈ 0,40 de l'énergie finale.", 'date']
 ],
 'travail-1': [
  ["Courant constant puis décharge", "q = I_0·t et q = C·u_C.", "Pente de la droite = {{I_0|C}}. Pour la décharge : t = τ·ln2 et l'énergie est divisée par 4.", 'courant'],
  ["Oscillogramme de charge", "E = valeur finale lue sur l'écran.", "Tangente à l'origine → τ ; C = {{τ|R}} ; i(0) = {{E|R}}.", 'tau'],
  ["Étude de la décharge", "Loi des mailles : RC·{{du_C|dt}} + u_C = 0.", "A = E (continuité) et λ = {{1|RC}}. Demi-énergie : e^{−2t/τ} = ½ → t = {{τ·ln2|2}}.", 'solution'],
  ["Associations et τ", "Lis τ pour les trois courbes, puis C_0 = {{τ_0|R}}.", "La plus grande capacité équivalente (parallèle) donne la charge la plus lente.", 'assoc'],
  ["Courbe {{du_C|dt}} = f(u_C)", "Écris l'équation différentielle sous la forme y = a·x + b.", "La droite coupe l'axe des u_C en E ; pente = −{{1|τ}}. i = C·{{du_C|dt}}.", 'droite'],
  ["Charge puis décharge", "Deux constantes de temps : τ_1 = R_1·C et τ_2 = R_2·C.", "30 ms ≥ 5τ_1 → charge terminée. Juste avant : i = 0 ; juste après : i = −{{E|R_2}}.", 'tau'],
  ["Charge suivie par u_R", "Dérive u_R + u_C = E, puis remplace {{du_C|dt}} = {{i|C}} = {{u_R|RC}}.", "u_R(0^{+}) = E donne A = E. Date où u_R = 0,37·E → τ. Les courbes se coupent quand u_R = u_C = {{E|2}}.", 'eqdiff'],
  ["Charge étudiée avec q(t)", "u_R = R·{{dq|dt}} et u_C = {{q|C}} dans la loi des mailles.", "Remplace q = α(1 − e^{−t/β}) : α = C·E et β = RC. Q lue sur l'asymptote ; 0,63·Q → τ.", 'solution'],
  ["Décharge étudiée avec i(t)", "R·i + {{q|C}} = 0, puis dérive : {{dq|dt}} = i.", "Continuité de u_C : u_R(0^{+}) = −E donc A = −{{E|R}}. Tangente à l'origine → τ ; E = R·|i(0)|.", 'eqdiff']
 ],
 'travail-2': [
  ["Charge et tension", "Les points sont alignés : q = k·u.", "La pente est la capacité C. En série, deux identiques donnent {{C|2}}.", 'assoc'],
  ["Minuterie", "Charge : u_C = E·(1 − e^{−t/τ}).", "Isole t quand u_C = U_s : t_s = τ·ln{{E|E − U_s}} = τ·ln3 ; puis R = {{t_s|C·ln3}}.", 'date'],
  ["Courbe i(t) et son équation", "Écris R·i + {{q|C}} = E puis dérive : {{dq|dt}} = i.", "RC·{{di|dt}} + i = 0 ; A = {{E|R}} car u_C(0^{+}) = 0. Tangente à l'origine de i(t) → τ ; C = {{τ|R}}.", 'eqdiff'],
  ["Défibrillateur", "E_e = ½·C·U_0^{2} et τ = RC.", "À t = τ, u_C = 0,37·U_0 : il reste 0,37^{2} ≈ 0,14 de l'énergie → 86 % cédés. P = {{énergie|τ}}.", 'energie'],
  ["Décharge suivie par u_R", "Loi des mailles : u_R = −u_C, donc i = −C·{{du_R|dt}}.", "RC·{{du_R|dt}} + u_R = 0 et A = −E (continuité de u_C). Date où |u_R| = 0,37·E → τ.", 'eqdiff'],
  ["Bilan énergétique", "Q = C·E puis W = E·Q.", "Énergie Joule = W − ½·C·E^{2} : le rendement vaut 50 % quelle que soit R.", 'energie'],
  ["Deux méthodes", "Méthode A : C = {{I_0·t|u}}.", "Méthode B : 3,8 V ≈ 0,63 × 6,0 V → t_1 = τ ; R = {{τ|C}}.", 'courant'],
  ["Choisir l'expression", "L'argument de l'exponentielle doit être sans dimension : seul {{t|RC}} convient.", "Teste u_C(0) = 0 et u_C(∞) = E pour les expressions restantes."],
  ["Résistances série ou parallèle", "Série : R_1 + R_2 ; parallèle : {{R_1·R_2|R_1 + R_2}}.", "I_max = {{E|R_éq}} ; l'énergie finale ½·C·E^{2} ne dépend pas de R."],
  ["Oscillogramme de décharge", "Utilise les calibres pour convertir les carreaux.", "Date où u_C = 0,37·E → τ ; à 3τ : u_C = E·e^{−3} et l'énergie est multipliée par e^{−6}.", 'tau'],
  ["Décharge étudiée avec q(t)", "R·{{dq|dt}} + {{q|C}} = 0 (pas de générateur).", "λ = {{1|RC}} et Q_0 = C·E. 0,37·Q_0 → τ. q = {{Q_0|4}} à t = τ·ln4 ; l'énergie est alors divisée par 16.", 'solution']
 ],
 'entrainement-1': [
  ["Stimulateur cardiaque", "Décharge : u_C = E·e^{−t/τ}.", "U_L = {{E|e}} donne T = τ·ln e = τ. Nombre de battements = {{60|T}} ; R = {{T|C}}.", 'date'],
  ["Capteur d'humidité", "3,15 V = 0,63 × 5,0 V.", "t_1 = τ → C = {{τ|R}} ; mesure 2 : t_2 = τ'·ln2. Lis HR sur la courbe d'étalonnage.", 'tau'],
  ["Enregistrement de u_C et u_R", "u_C croît, u_R décroît ; u_C + u_R = E.", "Intersection : u_C = u_R = {{E|2}} → t_0 = τ·ln2. {{du_C|dt}}(0) = {{E|τ}}.", 'tau'],
  ["Grande capacité par décharge", "Calcule les rapports successifs : ils sont égaux.", "Rapport constant = e^{−10/τ} ; ou lis la date où u_C = 0,37 × 6,0 V. C = {{τ|R}}.", 'tau'],
  ["Synthèse en trois parties", "Partie 1 : pente de la droite = {{I_0|C}}.", "Partie 2 : t_1 = τ·ln{{E|E − U}} ; partie 3 : t_2 = τ·ln{{E|U}} et énergie perdue = différence des énergies.", 'date'],
  ["Raisonner sans calculatrice", "τ = RC ne dépend pas de E.", "Énergie à t = τ : (0,63)^{2} ≈ 40 %, pas 63 %. t_{1/2} = 0,69·τ < τ. L'énergie finale ne dépend pas de R."],
  ["Charge : équation de i", "R·i + {{q|C}} = E, puis dérive avec {{dq|dt}} = i.", "A = {{E|R}} (u_C(0^{+}) = 0) ; ln i = ln{{E|R}} − {{t|τ}}. Avec 2R : I_0 divisée par 2, τ doublée, Q = C·E inchangée.", 'eqdiff'],
  ["Décharge : équation de u_R", "u_C = −u_R donc i = −C·{{du_R|dt}} ; remplace dans u_R = R·i.", "B = 0 (régime permanent), τ = RC, A = −E. Énergie : e^{−2t/τ} = {{1|100}} → t = τ·ln10.", 'solution']
 ],
 'entrainement-2': [
  ["Oscillogramme à deux voies", "u_C part de 0 et croît ; u_R part de E et décroît. Équation : RC·{{du_C|dt}} + u_C = E.", "B = E, τ = RC, A = −E. u_R se mesure aux bornes de R avec une masse commune : il faut inverser la voie. Intersection à t = τ·ln2.", 'solution'],
  ["{{du_C|dt}} = f(u_C) en décharge", "{{du_C|dt}} = −{{1|RC}}·u_C : droite passant par l'origine.", "k = pente = −{{1|τ}} ; i = C·{{du_C|dt}} est négative.", 'droite'],
  ["Supercondensateur", "Décharge dans R : u_C = E·e^{−t/τ}.", "Δt = τ·ln{{E|U_min}} ; deux supercondensateurs en parallèle doublent C donc τ.", 'date'],
  ["Équation en q (courbe q(t))", "u_R = R·{{dq|dt}} et u_C = {{q|C}}.", "α = C·E = Q et β = RC. (T) coupe l'asymptote à t = τ ; sa pente = I_0. R = {{E|I_0}}, C = {{Q|E}}.", 'eqdiff'],
  ["Deux vitesses", "τ_1 = R_1·C et τ_2 = R_2·C.", "t_0 ≥ 5τ_1 → chargé. Pour t ≥ t_0 : u_C = E·e^{−(t − t_0)/τ_2}. Énergie dissipée = ½·C·E^{2} dans chaque phase.", 'energie'],
  ["Échelon de E_1 à E_2", "u_C est continue : u_C(0^{+}) = E_1.", "B = E_2, τ = RC, A = E_1 − E_2. i(0^{+}) = {{E_2 − E_1|R}}.", 'solution'],
  ["Demi-charge et capacité", "Pars de E·(1 − e^{−t/τ}) = {{E|2}}.", "t_{1/2} = R·ln2·C : droite de pente R·ln2 → R = {{pente|ln2}}.", 'date'],
  ["Concevoir une temporisation", "5,7 V ≈ 0,63 × 9,0 V : la temporisation vaut τ.", "R = {{10 s|C}} doit rester ≤ 1,0 MΩ : vérifie chaque condensateur. Remise à zéro : court-circuiter C.", 'tau'],
  ["Décharge : équation de q", "R·{{dq|dt}} + {{q|C}} = 0 (pas de générateur).", "Q_0 = C·E ; 0,37·Q_0 → τ. Le rapport {{q(t + Δt)|q(t)}} = e^{−Δt/τ} ne dépend pas de t. R // R → τ divisée par 2.", 'solution'],
  ["Décharge : équation de i", "R·i + {{q|C}} = 0, puis dérive.", "B = 0, τ = RC, A = −{{E|R}}. E = R·|i(0)| ; à 2τ l'énergie est multipliée par e^{−4}. i(0) ne dépend pas de C.", 'eqdiff']
 ]
}};

/* Durées conseillées pour le mode examen (minutes) */
const EXAM_MIN = {application:30, travail:60, entrainement:90};

/* Simulations disponibles par leçon */
const SIMS = {'2bac/pc/rc':'rc'};

/* ===== 1ère Bac SM – Chimie – Mesure des quantités de matière par conductimétrie ===== */
FLASH['1bac/sm/conductimetrie'] = [
 {r:"Qui transporte le courant dans une solution ionique ?", v:"Les ions : les cations dans le sens du courant, les anions en sens inverse."},
 {r:"Définition de la conductance G d'une portion de solution ?", v:"G = {{I|U}} = {{1|R}}  (en siemens S ; I et U efficaces)"},
 {r:"Pourquoi alimente-t-on la cellule par une tension alternative (GBF) ?", v:"Pour éviter l'électrolyse de la solution et la polarisation des électrodes."},
 {r:"Influence de S et de L sur la conductance ?", v:"G est proportionnelle à la surface immergée S et inversement proportionnelle à la distance L."},
 {r:"Relation entre G et la conductivité σ ?", v:"G = σ·{{S|L}} = σ·k  avec k = {{S|L}} la constante de cellule (en m)"},
 {r:"Unité de la conductivité σ ?", v:"Le siemens par mètre : S·m^{−1}"},
 {r:"Facteurs dont dépend σ ?", v:"La nature des ions, leurs concentrations et la température. Pas de la cellule !"},
 {r:"Loi de Kohlrausch pour une solution d'ions X_i ?", v:"σ = Σ λ_i·[X_i]  (λ en S·m^{2}·mol^{−1}, [X_i] en mol·m^{−3})"},
 {r:"Convertir 1 mmol·L^{−1} en mol·m^{−3} ?", v:"1 mmol·L^{−1} = 1 mol·m^{−3}  (et 1 mol·L^{−1} = 10^{3} mol·m^{−3})"},
 {r:"Convertir λ = 7,63 mS·m^{2}·mol^{−1} en unités SI ?", v:"λ = 7,63×10^{−3} S·m^{2}·mol^{−1}"},
 {r:"Concentrations des ions dans CaCl₂ de concentration C ?", v:"CaCl₂ → Ca²⁺ + 2 Cl⁻ : [Ca²⁺] = C et [Cl⁻] = 2C"},
 {r:"σ d'une solution de CaCl₂ de concentration C ?", v:"σ = (λ(Ca²⁺) + 2·λ(Cl⁻))·C"},
 {r:"Pourquoi l'acide chlorhydrique est-il très conducteur ?", v:"λ(H₃O⁺) = 35,0 mS·m^{2}·mol^{−1} est très grande (de même λ(HO⁻) = 19,9 pour la soude)."},
 {r:"Allure de la courbe d'étalonnage G = f(C) ?", v:"Une droite passant par l'origine (solutions diluées) : G = a·C."},
 {r:"Conditions pour utiliser une courbe d'étalonnage ?", v:"Même cellule, même température, même soluté, et une concentration dans le domaine de la droite."},
 {r:"Si G mesurée dépasse la courbe d'étalonnage ?", v:"On dilue la solution d'un facteur F connu, on mesure, puis C = F·C_diluée."},
 {r:"Électroneutralité d'une solution ?", v:"Σ (charges positives) = Σ (charges négatives), ex. [Na⁺] + 2[Ca²⁺] = [Cl⁻] + 2[SO₄²⁻]"},
 {r:"Concentration d'un ion après mélange de V_1 et V_2 ?", v:"[X] = {{n(X)|V_1 + V_2}} : chaque ion est dilué dans le volume total."},
 {r:"Suivi d'une réaction : comment exprimer σ(x) ?", v:"Tableau d'avancement → quantités des ions en fonction de x → [X] = {{n|V}} → σ(x) = σ_0 + β·x."},
 {r:"Dilution d'un facteur 2 d'une solution diluée : effet sur σ ?", v:"σ est divisée par 2 (proportionnelle à la concentration)."}
];
ESSENTIEL['1bac/sm/conductimetrie'] = [
 "G = {{I|U}} = {{1|R}} (S) ; on utilise une tension alternative pour éviter l'électrolyse.",
 "G = σ·k avec k = {{S|L}} (m) : G dépend de la cellule, σ seulement de la solution.",
 "Kohlrausch : σ = Σ λ_i·[X_i], avec [X_i] en mol·m^{−3} (1 mmol·L^{−1} = 1 mol·m^{−3}).",
 "Écris toujours l'équation de dissolution : CaCl₂ → Ca²⁺ + 2 Cl⁻ donne [Cl⁻] = 2C.",
 "Étalonnage : G = a·C (droite par l'origine) ; même cellule, même température ; diluer si G est trop grande.",
 "Réaction suivie par conductimétrie : tableau d'avancement → σ(x) = σ_0 + β·x."
];
METHODES['1bac/sm/conductimetrie'] = [
 {id:'g', titre:"Calculer une conductance G", quand:"On donne U et I (voltmètre et ampèremètre) ou la résistance R.",
  etapes:["Vérifier que U et I sont des valeurs efficaces (GBF).", "Convertir I en ampères (mA → A).", "G = {{I|U}} en siemens ; R = {{1|G}} en ohms.", "Si la tension ne change pas : I est proportionnelle à G."],
  exemple:"U = 2,00 V et I = 5,0 mA : G = {{5,0×10^{−3}|2,00}} = 2,5×10^{−3} S = 2,5 mS ; R = 400 Ω.",
  piege:"G s'exprime en S (pas en Ω) ; ne pas oublier de convertir les mA.", ex:"Application 1 : Ex 2 · Travail 1 : Ex 1 · Travail 2 : Ex 3"},
 {id:'k', titre:"Constante de cellule et conductivité", quand:"On connaît S et L, ou une solution étalon de conductivité connue.",
  etapes:["Convertir S en m² (1 cm² = 10^{−4} m²) et L en m.", "k = {{S|L}} (en m).", "σ = {{G|k}} (en S·m^{−1}).", "Avec un étalon : k = {{G_0|σ_0}}, puis σ = {{G|k}} pour une autre solution."],
  exemple:"S = 2,0 cm² et L = 0,50 cm : k = {{2,0×10^{−4}|0,50×10^{−2}}} = 4,0×10^{−2} m.",
  piege:"cm² → m² : on multiplie par 10^{−4}, pas par 10^{−2}.", ex:"Application 1 : Ex 3 · Application 2 : Ex 5 · Entraînement 1 : Ex 4"},
 {id:'kohl', titre:"Calculer σ avec la loi de Kohlrausch", quand:"On connaît le soluté, sa concentration C et les λ.",
  etapes:["Écrire l'équation de dissolution du soluté.", "En déduire la concentration de chaque ion (coefficients !).", "Convertir en mol·m^{−3} et les λ en S·m^{2}·mol^{−1}.", "σ = Σ λ_i·[X_i]."],
  exemple:"Na₂SO₄ à 1,0 mmol·L^{−1} : [Na⁺] = 2,0 et [SO₄²⁻] = 1,0 mol·m^{−3} ; σ = 5,01×10^{−3}×2,0 + 16,0×10^{−3}×1,0 ≈ 2,6×10^{−2} S·m^{−1}.",
  piege:"Oublier le coefficient 2 de Na⁺ ou garder C en mol·L^{−1}.", ex:"Application 1 : Ex 4, 7, 8 · Travail 1 : Ex 3"},
 {id:'inverse', titre:"Remonter de σ (ou G) à la concentration", quand:"On mesure σ ou G et on cherche C, une masse ou une pureté.",
  etapes:["Exprimer σ en fonction de C : σ = (Σ ν_i·λ_i)·C.", "C = {{σ|Σ ν_i·λ_i}} en mol·m^{−3}, puis en mol·L^{−1}.", "n = C·V puis m = n·M si on demande une masse.", "Pureté = {{m(soluté)|m(échantillon)}} × 100."],
  exemple:"KCl : σ = 0,0749 S·m^{−1} → C = {{0,0749|14,98×10^{−3}}} = 5,0 mol·m^{−3} = 5,0×10^{−3} mol·L^{−1}.",
  piege:"Le résultat de la division est en mol·m^{−3} : diviser par 1000 pour avoir des mol·L^{−1}.", ex:"Application 2 : Ex 4 · Travail 2 : Ex 4 · Entraînement 1 : Ex 6"},
 {id:'etal', titre:"Exploiter une courbe d'étalonnage", quand:"Des solutions étalons donnent une droite G = f(C).",
  etapes:["Vérifier l'allure : droite passant par l'origine → G = a·C.", "Calculer la pente a avec deux points éloignés.", "Lire C sur la courbe ou calculer C = {{G|a}}.", "Si G sort du domaine : diluer d'un facteur F, puis C_0 = F·C_lue."],
  exemple:"a = 0,15 mS·L·mmol^{−1} et G = 0,60 mS : C = {{0,60|0,15}} = 4,0 mmol·L^{−1}.",
  piege:"Ne jamais extrapoler au-delà des étalons ; garder la même cellule et la même température.", ex:"Application 1 : Ex 6 · Application 2 : Ex 6 · Travail 1 : Ex 2 · Travail 2 : Ex 7 · Entraînement 2 : Ex 4"},
 {id:'melange', titre:"Conductivité d'un mélange", quand:"On mélange deux solutions (sans réaction).",
  etapes:["Faire l'inventaire des ions et calculer la quantité n de chacun.", "Diviser par le volume total : [X] = {{n|V_1 + V_2}}.", "Appliquer Kohlrausch avec ces nouvelles concentrations.", "Remarque : σ_mélange ≠ σ_1 + σ_2 (les ions sont dilués)."],
  exemple:"Volumes égaux : chaque concentration est divisée par 2, donc σ_mél = {{σ_1 + σ_2|2}}.",
  piege:"Ne pas additionner les conductivités des deux solutions.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 4 · Entraînement 1 : Ex 5, 7"},
 {id:'avanc', titre:"Suivi d'une réaction par conductimétrie", quand:"Une réaction modifie les ions en solution (précipitation, acide + métal…).",
  etapes:["Dresser le tableau d'avancement (ions spectateurs compris).", "Exprimer la quantité de chaque ion en fonction de x.", "σ(x) = Σ λ_i·{{n_i(x)|V}} = σ_0 + β·x.", "Utiliser une mesure de σ pour trouver x, ou x_max pour prévoir σ_f."],
  exemple:"Mg + 2 H₃O⁺ → Mg²⁺ + H₂ + 2 H₂O : chaque mole d'avancement retire 2 H₃O⁺ et ajoute 1 Mg²⁺ → β = {{λ(Mg²⁺) − 2λ(H₃O⁺)|V}} < 0.",
  piege:"Oublier les ions spectateurs (leur concentration ne change pas, mais ils comptent dans σ).", ex:"Travail 1 : Ex 5 · Travail 2 : Ex 1, 6 · Entraînement 1 : Ex 2, 3 · Entraînement 2 : Ex 1, 2, 5"}
];
AIDES['1bac/sm/conductimetrie'] = {
 'application-1': [
  ["Vrai ou faux", "Les porteurs de charge en solution sont les ions.", "Tension continue → électrolyse ; σ ne dépend pas de L ; λ(H₃O⁺) est très grande."],
  ["Mesure d'une conductance", "G = {{I|U}} avec I en ampères.", "L doublée → G divisée par 2 ; surface immergée divisée par 2 → G divisée par 2.", 'g'],
  ["Constante de cellule", "k = {{S|L}} avec S en m² et L en m.", "σ = {{G|k}} ; avec une autre cellule : G' = σ·k'.", 'k'],
  ["Conductivité d'une solution", "NaCl → Na⁺ + Cl⁻ : [Na⁺] = [Cl⁻] = C.", "C en mol·m^{−3}, λ en S·m^{2}·mol^{−1} ; puis G = σ·k.", 'kohl'],
  ["Comparer des solutions", "Même C : compare les sommes λ(cation) + λ(anion).", "H₃O⁺ et HO⁻ ont des λ très grandes. Pourcentage = {{λ(H₃O⁺)|λ(H₃O⁺) + λ(Cl⁻)}} × 100.", 'kohl'],
  ["Courbe d'étalonnage", "Droite par l'origine : G = a·C.", "C_S = {{G_S|a}} ; G' hors du domaine des étalons → diluer.", 'etal'],
  ["Sulfate de cuivre", "n = {{m|M}} puis C = {{n|V}}.", "[Cu²⁺] = [SO₄²⁻] = C ; σ = (λ(Cu²⁺) + λ(SO₄²⁻))·C puis G = σ·k.", 'kohl'],
  ["Plusieurs ions", "CaCl₂ → Ca²⁺ + 2 Cl⁻.", "σ = (λ(Ca²⁺) + 2λ(Cl⁻))·C ; C' = {{σ'|λ(Ca²⁺) + 2λ(Cl⁻)}}.", 'kohl']
 ],
 'application-2': [
  ["QCM", "Unités : σ en S·m^{−1}, k en m.", "σ proportionnelle à C ; [Cl⁻] = 2C dans MgCl₂ ; 1,0 mmol·L^{−1} = 1,0 mol·m^{−3}."],
  ["Unités et conversions", "1 mmol·L^{−1} = 1 mol·m^{−3} ; 1 mol·L^{−1} = 10^{3} mol·m^{−3}.", "1 mS·cm^{−1} = 0,1 S·m^{−1} ; 1 cm² = 10^{−4} m² ; 1 mm = 10^{−3} m."],
  ["Influence de la cellule", "G = σ·{{S|L}} et σ ne change pas.", "2S → G×2 ; 2L → G÷2 ; 2S et 2L → G inchangée ; {{3|4}} de S → G×{{3|4}}.", 'k'],
  ["De la conductivité à la masse", "σ = (λ(K⁺) + λ(Cl⁻))·C.", "C en mol·m^{−3} → mol·L^{−1}, puis m = C·V·M.", 'inverse'],
  ["Étalonner la cellule", "k = {{G_0|σ_0}}.", "S = k·L ; puis σ = {{G|k}} et C = {{σ|λ(Na⁺) + λ(Cl⁻)}}.", 'k'],
  ["Sérum physiologique", "C_0 = {{9,0 g·L^{−1}|M(NaCl)}}.", "Dilution 100 fois ; C_d lue sur la droite ; C_0 = 100·C_d. Pente a = k·(λ(Na⁺) + λ(Cl⁻)).", 'etal'],
  ["Mélange de deux solutions", "Calcule n de chaque ion, puis divise par V_1 + V_2.", "σ_mélange n'est pas σ_1 + σ_2 : chaque solution est diluée 2 fois.", 'melange'],
  ["Loi d'Ohm et conductance", "σ par Kohlrausch, k = {{S|L}}, G = σ·k.", "R = {{1|G}} et I = G·U. Diluer 4 fois et diviser L par 2 → G divisée par 2.", 'k']
 ],
 'travail-1': [
  ["Étude expérimentale", "G = {{I|U}} pour chaque mesure.", "Exp. 1 : G·L est constant ; exp. 2 : {{G|S}} est constant. Donc G = σ·{{S|L}}.", 'g'],
  ["Étalonnage et dilution", "Lis C_1 sur la droite (ou C_1 = {{G|a}}).", "C_0 = F·C_1 ; pente a = k·(λ(K⁺) + λ(Cl⁻)) → k.", 'etal'],
  ["Sulfate de sodium", "Na₂SO₄ → 2 Na⁺ + SO₄²⁻.", "σ = (2λ(Na⁺) + λ(SO₄²⁻))·C → C, puis m = C·V·M et G = σ·{{S|L}}.", 'kohl'],
  ["Concentration dans un mélange", "Inventaire : Ca²⁺, Na⁺ et Cl⁻ (venant des deux solutions).", "[X] = {{n(X)|V_1 + V_2}} puis isole C_2 dans l'expression de σ.", 'melange'],
  ["Réaction de précipitation", "Ag⁺ + Cl⁻ → AgCl(s) ; Na⁺ et NO₃⁻ sont spectateurs.", "Tableau d'avancement → ions restants à l'état final → σ_f < σ_i (des ions quittent la solution).", 'avanc'],
  ["Acide chlorhydrique", "Écris le rapport {{σ(HCl)|σ(NaCl)}} : C se simplifie.", "C = {{σ|λ(H₃O⁺) + λ(Cl⁻)}} ; dilution 4 fois → σ divisée par 4.", 'inverse'],
  ["Additivité des conductivités", "Écris chaque σ = (λ_cation + λ_anion)·C.", "λ(K⁺) et λ(Cl⁻) s'éliminent dans la combinaison demandée.", 'kohl'],
  ["Identifier des flacons", "Calcule σ attendue pour chaque soluté à la même concentration.", "Compare avec les mesures : la plus grande σ correspond à l'acide chlorhydrique.", 'kohl'],
  ["L'eau de mer", "[Na⁺] = [Cl⁻] = C = 500 mol·m^{−3} ; σ = (λ(Na⁺) + λ(Cl⁻))·C puis G = σ·k.", "Dilution ×100 → σ' et G' divisées par 100 : se placer dans le domaine de la droite d'étalonnage.", 'kohl'],
  ["Même conductivité", "σ_1 = (λ(Na⁺) + λ(Cl⁻))·C_1 ; impose σ_2 = σ_1.", "C_2 = {{σ_1|λ(K⁺) + λ(Cl⁻)}} ; même cellule et même σ → même G.", 'inverse'],
  ["Sulfate d'aluminium", "Al₂(SO₄)₃ → 2 Al³⁺ + 3 SO₄²⁻ : [Al³⁺] = 2C ; [SO₄²⁻] = 3C.", "σ = 2λ(Al³⁺)·C + 3λ(SO₄²⁻)·C ; pourcentage = {{contribution|σ}} × 100.", 'kohl'],
  ["Un engrais", "KNO₃ → K⁺ + NO₃⁻ ; C = {{σ|λ(K⁺) + λ(NO₃⁻)}}.", "m = C·V·M ; pureté = {{m|0,45 g}} ; σ attendue si pur : C = {{m_0|M·V}}.", 'inverse']
 ],
 'travail-2': [
  ["Suivi d'une transformation", "Tableau : n(H₃O⁺) = n_0 − 2x ; n(Mg²⁺) = x ; Cl⁻ spectateur.", "σ(x) = σ_0 − {{2λ(H₃O⁺) − λ(Mg²⁺)|V}}·x ; une mesure de σ donne x, puis V(H₂) = x·V_m.", 'avanc'],
  ["Eau minérale", "C = {{C_m|M}} pour chaque ion (mmol·L^{−1} = mol·m^{−3}).", "Électroneutralité : compte 2 pour Ca²⁺, Mg²⁺ et SO₄²⁻. 1 S·m^{−1} = 10^{4} µS·cm^{−1}.", 'kohl'],
  ["Géométrie de la cellule", "S = 2,0 cm × 1,0 cm ; k = {{S|L}}.", "I = G·U et R = {{1|G}} ; hauteur immergée 1,5 cm → S et G multipliées par 0,75.", 'k'],
  ["Pureté d'un produit", "σ = (λ(NH₄⁺) + λ(Cl⁻))·C → C.", "m = C·V·M puis pureté = {{m|m_échantillon}}. Des impuretés ioniques fausseraient σ.", 'inverse'],
  ["Trouver un λ", "σ = (λ(Ba²⁺) + 2λ(Cl⁻))·C.", "λ(Ba²⁺) = {{σ|C}} − 2λ(Cl⁻) ; puis Kohlrausch pour Ba(NO₃)₂.", 'kohl'],
  ["Esprit critique", "Cu²⁺ est remplacé par Zn²⁺ : leurs λ sont voisines.", "La variation relative de σ est très faible : le suivi conductimétrique n'est pas pertinent.", 'avanc'],
  ["Domaine de validité", "Calcule {{G|C}} pour chaque solution.", "G est proportionnelle à C seulement aux faibles concentrations : il faut diluer la solution B.", 'etal'],
  ["Mélange sans réaction", "V = V_1 + V_2 ; [Na⁺] = [Cl⁻] = {{C_{1}·V_{1}|V}} ; [K⁺] = [NO₃⁻] = {{C_{2}·V_{2}|V}}.", "σ = Σ λ_i·[X_i] ; c'est bien σ_NaCl + σ_KNO₃ avec les concentrations diluées.", 'melange'],
  ["Acide fort et base forte", "H₃O⁺ + HO⁻ → 2 H₂O : mélange stœchiométrique.", "Reste Na⁺ et Cl⁻ ; σ_f/σ_i petit car H₃O⁺ et HO⁻ (λ les plus grandes) ont disparu.", 'avanc'],
  ["Chlorure de calcium", "CaCl₂ → Ca²⁺ + 2 Cl⁻ ; σ = a·m avec a = {{(λ(Ca²⁺) + 2λ(Cl⁻))|M·V}}.", "Proportionnalité : a = {{σ|m}} ; m = {{σ|a}} pour σ donnée.", 'etal'],
  ["Facteur de dilution", "F = {{C_0|C_1}} = {{σ_0|σ_1}} (σ proportionnelle à C).", "V_0 = {{V_1|F}} ; verrerie : pipette jaugée + fiole jaugée.", 'inverse']
 ],
 'entrainement-1': [
  ["Produit commercial", "Deux dilutions successives : le facteur total est le produit des deux facteurs (par exemple 100 × 10).", "C_S = {{σ|λ(Na⁺) + λ(HO⁻)}} ; C_0 = 1000·C_S ; compare avec {{p·d·ρ_eau|M}}.", 'inverse'],
  ["Réactif limitant", "Ba²⁺ + SO₄²⁻ → BaSO₄(s) : deux hypothèses selon le réactif limitant.", "Écris σ_f dans chaque cas, calcule C_2, garde la valeur compatible avec son hypothèse (test sur le filtrat).", 'avanc'],
  ["Zinc et acide chlorhydrique", "Tableau : H₃O⁺ disparaît (2x), Zn²⁺ apparaît (x).", "σ(x) = σ_0 − β·x ; une mesure de σ donne x. Si σ final ≠ σ(x_max), la réaction n'est pas terminée.", 'avanc'],
  ["Cellule inconnue", "k = {{G_0|σ_0}}, puis S = k·L.", "σ = {{G|k}} puis C = {{σ|λ(Ca²⁺) + 2λ(Cl⁻)}} ; σ dépend de la température.", 'k'],
  ["Retrouver une composition", "[Cl⁻] = C quel que soit le mélange.", "σ = λ(Cl⁻)·C + α·λ(H₃O⁺)·C + (1 − α)·λ(Na⁺)·C → α.", 'melange'],
  ["Engrais azoté", "(NH₄)₂SO₄ → 2 NH₄⁺ + SO₄²⁻.", "σ = (2λ(NH₄⁺) + λ(SO₄²⁻))·C → m → pourcentage ; azote : 2 atomes N par formule.", 'inverse'],
  ["Conductivité imposée", "C_A = {{σ_A|λ(Na⁺) + λ(Cl⁻)}}.", "m = C_A·V·M ; dilution : C_mère·V_prélevé = C_A·V. Volumes égaux → σ_mél = {{σ_A + σ_B|2}}.", 'melange'],
  ["Chlorure d'argent", "Ag⁺ + Cl⁻ → AgCl(s) ; Na⁺ et NO₃⁻ spectateurs.", "σ_f − σ_i = −(λ(Ag⁺) + λ(Cl⁻))·{{x_max|V}} ; m = x_max·M(AgCl).", 'avanc'],
  ["Eau minérale", "C = {{C_m|M}} ; électroneutralité : 2[Ca²⁺] + 2[Mg²⁺] + [Na⁺] = [HCO₃⁻].", "σ = Σ λ_i·[X_i] ; l'ion Ca²⁺ domine (charge et concentration).", 'kohl'],
  ["Géométrie de la cellule", "G = σ·{{S|L}} ; σ ne dépend pas de la cellule.", "L×2 → G÷2 ; S÷2 → G÷2 ; C÷2 → G÷2.", 'k'],
  ["Étalonnage et incertitude", "a ≈ {{Σσ|ΣC}} ; compare à λ(Na⁺) + λ(Cl⁻).", "C_x = {{σ_x|a}} ; ΔC = {{Δσ|a}} ; la droite s'infléchit aux fortes concentrations.", 'etal']
 ],
 'entrainement-2': [
  ["Hydrolyse suivie", "RCl + 2 H₂O → ROH + H₃O⁺ + Cl⁻ : des ions apparaissent.", "σ = {{λ(H₃O⁺) + λ(Cl⁻)|V}}·x ; donc {{x|x_max}} = {{σ|σ_f}}.", 'avanc'],
  ["Iodure de plomb", "Pb²⁺ + 2 I⁻ → PbI₂(s) ; K⁺ et NO₃⁻ sont spectateurs.", "Réactif limitant par le tableau ; σ_f avec les ions restants dans le volume total.", 'avanc'],
  ["Électroneutralité", "[Na⁺] + [K⁺] = [Cl⁻] + 2[SO₄²⁻].", "Avec l'expression de σ, tu obtiens deux équations en a et b : résous le système.", 'kohl'],
  ["Deux cellules", "Pente a = k·(λ(Na⁺) + λ(Cl⁻)).", "k = {{a|λ(Na⁺) + λ(Cl⁻)}} puis L = {{S|k}}. G_B = G_A·{{k_B|k_A}}.", 'etal'],
  ["Problème inverse", "σ_0 avec C ; tableau d'avancement de Mg + 2 H₃O⁺.", "σ_f = σ_0 − β·x_max → x_max → m = x_max·M(Mg) ; vérifie le réactif limitant.", 'avanc'],
  ["Vrai ou faux expert", "σ dépend de la nature des ions, pas seulement de la concentration du soluté.", "G dépend de la cellule ; mélange : σ n'est pas la somme ; H₃O⁺ remplacé par Na⁺ : σ diminue."],
  ["Dilutions successives", "Kohlrausch : σ proportionnelle à {{C_0|F}}, donc σ·F constant.", "Les plus concentrées s'écartent (loi valable pour les solutions diluées). C_0 = {{σ·F|λ(Mg²⁺) + λ(SO₄²⁻)}}.", 'kohl'],
  ["Magnésium et acide", "Tableau : n(H₃O⁺) = n_0 − 2x ; n(Mg²⁺) = x ; Cl⁻ spectateur.", "σ(x) = σ_0 + {{x|V}}(λ(Mg²⁺) − 2λ(H₃O⁺)) < σ_0 ; V(H₂) = x_max·V_m.", 'avanc'],
  ["Mélange et dilution", "Chaque [X] = {{C_{0}·V_{i}|V_A + V_B}} ; vérifie l'électroneutralité.", "σ = {{σ_A·V_A + σ_B·V_B|V_A + V_B}} ; σV = σ'V' pour une dilution.", 'melange'],
  ["Classer des solutions", "σ = C·Σ ν_i·λ_i pour chaque soluté (Al³⁺ → 3 Cl⁻ !).", "Rapports σ/σ_NaCl indépendants de C tant que les solutions sont diluées.", 'kohl'],
  ["Conductivité molaire ionique", "k = {{G_1|σ_1}} avec un étalon (KCl) ; σ_2 = {{G_2|k}}.", "λ(I⁻) = {{σ_2|C}} − λ(K⁺) ; C_3 = C_2·{{G_3|G_2}}.", 'k']
 ]
};
SIMS['1bac/sm/conductimetrie'] = 'cond';

/* ===== 1ère Bac SM – Physique – Travail et énergie potentielle de pesanteur, énergie mécanique ===== */
FLASH['1bac/sm/epp'] = [
 {r:"Travail du poids entre A et B (axe Oz vers le haut) ?", v:"W(P) = m·g·(z_A − z_B) : il ne dépend pas du chemin suivi."},
 {r:"Signe du travail du poids quand le corps monte ?", v:"z_B > z_A donc W(P) < 0 : travail résistant."},
 {r:"Expression de l'énergie potentielle de pesanteur ?", v:"E_pp = m·g·z + C, la constante C dépend de l'état de référence."},
 {r:"Qu'est-ce que l'état de référence ?", v:"La position choisie où E_pp = 0. Avec z = 0 à la référence : E_pp = m·g·z."},
 {r:"E_pp d'un corps situé sous l'état de référence ?", v:"Elle est négative (z < 0)."},
 {r:"Lien entre ΔE_pp et le travail du poids ?", v:"ΔE_pp = −W(P) : la variation ne dépend pas de l'état de référence."},
 {r:"Énergie cinétique d'un solide en translation ? en rotation autour d'un axe fixe ?", v:"Translation : E_c = {{1|2}}·m·v^{2}. Rotation : E_c = {{1|2}}·J_{Δ}·ω^{2} (formule donnée). Fil non glissant : v = ω·r."},
 {r:"Définition de l'énergie mécanique ?", v:"E_m = E_c + E_pp"},
 {r:"Quand l'énergie mécanique se conserve-t-elle ?", v:"Quand seul le poids travaille (chute libre, glissement sans frottement, pendule sans frottement)."},
 {r:"Vitesse après une chute de hauteur h, départ au repos, sans frottement ?", v:"v = √(2·g·h) : elle ne dépend pas de la masse."},
 {r:"Vitesse d'arrivée si on part avec v_0 d'une hauteur h (sans frottement) ?", v:"v = √(v_0^{2} + 2·g·h), quelle que soit la direction de v_0."},
 {r:"Hauteur maximale d'un corps lancé vers le haut avec v_0 ?", v:"h_max = {{v_0^{2}|2·g}} (au sommet v = 0)"},
 {r:"Pourquoi la réaction d'un plan lisse ne travaille-t-elle pas ?", v:"Elle est perpendiculaire au déplacement : W(R) = 0. De même pour la tension du fil d'un pendule."},
 {r:"Élévation d'un pendule écarté d'un angle θ ?", v:"h = ℓ·(1 − cos θ)"},
 {r:"Vitesse d'un pendule au point le plus bas (lâché sans vitesse de θ_0) ?", v:"v_B = √(2·g·ℓ·(1 − cos θ_0))"},
 {r:"Variation de E_m en présence de frottements ?", v:"ΔE_m = W(f) < 0 ; si f est constante sur la distance L : W(f) = −f·L."},
 {r:"Où passe l'énergie mécanique perdue à cause des frottements ?", v:"Elle est transférée au support et à l'air sous forme d'énergie thermique : la chaleur Q. L'énergie totale se conserve."},
 {r:"Expression de la chaleur Q produite entre A et B ?", v:"Q = |ΔE_m| = E_m(A) − E_m(B) = −W(f) ; si f est constante : Q = f·AB (Q > 0, en J)."},
 {r:"Pente de la droite E_pp = f(z) (référence z = 0) ?", v:"La pente vaut m·g : on en déduit m = {{pente|g}}."},
 {r:"Courbe v^{2} = f(z) pour un lancer vertical sans frottement ?", v:"Droite v^{2} = v_0^{2} − 2·g·z : pente −2g et ordonnée à l'origine v_0^{2}."}
];
ESSENTIEL['1bac/sm/epp'] = [
 "W(P) = m·g·(z_A − z_B) (axe Oz vers le haut) : moteur en descente, résistant en montée.",
 "E_pp = m·g·z + C : la valeur dépend de la référence, pas sa variation : ΔE_pp = −W(P).",
 "E_m = E_c + E_pp avec E_c = {{1|2}}·m·v^{2} ; une seule référence dans tout le calcul.",
 "Seul le poids travaille (R et T perpendiculaires) → E_m se conserve → v = √(v_0^{2} + 2·g·h).",
 "Pendule : h = ℓ·(1 − cos θ) ; la masse se simplifie toujours.",
 "Frottements : ΔE_m = W(f) = −f·L ; chaleur produite Q = |ΔE_m| = f·L, d'où E_m(A) = E_m(B) + Q."
];
METHODES['1bac/sm/epp'] = [
 {id:'wpoids', titre:"Calculer le travail du poids", quand:"Un corps change d'altitude, quel que soit le chemin suivi.",
  etapes:["Orienter l'axe Oz vers le haut.", "Repérer z_A (départ) et z_B (arrivée).", "W(P) = m·g·(z_A − z_B).", "Conclure : W > 0 moteur (descente), W < 0 résistant (montée)."],
  exemple:"m = 0,50 kg monte de 3,0 m : W(P) = 0,50×10×(0 − 3,0) = −15 J (travail résistant).",
  piege:"Le chemin (pente, courbe) ne compte pas : seule la dénivellation intervient.", ex:"Application 1 : Ex 3 · Entraînement 1 : Ex 7"},
 {id:'epp', titre:"Énergie potentielle et choix de la référence", quand:"On demande E_pp en une position, ou de comparer deux références.",
  etapes:["Choisir l'état de référence (E_pp = 0) et le dire.", "Mesurer z depuis cette référence (z < 0 en dessous).", "E_pp = m·g·z.", "Pour une variation : ΔE_pp = m·g·(z_f − z_i), la même pour toutes les références."],
  exemple:"m = 2,0 kg à 1,5 m du sol : référence au sol E_pp = 30 J ; référence à 2,0 m : E_pp = 2,0×10×(1,5 − 2,0) = −10 J.",
  piege:"Ne jamais mélanger deux références dans un même calcul d'énergie mécanique.", ex:"Application 1 : Ex 1, 2 · Application 2 : Ex 2 · Entraînement 1 : Ex 7"},
 {id:'conserv', titre:"Trouver une vitesse ou une hauteur par conservation", quand:"Seul le poids travaille (pas de frottement, réaction ou tension perpendiculaires).",
  etapes:["Faire le bilan des forces et justifier que seul le poids travaille.", "Choisir la référence (souvent le point le plus bas).", "Écrire E_m(A) = E_m(B) : {{1|2}}·m·v_A^{2} + m·g·z_A = {{1|2}}·m·v_B^{2} + m·g·z_B.", "Simplifier par m et isoler l'inconnue."],
  exemple:"Objet lâché sans vitesse de 3,2 m : m·g·h = {{1|2}}·m·v^{2} → v = √(2×10×3,2) = 8,0 m·s^{−1}.",
  piege:"La masse et l'inclinaison n'interviennent pas ; seule la dénivellation compte.", ex:"Application 1 : Ex 4, 5, 8 · Application 2 : Ex 4, 5, 7 · Travail 1 : Ex 2, 3 · Travail 2 : Ex 1 · Entraînement 2 : Ex 3"},
 {id:'pendule', titre:"Le pendule simple", quand:"Une bille au bout d'un fil est écartée d'un angle θ de la verticale.",
  etapes:["Élévation par rapport au point le plus bas : h = ℓ·(1 − cos θ).", "La tension est perpendiculaire à la vitesse : W(T) = 0.", "Conservation : v_B = √(v_0^{2} + 2·g·h).", "Angle atteint : h' = {{v_B^{2}|2·g}} puis cos θ' = 1 − {{h'|ℓ}}."],
  exemple:"ℓ = 0,80 m et θ_0 = 60° : h = 0,80×(1 − 0,5) = 0,40 m → v_B = √(2×10×0,40) ≈ 2,8 m·s^{−1}.",
  piege:"h n'est pas ℓ·cos θ ; et si un clou raccourcit le fil, le rayon change mais pas la hauteur atteinte.", ex:"Application 1 : Ex 6 · Travail 1 : Ex 4 · Travail 2 : Ex 5 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 2"},
 {id:'frott', titre:"Frottements et chaleur : calculer Q, f ou une distance d'arrêt", quand:"La vitesse mesurée est plus petite que celle prévue sans frottement.",
  etapes:["Calculer E_m au départ et à l'arrivée (même référence).", "ΔE_m = E_m(arrivée) − E_m(départ) < 0 ; chaleur produite : Q = |ΔE_m|.", "Q = f·L (f constante, L distance parcourue), soit W(f) = −Q.", "Isoler f, L ou la vitesse inconnue ; bilan : E_m(A) = E_m(B) + Q."],
  exemple:"m = 2,0 kg descend de 5,0 m sur L = 10 m et arrive à 8,0 m·s^{−1} : E_m passe de 100 J à 64 J → Q = 36 J et f = {{36|10}} = 3,6 N.",
  piege:"L est la distance parcourue sur la piste, pas la dénivellation ; et W(f) est toujours négatif.", ex:"Application 1 : Ex 7 · Application 2 : Ex 6, 8 · Travail 1 : Ex 5, 7, 9 · Travail 2 : Ex 5, 7, 8 · Entraînement 1 : Ex 1, 4, 6, 8 · Entraînement 2 : Ex 1, 5, 6, 7, 8"},
 {id:'graphe', titre:"Exploiter un graphe énergétique", quand:"On donne E_pp(z), E_c(z), E_m(d) ou v^{2}(z).",
  etapes:["Identifier les courbes : E_pp suit l'altitude, E_c la vitesse, E_m = E_c + E_pp.", "E_m horizontale → conservation ; E_m décroissante → frottements.", "Pente de E_pp(z) = m·g ; pente de E_m(d) = −f.", "v^{2} = v_0^{2} − 2·g·z : pente −2g, ordonnée à l'origine v_0^{2}."],
  exemple:"E_pp = f(z) a pour pente 15 J·m^{−1} : m = {{15|10}} = 1,5 kg.",
  piege:"Lire les unités des axes (J ou kJ, cm ou m) avant de calculer une pente.", ex:"Application 2 : Ex 3 · Travail 1 : Ex 1, 6 · Travail 2 : Ex 4 · Entraînement 1 : Ex 2, 5 · Entraînement 2 : Ex 4"},
 {id:'bilan', titre:"Pourcentages, rendements et conversions", quand:"Une partie seulement de l'énergie est transformée (rebond, barrage, muscles).",
  etapes:["Calculer l'énergie de départ (souvent E_pp = m·g·h ou E_c).", "Énergie utile = rendement × énergie de départ.", "Énergie perdue = départ − utile ; pourcentage = {{perdue|départ}} × 100.", "Convertir si besoin : 1 kcal = 4184 J ; 1 MWh = 3,6×10^{9} J ; P = {{E|Δt}}."],
  exemple:"1000 kg d'eau tombent de 50 m : E_pp = 5,0×10^{5} J ; rendement 80 % → 4,0×10^{5} J d'énergie électrique.",
  piege:"Un rendement s'applique à l'énergie, pas à la hauteur ou à la vitesse directement (v varie comme √E).", ex:"Travail 2 : Ex 2, 3, 6 · Entraînement 1 : Ex 7"},
 {id:'rot', titre:"Bilan énergétique avec une poulie, un tambour ou un volant", quand:"Un fil s'enroule sans glisser sur un solide en rotation autour d'un axe fixe (poulie, tambour, treuil, roue).",
  etapes:["Relation de vitesses : v = ω·r pour chaque fil ; si deux rayons, v_1 = ω·R et v_2 = ω·r.", "Choisir le système (solides + poulie) : les tensions (fil inextensible, non glissant) s'annulent dans le bilan.", "Écrire le bilan : travaux des poids (± m·g·h), des frottements (−f·d), d'un couple moteur (M·θ avec θ = {{d|r}}) = ΔE_c.", "ΔE_c = Σ ½·m_i·v_i² + ½·J_{Δ}·ω² = ½·(Σ m_i·k_i² + J_{Δ})·ω² : résoudre en ω puis en v."],
  exemple:"Atwood (m_1 > m_2) : (m_1 − m_2)·g·h = ½·(m_1 + m_2 + {{J_{Δ}|r^{2}}})·v² ; la poulie se comporte comme une masse J_{Δ}/r² en plus.",
  piege:"Oublier E_c de rotation ½·J_{Δ}·ω², ou utiliser v = ω·R pour un solide suspendu au petit rayon r.", ex:"Travail 1 : Ex 10, 11 · Travail 2 : Ex 9, 10 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 9, 10, 11"}
];
AIDES['1bac/sm/epp'] = {
 'application-1': [
  ["Vrai ou faux justifié", "E_pp = m·g·z + C : la constante C dépend de la référence.", "Sous la référence E_pp < 0 ; ΔE_pp = −W(P) ne dépend pas de la référence ; en montée sans frottement E_c diminue.", 'epp'],
  ["Choisir l'état de référence", "E_pp = m·g·z avec z mesuré depuis la référence choisie.", "Référence au plateau : z = 1,80 − 0,75 ; ΔE_pp = m·g·(z_f − z_i) est la même dans les deux cas.", 'epp'],
  ["Grue de chantier", "W(P) = m·g·(z_A − z_B) : la charge monte, le travail est résistant.", "ΔE_pp = −W(P) ; vitesse constante → ΔE_c = 0, donc W(câble) + W(P) = 0.", 'wpoids'],
  ["Chute d'une pierre", "Au départ v = 0 : E_m = E_pp = m·g·h.", "E_m se conserve : v = √(2gh) ; à 20 m : E_pp = m·g·z puis E_c = E_m − E_pp.", 'conserv'],
  ["Plan incliné sans frottement", "h = AB·sin α.", "Conservation : v_B = √(2gh) : ni m ni α n'interviennent, seulement h.", 'conserv'],
  ["Pendule simple", "h = ℓ·(1 − cos θ_0).", "v_B = √(2gh) ; la tension est perpendiculaire au déplacement. Inverse : h = {{v_B^{2}|2g}} puis cos θ = 1 − {{h|ℓ}}.", 'pendule'],
  ["Descente d'un skieur", "E_m(départ) = m·g·h ; E_m(arrivée) = ½·m·v².", "W(f) = ΔE_m ; chaleur Q = |ΔE_m| ; f = {{Q|L}} avec L = 200 m ; perte = {{Q|E_m(départ)}}.", 'frott'],
  ["Lancer vers le haut", "Au sol E_pp = 0 : E_m = ½·m·v_0².", "Au sommet v = 0 : h_max = {{v_0^{2}|2g}} ; E_c = E_pp quand E_pp = {{E_m|2}}.", 'conserv']
 ],
 'application-2': [
  ["QCM", "E_pp s'exprime en joule ; en montée le poids est résistant.", "Sous la référence E_pp < 0 ; v = √(2gh) ne dépend pas de m ; avec frottements E_m diminue."],
  ["Tableau d'énergies potentielles", "500 g = 0,500 kg ; E_pp = m·g·(z − z_réf).", "ΔE_pp = m·g·(4,0 − 1,5) dans les deux cas : la variation ne dépend pas de la référence.", 'epp'],
  ["Exploiter un graphe", "Droite passant par l'origine : E_pp = m·g·z.", "Pente = m·g → m = {{pente|g}} ; z = {{E_pp|m·g}}.", 'graphe'],
  ["Descente d'un toboggan", "E_m(départ) = m·g·h (+ ½·m·v_0² dans le second cas).", "Conservation : v = √(v_0² + 2gh) ; E_c = ½·m·v².", 'conserv'],
  ["Au plongeoir", "L'énergie mécanique ne dépend pas de la direction de v_0.", "v = √(v_0² + 2gh) dans les trois cas ; montée au-dessus du plongeoir : {{v_0^{2}|2g}}.", 'conserv'],
  ["Piste en demi-cercle", "Dénivellation entre A et O : h = R.", "W(f) = E_m(O) − E_m(A) et Q = |ΔE_m| ; même chaleur de O à C : m·g·h_C = E_c(O) − Q.", 'frott'],
  ["Montagnes russes", "Référence au sol ; E_m = m·g·z_A au départ (la masse se simplifie).", "v = √(2g(z_A − z)) ; D est plus haut que A → impossible ; v_A,min = √(2g(z_D − z_A)).", 'conserv'],
  ["Caisse sur plan rugueux", "Dénivellation h = AB·sin 30°.", "E_m(B) < E_m(A) → frottements ; Q = E_m(A) − E_m(B) et f = {{Q|AB}}.", 'frott']
 ],
 'travail-1': [
  ["Lancer vertical : v² = f(z)", "Lis v² sur la courbe : E_c = ½·m·v² et E_pp = m·g·z.", "Conservation → v² = v_0² − 2gz : pente = −2g, ordonnée à l'origine = v_0² ; au sommet v² = 0.", 'graphe'],
  ["Vitesse d'arrivée au sol", "Écris E_m au départ et à l'arrivée (référence au sol).", "v = √(v_0² + 2gh_0) : m se simplifie et la direction n'intervient pas ; v n'est pas proportionnelle à v_0.", 'conserv'],
  ["Deux pistes, même dénivellation", "AB = {{h|sin α}}.", "Même h → même v ; E_c = ½·m·v² est proportionnelle à m.", 'conserv'],
  ["Pendule lancé", "h = ℓ·(1 − cos θ_0).", "v_B = √(v_0² + 2gh) ; puis h' = {{v_B^{2}|2g}} et cos θ_max = 1 − {{h'|ℓ}} : θ_max > θ_0.", 'pendule'],
  ["Piste avec partie rugueuse", "Quart de cercle lisse : v_B = √(2gR).", "Entre A et C : Q = m·g·R = f·BC → f ; avec f' : d = {{m·g·R|f'}}.", 'frott'],
  ["Chute avec résistance de l'air", "E_pp diminue, E_c augmente ; E_m est la courbe du haut, qui décroît.", "ΔE_m = −f·d → f ; E_c(sol) = E_m(sol) → v ; compare à √(2gh).", 'graphe'],
  ["Montée sur plan rugueux", "Sans frottement : ½·m·v_0² = m·g·d·sin α.", "Avec f : ½·m·v_0² = (m·g·sin α + f)·d ; aller-retour : Q = 2f·d ; puis ½·m·v² = ½·m·v_0² − Q.", 'frott'],
  ["Vrai ou faux expert", "E_m dépend de la référence (E_pp peut être négative) ; les frottements ne font que dissiper.", "v = √(2gh) ne dépend pas de m, mais E_c = ½·m·v² en dépend ; la tension est perpendiculaire au déplacement."],
  ["Parcours sur trois pistes", "Piste par piste : E_m(sortie) = E_m(entrée) − Q, avec Q = f·L sur une partie rugueuse et Q = 0 sur la rampe lisse.", "E_m(A) = m·g·AB·sin α ; sur BC, E_pp est constante ; sur CD : h = {{E_c(C)|m·g}} ; au retour, x = {{E_c(C)|f'}}.", 'frott'],
  ["Poulie massive et plan incliné", "Fil non glissant : v = ω·r ; E_c(poulie) = ½·J_{Δ}·ω² = ½·{{J_{Δ}|r^{2}}}·v².", "TEC : (M − m·sin α)·g·d = ½(m + M + {{J_{Δ}|r^{2}}})·v². La poulie ajoute une masse équivalente J_{Δ}/r².", 'rot'],
  ["Cylindre et tambour solidaires", "Même ω : v_1 = ω·R et v_2 = ω·r ; d_2 = h·{{r|R}}.", "W = m_1·g·h − m_2·g·d_2·sin α = ½(m_1·R² + m_2·r² + J_{Δ})·ω². Mouvement possible si m_1·R > m_2·r·sin α.", 'rot']
 ],
 'travail-2': [
  ["Chronophotographie", "τ = 40 ms = 0,040 s et x en mètres ; v_i = {{x_{i+1} − x_{i−1}|2τ}}.", "Référence en P_0, axe vers le haut : z = −x, donc E_pp = −m·g·x. E_m reste ≈ 0 → prévois v_6 par ½·m·v_6² = m·g·x_6.", 'conserv'],
  ["Saut à la perche", "E_c = ½·m·v².", "Δz = {{E_c|m·g}} ; avec 80 % : Δz' = {{0,80·E_c|m·g}}, puis altitude = 1,0 m + Δz'.", 'bilan'],
  ["Les rebonds d'une balle", "Avant le choc v = √(2gh_0) ; après le choc v' = √(2gh_1).", "Fraction conservée : {{h_1|h_0}} ; après n rebonds h_n = h_0·({{h_1|h_0}})^{n}.", 'bilan'],
  ["Lire un diagramme d'énergie", "E_c diminue quand z augmente, E_pp = m·g·z augmente.", "E_m = E_c + E_pp constante ; pente de E_pp = m·g ; E_c(0) = ½·m·v_0² ; z_max là où E_c = 0.", 'graphe'],
  ["Se balancer à une liane", "h = ℓ·(1 − cos 60°).", "Sans frottement : même angle de l'autre côté ; ΔE_m = −Q = −900 J : m·g·h' = m·g·h − 900, puis cos θ' = 1 − {{h'|ℓ}}.", 'pendule'],
  ["Énergie d'un barrage", "m = ρ·V puis E_pp = m·g·h.", "E_él = 0,85·E_pp ; en MWh : diviser par 3,6×10^{9} ; P = {{E_él|Δt}} avec Δt en secondes.", 'bilan'],
  ["Bilan d'une descente", "z = {{E_pp|m·g}} pour chaque point.", "E_m = E_c + E_pp : là où E_m diminue, il y a frottement ; Q = E_m(B) − E_m(C) et f = {{Q|BC}} ; v = √({{2E_c|m}}).", 'frott'],
  ["Montagnes russes avec freinage", "Sans frottement : v = √(2g(z_A − z)) ; avec la mesure en C : Q_AC = E_m(A) − E_m(C).", "Sur DE horizontal, toute E_c(D) devient chaleur : Q_DE = F·DE ; bilan E_m(A) = E_m(E) + Q_tot.", 'frott'],
  ["Mesurer le moment d'inertie d'une poulie", "TEC : (m_1 − m_2)·g·h = ½(m_1 + m_2 + {{J_{Δ}|r^{2}}})·v² → v² = k·h.", "k = pente de la droite (par l'origine) ; J_{Δ} = r²·({{2(m_1 − m_2)·g|k}} − m_1 − m_2).", 'rot'],
  ["Wagonnet tiré par un treuil", "Travaux : W(P) = −m·g·d·sin α ; W(f) = −f·d ; W(M) = M·θ avec θ = {{d|r}}.", "M·θ = m·g·d·sin α + f·d + ½·m·v² + ½·J_{Δ}·ω² ; rendement = {{m·g·d·sin α|M·θ}}.", 'rot']
 ],
 'entrainement-1': [
  ["Montée sur plan rugueux", "Entre le bas et l'arrêt : ΔE_m = −f·d, avec E_c finale nulle.", "d = {{m·v_0^{2}|2(m·g·sin α + f)}} ; il redescend si m·g·sin α > f ; aller-retour : Q = 2f·d et ½·m·v² = ½·m·v_0² − Q.", 'frott'],
  ["Graphes d'un skieur", "E_pp décroît jusqu'à 0, E_c croît, E_m est leur somme.", "f = {{E_m(0) − E_m(L)|L}} ; h = {{E_pp(0)|m·g}} ; sin α = {{h|L}}.", 'graphe'],
  ["Pendule arrêté par un clou", "v_B = √(2gℓ(1 − cos θ_0)).", "De l'autre côté, le rayon devient r = ℓ − 0,60 m mais la bille remonte à la même hauteur h : cos θ' = 1 − {{h|r}}. Condition : h ≤ r.", 'pendule'],
  ["Le skatepark", "Quart de cercle : z_M = R(1 − cos θ), puis ½·m·v_M² = m·g·R·cos θ (piste lisse).", "BC : Q = f·BC ; sur le tremplin lisse E_m se conserve ; après le saut E_c(E) = E_c(D) + m·g·(z_D − z_E) ; arrêt : f'·d = E_c(E) ; bilan : chaleur totale = E_m(A) − E_m(final).", 'conserv'],
  ["Exploiter v² = f(d)", "Théorème : ½·m·v² = (m·g·sin α − f)·d.", "Pente k = 2(g·sin α − {{f|m}}) → f = m·(g·sin α − {{k|2}}) ; fraction perdue = {{f|m·g·sin α}}.", 'graphe'],
  ["Piste à trois zones", "Dénivellation A→C : AB·sin α + R_{1}(1 − cos α) ; E_m se conserve sauf sur CD (Q = f·CD).", "Sur l'arc : z = R_{2}(1 − cos φ) → v² = v_D² − 2g·R_{2}(1 − cos φ). Après E : z' = {{v_E^{2}|2g}} ; au retour on enlève Q à chaque traversée de CD.", 'conserv'],
  ["Le traceur", "A → B : dénivellation AB·sin 30° ; E_c(B) = m·g·h − f·AB.", "Saut : seul le poids travaille, ½·m·v_C² = E_c(B) + m·g·Δz ; roulade : f' = {{E_c(C)|CD}} ; bilan : Q_total = f·AB + f'·CD = m·g·(h_AB + Δz).", 'frott'],
  ["Va-et-vient sur une piste", "E_c(C) = m·g·h − f·BC.", "À l'arrêt E_m = 0 : Q = m·g·h = f·d_tot → d_tot = {{m·g·h|f}} ; compare d_tot à BC pour trouver le point d'arrêt.", 'frott'],
  ["Le plongeur", "Vers le haut : ½·m·v_0² = m·g·z ; en retombant E_m se conserve (air négligé).", "À la surface : ½·m·v² = ½·m·v_0² + m·g·10. Dans l'eau : 0 − E_c = (m·g − F)·d, donc F = m·g + {{E_c|d}}.", 'frott'],
  ["La roue de Maxwell", "v = ω·r ; mgh = ½·m·v²·(1 + {{J_{Δ}|m·r^{2}}}).", "Fraction de rotation = {{J_{Δ}/(m·r²)|1 + J_{Δ}/(m·r²)}} ; l'énergie dissipée sur l'aller-retour = m·g·(perte d'altitude).", 'rot'],
  ["Parcours d'un skieur : problème type contrôle", "Une zone à la fois : A→B (sin α = {{20|40}}), puis B→C avec Q = f'·BC.", "Arc lisse CD : z_D = R(1 − cos 60°) ; en vol v_S = v_D·cos 60° ; sommet : m·g·Δz = E_c(D) − E_c(S) ; à l'arrivée E_c(E) = E_c(D) + m·g·(5,0 + 3,0) ; arrêt : d = {{E_c(E)|350}}.", 'conserv']
 ],
 'entrainement-2': [
  ["Sur la Terre et sur la Lune", "E_m = ½·m·v_0² : même valeur sur la Terre et sur la Lune.", "h = {{v_0^{2}|2g}} avec g ou g_L ; ½·m·v² = ½·m·v_0² − m·g·z ; E_c = E_pp ⇒ m·g·z = {{E_m|2}}.", 'conserv'],
  ["Vérifier la conservation avec un pendule", "z = ℓ·(1 − cos θ).", "Calcule E_c, E_pp et E_m pour chaque angle : E_m reste ≈ constante. La tension est perpendiculaire à la vitesse : W(T) = 0.", 'pendule'],
  ["Graphes sur un plan incliné", "E_pp = m·g·x·sin α est une droite passant par l'origine.", "E_pp(x) fournit sin α ; E_c(0) = ½·m·v_0² ; E_m = E_c + E_pp décroît si f ≠ 0 et f = {{E_m(0) − E_m(x)|x}}.", 'graphe'],
  ["Skateur dans un demi-cylindre", "Sans frottement E_m se conserve : v = √(2g·h).", "M : z = 2,4 m, cos de l'angle = {{R − z|R}} ; perte A→O' : Q = m·g·R − ½·m·v_{mesurée}² ; de l'autre côté la hauteur atteinte vérifie m·g·h' = ½·m·v².", 'conserv'],
  ["Le marteau-pilon", "Avant le choc : v = √(2gh).", "Entre le départ et l'arrêt : Q = m·g·(h + d) = F·d → F = {{m·g·(h + d)|d}} ; nombre de coups = {{3,0|d}}.", 'frott'],
  ["Le halfpipe", "Zone par zone : A→B (poids et f), B→C (f'), puis arc lisse CD.", "W(P) = m·g·AB·sin α ; en D la vitesse est verticale : h' = {{E_c(D)|m·g}} ; au retour, retranche les chaleurs perdues sur BC et AB.", 'frott'],
  ["Jouet et rampe", "Sur AB : Q_AB = f·AB ; sur BC : E_c(C) = E_c(B) − m·g·BC·sin α − f·BC.", "Atteindre C : E_c(C) ≥ 0 ⇒ v_A minimale ; en vol v_x = v_C·cos 30° et m·g·Δz = ½·m·v_C² − ½·m·v_x².", 'frott'],
  ["Seau et tambour d'un puits", "E_c = ½(m + {{J_{Δ}|r^{2}}})·v² car ω = {{v|r}}.", "Sans frottement : m·g·h = E_c. Avec M_f : m·g·h − M_f·Δθ = E_c et Δθ = {{h|r}}.", 'rot'],
  ["Saut à ski", "AB : E_c(B) = m·g·AB·sin 35° − f·AB ; arc lisse : dénivellation R(1 − cos 35°).", "Tremplin CD lisse : E_c(D) = E_c(C) − m·g·CD·sin 10° ; vitesse en km/h = ×3,6 ; vol : v_x = v_D·cos 10° ; E_c(E) = E_c(D) + m·g·12.", 'conserv'],
  ["Circuit de la bille : bosses et zone rugueuse", "E_m(A) = m·g·1,20 ; une bosse est franchie si E_m ≥ m·g·h_bosse.", "Chaque traversée de EF dissipe Q = f·EF = 0,080 J ; compare E_m restante à m·g·1,10 (bosse G) puis à m·g·0,80 (bosse C) ; arrêt : d_tot = {{E_m|f}}.", 'frott'],
  ["Tige pesante portant une bille", "J_{Δ} = {{M·ℓ^{2}|3}} + m·ℓ^{2}.", "ΔE_pp = −(M·{{ℓ|2}} + m·ℓ)·g·sin θ ; ½·J_{Δ}·ω² = (M·{{ℓ|2}} + m·ℓ)·g·sin θ ; v_bille = ω·ℓ.", 'rot'],
  ["Volant d'inertie d'autobus", "J_{Δ} = {{m·R^{2}|2}} ; E_c = ½·J_{Δ}·ω².", "E_c(bus) = ½·M·v² (v en m/s : 36 km/h = 10 m/s) ; ½·J_{Δ}·ω_2² = ½·J_{Δ}·ω_1² + 0,80·E_c(bus) ; N = {{60·ω|2π}}.", 'rot']
 ]
};
SIMS['1bac/sm/epp'] = 'epp';

/* ===== 1ère Bac SM – Physique – Mouvement de rotation d'un solide autour d'un axe fixe ===== */
FLASH['1bac/sm/rotation'] = [
 {r:"Quand un solide est-il en rotation autour d'un axe fixe ?", v:"Quand les points de l'axe restent immobiles et que tout autre point décrit un cercle centré sur l'axe, dans un plan perpendiculaire à l'axe."},
 {r:"Quand un solide est-il en translation ?", v:"Quand tout segment [AB] lié au solide reste parallèle à lui-même : tous les points ont alors le même vecteur vitesse."},
 {r:"Abscisse angulaire θ d'un point M ?", v:"θ = (OM_0, OM), angle orienté en radians, à partir de l'origine M_0 choisie sur le cercle."},
 {r:"Relation entre l'abscisse curviligne s et θ ?", v:"s = r·θ  (s et r en m, θ en rad : jamais en degrés)"},
 {r:"Combien de radians dans un tour ? dans un demi-tour ?", v:"1 tour = 2π rad ; π rad = 180°."},
 {r:"Vitesse angulaire moyenne entre t_1 et t_2 ?", v:"ω_m = {{θ_2 − θ_1|t_2 − t_1}} = {{Δθ|Δt}}  (rad·s^{−1})"},
 {r:"Vitesse angulaire à la date t_i à partir d'un enregistrement (intervalle τ) ?", v:"ω_i ≈ {{θ_{i+1} − θ_{i−1}|2τ}}"},
 {r:"Relation entre la vitesse linéaire v et ω ?", v:"v = r·ω  (v en m·s^{−1}, r en m, ω en rad·s^{−1})"},
 {r:"Direction et sens du vecteur vitesse d'un point en rotation ?", v:"Tangent au cercle, dans le sens du mouvement."},
 {r:"Que peut-on dire de ω et de v pour deux points d'un même solide ?", v:"ω est la même pour tous les points ; v est proportionnelle à r (v = 0 sur l'axe)."},
 {r:"Équation horaire d'une rotation uniforme ?", v:"θ(t) = ω·t + θ_0 : la courbe θ(t) est une droite de pente ω et d'ordonnée à l'origine θ_0."},
 {r:"Qu'est-ce qu'une rotation uniforme ?", v:"Une rotation de vitesse angulaire ω constante : chaque point a un mouvement circulaire uniforme."},
 {r:"Période d'une rotation uniforme ?", v:"T = {{2π|ω}} : durée d'un tour complet (en s)."},
 {r:"Fréquence d'une rotation uniforme ?", v:"f = {{1|T}} = {{ω|2π}}  (en Hz = tours par seconde)"},
 {r:"Relation entre ω, T et f ?", v:"ω = {{2π|T}} = 2π·f"},
 {r:"Convertir 1 tr·min^{−1} en rad·s^{−1} ?", v:"1 tr·min^{−1} = {{2π|60}} = {{π|30}} rad·s^{−1}"},
 {r:"Nombre de tours effectués pendant Δt ?", v:"n = {{Δθ|2π}} = f·Δt"},
 {r:"Poulie à deux gorges (même axe) : que dire de ω_1 et ω_2 ?", v:"ω_1 = ω_2 ; donc {{v_2|v_1}} = {{r_2|r_1}}."},
 {r:"Courroie ou chaîne sans glissement entre deux poulies ?", v:"Même vitesse linéaire : r_1·ω_1 = r_2·ω_2 ; même sens de rotation ; la plus petite poulie tourne le plus vite."},
 {r:"Engrenage de deux roues dentées ?", v:"N_1·ω_1 = N_2·ω_2 (le rayon est proportionnel au nombre de dents) ; sens de rotation contraires."}
];
ESSENTIEL['1bac/sm/rotation'] = [
 "Rotation autour d'un axe fixe : chaque point décrit un cercle de rayon r = distance à l'axe ; tous les points ont la même ω.",
 "s = r·θ (θ en rad) et v = r·ω : la vitesse linéaire est proportionnelle à r, le vecteur vitesse est tangent au cercle.",
 "Rotation uniforme : θ(t) = ω·t + θ_0, droite de pente ω ; T = {{2π|ω}} et f = {{1|T}} = {{ω|2π}}.",
 "Conversions : 1 tr·min^{−1} = {{π|30}} rad·s^{−1} ; 1 tour = 2π rad ; n = f·Δt.",
 "Enregistrement : ω_i ≈ {{θ_{i+1} − θ_{i−1}|2τ}} ; des Δθ égaux à intervalles égaux → rotation uniforme.",
 "Transmission : même axe → même ω ; courroie ou chaîne → r_1·ω_1 = r_2·ω_2 ; engrenage → N_1·ω_1 = N_2·ω_2 (sens contraires)."
];
METHODES['1bac/sm/rotation'] = [
 {id:'conv', titre:"Convertir tr/min, rad/s, T et f", quand:"On donne une vitesse de rotation en tr·min^{−1}, une période ou une fréquence.",
  etapes:["Repérer l'unité donnée (tr·min^{−1}, Hz, s).", "tr·min^{−1} → rad·s^{−1} : multiplier par {{π|30}}.", "ω = 2π·f et T = {{2π|ω}} = {{1|f}}.", "Vérifier l'ordre de grandeur (1 tour = 2π ≈ 6,28 rad)."],
  exemple:"45 tr·min^{−1} : ω = 45×{{π|30}} = 4,7 rad·s^{−1} ; T = {{2π|4,7}} = 1,3 s ; f = 0,75 Hz.",
  piege:"Ne pas confondre T (en s) et f (en Hz), ni oublier de passer des tours par minute aux radians par seconde.", ex:"Application 1 : Ex 1, 2 · Travail 1 : Ex 6 · Entraînement 1 : Ex 6 · Application 2 : Ex 2, 4 · Travail 2 : Ex 1, 5 · Entraînement 2 : Ex 5"},
 {id:'vit', titre:"Vitesse linéaire et abscisse curviligne", quand:"On cherche la vitesse ou la distance parcourue par un point à la distance r de l'axe.",
  etapes:["Convertir r en mètres et ω en rad·s^{−1}.", "v = r·ω (tangent au cercle, sens du mouvement).", "s = r·θ avec θ en radians.", "Deux points du même solide : même ω, donc {{v_A|v_B}} = {{r_A|r_B}}."],
  exemple:"r = 6 cm et ω = 8,0 rad·s^{−1} : v = 0,06×8,0 = 0,48 m·s^{−1}.",
  piege:"r en m et jamais d'angle en degrés dans s = r·θ.", ex:"Application 1 : Ex 2, 3, 4 · Travail 1 : Ex 4, 5 · Entraînement 1 : Ex 1, 5, 6 · Application 2 : Ex 3, 4, 5 · Travail 2 : Ex 1, 3 · Entraînement 2 : Ex 3"},
 {id:'horaire', titre:"Équation horaire θ(t)", quand:"On connaît ω et la position à t = 0, ou on lit un graphe ou un enregistrement.",
  etapes:["Rotation uniforme : θ(t) = ω·t + θ_0.", "θ_0 = abscisse angulaire à l'origine des dates (changer d'origine des dates change θ_0).", "Graphe θ(t) : ω = pente, θ_0 = ordonnée à l'origine.", "Pour une position donnée, résoudre θ(t) = θ_donné et chercher le temps."],
  exemple:"θ(t) = 12t + 0,5 : ω = 12 rad·s^{−1} et θ_0 = 0,5 rad ; à t = 2 s, θ = 24,5 rad.",
  piege:"θ_0 dépend de l'origine des dates : attention à la date t = 0 choisie.", ex:"Application 1 : Ex 3, 4 · Travail 1 : Ex 1, 4, 6 · Entraînement 1 : Ex 2 · Application 2 : Ex 7 · Travail 2 : Ex 1, 6 · Entraînement 2 : Ex 6"},
 {id:'tours', titre:"Période, tours et rencontres", quand:"On cherche une durée, un nombre de tours ou la date d'un passage.",
  etapes:["T = {{2π|ω}} (durée d'un tour).", "n = {{Δθ|2π}} = f·Δt pour le nombre de tours.", "Passage par l'origine : θ(t) = 2π·n, soit t_n = {{2πn − θ_0|ω}}.", "Deux mobiles : égaliser θ_A(t) = θ_B(t) + 2πk (k entier) pour les rattrapages."],
  exemple:"ω = 157 rad·s^{−1} (1 500 tr·min^{−1}) : T = {{2π|157}} = 0,040 s ; en 1 s, n = 25 tours.",
  piege:"Une rencontre n'est pas θ_A = θ_B tout court : ajouter 2πk à une des abscisses.", ex:"Application 1 : Ex 3 · Travail 1 : Ex 4, 6 · Entraînement 1 : Ex 2 · Application 2 : Ex 3, 4, 5 · Travail 2 : Ex 3, 6 · Entraînement 2 : Ex 2, 6"},
 {id:'transm', titre:"Transmission du mouvement", quand:"Un mouvement de rotation passe d'un solide à un autre (poulies, chaîne, engrenage).",
  etapes:["Même axe (poulie à deux gorges) : ω_1 = ω_2.", "Courroie ou chaîne sans glissement : v = r_1·ω_1 = r_2·ω_2.", "Engrenage : N_1·ω_1 = N_2·ω_2, sens de rotation contraires.", "Roue qui roule sans glisser : V = R·ω_roue."],
  exemple:"Plateau R_1 = 10 cm, pignon R_2 = 4 cm, ω_1 = 7,5 rad·s^{−1} : ω_2 = {{R_1|R_2}}·ω_1 = 19 rad·s^{−1}.",
  piege:"Deux roues dentées en contact tournent en sens contraires ; une roue intermédiaire ne change pas le rapport.", ex:"Travail 1 : Ex 2, 3 · Entraînement 1 : Ex 3 · Application 2 : Ex 6 · Travail 2 : Ex 4, 6 · Entraînement 2 : Ex 1, 4"},
 {id:'graphe', titre:"Exploiter un graphe ou un enregistrement", quand:"On donne θ(t), v(r), ou les positions successives d'un point à intervalles τ.",
  etapes:["Identifier la grandeur en ordonnée et les unités des axes.", "Droite par l'origine v(r) : pente = ω ; droite θ(t) : pente = ω.", "Enregistrement : ω_i = {{θ_{i+1} − θ_{i−1}|2τ}} ; v_i ≈ {{M_{i−1}M_{i+1}|2τ}}.", "Écarts égaux à dates égales → rotation uniforme."],
  exemple:"v = 0,40 m·s^{−1} pour r = 5,0 cm et v = 0,80 m·s^{−1} pour r = 10 cm : pente = {{0,80|0,10}} = 8,0 rad·s^{−1}.",
  piege:"Prendre deux points éloignés de la droite, et convertir cm en m avant de calculer la pente.", ex:"Application 1 : Ex 4 · Travail 1 : Ex 1 · Entraînement 1 : Ex 5 · Application 2 : Ex 7 · Travail 2 : Ex 2 · Entraînement 2 : Ex 3, 5"}
];
AIDES['1bac/sm/rotation'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Même ω pour tous les points d'un solide en rotation, mais pas la même v.", "T s'exprime en s ; 1 tr·min^{−1} = {{π|30}} rad·s^{−1} ; si ω double, T est divisée par 2.", 'conv'],
  ["Disque vinyle", "ω = 45×{{π|30}} (rad·s^{−1}) ; T = {{2π|ω}} ; f = {{1|T}}.", "v = r·ω avec r en m ; pour le point Q : r = {{v_Q|ω}}.", 'vit'],
  ["Équation horaire d'une roue", "θ(t) = 12t + 0,5 est affine : ω est constante, la rotation est uniforme.", "n = {{Δθ|2π}} ; s = r·θ(2) avec r = 0,20 m ; v = r·ω.", 'horaire'],
  ["Graphe θ(t) d'un ventilateur", "Droite θ(t) : rotation uniforme ; ω = pente (deux points éloignés).", "θ(t) = ω·t + θ_0 avec θ_0 = ordonnée à l'origine ; v = r·ω avec r = 0,06 m.", 'graphe'],
  ["Conversions", "tr·min^{−1} → rad·s^{−1} : × {{π|30}} ; degrés → radians : × {{π|180}}.", "Sens inverse : rad·s^{−1} → tr·min^{−1} : × {{30|π}}.", 'conv'],
  ["La roue de vélo", "Sans glissement : la vitesse du vélo est la vitesse linéaire de la jante, v = R·ω avec R = {{D|2}}.", "f = {{ω|2π}} ; distance = v·Δt ; n = f·Δt.", 'vit'],
  ["Un moteur et une courroie", "Courroie sans glissement : même vitesse linéaire sur les deux poulies, r_1·ω_1 = r_2·ω_2.", "ω_2 = {{r_1|r_2}}·ω_1 ; courroie simple : même sens de rotation.", 'transm'],
  ["Compléter un tableau", "T = {{1|f}} ; ω = {{2π|T}} = 2π·f ; v = r·ω.", "Cas 3 : T = {{2π|ω}} et f = {{ω|2π}}.", 'conv']
 ],
 'travail-1': [
  ["Exploitation d'un enregistrement", "θ_i = {{s_i|r}} avec r en m ; ω_i = {{θ_{i+1} − θ_{i−1}|2τ}}.", "Les écarts θ_{i+1} − θ_i sont égaux : rotation uniforme ; T = {{2π|ω}} ; n_min = 60·f.", 'graphe'],
  ["Transmission par chaîne : le vélo", "Plateau : ω_1 = 2π·1,2 ; la chaîne a la même v partout : r_1·ω_1 = r_2·ω_2.", "Roue et pignon ont même ω (même axe) ; V = R·ω_roue ; pour 30 km·h^{−1} : ω_roue puis ω_1.", 'transm'],
  ["Démonstration : engrenages", "Au contact, même vitesse linéaire : r_A·ω_A = r_B·ω_B, avec r = k·N.", "N_C·ω_C = N_A·ω_A : N_B se simplifie, B n'est qu'une roue intermédiaire (elle change seulement le sens).", 'transm'],
  ["Les aiguilles d'une horloge", "T_m = 1 h et T_h = 12 h : ω = {{2π|T}} (en s).", "θ_m = ω_m·t et θ_h = ω_h·t ; superposition : θ_m − θ_h = 2π → t = {{2π|ω_m − ω_h}}.", 'tours'],
  ["Rotation de la Terre", "T = 86 164 s ; ω = {{2π|T}} ; équateur : v = R_T·ω.", "Rabat décrit un cercle de rayon r = R_T·cos λ ; au pôle r = 0 donc v = 0.", 'vit'],
  ["Passages par une position", "ω = 1500×{{π|30}} ; θ(t) = ω·t + {{π|3}}.", "θ(t_n) = 2πn → t_n = {{2πn − π/3|ω}} ; compte les n tels que t_n ≤ 1 s.", 'tours'],
  ["Le tourne-disque", "ω = N×{{π|30}} ; T = {{60|N}}.", "Tours = f·Δt ; v = r·ω : plus r est petit, plus v est petite.", 'conv'],
  ["La meule", "v = {{D|2}}·ω avec ω = N×{{π|30}}.", "N_max = {{60·v_max|π·D}} ; à v_max fixée, plus D est petit, plus N_max est grand.", 'vit'],
  ["Train d'engrenages", "À chaque engrènement : N·ω se conserve ; deux roues coaxiales ont le même ω.", "Le sens s'inverse à chaque engrènement ; rapport global = {{N_B·N_D|N_A·N_C}}.", 'transm'],
  ["Une tige en rotation", "Même ω pour tous les points ; v = r·ω avec r = distance à l'axe, pas à A.", "Un point à la vitesse v est à r = {{v|ω}} de l'axe, des deux côtés possibles si la tige le permet.", 'vit'],
  ["Le compteur de vitesse", "Le compteur mesure ω ; il calcule v avec D_0 alors que la vitesse réelle utilise D.", "ω est la même : v_réelle/v_affichée = {{D|D_0}} ; même rapport pour les distances.", 'vit'],
  ["Exploiter des mesures", "Calcule {{v|r}} pour chaque point : constant ?", "Droite par l'origine : pente = ω ; T = {{2π|ω}} ; N = ω×{{30|π}}.", 'graphe']
 ],
 'entrainement-1': [
  ["Raisonnement littéral", "ω_A = ω_B = ω (même solide) ; {{v_A|v_B}} = {{R|R/3}} = 3.", "v_A − v_B = {{2R·ω|3}} ; ω = {{3(v_A − v_B)|2R}} ; ℓ_{B} = {{ℓ_{A}|3}}.", 'vit'],
  ["Rattrapage sur une piste circulaire", "θ_A = ω_A·t ; θ_B = ω_B·t + {{π|2}} (en avance d'un quart de tour).", "A rattrape B si θ_A = θ_B + 2πk ; l'intervalle entre deux dépassements : Θ = {{2π|ω_A − ω_B}}. Sens inverse : ω_B < 0.", 'tours'],
  ["Le treuil avec réducteur", "La corde se déroule à la vitesse du tambour : V = r·ω.", "Partie B : N_1·ω_m = N_2·ω_tambour ; durée t = {{h|V'}} ; le réducteur divise la vitesse mais facilite l'effort.", 'transm'],
  ["Le disque compact", "ω = {{v|r}} à chaque rayon ; ω n'est pas constante (r varie).", "N = {{r_2 − r_1|p}} ; ℓ = N·π·(r_1 + r_2) (somme des périmètres moyens) ; durée = {{ℓ|v}}.", 'vit'],
  ["Graphe non usuel v = f(r)", "v = r·ω : droite par l'origine de pente ω.", "ω = pente (r en m) ; f = {{ω|2π}} ; T = {{2π|ω}} ; r = {{v|ω}}.", 'graphe'],
  ["Méthode expérimentale : tachymètre", "8 impulsions = 1 tour : f = {{960/8|6,0}}.", "τ = {{1|960/6,0}} ; v = r·ω ; avec un seul trou, trop peu d'impulsions pendant une durée courte : mesure peu précise.", 'conv'],
  ["Le moteur pas à pas", "200 pas = 1 tour ; fréquence des impulsions → tours par seconde = {{f_imp|200}}.", "Réducteur : ω_sortie = {{ω_moteur|5}} ; fil : v = r·ω_s ; θ = {{s|r}} puis n_moteur = 5×n_poulie.", 'transm'],
  ["Le palan différentiel", "v_1 = R_1·ω et v_2 = R_2·ω ; la poulie mobile suit la moyenne des deux brins (sens contraires).", "v = {{ω(R_1 − R_2)|2}} ; Δt = {{h|v}} ; n = {{ω·Δt|2π}}.", 'vit'],
  ["Le rouleau compresseur", "Sans glissement : v = R·ω avec R = {{D|2}}.", "T = {{2π|ω}} ; n = {{d|2πR}} ; θ(t) = ω·t (θ_0 = 0).", 'vit'],
  ["Le capteur de vitesse", "Impulsions par seconde = nombre de dents × tours par seconde.", "Angle entre deux dents = {{360°|48}} ; v = r·ω avec ω = 2πf ; résolution : une impulsion sur Δt.", 'conv'],
  ["Le tapis roulant", "Sans glissement : v_tapis = r·ω du tambour.", "Durée d'un tour de boucle = {{L|v}} ; deuxième tambour : même v, rayon différent.", 'transm']
 ],
 'application-2': [
  ["Questions flash (QCM)", "120 tr·min^{−1} = 2 tr·s^{−1} ; ω = 2×2π. Un tour = périmètre 2πr.", "v = r·ω : proportionnelle à ω. Rotation uniforme : θ(t) droite ; f = {{1|T}}.", 'conv'],
  ["Conversions", "ω = {{2πN|60}} ; T = {{60|N}} ; f = {{N|60}}.", "Sens inverse : N = {{60·ω|2π}}.", 'conv'],
  ["Le manège", "ω = {{2π|T}} ; v = r·ω pour r_1 = 3,0 m et r_2 = 4,5 m.", "Nombre de tours = {{Δt|T}} ; distance = n × 2π·r_1.", 'tours'],
  ["Le tambour d'une machine à laver", "ω = 1200×{{π|30}} ; T = {{60|N}} ; rayon r = {{D|2}}.", "v = r·ω (m·s^{−1}) × 3,6 pour km·h^{−1} ; tours = N × durée en min.", 'vit'],
  ["Le tourniquet", "Même solide : même ω ; v = r·ω donc v_A ≠ v_B.", "Δt = {{s_A|v_A}} ; s_B = v_B·Δt ; tours = {{s_B|2π·r_B}}.", 'vit'],
  ["Transmission par courroie", "ω_1 = 1800×{{π|30}} ; v courroie = r_1·ω_1 ; même v sur la poulie réceptrice.", "ω_2 = {{v|r_2}} ; r_1·N_1 = r_2·N_2 donc r_2 = {{r_1·N_1|N_2'}}.", 'transm'],
  ["Exploiter un tableau de mesures", "Calcule {{Δθ|Δt}} sur chaque intervalle : constant → rotation uniforme.", "θ(t) = ω·t + θ_0 ; n = {{ω·Δt|2π}} ; t = {{θ − θ_0|ω}}.", 'horaire']
 ],
 'travail-2': [
  ["Une éolienne", "{{Δθ|Δt}} constant → rotation uniforme ; θ(t) = 1,6t + 0,4.", "v = r·ω avec r = 40 m ; θ = 2π → t = {{2π − 0,4|1,6}} ; ω_max = {{v_max|r}}.", 'horaire'],
  ["Rotation non uniforme", "ω_moy = {{Δθ|Δt}} sur chaque intervalle : valeurs différentes → pas uniforme.", "ω instantanée = pente de la tangente ; ω(t) = {{dθ|dt}} = 2t.", 'graphe'],
  ["Poulie à deux gorges", "Même solide : même ω ; v_A = r_1·ω, v_B = r_2·ω.", "{{v_A|v_B}} = {{r_1|r_2}} ; Δθ = ω·Δt ; n = {{Δθ|2π}}.", 'vit'],
  ["Transmission à deux étages", "r_1·ω_1 = r_2·ω_2 ; P_2 et P_3 ont le même ω (même axe).", "v_2 = r_3·ω_3 ; ω_4 = {{v_2|r_4}} ; rapport global = {{r_1·r_3|r_2·r_4}}.", 'transm'],
  ["Le disque dur", "ω = 7200×{{π|30}} ; T = {{60|N}} ; v = r·ω pour chaque piste.", "Δθ = ω·Δt ; attente moyenne = {{T|2}} ; durée d'un secteur = {{T|500}}.", 'conv'],
  ["Problème : la grande roue", "A : ω = {{2π|T}} ; θ(t) = ω·t ; h = 0,50 + R(1 − cos θ).", "B : engrenage N_s = N_e·{{z_e|z_s}} ; C : cos(θ + π) = −cos θ → h_1 = h_2 si cos θ = 0.", 'tours'],
  ["Le rotor d'un hélicoptère", "ω = N×{{π|30}} ; v = L·ω (extrémité) ; milieu : r = {{L|2}}.", "ω_max = {{v_max|L}} ; N_max = ω_max×{{30|π}} ; tours = N×durée (min).", 'vit'],
  ["Démarrage, régime et freinage", "Rotation uniforme : ω constante ; Δθ = ω·Δt.", "Angle = aire sous la courbe ω(t) : triangles + rectangle ; n = {{Δθ|2π}} ; ω_moy = {{Δθ|durée}}.", 'graphe'],
  ["La bande magnétique", "La bande a la vitesse linéaire du bord de la bobine : v = r·ω.", "ω = {{v|r}} : v constante, r augmente donc ω diminue ; L = v·Δt.", 'vit'],
  ["L'anémomètre à coupelles", "Calcule {{N|v_v}} pour chaque colonne : constant → proportionnalité.", "v_c = r·ω avec ω = N×{{π|30}} ; rapport {{v_c|v_v}} ; inversion : v_v = {{N|k}}.", 'graphe']
 ],
 'entrainement-2': [
  ["Raisonnement littéral : réducteur", "r·ω_e = R·ω_s donc ρ = {{r|R}} ; chaque étage multiplie ω par ρ.", "ω_s = ρ^{n}·ω_1 ; ρ_min = {{2|10}} = {{1|5}} ; cherche le plus petit n avec ρ^{n} ≤ {{1|100}}.", 'transm'],
  ["Effet stroboscopique", "Δθ entre deux images = {{N|60}}×360°×{{1|24}} = {{N|4}} (en °).", "Immobile si Δθ = 60k ; sinon écart = Δθ − 60 : positif → sens réel, négatif → sens inverse.", 'tours'],
  ["Graphe non usuel : l'essuie-glace", "Pente du graphe = ω : +3 rad·s^{−1} à l'aller, −3 au retour ; T = 1,2 s.", "Distance = r × (somme des |Δθ|) ; position à t : ramène t modulo T puis lis le graphe.", 'graphe'],
  ["La perceuse à deux vitesses", "Engrenage : N_s = N_e·{{z_e|z_s}} ; deux engrènements → même sens.", "v = r·ω avec r = 6 mm ; entraxe commun : z_1 + z_3 = z_2 + z_4.", 'transm'],
  ["Problème : cycle de la machine à laver", "Nombre de tours = N × durée (min) = aire sous la courbe N(t).", "Courroie : N_m·r_m = N_t·r_t ; v_max = R·ω_max ; compare la phase d'essorage à la limite.", 'conv'],
  ["Rencontres successives", "θ_1 − θ_2 = 5t − {{π|2}} = 2kπ.", "Durée entre deux rencontres = {{2π|ω_1 + ω_2}} (valeurs absolues des vitesses) ; positions : θ = 2t_k modulo 2π (5 positions).", 'tours'],
  ["Le phare", "ω = {{2π|T}} ; v = d·ω avec d en m.", "Durée d'éclairement = {{largeur angulaire|ω}} ; d = {{v|ω}}.", 'vit'],
  ["Une voiture dans un virage", "Voiture = solide en rotation autour du centre du virage : Ω = {{v|R}}.", "v_ext = Ω·(R + {{e|2}}) ; v_int = Ω·(R − {{e|2}}) ; ω_roue = {{v|r}}.", 'vit'],
  ["L'antenne radar", "T = {{60|N}} ; ω = {{2π|T}} ; v = d·ω.", "Durée = {{largeur|ω}} ; impulsions = fréquence × durée ; ω double → durée divisée par 2.", 'conv']
 ]
};
SIMS['1bac/sm/rotation'] = 'rot';

/* ===== 1ère Bac SM – Physique – Travail et puissance d'une force ===== */
FLASH['1bac/sm/travail'] = [
 {r:"Définition du travail d'une force constante ?", v:"Le produit scalaire de la force et du déplacement : W = F·AB·cos α."},
 {r:"Travail avec les coordonnées ?", v:"W = F_{x}·(x_{B} − x_{A}) + F_{y}·(y_{B} − y_{A})."},
 {r:"Pourquoi le travail d'une force constante ne dépend-il pas du chemin ?", v:"On met la force en facteur et on applique la relation de Chasles."},
 {r:"Travail d'une force constante sur un trajet fermé ?", v:"Nul."},
 {r:"Travail du poids, axe vers le haut ?", v:"W = m·g·(z_{A} − z_{B})."},
 {r:"Et si l'axe est orienté vers le bas ?", v:"W = m·g·(z_{B} − z_{A}) : même valeur du travail."},
 {r:"Dénivellation d'un pendule entre l'angle α et la verticale ?", v:"h = ℓ·(1 − cos α)."},
 {r:"Dénivellation sur un cercle, depuis le rayon horizontal ?", v:"h = R·sin θ."},
 {r:"Un frottement de valeur constante est-il une force constante ?", v:"Non sur une courbe : sa direction change."},
 {r:"Travail d'un frottement de valeur constante ?", v:"W = −f·L, avec L la longueur du chemin."},
 {r:"Un frottement peut-il être moteur ?", v:"Oui : celui qui entraîne une caisse posée sur un camion en côte."},
 {r:"Force variable parallèle au déplacement : comment calculer W ?", v:"Par l'aire sous la courbe F(x)."},
 {r:"Mouvement rectiligne uniforme ?", v:"La somme des forces est nulle, donc la somme des travaux aussi."},
 {r:"La réciproque est-elle vraie ?", v:"Non : une somme nulle entre deux points ne prouve pas que la vitesse est constante."},
 {r:"Moment d'un couple de deux forces ?", v:"M = F·d, identique pour tous les axes parallèles."},
 {r:"Travail d'un moment constant ?", v:"W = M·Δθ, avec Δθ en radian."},
 {r:"Et si le moment varie ?", v:"On prend l'aire sous la courbe M(θ), ou la dénivellation s'il s'agit du poids."},
 {r:"Puissance instantanée en translation ?", v:"P = F·v·cos α."},
 {r:"Puissance d'un couple ?", v:"P = M·ω."},
 {r:"Que fait un réducteur sans perte ?", v:"Il diminue ω et augmente M : M_{1}·ω_{1} = M_{2}·ω_{2}."},
 {r:"Rendement ?", v:"η = {{P utile|P reçue}}, toujours inférieur à 1 en réalité."},
 {r:"Rendement de deux étages en série ?", v:"Le produit des deux rendements."}
];
ESSENTIEL['1bac/sm/travail'] = [
 "Force constante : W = F·AB·cos α = F_{x}·Δx + F_{y}·Δy. Le travail ne dépend pas du chemin et il est nul sur un trajet fermé.",
 "Poids, axe vers le haut : W = m·g·(z_{A} − z_{B}). Dénivellations utiles : L·sin α ; ℓ·(1 − cos α) ; R·sin θ.",
 "Frottement de valeur constante : W = −f·L. Force variable parallèle au déplacement : aire sous la courbe F(x).",
 "Mouvement rectiligne uniforme : somme des travaux nulle. Rotation uniforme : somme des moments nulle.",
 "Moment constant ou couple : W = M·Δθ (en radian). Le moment d'un couple, F·d, ne dépend pas de l'axe.",
 "Puissance : P_{m} = {{W|Δt}} ; P = F·v·cos α ; P = M·ω. Une transmission sans perte conserve la puissance."
];
METHODES['1bac/sm/travail'] = [
 {id:"force", titre:"Utiliser W = F·AB·cos α", quand:"On connaît trois grandeurs parmi F, AB, α et W.",
  etapes:["Tracer la force et le déplacement à partir du même point.","Repérer l'angle entre les deux vecteurs.","Écrire la relation, puis isoler l'inconnue.","Contrôler le signe : angle obtus, travail négatif."],
  exemple:"W = −300 J, AB = 4,0 m, α = 120° : F = {{−300|4,0 × (−0,50)}} = 150 N.",
  piege:"Prendre l'angle avec l'horizontale quand le déplacement est incliné.", ex:"Application 1 : Ex 2"},
 {id:"coord", titre:"Travailler avec les coordonnées", quand:"La force et les points sont donnés dans un repère, ou le déplacement est oblique.",
  etapes:["Choisir un repère orthonormé.","Écrire les coordonnées de la force et du déplacement.","Calculer W = F_{x}·Δx + F_{y}·Δy.","Pour l'angle : cos α = {{W|F·AB}}."],
  exemple:"F(30 N ; 40 N), AB(5 m ; 3 m) : W = 150 + 120 = 270 J.",
  piege:"Oublier le signe d'une coordonnée.", ex:"Application 1 : Ex 1 · Travail 1 : Ex 2, 3 · Entraînement 2 : Ex 7"},
 {id:"signe", titre:"Justifier le signe d'un travail", quand:"On demande si une force est motrice, résistante ou sans travail.",
  etapes:["Préciser le référentiel.","Chercher si le point d'application se déplace.","Comparer la direction de la force et celle du déplacement.","Conclure avec le signe de cos α."],
  exemple:"Caisse posée sur un camion en côte : le frottement du plancher est moteur.",
  piege:"Affirmer que tout frottement est résistant.", ex:"Application 2 : Ex 1 · Entraînement 2 : Ex 1"},
 {id:"poids", titre:"Calculer le travail du poids", quand:"Un solide change d'altitude, sur un chemin quelconque.",
  etapes:["Orienter l'axe vertical et l'écrire.","Repérer les altitudes du centre de gravité.","Écrire W = m·g·(z_{A} − z_{B}).","Exprimer la dénivellation avec les angles et les longueurs."],
  exemple:"Barre de longueur ℓ qui passe de la verticale à l'angle θ : W = m·g·{{ℓ|2}}·(1 − cos θ).",
  piege:"Utiliser l'extrémité de la barre au lieu de son centre de gravité.", ex:"Application 1 : Ex 3 · Travail 2 : Ex 3"},
 {id:"pente", titre:"Étudier un plan incliné", quand:"Un solide monte ou descend une pente.",
  etapes:["Faire un bilan des forces et dessiner f opposé au mouvement.","Écrire les travaux sur une longueur L, avec h = L·sin α.","Écrire que la somme est nulle si la vitesse est constante.","Projeter sur la normale au plan pour trouver R_{N}."],
  exemple:"Montée : F = m·g·sin α + f. Descente uniforme sans traction : f = m·g·sin α.",
  piege:"Garder le même sens pour f à la montée et à la descente.", ex:"Application 2 : Ex 2 · Travail 1 : Ex 4 · Entraînement 1 : Ex 2, 8 · Entraînement 2 : Ex 5"},
 {id:"courbe", titre:"Trajet curviligne", quand:"Le solide suit un arc, un relief ou une courbe quelconque.",
  etapes:["La force est-elle constante ? Alors W = F·AB, en ligne droite de A à B.","Sinon, découper le trajet en petits segments.","Écrire le petit travail, puis additionner.","Frottement de valeur constante : W = −f·L ; arc : L = R·θ."],
  exemple:"Quart de cercle, R = 0,80 m, f = 0,20 N : W = −0,20 × 0,80 × {{π|2}} ≈ −0,25 J.",
  piege:"Multiplier f par la distance AB en ligne droite.", ex:"Application 2 : Ex 3 · Travail 1 : Ex 1 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 2"},
 {id:"total", titre:"Utiliser une somme de travaux nulle", quand:"Le mouvement est rectiligne uniforme, avec un ou plusieurs solides.",
  etapes:["Choisir un système et faire son bilan.","Écrire la somme des travaux pour chaque solide.","Fil inextensible : même déplacement ; poulie idéale : même tension.","Additionner pour éliminer la tension."],
  exemple:"S₂ suspendu qui tire S₁ sur une pente : m_{2} = m_{1}·sin α + {{f|g}}.",
  piege:"Appliquer la relation quand la vitesse varie.", ex:"Application 1 : Ex 4 · Travail 1 : Ex 5, 6 · Travail 2 : Ex 4 · Entraînement 2 : Ex 3"},
 {id:"moment", titre:"Travail et puissance en rotation", quand:"Treuil, couple, engrenage, frein, barre articulée…",
  etapes:["Calculer chaque moment : force × bras de levier.","Moment constant : W = M·Δθ ; P = M·ω, en radian.","Rotation uniforme : somme des moments nulle.","Transmission : M_{1}·ω_{1} = M_{2}·ω_{2}, ou multiplier par le rendement."],
  exemple:"Tambour r = 12 cm, charge 2 500 N : M = 300 N·m ; pour 75 rad, W = 22,5 kJ.",
  piege:"Utiliser W = M·Δθ avec un moment qui dépend de θ.", ex:"Application 1 : Ex 5, 7 · Application 2 : Ex 7 · Travail 1 : Ex 7, 8, 9 · Travail 2 : Ex 1, 5, 6 · Entraînement 1 : Ex 3, 6, 9 · Entraînement 2 : Ex 8, 10"},
 {id:"puiss", titre:"Calculer et comparer des puissances", quand:"On donne une durée, une vitesse, un débit ou un rendement.",
  etapes:["Puissance moyenne : diviser le travail par la durée.","Puissance instantanée : P = F·v·cos α ou M·ω.","Débit : calculer le travail pour une seconde.","Rendement : puissance utile divisée par puissance fournie."],
  exemple:"Débit D élevé de h : P = ρ·g·h·D.",
  piege:"Prendre la moyenne des puissances au début et à la fin.", ex:"Application 1 : Ex 6 · Application 2 : Ex 5, 6 · Travail 2 : Ex 9 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 6"},
 {id:"graphe", titre:"Exploiter un graphe", quand:"On donne F(x), M(θ), W(θ), P(v) ou une droite d'ajustement.",
  etapes:["Écrire la relation théorique entre les grandeurs.","La comparer à y = a·x + b.","Pente : calculer avec deux points éloignés de la droite, avec l'unité.","F(x) ou M(θ) : l'aire est un travail."],
  exemple:"F = m·g·sin α + f : la pente donne m·g, l'ordonnée à l'origine donne f.",
  piege:"Utiliser un point de mesure qui n'est pas sur la droite.", ex:"Application 2 : Ex 4 · Travail 2 : Ex 7, 8 · Entraînement 1 : Ex 4, 5, 7 · Entraînement 2 : Ex 4, 9"}
];
AIDES['1bac/sm/travail'] = {
 'application-1': [
  ["Travail et coordonnées","Multiplie les coordonnées de même axe, puis additionne.","Utilise ensuite W = F·AB·cos α pour trouver l'angle.","coord"],
  ["Compléter le tableau","Une seule relation suffit : W = F·AB·cos α.","cos 180° = −1 et cos 120° = −0,50.","force"],
  ["Choisir le sens de l'axe","Écris les coordonnées du poids dans chaque repère.","Le travail est une grandeur physique : il ne dépend pas de l'axe choisi.","poids"],
  ["Le wagonnet tiré de côté","Seule la composante de F le long des rails travaille.","Mouvement rectiligne uniforme : la somme des travaux est nulle.","total"],
  ["Un couple, deux points","Les deux forces font tourner la vanne dans le même sens.","Mesure les distances IA et IB, puis additionne les moments.","moment"],
  ["La pompe immergée","Calcule d'abord la masse d'eau élevée.","La pompe compense au moins le travail résistant du poids.","puiss"],
  ["Le touret du bricoleur","P = M·ω, avec ω en rad·s^{−1}.","À vitesse angulaire constante, la somme des moments est nulle.","moment"]
 ],
 'application-2': [
  ["Vrai ou faux, avec justification","Cherche un contre-exemple simple pour chaque phrase.","Une force constante garde sa direction, son sens et sa valeur.","signe"],
  ["La caisse sur le toboggan","Exprime la dénivellation avec L et sin α.","Isole sin α dans l'expression littérale.","pente"],
  ["La bille dans le bol","Projette le segment OM sur la verticale.","Le travail du poids ne dépend que de la dénivellation.","courbe"],
  ["Lire W en fonction de θ","Compare W = M·θ à y = a·x.","Choisis un point facile à lire, loin de l'origine.","graphe"],
  ["Du cheval-vapeur au kilowattheure","Calcule le travail du poids pour un mètre, puis divise par la durée.","1 kWh = 3,6×10^{6} J.","puiss"],
  ["La locomotive","Convertis la vitesse en m·s^{−1}.","À vitesse constante, la force motrice compense exactement la résistance.","puiss"],
  ["La vis et le tournevis","Moment d'un couple : M = F·D.","Convertis les tours en radians avant de calculer W.","moment"]
 ],
 'travail-1': [
  ["Force constante, trajectoire quelconque","Mets la force en facteur dans la somme des produits scalaires.","Pour le poids, seule la composante verticale du déplacement compte.","courbe"],
  ["Trois points et deux forces","W = F_{x}·Δx + F_{y}·Δy pour chaque segment.","Un travail nul signifie que le produit scalaire est nul.","coord"],
  ["Le pont roulant","La charge a un mouvement rectiligne uniforme : que dire des forces ?","L'angle entre T et le déplacement se lit dans le triangle rectangle.","coord"],
  ["Une corde qui ne suit pas la pente","L'angle utile pour le travail de F est β, l'angle avec le déplacement.","Pour R_{N}, projette les forces sur la normale au plan.","pente"],
  ["Le train de marchandises","Le système « wagon 2 » n'est tiré que par T₂.","Pour chaque système, les forces horizontales se compensent.","total"],
  ["Plan incliné, fil et poulie","La tension a la même valeur des deux côtés de la poulie.","Quand S₁ descend, le frottement est dirigé vers le haut du plan.","total"],
  ["La poulie à deux gorges","Chaque fil exerce un moment sur la poulie : tension fois rayon.","Un même angle de rotation donne deux longueurs différentes : R·Δθ et r·Δθ.","moment"],
  ["La barre qui bascule","Le poids s'applique au centre G de la barre.","Vérifie si le moment garde la même valeur pendant la rotation.","moment"],
  ["Mesurer une puissance avec un ruban","Écris l'équilibre du ruban, puis le principe des actions réciproques.","Vitesse angulaire constante : couple moteur et couple de frottement se compensent.","moment"]
 ],
 'travail-2': [
  ["Travail d'un couple : la démonstration","En translation, tous les points ont le même déplacement.","Un petit arc de cercle a pour longueur r·δθ.","moment"],
  ["La cuvette demi-circulaire","La dénivellation est R·sin θ, même au-delà de B.","Le frottement reste opposé à la vitesse : additionne les petits travaux.","courbe"],
  ["Courir sur un tapis incliné","Le travail dépend du référentiel : précise-le avant de calculer.","Dans le référentiel du tapis, le coureur monte une pente à vitesse constante.","poids"],
  ["Le téléphérique","Une cabine monte et l'autre descend de la même hauteur.","Écris la somme des travaux pour l'ensemble des deux cabines.","total"],
  ["Le cric à vis","Pour un tour : Δθ = 2π et la charge monte de p.","Compare le travail utile m·g·p au travail fourni.","moment"],
  ["Le réducteur à engrenages","Le rayon d'une roue dentée est proportionnel à son nombre de dents.","Sans perte, la puissance reçue par (2) est celle fournie par (1).","moment"],
  ["Un moment qui varie avec l'angle","Hauteur × largeur : N·m × rad donne des joules.","Aire d'un trapèze : demi-somme des bases fois la hauteur.","graphe"],
  ["Une côte à puissance constante","À vitesse constante, la force motrice compense f et la composante m·g·sin α.","Compare la relation à y = a·x + b.","graphe"],
  ["Le voilier","Projette les forces sur la direction du mouvement, puis sur la perpendiculaire.","Écris f = F·cos α dans les deux situations et fais le rapport.","puiss"]
 ],
 'entrainement-1': [
  ["Le frottement et le relief","Dessine le petit triangle rectangle de côtés δx et δs.","Additionne les petites avancées horizontales : leur somme est d.","courbe"],
  ["Descendre seul, remonter tiré","Descente uniforme : deux travaux seulement se compensent.","À la montée, le frottement change de sens.","pente"],
  ["Le palan différentiel","Le point de contact d'un brin se déplace de 2π × rayon par tour.","La charge est portée par deux brins.","moment"],
  ["La corde pesante","La corde déjà enroulée ne tire plus sur le treuil.","Aire d'un trapèze : demi-somme des bases fois la hauteur.","graphe"],
  ["La résistance de l'air","Divise la puissance par la vitesse.","Compare {{P|v}} à y = b·x + a avec x = v².","graphe"],
  ["Le pont-levis","Bras de levier du poids : distance horizontale entre O et G.","ω constante : la somme des moments est nulle.","moment"],
  ["Un moteur à quatre temps","Travail sur un palier : moment fois π.","Un cycle correspond à 4π rad.","graphe"],
  ["Rouler un tonneau avec une corde","La longueur totale de la corde ne change pas.","Le tonneau s'élève de x·sin α quand la main avance de 2x.","pente"],
  ["Le treuil à engrenage","Compare les angles de rotation de la manivelle et du tambour.","Le rendement est le quotient du travail utile par le travail fourni.","moment"],
  ["Synthèse : le train à crémaillère","Fais le bilan des forces parallèles à la voie, à la montée puis à la descente.","Énergie électrique = travail utile divisé par le rendement.","puiss"]
 ],
 'entrainement-2': [
  ["Qui travaille, et pour quel référentiel ?","Cherche d'abord si le point d'application de la force se déplace.","Précise le référentiel, puis compare la force et le déplacement.","signe"],
  ["Force constante ou force tangente ?","Utilise les coordonnées de M : R·cos θ et R·sin θ.","Pour T, découpe l'arc en petits morceaux de longueur R·δθ.","courbe"],
  ["Deux pentes, deux solides","Le fil impose la même longueur L aux deux solides.","Sur chaque plan, R_{N} = m·g·cos de l'angle.","total"],
  ["Exploiter une série de mesures","Compare F = m·g·sin α + f à y = a·x + b.","Utilise deux points éloignés de la droite, pas les mesures.","graphe"],
  ["Route directe ou route en lacets ?","Le travail du poids est le même sur les deux routes.","À la descente, le poids est moteur : les freins et f le compensent.","pente"],
  ["La roue à aubes","P = F·u, avec F = k(v − u).","Un carré est toujours positif ou nul : quand la puissance est-elle la plus grande ?","puiss"],
  ["Deux remorqueurs","Le cargo garde sa direction : les composantes perpendiculaires se compensent.","Seule la composante parallèle au mouvement travaille.","coord"],
  ["Le levier","Travail d'un moment : M·δθ, avec M = force × bras de levier.","Dans la question 4, compare le côté de G et celui de B par rapport à O.","moment"],
  ["Le malaxeur","À vitesse constante, le couple moteur compense le couple résistant.","Travail = moment × angle ; ici le moment dépend de ω.","graphe"],
  ["Synthèse : le moulin à huile d'olive","Décompose F suivant la tangente et le rayon.","Une réduction de vitesse sans perte conserve la puissance.","moment"]
 ]
};
SIMS['1bac/sm/travail'] = 'trav';

/* ===== 1ère Bac SE – Physique – Rotation d'un solide autour d'un axe fixe ===== */
FLASH['1bac/se/rotation'] = [
 {r:"Qu'est-ce qu'un solide indéformable ?", v:"Un solide dont la distance entre deux points quelconques ne change pas pendant le mouvement."},
 {r:"Que font les points de l'axe pendant une rotation ?", v:"Ils restent immobiles : v = 0."},
 {r:"Que décrit un point situé hors de l'axe ?", v:"Un cercle centré sur l'axe, dans un plan perpendiculaire à l'axe."},
 {r:"Comment reconnaître une translation ?", v:"Tout segment du solide garde la même direction ; tous les points ont le même vecteur vitesse."},
 {r:"Une translation peut-elle avoir une trajectoire circulaire ?", v:"Oui : la nacelle d'une grande roue est en translation circulaire."},
 {r:"Abscisse angulaire et abscisse curviligne ?", v:"θ est un angle orienté (rad) ; s est la mesure de l'arc (m)."},
 {r:"Relation entre s et θ ?", v:"s = r·θ, avec θ en radian."},
 {r:"Convertir des degrés en radians ?", v:"Multiplier par {{π|180}} ; 180° = π rad."},
 {r:"Vitesse angulaire moyenne ?", v:"ω_{m} = {{θ_{2} − θ_{1}|t_{2} − t_{1}}}, en rad·s^{−1}."},
 {r:"Vitesse angulaire sur un enregistrement ?", v:"ω_{i} ≈ {{θ_{i+1} − θ_{i−1}|2τ}}, τ étant la durée entre deux positions."},
 {r:"Relation entre v et ω ?", v:"v = r·ω, avec r en m et ω en rad·s^{−1}."},
 {r:"Comparer les vitesses de deux points d'un même solide ?", v:"{{v_{A}|v_{B}}} = {{r_{A}|r_{B}}} : la même ω se simplifie."},
 {r:"Direction du vecteur vitesse ?", v:"Tangente au cercle, donc perpendiculaire au rayon, dans le sens du mouvement."},
 {r:"Définition d'une rotation uniforme ?", v:"La vitesse angulaire ω est constante."},
 {r:"Équation horaire d'une rotation uniforme ?", v:"θ(t) = ω·t + θ_{0}."},
 {r:"Que lit-on sur le graphe θ(t) d'une rotation uniforme ?", v:"La pente donne ω ; l'ordonnée à l'origine donne θ_{0}."},
 {r:"Période T ?", v:"Durée d'un tour : T = {{2π|ω}}, en seconde."},
 {r:"Fréquence f ?", v:"Nombre de tours par seconde : f = {{1|T}} = {{ω|2π}}, en Hz."},
 {r:"Convertir des tr·min^{−1} en rad·s^{−1} ?", v:"Multiplier par {{π|30}}."},
 {r:"Courroie ou chaîne sans glissement ?", v:"Même vitesse au bord : R₁·ω₁ = R₂·ω₂, même sens de rotation."},
 {r:"Engrenage ?", v:"Z₁·ω₁ = Z₂·ω₂, sens de rotation contraires."},
 {r:"Roue qui roule sans glisser ?", v:"V = R·ω ; elle avance de 2π·R à chaque tour."}
];
ESSENTIEL['1bac/se/rotation'] = [
 "Rotation autour d'un axe fixe : les points de l'axe sont immobiles, les autres décrivent des cercles centrés sur l'axe.",
 "Repérage : s = r·θ, avec θ en radian (180° = π rad).",
 "ω est la même pour tous les points du solide ; v = r·ω dépend de la distance à l'axe, et le vecteur vitesse est tangent au cercle.",
 "Rotation uniforme : ω constante et θ(t) = ω·t + θ_{0}, une droite de pente ω.",
 "T = {{2π|ω}} ; f = {{1|T}} ; 1 tr·min^{−1} = {{π|30}} rad·s^{−1} ; nombre de tours = f·Δt.",
 "Courroie ou chaîne : R₁·ω₁ = R₂·ω₂ ; engrenage : Z₁·ω₁ = Z₂·ω₂ ; roulement sans glissement : V = R·ω."
];
METHODES['1bac/se/rotation'] = [
 {id:"def", titre:"Reconnaître une rotation", quand:"On décrit le mouvement d'un solide et on demande sa nature.",
  etapes:["Chercher s'il existe un axe dont les points sont immobiles.","Suivre un segment du solide : garde-t-il la même direction ?","Oui : translation (rectiligne, curviligne ou circulaire). Non : rotation."],
  exemple:"La cabine d'ascenseur garde sa direction : translation. La porte tourne autour des gonds : rotation.",
  piege:"Une trajectoire circulaire ne suffit pas : la nacelle d'une grande roue est en translation.", ex:"Application 1 : Ex 1"},
 {id:"conv", titre:"Convertir angles et vitesses de rotation", quand:"On donne des degrés, des tours, des tr·min^{−1} ou des Hz.",
  etapes:["Degrés → radians : multiplier par {{π|180}}.","Tours → radians : multiplier par 2π.","tr·min^{−1} → rad·s^{−1} : multiplier par {{π|30}}.","ω = 2π·f et T = {{1|f}}."],
  exemple:"900 tr·min^{−1} : f = 15 Hz, ω = 30π ≈ 94,2 rad·s^{−1}, T ≈ 0,067 s.",
  piege:"Utiliser directement des tr·min^{−1} dans v = r·ω.", ex:"Application 1 : Ex 3, 5 · Application 2 : Ex 1, 2 · Travail 1 : Ex 4 · Travail 2 : Ex 7"},
 {id:"vit", titre:"Calculer un arc ou une vitesse linéaire", quand:"On étudie un point à la distance r de l'axe.",
  etapes:["Convertir r en mètre et ω en rad·s^{−1}.","Arc : s = r·θ. Vitesse : v = r·ω.","Deux points du même solide : écrire le rapport des vitesses, ω se simplifie.","Vecteur vitesse : perpendiculaire au rayon, dans le sens du mouvement."],
  exemple:"r = 20 cm et ω = 15 rad·s^{−1} : v = 0,20 × 15 = 3,0 m·s^{−1}.",
  piege:"Prendre le diamètre au lieu du rayon.", ex:"Application 1 : Ex 2, 4 · Application 2 : Ex 4, 5 · Travail 1 : Ex 3, 10 · Travail 2 : Ex 1, 2 · Entraînement 1 : Ex 1, 5, 9 · Entraînement 2 : Ex 5"},
 {id:"horaire", titre:"Écrire ou utiliser une équation horaire", quand:"La rotation est uniforme et on cherche une position ou une date.",
  etapes:["Écrire θ(t) = ω·t + θ_{0}.","Trouver ω (signe selon le sens) et θ_{0} (position à t = 0).","Pour une date, résoudre θ(t) = valeur donnée.","Pour une rencontre, égaler les deux équations horaires."],
  exemple:"θ(t) = 2,0·t + 1,0 : θ = 7,0 rad à t = 3,0 s.",
  piege:"Oublier θ_{0}, ou prendre ω positive pour un solide qui tourne dans le sens négatif.", ex:"Application 1 : Ex 6 · Application 2 : Ex 7 · Travail 2 : Ex 5 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 4"},
 {id:"tours", titre:"Compter des tours et des passages", quand:"On cherche une période, un nombre de tours ou la durée entre deux passages.",
  etapes:["Durée d'un tour : T = {{2π|ω}}.","Nombre de tours : N = {{Δθ|2π}} = {{Δt|T}}.","Une fraction de tour correspond à la même fraction de période.","Deux mobiles sont de nouveau alignés quand l'un a tourné de 2π de plus que l'autre."],
  exemple:"Un phare de période 10 s éclaire un bateau 6 fois par minute.",
  piege:"Croire que deux angles différents repèrent toujours deux positions différentes : 2π rad ramène au même point.", ex:"Application 2 : Ex 3 · Travail 2 : Ex 6, 10 · Entraînement 1 : Ex 8, 11 · Entraînement 2 : Ex 3, 9"},
 {id:"transm", titre:"Étudier une transmission", quand:"Une rotation passe d'une roue à une autre.",
  etapes:["Même axe : même ω.","Courroie ou chaîne : R₁·ω₁ = R₂·ω₂, même sens.","Engrenage : Z₁·ω₁ = Z₂·ω₂, sens contraires.","On peut remplacer ω par N en tr·min^{−1} des deux côtés de l'égalité."],
  exemple:"R₁ = 4 cm, R₂ = 12 cm, N₁ = 300 tr·min^{−1} : N₂ = 100 tr·min^{−1}.",
  piege:"Inverser le rapport : la petite roue tourne toujours le plus vite.", ex:"Travail 1 : Ex 2, 6, 8 · Travail 2 : Ex 8 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 7, 12"},
 {id:"roule", titre:"Roue qui roule, corde qui s'enroule", quand:"Une rotation fait avancer un objet sans glissement.",
  etapes:["Vitesse d'avancement : V = R·ω.","Distance ou longueur enroulée : L = R·θ, soit 2π·R par tour.","Nombre de tours : N = {{L|2π·R}}.","Vérifier l'hypothèse « sans glissement »."],
  exemple:"R = 0,40 m et V = 10 m·s^{−1} : ω = 25 rad·s^{−1}.",
  piege:"Oublier de convertir les km·h^{−1} en m·s^{−1} (diviser par 3,6).", ex:"Application 2 : Ex 6 · Travail 1 : Ex 7 · Travail 2 : Ex 3, 4 · Entraînement 1 : Ex 6, 10, 12 · Entraînement 2 : Ex 1, 2, 6, 10"},
 {id:"graphe", titre:"Exploiter un graphe ou un enregistrement", quand:"On donne θ(t), v(r) ou des positions successives.",
  etapes:["Lire les grandeurs et les unités des axes.","θ(t) : la pente est ω, l'ordonnée à l'origine est θ_{0}.","v(r) : la pente est ω, avec r en mètre.","Enregistrement : des angles égaux pendant des durées égales montrent une rotation uniforme."],
  exemple:"θ passe de 1,0 à 7,0 rad en 10 s : ω = {{7,0 − 1,0|10}} = 0,60 rad·s^{−1}.",
  piege:"Calculer {{θ|t}} avec un seul point quand la droite ne passe pas par l'origine.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 1, 5, 9 · Travail 2 : Ex 9 · Entraînement 1 : Ex 4, 7 · Entraînement 2 : Ex 8, 11"}
];
AIDES['1bac/se/rotation'] = {
 'application-1': [
  ["Rotation ou translation ?","Rotation : les points de l'axe sont immobiles, les autres décrivent des cercles centrés sur l'axe.","Translation : un segment du solide garde toujours la même direction, même si la trajectoire est un cercle.","def"],
  ["Vrai ou faux","ω est commune à tout le solide ; v = r·ω dépend du point choisi.","Pour la dernière affirmation, écris ω en fonction de T.","vit"],
  ["Convertir des angles","180° = π rad et 1 tour = 2π rad = 360° : fais une règle de trois.","s = r·θ avec r = 0,20 m et θ en radian.","conv"],
  ["Le portail","Un quart de tour vaut {{π|2}} rad ; s = r·θ.","v s'obtient par {{s|Δt}} ou par r·ω ; au milieu, r est divisé par 2.","vit"],
  ["La perceuse","1 800 tours en 60 s, chaque tour vaut 2π rad.","Attention : 8,0 mm est le diamètre ; le nombre de tours est f·Δt.","conv"],
  ["Lire une équation horaire","Compare avec θ(t) = ω·t + θ_{0}.","s(t) = r·θ(t) : multiplie toute l'expression par r = 0,60 m.","horaire"],
  ["Le plateau du four","θ_{0} se lit à t = 0 ; ω est la pente de la droite.","Prends les deux extrémités de la droite pour calculer la pente.","graphe"]
 ],
 'application-2': [
  ["Choisir la bonne réponse","60 tr·min^{−1} signifie 60 tours en 60 s.","Pour l'arc : calcule d'abord l'angle Δθ, puis s = r·Δθ.","conv"],
  ["Compléter le tableau","f en Hz est le nombre de tours par seconde : divise les tr·min^{−1} par 60.","ω = 2π·f et T = {{1|f}} pour chaque ligne.","conv"],
  ["La grande roue","T = 10 min = 600 s.","Du plus bas au plus haut, la roue tourne d'un demi-tour : π rad.","tours"],
  ["Représenter des vecteurs vitesse","v = r·ω avec r en mètre.","Le vecteur vitesse est perpendiculaire au rayon, dans le sens de rotation ; longueur = {{v|0,80}} en cm.","vit"],
  ["Le disque dur","Calcule d'abord la fréquence en Hz, puis T = {{1|f}}.","Isole r dans v = r·ω.","vit"],
  ["Remonter un seau","À chaque tour, la corde enroulée a la longueur du cercle : 2π·r.","Le seau avance comme un point du bord du tambour : v = r·ω.","roule"],
  ["Le phare","ω = {{2π|T}} et θ(t) = ω·t + θ_{0}.","Résous θ(t) = π : tu peux simplifier par π.","horaire"]
 ],
 'travail-1': [
  ["Exploiter un enregistrement","Mêmes angles pendant mêmes durées : que peut-on dire de ω ?","ω = {{Δθ|τ}} avec Δθ en radian et τ en seconde ; un tour vaut 360°.","graphe"],
  ["Les vitesses du VTT","Z₁·ω₁ = Z₂·ω₂ : le pignon qui a deux fois moins de dents tourne deux fois plus vite.","Roulement sans glissement : V = R·ω₂ et un tour de roue fait avancer de 2π·R.","transm"],
  ["Tanger et Dakhla","ω = {{2π|T}} est la même pour les deux villes.","Repère le triangle rectangle : cos λ = {{r|R_{T}}} ; puis v = r·ω, avec r en mètre.","vit"],
  ["La centrifugeuse","Même ω pour tout le tube, donc {{v_{f}|v_{h}}} = {{r_{f}|r_{h}}}.","Pour revenir aux tr·min^{−1}, multiplie ω par {{30|π}}.","conv"],
  ["Vitesse en fonction du rayon","Compare l'équation de la droite avec v = ω·r.","Convertis les cm en m avant de calculer la pente.","graphe"],
  ["La machine à coudre à pédale","Courroie sans glissement : même vitesse linéaire aux bords des deux roues.","R₁·N₁ = R₂·N₂ ; ensuite compte les points nécessaires pour 1,5 m.","transm"],
  ["Tirer de l'eau avec une manivelle","Manivelle et tambour sont solidaires : même ω, vitesses différentes.","Le seau avance à la vitesse r·ω ; {{v₁|v₂}} = {{L|r}}.","roule"],
  ["Le moulin à eau","Nombre de dents qui passent en une minute : Z·N, le même pour deux roues en contact.","Deux roues en contact tournent en sens contraires : compte les contacts.","transm"],
  ["La barrière de parking","Chaque segment de droite correspond à une vitesse angulaire constante : sa pente.","Pour la distance, additionne l'arc de la montée et celui de la descente.","graphe"],
  ["Deux points, une seule mesure","Écris v_{A} = OA·ω et v_{B} = OB·ω, puis soustrais.","OA − OB = AB = 0,090 m.","vit"]
 ],
 'travail-2': [
  ["Retrouver les relations du cours","Écris s₁ = r·θ₁ et s₂ = r·θ₂, puis soustrais.","Divise Δs = r·Δθ par la durée Δt.","vit"],
  ["La scie circulaire","Rayon = 12,5 cm ; la vitesse limite donne ω_{max} = {{v_{max}|r}}.","En une seconde, la lame fait f tours et présente 40 dents à chaque tour.","vit"],
  ["Les roues d'une voiture","Roulement sans glissement : V = R·ω et chaque tour fait avancer de 2π·R.","Le compteur connaît seulement le nombre de tours N : d affichée = N·2π·0,30.","roule"],
  ["L'enrouleur de tuyau","Le tuyau se déroule à la vitesse d'un point du bord : v = r·ω.","Le repère tourne du même angle Δθ, mais sur un cercle de rayon 40 cm.","roule"],
  ["Deux disques, deux équations","Ne confonds pas ω et v : v = r·ω dépend aussi du rayon.","Pose θ₁(t) = θ₂(t) ; nombre de tours = {{Δθ|2π}}.","horaire"],
  ["Le radar d'un aéroport","L'avion apparaît une fois par tour : la durée est la période.","La durée d'éclairement est proportionnelle à l'angle : {{1,5|360}} d'un tour.","tours"],
  ["Les rotors d'un hélicoptère","Convertis les deux vitesses de rotation en rad·s^{−1}, puis v = R·ω.","Vitesse limite : ω_{max} = {{340|R₁}}, à reconvertir en tr·min^{−1}.","conv"],
  ["La boîte de vitesses","Écris Z·N pour les trois roues : le produit est le même.","Le rayon est proportionnel au nombre de dents.","transm"],
  ["Comparer deux ventilateurs","La pente d'une droite θ(t) est la vitesse angulaire.","Intersection : résous 40·t = 20·t + 5.","graphe"],
  ["La noria","1,5 min = 90 s ; 24 godets se partagent 360°.","Volume par heure = volume par tour × nombre de tours par heure.","tours"]
 ],
 'entrainement-1': [
  ["Raisonnement littéral","v_{A} = R·ω et v_{B} = {{R·ω|3}} : même ω pour les deux points.","Pour C, écris r_{C}·ω = {{v_{A} + v_{B}|2}} et simplifie par ω.","vit"],
  ["Choisir une courroie pour une pompe","Les bords des deux poulies ont la vitesse de la courroie.","Calcule N₂ pour chaque rayon disponible, puis compare à l'intervalle permis.","transm"],
  ["Deux trains sur une voie circulaire","À t = 0 : θ_{A} = 0 et θ_{B} = π ; écris θ(t) = ω·t + θ_{0} pour chacun.","Première rencontre : θ_{A}(t) = θ_{B}(t) ; en sens contraire, ω_{B} est négative.","horaire"],
  ["Un enregistrement incomplet","Compare les différences entre deux positions successives.","Δθ = {{Δs_{A}|r_{A}}} est le même pour B.","graphe"],
  ["La lecture d'un CD","v est imposée et r varie : que devient ω = {{v|r}} ?","Nombre de tours = largeur de la zone lue ÷ écart entre deux spires, dans la même unité.","vit"],
  ["L'ascenseur et son contrepoids","Le câble avance comme un point du bord de la poulie : v = r·ω.","Croisement : h_{cabine}(t) = 24 − 1,5·t.","roule"],
  ["Le démarrage d'un ventilateur","Seule une portion de droite correspond à une vitesse angulaire constante.","Équation de la droite : θ = 20·t + b ; trouve b avec le point (4 s ; 40 rad).","graphe"],
  ["Satellites et antenne","Paraître immobile au-dessus d'un point : même angle pendant la même durée.","Entre deux passages, la Station tourne de 2π de plus que l'antenne.","tours"],
  ["La grue de chantier","La charge décrit un cercle de rayon d : v = d·ω.","Vitesse limite : d_{max} = {{2,0|ω}}, ou ω_{max} = {{2,0|d}}.","vit"],
  ["Le papier qui passe d'une bobine à l'autre","Le papier a la vitesse du bord des bobines : ω = {{v|r}}.","Écris la surface de papier sur chaque bobine : π·(r² − r₀²), puis la somme.","roule"],
  ["La porte tournante","De l'entrée à la sortie opposée, la porte tourne de π rad.","Personnes par minute = tours par minute × 4 compartiments × 3.","tours"],
  ["Synthèse : le téléphérique","Le câble a la vitesse du bord de la poulie ; une cabine part tous les d = 80 m de câble.","En sens contraires, les vitesses s'ajoutent ; le câble entoure un demi-cercle sur chaque poulie.","roule"]
 ],
 'entrainement-2': [
  ["Une voiture dans un rond-point","Toute la voiture tourne autour de O avec la même Ω ; les roues sont à r − {{e|2}} et r + {{e|2}}.","Pour chaque roue : ω = {{v|R}}, avec la vitesse de son centre.","roule"],
  ["Le capteur de vitesse d'une roue","48 dents comptées correspondent à un tour de roue.","f = {{F|Z}}, puis V = 2π·R·f.","roule"],
  ["Mesurer la vitesse d'une bille","Pendant le trajet Δt = {{d|v}}, les disques tournent de α = ω·Δt.","Avec un tour de plus, l'angle réel est 360° + 40° = 400°.","tours"],
  ["La hauteur d'une nacelle","Projette le rayon sur la verticale : distance R·cos θ entre le centre et la nacelle.","h = 32 m donne cos θ = −0,50 ; la roue est symétrique par rapport à la verticale.","horaire"],
  ["Une fente devant un capteur","Pendant la durée δ, la fente avance de sa propre largeur e.","Compare la durée d'un passage (arc e) à la durée d'un tour (arc 2π·r).","vit"],
  ["Les roues du tracteur","Roulement sans glissement : V = R₁·ω₁ = R₂·ω₂.","Chaque trait touche le sol après un nombre entier de tours ; les distances sont égales.","roule"],
  ["Le mécanisme d'une horloge","Chaque étage divise la vitesse par le rapport des nombres de dents ; les rapports se multiplient.","À 3 h, l'écart est de 90° ; il diminue de 6° − 0,5° par minute.","transm"],
  ["Les deux vitesses d'une polisseuse","La pente de v(r) est ω ; convertis les cm en m.","Trace les horizontales v = 3,0 et v = 5,0 et lis les valeurs de r, sans dépasser 20 cm.","graphe"],
  ["Deux repères qui se rejoignent","Alignés : les abscisses angulaires diffèrent de 2π·k, avec k entier.","Premier alignement : θ₁ − θ₂ = 2π ; en sens contraire, les vitesses angulaires s'ajoutent.","tours"],
  ["Le tapis de course","La bande a la vitesse du bord des rouleaux : V = r·ω.","Rouleaux usés : même ω, mais r plus petit.","roule"],
  ["Une mesure suspecte","Rotation uniforme : θ augmente de la même valeur pendant des durées égales.","Calcule ω avec les points extrêmes, puis résous 3,20·t + 0,40 = 2π.","graphe"],
  ["Synthèse : l'imprimante","En une minute, le papier avance de 20 × (longueur d'une feuille + espace).","À vitesse du moteur constante, la vitesse du papier est proportionnelle à r et au nombre de dents du pignon.","transm"]
 ]
};
SIMS['1bac/se/rotation'] = 'rot';

/* ===== 1ère Bac SE – Physique – Travail et puissance d'une force ===== */
FLASH['1bac/se/travail'] = [
 {r:"Quand une force travaille-t-elle ?", v:"Quand son point d'application se déplace et qu'elle n'est pas perpendiculaire au déplacement."},
 {r:"Qu'est-ce qu'une force constante ?", v:"Sa direction, son sens et sa valeur ne changent pas."},
 {r:"Travail d'une force constante ?", v:"W = F·AB·cos α, en joule, avec α l'angle entre la force et le déplacement."},
 {r:"Travail moteur ?", v:"W > 0 : l'angle est aigu, la force favorise le mouvement."},
 {r:"Travail résistant ?", v:"W < 0 : l'angle est obtus, la force s'oppose au mouvement."},
 {r:"Pourquoi la réaction normale ne travaille-t-elle pas ?", v:"Elle est perpendiculaire au support, donc au déplacement : cos 90° = 0."},
 {r:"Travail du poids ?", v:"W = m·g·(z_{A} − z_{B}), avec l'axe vertical dirigé vers le haut."},
 {r:"De quoi dépend le travail du poids ?", v:"Du poids et des altitudes de départ et d'arrivée, pas du chemin."},
 {r:"Travail du poids sur un trajet fermé ?", v:"Nul : départ et arrivée ont la même altitude."},
 {r:"Travail d'un frottement de valeur constante f ?", v:"W = −f·L, où L est la longueur du chemin parcouru."},
 {r:"Somme des travaux si la vitesse est constante en ligne droite ?", v:"Nulle : les forces se compensent."},
 {r:"Dénivellation sur un plan incliné ?", v:"h = L·sin α."},
 {r:"Tirer une caisse sur une rampe à vitesse constante ?", v:"F·L = m·g·h + f·L."},
 {r:"Moment d'une force ?", v:"M = F·d, en N·m ; d est la distance entre l'axe et la droite d'action."},
 {r:"Qu'est-ce qu'un couple de deux forces ?", v:"Deux forces parallèles, de sens contraires et de même valeur, sur deux droites différentes."},
 {r:"Moment d'un couple ?", v:"M = F·d, où d est la distance entre les deux droites d'action."},
 {r:"Travail d'un moment constant ?", v:"W = M·Δθ, avec Δθ en radian."},
 {r:"Angle pour N tours ?", v:"Δθ = 2π·N."},
 {r:"Puissance moyenne ?", v:"P_{m} = {{W|Δt}}, en watt ; 1 W = 1 J par seconde."},
 {r:"Puissance d'une force en translation ?", v:"P = F·v·cos α, avec v en m·s^{−1}."},
 {r:"Puissance d'un couple ?", v:"P = M·ω, avec ω en rad·s^{−1}."},
 {r:"Combien de joules dans 1 kWh ?", v:"3,6×10^{6} J."}
];
ESSENTIEL['1bac/se/travail'] = [
 "Force constante, translation : W = F·AB·cos α, en joule. W > 0 : moteur ; W < 0 : résistant ; W = 0 si la force est perpendiculaire au déplacement.",
 "Travail du poids : W = m·g·(z_{A} − z_{B}). Il ne dépend pas du chemin suivi.",
 "Frottement de valeur constante : W = −f·L, avec L la longueur du chemin.",
 "Mouvement rectiligne uniforme : la somme des travaux des forces est nulle.",
 "Rotation, moment constant : W = M·Δθ, avec Δθ en radian. Moment d'une force ou d'un couple : M = F·d.",
 "Puissance : P_{m} = {{W|Δt}} ; translation : P = F·v·cos α ; rotation : P = M·ω."
];
METHODES['1bac/se/travail'] = [
 {id:"force", titre:"Calculer le travail d'une force constante", quand:"On connaît la force, le déplacement et leur angle.",
  etapes:["Tracer la force et le déplacement à partir du même point.","Repérer l'angle α entre les deux.","Écrire W = F·AB·cos α, avec AB en mètre.","Isoler F, AB ou cos α si l'un d'eux est inconnu."],
  exemple:"F = 40 N, AB = 5,0 m, α = 60° : W = 40 × 5,0 × 0,50 = 100 J.",
  piege:"Prendre l'angle avec la verticale au lieu de l'angle avec le déplacement.", ex:"Application 1 : Ex 2 · Application 2 : Ex 1 · Travail 1 : Ex 3 · Travail 2 : Ex 1"},
 {id:"signe", titre:"Prévoir le signe d'un travail", quand:"On demande si une force est motrice ou résistante.",
  etapes:["Comparer le sens de la force et celui du mouvement.","Angle aigu : W > 0, moteur.","Angle droit : W = 0.","Angle obtus : W < 0, résistant."],
  exemple:"Un parachutiste descend : le poids est moteur, la force de l'air est résistante.",
  piege:"Croire que le travail du poids est toujours positif : il est négatif en montée.", ex:"Application 1 : Ex 1 · Travail 1 : Ex 10 · Entraînement 2 : Ex 5"},
 {id:"poids", titre:"Calculer le travail du poids", quand:"Un objet monte, descend ou suit un chemin quelconque.",
  etapes:["Choisir un axe vertical dirigé vers le haut.","Repérer l'altitude de départ z_{A} et celle d'arrivée z_{B}.","Écrire W = m·g·(z_{A} − z_{B}), avec m en kg.","Contrôler le signe : positif en descente, négatif en montée."],
  exemple:"m = 2,0 kg, de 5,0 m à 1,0 m : W = 20 × 4,0 = +80 J.",
  piege:"Utiliser la longueur du chemin au lieu de la dénivellation.", ex:"Application 1 : Ex 4 · Application 2 : Ex 4 · Travail 1 : Ex 1, 6 · Travail 2 : Ex 2, 3 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 1"},
 {id:"total", titre:"Trouver une force avec la somme des travaux", quand:"Le mouvement est rectiligne et uniforme et une force est inconnue.",
  etapes:["Faire le bilan des forces.","Écrire que la somme des travaux est nulle.","Remplacer chaque travail par son expression, avec son signe.","Isoler la force inconnue."],
  exemple:"Sol horizontal, F parallèle au mouvement : F·d − f·d = 0, donc F = f.",
  piege:"Appliquer cette relation quand la vitesse varie.", ex:"Application 1 : Ex 3 · Travail 1 : Ex 4 · Travail 2 : Ex 8 · Entraînement 1 : Ex 2, 7 · Entraînement 2 : Ex 2"},
 {id:"pente", titre:"Étudier un plan incliné", quand:"Un solide monte ou descend une pente.",
  etapes:["Calculer la dénivellation : h = L·sin α. Pente de 6 % : h = 0,06·L.","Poids : W = −m·g·h en montée, +m·g·h en descente.","Frottements : W = −f·L ; réaction normale : 0.","Vitesse constante : la somme est nulle."],
  exemple:"Montée, m = 50 kg, L = 4,0 m, h = 1,0 m, f = 75 N : F = {{500 + 300|4,0}} = 200 N.",
  piege:"Confondre la longueur L et la hauteur h.", ex:"Application 2 : Ex 3 · Travail 1 : Ex 2, 8 · Travail 2 : Ex 9 · Entraînement 1 : Ex 1, 4 · Entraînement 2 : Ex 3, 10"},
 {id:"moment", titre:"Travail et puissance en rotation", quand:"Clé, treuil, volant, moteur, meule…",
  etapes:["Moment : M = F·d, avec d en mètre.","Angle en radian : Δθ = 2π·N pour N tours.","Travail : W = M·Δθ.","Puissance : P = M·ω, avec ω = {{2π·N|60}} si N est en tr·min^{−1}."],
  exemple:"M = 10 N·m à 300 tr·min^{−1} : ω = 10π rad·s^{−1}, P ≈ 314 W.",
  piege:"Laisser l'angle en tours ou la vitesse en tr·min^{−1}.", ex:"Application 1 : Ex 6, 7 · Application 2 : Ex 6 · Travail 1 : Ex 7, 9 · Travail 2 : Ex 5, 7 · Entraînement 1 : Ex 5, 9, 12 · Entraînement 2 : Ex 4, 7, 9, 12"},
 {id:"puiss", titre:"Calculer une puissance", quand:"On donne une durée ou une vitesse.",
  etapes:["Durée connue : P_{m} = {{W|Δt}}, avec Δt en seconde.","Vitesse connue : P = F·v·cos α.","Convertir : 1 kW = 1 000 W ; km·h^{−1} divisé par 3,6.","Énergie : W = P·Δt ; 1 kWh = 3,6×10^{6} J."],
  exemple:"Charge de 500 kg élevée à 0,40 m·s^{−1} : P = 5 000 × 0,40 = 2,0 kW.",
  piege:"Mélanger kW et seconde, ou km·h^{−1} et newton.", ex:"Application 1 : Ex 5 · Application 2 : Ex 2, 5 · Travail 2 : Ex 4 · Entraînement 1 : Ex 3, 10 · Entraînement 2 : Ex 8, 11"},
 {id:"graphe", titre:"Exploiter un graphe", quand:"On donne W(d), W(t), P(v), F(x) ou P(t).",
  etapes:["Lire les grandeurs et leurs unités.","W(d) : la pente est la force ; P(v) : la pente est la force motrice.","W(t) : la pente est la puissance.","F(x) ou P(t) par paliers : l'aire des rectangles est un travail."],
  exemple:"W passe de 0 à 500 J en 10 m : F = {{500|10}} = 50 N.",
  piege:"Oublier de convertir les kW ou les kJ de l'axe vertical.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 5 · Travail 2 : Ex 6, 10 · Entraînement 1 : Ex 6, 11 · Entraînement 2 : Ex 6"}
];
AIDES['1bac/se/travail'] = {
 'application-1': [
  ["Moteur, résistant ou nul ?","W = F × AB × cos α : seul le cosinus change d'une colonne à l'autre.","Le signe de W est celui de cos α : positif pour un angle aigu, négatif pour un angle obtus.","signe"],
  ["Vrai ou faux","Pense à cos 90° et au signe de z_{A} − z_{B}.","Un couple n'entraîne pas de translation, mais il fait tourner le solide.","force"],
  ["La valise à roulettes","Le poids et la réaction normale sont verticaux, le déplacement est horizontal.","Vitesse constante en ligne droite : les forces se compensent, donc la somme de leurs travaux est nulle.","total"],
  ["Le sac de ciment","Utilise W = mg(z_{A} − z_{B}), avec A le départ et B l'arrivée.","Le chemin suivi n'intervient pas dans la formule.","poids"],
  ["La grue du chantier","Vitesse constante : la tension compense le poids.","Deux chemins pour la puissance : {{W|Δt}} ou T·v.","puiss"],
  ["Serrer un écrou","Moment d'une force perpendiculaire au bras : F·d, avec d en mètre.","Un quart de tour vaut {{π|2}} rad.","moment"],
  ["La perceuse","Convertis d'abord les tr·min^{−1} en rad·s^{−1} : multiplie par {{π|30}}.","P = M·ω, puis W = P·Δt.","moment"]
 ],
 'application-2': [
  ["Trouver la grandeur manquante","Écris W = F·d·cos α et isole l'inconnue.","Un travail nul avec F ≠ 0 et d ≠ 0 impose cos α = 0.","force"],
  ["Convertir et comparer","1 W = 1 J par seconde ; 1 min = 60 s.","W = P·Δt, donc Δt = {{W|P}} avec des unités cohérentes.","puiss"],
  ["Glisser sans frottement","Dans le triangle rectangle : sin α = {{h|AB}}.","La caisse descend : le travail du poids est positif.","pente"],
  ["Trois chemins","Le travail du poids ne dépend pas du chemin.","Au retour, départ et arrivée sont échangés : le signe change.","poids"],
  ["Le moteur d'une voiture","Divise par 3,6 pour passer en m·s^{−1}.","P = F·v lorsque la force est dans le sens du mouvement.","puiss"],
  ["Pousser une porte","M = F·d ; W = M·Δθ avec Δθ en radian.","Si d est divisée par 2, F doit être multipliée par 2.","moment"],
  ["Lire un graphe","Le signe du travail indique le rôle de la force.","Pour une force parallèle au mouvement, W = ±F·d : la pente vaut ±F.","graphe"]
 ],
 'travail-1': [
  ["Démontrer la formule du travail du poids","Le point H est à la verticale de A, à l'altitude de B.","Écris la somme des deux travaux : un terme disparaît.","poids"],
  ["Le téléski","Le skieur monte de h = AB·sin α : le travail du poids est négatif.","Somme des travaux nulle, puis W(T) = T·AB·cos β.","pente"],
  ["Tondre la pelouse","Distance totale = surface divisée par largeur d'une bande.","L'angle entre la force et le déplacement est 35°.","force"],
  ["La péniche","Les deux forces font le même angle avec le déplacement : leurs travaux sont égaux.","Vitesse constante : W(F₁) + W(F₂) + W(f) = 0.","total"],
  ["Travail et angle","À 0°, cos α = 1 : W = F·d.","La courbe n'est pas une droite : W dépend du cosinus.","graphe"],
  ["Le château d'eau","Masse = masse volumique × volume.","Une durée en heure se convertit en seconde avant de calculer une puissance.","poids"],
  ["Le treuil du puits","Le moment de la tension vaut T·r, celui de F vaut F·ℓ.","Corde enroulée sans glissement : h = r·Δθ.","moment"],
  ["Le cycliste dans la montée","Pour 100 m de route, la dénivellation est 6 m.","Sur le plat, la force motrice compense seulement les frottements.","pente"],
  ["Tourner le volant","Les deux moments s'ajoutent, car les forces font tourner dans le même sens.","Trois quarts de tour : {{3π|2}} rad.","moment"],
  ["Le parachutiste","Les deux forces se compensent, car la vitesse est constante.","Une puissance négative correspond à une force résistante.","signe"]
 ],
 'travail-2': [
  ["Retrouver trois relations du cours","Remplace W par son expression dans P = {{W|Δt}}.","Sur un tout petit arc, la force tangente et le déplacement ont la même direction.","force"],
  ["Le wagonnet de la mine","Pour le poids, seules les altitudes comptent.","Pour les frottements, additionne les travaux sur les trois segments.","poids"],
  ["Le travail dans un pendule","Le vecteur vitesse est tangent au cercle, le fil est un rayon.","Projette ℓ sur la verticale : ℓ·cos α.","poids"],
  ["Escalier ou ascenseur ?","Même dénivellation : même travail du poids de l'élève.","Le câble soulève la cabine et l'élève.","puiss"],
  ["Affûter un outil","Convertis d'abord les tours par minute.","La force s'oppose à la rotation : moment, travail et puissance sont résistants.","moment"],
  ["Deux véhicules, deux droites","Compare P = F·v à y = a·x.","Attention : la puissance est en kW sur le graphe.","graphe"],
  ["L'éolienne","P = M·ω, avec ω en rad·s^{−1}.","2,0 MW pendant 24 h : multiplie directement pour obtenir des MWh.","moment"],
  ["Le maçon et la poulie","La corde avance de la même longueur des deux côtés de la poulie.","Le moment des frottements compense la différence des moments des deux tensions.","total"],
  ["Le funiculaire","sin α = dénivellation divisée par longueur de la voie.","À la descente, les frottements aident à retenir la cabine.","pente"],
  ["Une force qui change par paliers","Sur chaque palier, la force est constante : W = F·Δx.","Mouvement uniforme : la force motrice doit valoir exactement 30 N.","graphe"]
 ],
 'entrainement-1': [
  ["Monter une charge sur une rampe","Mouvement rectiligne uniforme : la somme des travaux des quatre forces est nulle.","Divise W(F) par L, puis remplace {{h|L}} par sin α.","pente"],
  ["Traîner ou soulever ?","Pythagore donne la longueur de la planche.","Travail fourni = travail résistant du poids + travail résistant des frottements, en valeur absolue.","total"],
  ["Les deux vitesses de la grue","Vitesse constante : T = m·g dans chaque étape.","Puissance moyenne = travail total divisé par durée totale.","puiss"],
  ["Le moteur d'un téléski","Le moteur tire tous les skieurs présents sur la piste.","Un skieur part tous les 15 m de câble, soit toutes les {{15|2,5}} secondes.","pente"],
  ["Sortir un bateau de l'eau","Écris que la somme des travaux est nulle pour 10 m de cale.","Le câble et le bord du tambour ont la même vitesse : v = r·ω.","moment"],
  ["La vitesse maximale d'une voiture","À vitesse constante, F = f ; donc P = f·v.","Pour le travail sur 100 km, multiplie la force de frottement par la distance.","graphe"],
  ["Le palan","Deux brins tirent la poulie mobile vers le haut avec la même force F.","La force est appliquée sur une distance double de celle de la charge.","total"],
  ["Les montagnes russes","W = mg(z de départ − z d'arrivée) pour chaque partie.","Les frottements s'opposent au mouvement sur chaque petit segment : leurs travaux s'ajoutent.","poids"],
  ["Le cabestan","Les six moments ont le même sens : ils s'ajoutent.","Longueur enroulée = r·Δθ.","moment"],
  ["L'escalier mécanique","Calcule d'abord le travail nécessaire pour les 80 personnes d'une minute.","Pendant que le voyageur marche, les marches ne s'élèvent que de la moitié de h.","puiss"],
  ["Puissance et vitesse de rotation","P = M·ω : la pente de la première partie est le moment.","Sur le palier, P est constante : M = {{P|ω}} diminue quand ω augmente.","graphe"],
  ["Synthèse : le convoyeur de minerai","Débit en kg par seconde, puis P = {{m·g·h|Δt}}.","À la descente, le poids devient moteur : compare sa puissance à celle des frottements.","moment"]
 ],
 'entrainement-2': [
  ["Un trajet fermé","Traite chaque côté du carré séparément.","Les frottements changent de sens avec le mouvement : leurs travaux ne se compensent jamais.","poids"],
  ["Sous quel angle tirer ?","Seule la composante horizontale de F compense les frottements.","Remplace F par son expression dans F·d·cos α : le cosinus se simplifie.","total"],
  ["La réaction de la piste","Deux forces seulement agissent sur le skieur : le poids et la réaction.","La composante normale ne travaille pas : W(R) = W(f).","pente"],
  ["L'ascenseur et son contrepoids","Cabine et contrepoids ont chacun une vitesse constante.","Le contrepoids descend : son poids effectue un travail moteur.","moment"],
  ["Corriger la copie d'un élève","Contrôle les unités : tonne, km·h^{−1}, kN.","Pour le poids, utilise la dénivellation ; pour les frottements, la distance parcourue.","signe"],
  ["La journée d'un monte-charge","Une aire sous la courbe de puissance représente un travail.","La tension du câble vaut m·g pendant chaque phase.","graphe"],
  ["De la pédale à la roue","P = M·ω au pédalier ; même puissance à la roue.","V = R·ω′ pour une roue qui roule sans glisser, puis F = {{P|V}}.","moment"],
  ["Stocker l'énergie avec de l'eau","Même dénivellation à la montée et à la descente : travaux opposés.","1 kWh = 3,6×10^{6} J.","puiss"],
  ["La porte et son ferme-porte","Décompose F en une composante le long de la porte et une composante perpendiculaire.","Vitesse constante : le moment de F compense celui du ferme-porte.","moment"],
  ["La descente d'un avion","Perte d'altitude : h = AB·sin 3°.","Quatre forces, somme des travaux nulle ; la portance ne travaille pas.","pente"],
  ["Mesurer la puissance d'un petit moteur","À vitesse constante, la tension du fil est égale au poids.","P = {{m·g·h|Δt}} avec m en kg.","puiss"],
  ["Synthèse : la dépanneuse","Le câble compense à la fois le poids et les frottements.","P = M·ω : même puissance, vitesse plus grande, donc moment plus petit.","moment"]
 ]
};
SIMS['1bac/se/travail'] = 'trav';

/* ===== 1ère Bac SE – Physique – Transfert d'énergie dans un circuit électrique ===== */
FLASH['1bac/se/transfert'] = [
 {r:"Qu'est-ce qu'un récepteur ?", v:"Un dipôle qui reçoit de l'énergie électrique et la convertit."},
 {r:"Qu'est-ce qu'un générateur ?", v:"Un dipôle qui fournit de l'énergie électrique au circuit."},
 {r:"Convention récepteur ?", v:"U_{AB} et I ont des sens contraires."},
 {r:"Convention générateur ?", v:"U_{PN} et I ont le même sens ; le courant sort par P."},
 {r:"Puissance reçue par un récepteur ?", v:"P = U_{AB}·I, en watt."},
 {r:"Énergie reçue par un récepteur ?", v:"W = U_{AB}·I·Δt, en joule."},
 {r:"Loi d'Ohm ?", v:"U_{AB} = R·I, pour un conducteur ohmique."},
 {r:"Loi de Joule ?", v:"W = R·I^{2}·Δt."},
 {r:"Deux expressions de la puissance Joule ?", v:"P = R·I^{2} = {{U^{2}|R}}, pour un conducteur ohmique."},
 {r:"1 Wh en joules ?", v:"3 600 J."},
 {r:"1 kWh en joules ?", v:"3,6 × 10^{6} J."},
 {r:"Puissance fournie par un générateur ?", v:"P = U_{PN}·I."},
 {r:"Bilan de puissance d'un circuit ?", v:"Puissance fournie = somme des puissances reçues."},
 {r:"Grandeur commune en série ?", v:"L'intensité I."},
 {r:"Grandeur commune en dérivation ?", v:"La tension U."},
 {r:"Conversion dans un moteur ?", v:"Énergie électrique → énergie mécanique + énergie thermique."},
 {r:"Conversion dans un électrolyseur ?", v:"Énergie électrique → énergie chimique + énergie thermique."},
 {r:"Puissance Joule dans le bobinage d'un moteur ?", v:"R_{b}·I^{2}."},
 {r:"Trois applications utiles de l'effet Joule ?", v:"Radiateur, bouilloire, fusible."},
 {r:"Un inconvénient de l'effet Joule ?", v:"Les pertes dans les lignes et l'échauffement des appareils."},
 {r:"Pourquoi la haute tension ?", v:"Pour la même puissance, I est plus petite, donc les pertes r·I^{2} aussi."},
 {r:"Que signifie « 230 V ; 60 W » ?", v:"Sous 230 V, l'appareil reçoit une puissance de 60 W."}
];
ESSENTIEL['1bac/se/transfert'] = [
 "Récepteur : U_{AB} et I de sens contraires ; il reçoit P = U_{AB}·I et W = U_{AB}·I·Δt.",
 "Générateur : U_{PN} et I de même sens ; il fournit P = U_{PN}·I et W = U_{PN}·I·Δt.",
 "Loi de Joule, conducteur ohmique : W = R·I^{2}·Δt et P = R·I^{2} = {{U^{2}|R}}.",
 "Bilan : puissance fournie = somme des puissances reçues, en série comme en dérivation.",
 "Moteur : il reçoit U·I et dissipe R_{b}·I^{2} dans son bobinage ; le reste est surtout mécanique.",
 "Unités : watt × seconde = joule ; kilowatt × heure = kWh ; 1 kWh = 3,6 × 10^{6} J."
];
METHODES['1bac/se/transfert'] = [
 {id:"conv", titre:"Reconnaître un générateur ou un récepteur", quand:"On donne un schéma ou le sens du courant.",
  etapes:["Repérer les bornes et le sens du courant.","Tracer la flèche de la tension positive.","Même sens : générateur ; sens contraires : récepteur.","Nommer la conversion d'énergie."],
  exemple:"Batterie en charge : le courant entre par la borne positive, elle est récepteur.",
  piege:"Croire qu'une batterie est toujours un générateur.", ex:"Application 1 : Ex 1, 4 · Travail 2 : Ex 4"},
 {id:"puis", titre:"Calculer une puissance ou une intensité", quand:"On connaît deux grandeurs parmi P, U et I.",
  etapes:["Vérifier que U est la tension aux bornes du dipôle étudié.","Convertir en volt, ampère et watt.","Écrire P = U·I et isoler l'inconnue.","Contrôler l'ordre de grandeur."],
  exemple:"Radiateur 1 150 W sous 230 V : I = {{1 150|230}} = 5,0 A.",
  piege:"Utiliser la tension du générateur pour un dipôle d'un circuit en série.", ex:"Application 1 : Ex 2 · Application 2 : Ex 2"},
 {id:"ener", titre:"Calculer une énergie", quand:"On donne une puissance et une durée.",
  etapes:["Choisir l'unité du résultat : J ou kWh.","Pour des joules : watt et seconde.","Pour des kWh : kilowatt et heure.","Écrire W = P·Δt et calculer."],
  exemple:"1,5 kW pendant 20 min : W = 1,5 × {{20|60}} = 0,50 kWh = 1,8 MJ.",
  piege:"Multiplier des watts par des minutes.", ex:"Application 1 : Ex 5 · Application 2 : Ex 3 · Travail 1 : Ex 2 · Travail 2 : Ex 9"},
 {id:"joule", titre:"Utiliser la loi de Joule", quand:"Le dipôle est un conducteur ohmique, un fil ou un bobinage.",
  etapes:["Vérifier que le dipôle est un conducteur ohmique.","Intensité connue ou commune : P = R·I^{2}.","Tension connue ou commune : P = {{U^{2}|R}}.","Multiplier par la durée pour l'énergie."],
  exemple:"R = 50 Ω, I = 0,40 A : P = 50 × 0,16 = 8,0 W.",
  piege:"Oublier le carré ou utiliser {{U^{2}|R}} pour un moteur.", ex:"Application 1 : Ex 3 · Application 2 : Ex 1, 5 · Travail 1 : Ex 1, 7 · Entraînement 1 : Ex 1, 5 · Entraînement 2 : Ex 1, 3"},
 {id:"bilan", titre:"Faire un bilan de puissance", quand:"Le circuit contient plusieurs dipôles.",
  etapes:["Repérer le générateur et tous les récepteurs.","Noter la grandeur commune de chaque branche.","Écrire : puissance fournie = somme des puissances reçues.","Isoler l'inconnue, puis vérifier les tensions ou les intensités."],
  exemple:"Pile 12 V, 0,50 A, lampe de 4,0 W en série avec R : P_{R} = 6,0 − 4,0 = 2,0 W.",
  piege:"Oublier un dipôle ou les fils résistants.", ex:"Application 1 : Ex 6 · Application 2 : Ex 4 · Travail 1 : Ex 8, 9 · Travail 2 : Ex 7 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 2, 9"},
 {id:"moteur", titre:"Étudier un moteur ou un électrolyseur", quand:"Le récepteur ne convertit pas toute l'énergie en énergie thermique.",
  etapes:["Puissance reçue : P = U·I.","Effet Joule : R_{b}·I^{2}.","Le reste est utile, sauf d'autres pertes citées.","Charge soulevée à vitesse constante : puissance utile = m·g·v."],
  exemple:"12 V, 2,0 A, R_{b} = 1,0 Ω : 24 − 4,0 = 20 W.",
  piege:"Écrire U = R_{b}·I pour un moteur qui tourne.", ex:"Application 2 : Ex 6 · Travail 1 : Ex 4, 5 · Travail 2 : Ex 3 · Entraînement 1 : Ex 2, 6, 8, 10 · Entraînement 2 : Ex 4, 6"},
 {id:"graphe", titre:"Exploiter un graphe de puissance", quand:"On donne P en fonction de I, de I^{2} ou du temps.",
  etapes:["Lire les grandeurs et les unités des axes.","P en fonction de I^{2} : la pente est R.","P en fonction du temps : l'aire est l'énergie.","Découper l'aire en rectangles et en triangles."],
  exemple:"2,0 kW pendant 15 min puis 0,50 kW pendant 30 min : 0,50 + 0,25 = 0,75 kWh.",
  piege:"Mélanger des kilowatts et des minutes.", ex:"Application 1 : Ex 7 · Application 2 : Ex 7 · Travail 1 : Ex 3 · Travail 2 : Ex 6, 8 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 7"},
 {id:"ligne", titre:"Étudier une ligne ou une rallonge", quand:"Les fils ont une résistance non négligeable.",
  etapes:["Compter la résistance des deux fils : aller et retour.","Trouver l'intensité dans la ligne.","Tension perdue : r·I ; puissance perdue : r·I^{2}.","Comparer à la puissance fournie."],
  exemple:"r = 2,0 Ω, I = 10 A : 20 V et 200 W perdus.",
  piege:"Calculer la perte avec {{U^{2}|r}}, U étant la tension totale.", ex:"Travail 1 : Ex 6 · Travail 2 : Ex 2 · Entraînement 1 : Ex 4, 7 · Entraînement 2 : Ex 8"},
 {id:"maison", titre:"Étudier une installation domestique", quand:"Plusieurs appareils sont en dérivation sous 230 V.",
  etapes:["Additionner les puissances des appareils allumés.","Calculer I = {{P|U}} et comparer au calibre.","Calculer l'énergie de chaque appareil en kWh.","Prix = énergie totale × prix du kWh."],
  exemple:"1 840 W sous 230 V : 8,0 A ; un fusible de 10 A convient.",
  piege:"Additionner les puissances d'appareils qui ne marchent pas ensemble.", ex:"Travail 2 : Ex 1, 5 · Entraînement 2 : Ex 5, 10"}
];
AIDES['1bac/se/transfert'] = {
 'application-1': [
  ["Des appareils qui convertissent l'énergie","Un générateur fournit l'énergie électrique au reste du circuit.","Touche un appareil qui a fonctionné : que remarques-tu ?","conv"],
  ["Le phare d'une moto","La puissance reçue est le produit U·I.","Pour des joules, la durée doit être en secondes ; pour des Wh, en heures.","puis"],
  ["Le fer à repasser","Commence par la loi d'Ohm : U = R·I.","Tu peux utiliser R·I^{2}, U·I ou {{U^{2}|R}}.","joule"],
  ["Récepteur ou générateur ?","U_{AB} positive signifie que A est au potentiel le plus haut.","Dans un récepteur, le courant entre par la borne au potentiel le plus haut.","conv"],
  ["Lire un compteur","L'énergie est la différence des deux relevés.","kWh divisé par h donne des kW.","ener"],
  ["Une pile, une lampe, une résistance","En série, les tensions s'additionnent et I est la même partout.","Pour chaque dipôle : P = U·I.","bilan"],
  ["Énergie en fonction du temps","Compare W = P·Δt à y = a·x.","Attention : l'énergie est en kJ sur le graphe.","graphe"]
 ],
 'application-2': [
  ["Vrai ou faux","Regarde si la grandeur contient une durée.","Dans R·I^{2}, l'intensité est au carré.","joule"],
  ["Compléter le tableau","Deux relations suffisent : P = U·I et W = P·Δt.","Commence par la colonne où deux des grandeurs U, I, P sont connues.","puis"],
  ["La batterie d'un téléphone","Le wattheure est l'énergie d'une puissance de 1 W pendant 1 h.","Une batterie qui débite est un générateur : P = U·I.","ener"],
  ["Lampe et radiateur en dérivation","En dérivation, la tension est la même pour les deux appareils.","Loi des nœuds : I = I_{1} + I_{2}.","bilan"],
  ["Ne pas brûler une résistance","Pars de P = R·I^{2} et isole I.","La loi d'Ohm donne ensuite la tension.","joule"],
  ["Le moteur d'un jouet","Le moteur reçoit U·I ; le bobinage chauffe avec R_{b}·I^{2}.","La différence est convertie en énergie mécanique.","moteur"],
  ["Vérifier la loi de Joule","P_{J} = R·I^{2} : quelle est la pente si l'abscisse est I^{2} ?","Calcule la pente avec un point éloigné de l'origine.","graphe"]
 ],
 'travail-1': [
  ["Série ou dérivation : qui chauffe le plus ?","En série, utilise R·I^{2} ; en dérivation, {{U^{2}|R}}.","Cherche la grandeur commune aux deux conducteurs.","joule"],
  ["Compter les impulsions","Une impulsion vaut 1 Wh, soit 3 600 J.","Dans la question 4, les puissances s'ajoutent.","ener"],
  ["Le filament n'est pas un conducteur ohmique","Lis les deux points sur la courbe, avec les unités.","En série, la lampe et la résistance ont la même intensité.","graphe"],
  ["Le treuil électrique","À vitesse constante, la force du câble est égale au poids.","Écris que la puissance reçue est la somme de trois puissances.","moteur"],
  ["L'électrolyseur","Énergie reçue : U·I·Δt, avec Δt en secondes.","Énergie reçue = énergie chimique + énergie thermique.","moteur"],
  ["Transporter la même puissance","L'intensité se calcule avec la puissance de l'atelier.","Remplace I par {{P|U}} dans r·I^{2}.","ligne"],
  ["Un radiateur à trois positions","Résistance équivalente : 2R en série, {{R|2}} en dérivation.","Un conducteur coupé ouvre toute la branche où il se trouve.","joule"],
  ["Adapter une lampe","Les tensions s'additionnent : U = U_{lampe} + R·I.","Combien de lampes de 6,0 V peut-on mettre sous 15 V ?","bilan"],
  ["Des lois qui viennent de l'énergie","Énergie fournie = somme des énergies reçues.","En dérivation U est commune ; en série c'est I.","bilan"]
 ],
 'travail-2': [
  ["La facture d'électricité","Énergie en kWh = puissance en kW × durée en h.","La puissance du tableau est la puissance totale de la ligne.","maison"],
  ["Une rallonge trop longue","R se calcule avec les indications nominales.","La rallonge et le radiateur sont en série sous 230 V.","ligne"],
  ["Le vélo électrique","Commence par P = U·I, puis prends 80 %.","À vitesse constante, P_{méca} = f·v.","moteur"],
  ["Une batterie, deux rôles","Le sens du courant s'inverse entre les deux phases.","Énergie chimique consommée = énergie fournie + effet Joule.","conv"],
  ["Le sèche-cheveux","En dérivation, les puissances s'ajoutent.","Fais la liste des quatre positions de K_{1} et K_{2}.","maison"],
  ["Trouver une résistance avec la loi de Joule","Compare P = R·I^{2} à y = a·x.","Calcule {{P|I^{2}}} pour chaque colonne.","graphe"],
  ["La guirlande","Les 20 lampes se partagent 230 V.","Avec 16 lampes, la tension de chaque lampe augmente.","bilan"],
  ["Le lave-linge","20 min correspondent à un tiers d'heure.","La puissance moyenne n'est pas la moyenne des trois puissances.","graphe"],
  ["Un panneau solaire","La puissance lumineuse est proportionnelle à la surface.","Calcule d'abord l'énergie d'un panneau par jour.","ener"]
 ],
 'entrainement-1': [
  ["Deux lampes en série : laquelle brille le plus ?","Les indications nominales donnent la résistance : R = {{U^{2}|P}}.","En série, même intensité : compare R_{1}·I^{2} et R_{2}·I^{2}.","joule"],
  ["L'ascenseur et son contrepoids","Le poids du contrepoids effectue un travail moteur pendant la montée.","Puissance électrique = puissance mécanique divisée par 0,85.","moteur"],
  ["Recevoir la plus grande puissance","Puissance fournie = R_{0}·I^{2} + P.","Un carré est toujours positif ou nul.","bilan"],
  ["Pourquoi des lignes à très haute tension ?","La puissance fournie fixe l'intensité : I = {{P_{0}|U_{0}}}.","La tension perdue dans la ligne est r·I.","ligne"],
  ["Un chauffe-eau, deux résistances","Chaque durée donne une puissance : P = {{W|t}}.","En dérivation, additionne les puissances ; en série, les résistances.","joule"],
  ["Voiture électrique : jusqu'où ?","À vitesse constante : force motrice = f sur le plat.","Dans la descente, le poids est moteur : m·g·h − f·L.","moteur"],
  ["Choisir la section des fils","Le courant parcourt deux fils : l'aller et le retour.","1 mm^{2} = 10^{−6} m^{2}.","ligne"],
  ["Le moteur bloqué","Bilan : U·I = R_{b}·I^{2} + frottements + puissance utile.","Moteur bloqué : la puissance mécanique est nulle.","moteur"],
  ["Une journée au soleil","L'aire sous P(t) est une énergie.","La batterie se charge quand la courbe (1) est au-dessus de (2).","graphe"],
  ["Synthèse : le pompage solaire dans une oasis","Tension des panneaux = tension du moteur + r·I.","Pour l'eau, calcule l'énergie pour une seconde.","moteur"]
 ],
 'entrainement-2': [
  ["Analyser cinq affirmations","Demande-toi quelle grandeur reste constante.","La loi d'Ohm n'est valable que pour un conducteur ohmique.","joule"],
  ["Trois conducteurs ohmiques","Le courant se partage également entre deux résistances égales.","Écris toutes les puissances en fonction de R et I.","bilan"],
  ["La bouilloire du voyageur","Deux conducteurs R_{0} en dérivation : puissance {{2U^{2}|R_{0}}}.","La puissance varie comme le carré de la tension.","joule"],
  ["À la recherche du meilleur fonctionnement d'un moteur","Fais le bilan : puissance reçue = utile + Joule + frottements.","Compare les pertes à la puissance reçue, pas à la puissance utile.","moteur"],
  ["Le fusible","Additionne les puissances des appareils, puis divise par U.","L'énergie accumulée est r·I^{2}·Δt.","maison"],
  ["Fabriquer de l'aluminium","1 µΩ = 10^{−6} Ω ; 1 kA = 10^{3} A.","Énergie reçue = énergie chimique + effet Joule.","moteur"],
  ["Le réfrigérateur et son thermostat","Puissance moyenne = énergie d'une période divisée par la période.","1 an = 8 760 h.","graphe"],
  ["Le tramway","La résistance de la ligne vaut 0,050·d avec d en km.","La puissance perdue augmente régulièrement : utilise une aire.","ligne"],
  ["Un éclairage à DEL économe","Dans une branche en série, les tensions s'additionnent.","Le pourcentage utile est le rapport des tensions.","bilan"],
  ["Synthèse : l'installation d'un riad","Additionne les puissances et compare à la puissance maximale.","À résistance constante, la puissance varie comme U^{2}.","maison"]
 ]
};
SIMS['1bac/se/transfert'] = 'joule';

/* ===== 1ère Bac SE – Physique – Comportement global d'un circuit électrique ===== */
FLASH['1bac/se/comportement'] = [
 {r:"Que signifie f.é.m. ?", v:"Force électromotrice E, en volt : tension du générateur quand I = 0."},
 {r:"Que signifie f.c.é.m. ?", v:"Force contre-électromotrice E', en volt, d'un récepteur actif."},
 {r:"Loi d'Ohm d'un générateur ?", v:"U_{PN} = E − r·I."},
 {r:"Loi d'Ohm d'un récepteur ?", v:"U_{AB} = E' + r'·I."},
 {r:"Puissance totale d'un générateur ?", v:"E·I."},
 {r:"Puissance fournie au circuit ?", v:"U_{PN}·I = E·I − r·I^{2}."},
 {r:"Puissance reçue par un récepteur ?", v:"U_{AB}·I = E'·I + r'·I^{2}."},
 {r:"Puissance utile d'un récepteur ?", v:"E'·I : mécanique ou chimique."},
 {r:"Rendement d'un générateur ?", v:"{{U_{PN}|E}}."},
 {r:"Rendement d'un récepteur ?", v:"{{E'|U_{AB}}}."},
 {r:"Rendement global d'un circuit ?", v:"{{E'|E}}."},
 {r:"Loi de Pouillet ?", v:"I = {{E − E'|R + r + r'}} dans un circuit en série."},
 {r:"f.c.é.m. d'un conducteur ohmique ?", v:"Elle est nulle."},
 {r:"Que lit-on sur la caractéristique d'un générateur ?", v:"L'ordonnée à l'origine donne E ; la pente est −r."},
 {r:"Que lit-on sur la caractéristique d'un récepteur ?", v:"Le prolongement jusqu'à I = 0 donne E' ; la pente est r'."},
 {r:"Qu'est-ce que le point de fonctionnement ?", v:"L'intersection des caractéristiques du générateur et du récepteur."},
 {r:"Condition de puissance fournie maximale ?", v:"R = r, avec un rendement de 50 %."},
 {r:"Puissance maximale fournie ?", v:"{{E^{2}|4·r}}."},
 {r:"Intensité de court-circuit ?", v:"I = {{E|r}} : dangereuse."},
 {r:"Que se passe-t-il si un moteur est bloqué ?", v:"E' = 0 : l'intensité est très grande et le moteur chauffe."},
 {r:"Résistance équivalente en dérivation ?", v:"R_{eq} = {{R_{1}·R_{2}|R_{1} + R_{2}}}."},
 {r:"Limite d'un conducteur ohmique ?", v:"R·I^{2} ne doit pas dépasser P_{max}."}
];
ESSENTIEL['1bac/se/comportement'] = [
 "Générateur : U_{PN} = E − r·I ; bilan : E·I = U_{PN}·I + r·I^{2} ; rendement {{U_{PN}|E}}.",
 "Récepteur : U_{AB} = E' + r'·I ; bilan : U_{AB}·I = E'·I + r'·I^{2} ; rendement {{E'|U_{AB}}}.",
 "Loi de Pouillet, circuit en série : I = {{E − E'|R + r + r'}}.",
 "Rendement global : {{E'|E}} ; tout le reste est dissipé par effet Joule.",
 "Puissance fournie à un conducteur ohmique : maximale pour R = r ; elle vaut {{E^{2}|4·r}}.",
 "Dangers : court-circuit (I = {{E|r}}), moteur bloqué (E' = 0), P_{max} dépassée."
];
METHODES['1bac/se/comportement'] = [
 {id:"param", titre:"Trouver E et r ou E' et r'", quand:"On donne deux mesures ou une caractéristique.",
  etapes:["Écrire la loi d'Ohm du dipôle.","Écrire les deux mesures et soustraire : on trouve la résistance.","Remplacer pour trouver la f.é.m. ou la f.c.é.m.","Avec un graphe : ordonnée à l'origine et pente."],
  exemple:"Pile : 5,6 V pour 0,20 A et 5,2 V pour 0,40 A : r = {{0,4|0,20}} = 2,0 Ω et E = 6,0 V.",
  piege:"Lire E' sur le premier point au lieu de prolonger la droite.", ex:"Application 1 : Ex 2 · Application 2 : Ex 3 · Travail 1 : Ex 1, 4 · Travail 2 : Ex 2, 3, 5 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 3, 5"},
 {id:"gene", titre:"Étudier un générateur", quand:"Une pile ou une batterie débite un courant.",
  etapes:["Tension : U_{PN} = E − r·I.","Puissance totale : E·I.","Puissance fournie : U_{PN}·I ; dissipée : r·I^{2}.","Vérifier que la somme est exacte."],
  exemple:"E = 12 V, r = 0,50 Ω, I = 4,0 A : U = 10 V ; 48 = 40 + 8,0 W.",
  piege:"Écrire U_{PN} = E alors que le générateur débite.", ex:"Application 1 : Ex 1, 7 · Application 2 : Ex 2 · Travail 1 : Ex 2 · Travail 2 : Ex 1 · Entraînement 2 : Ex 1"},
 {id:"rece", titre:"Étudier un moteur, un électrolyseur ou une batterie en charge", quand:"Le dipôle a une f.c.é.m.",
  etapes:["Tension : U_{AB} = E' + r'·I.","Puissance reçue : U_{AB}·I.","Puissance utile : E'·I ; dissipée : r'·I^{2}.","Si le moteur est bloqué : E' = 0."],
  exemple:"E' = 10 V, r' = 1,0 Ω, I = 2,0 A : U = 12 V ; 24 = 20 + 4,0 W.",
  piege:"Utiliser E − r·I pour une batterie en charge.", ex:"Application 1 : Ex 3 · Travail 1 : Ex 3, 8 · Entraînement 1 : Ex 3, 7 · Entraînement 2 : Ex 4"},
 {id:"rend", titre:"Calculer un rendement", quand:"On demande une efficacité ou un pourcentage.",
  etapes:["Choisir le système : générateur, récepteur ou circuit entier.","Écrire : énergie utile divisée par énergie totale reçue ou produite.","Simplifier par I·Δt.","Vérifier que le résultat est inférieur à 1."],
  exemple:"E = 12 V, U = 10 V, E' = 8,0 V : {{10|12}} = 83 % ; {{8,0|10}} = 80 % ; {{8,0|12}} = 67 %.",
  piege:"Additionner les rendements au lieu de les multiplier.", ex:"Application 2 : Ex 1, 4 · Entraînement 1 : Ex 6, 8 · Entraînement 2 : Ex 8"},
 {id:"pouillet", titre:"Appliquer la loi de Pouillet", quand:"Le circuit est en série et on cherche I.",
  etapes:["Repérer générateurs et récepteurs.","Numérateur : somme des f.é.m. moins somme des f.c.é.m.","Dénominateur : somme de toutes les résistances.","Vérifier que le numérateur est positif."],
  exemple:"E = 9,0 V, E' = 3,0 V, R = 9,0 Ω, r = r' = 1,5 Ω : I = {{6,0|12}} = 0,50 A.",
  piege:"Oublier r ou r' dans la somme.", ex:"Application 1 : Ex 5, 6 · Application 2 : Ex 5 · Travail 1 : Ex 9 · Travail 2 : Ex 8 · Entraînement 1 : Ex 5, 10 · Entraînement 2 : Ex 7"},
 {id:"bilan", titre:"Faire le bilan d'un circuit complet", quand:"On demande la répartition de l'énergie.",
  etapes:["Calculer I, puis E·I.","Calculer la puissance utile E'·I.","Calculer l'effet Joule dans chaque résistance.","Contrôler : totale = utile + effet Joule."],
  exemple:"E = 9,0 V, E' = 3,0 V, I = 0,50 A, résistance totale 12 Ω : 4,5 = 1,5 + 3,0 W.",
  piege:"Compter deux fois la puissance fournie U_{PN}·I.", ex:"Application 1 : Ex 4 · Travail 1 : Ex 5 · Travail 2 : Ex 4, 7 · Entraînement 1 : Ex 4, 11 · Entraînement 2 : Ex 10"},
 {id:"asso", titre:"Comparer série et dérivation", quand:"Plusieurs conducteurs ohmiques sont associés.",
  etapes:["Calculer R_{eq} pour chaque montage.","Calculer I = {{E|R_{eq} + r}}.","Calculer U_{PN} = E − r·I.","Comparer les puissances et les rendements."],
  exemple:"E = 12 V, r = 1,0 Ω, deux 10 Ω en dérivation : R_{eq} = 5,0 Ω et I = 2,0 A.",
  piege:"Garder la même tension après avoir ajouté une branche.", ex:"Application 2 : Ex 6 · Travail 1 : Ex 6 · Travail 2 : Ex 6 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 2"},
 {id:"pmax", titre:"Trouver la puissance maximale", quand:"La résistance extérieure est réglable.",
  etapes:["Écrire P = {{R·E^{2}|(R + r)^{2}}}.","Le maximum est obtenu pour R = r.","Calculer {{E^{2}|4·r}}.","Donner le rendement : 50 %."],
  exemple:"E = 6,0 V, r = 3,0 Ω : P_{max} = {{36|12}} = 3,0 W.",
  piege:"Croire que la puissance maximale donne le meilleur rendement.", ex:"Travail 1 : Ex 7 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 9"},
 {id:"limite", titre:"Respecter les limites de fonctionnement", quand:"On donne une puissance ou une intensité maximale.",
  etapes:["Conducteur ohmique : I_{max}^{2} = {{P_{max}|R}}.","Tension : U_{max} = R·I_{max}.","Générateur : comparer I à I_{max}.","Court-circuit : I = {{E|r}}."],
  exemple:"R = 40 Ω, P_{max} = 0,40 W : I_{max} = 0,10 A et U_{max} = 4,0 V.",
  piege:"Oublier la racine carrée.", ex:"Application 2 : Ex 7 · Travail 2 : Ex 9 · Entraînement 2 : Ex 6"}
];
AIDES['1bac/se/comportement'] = {
 'application-1': [
  ["Une pile qui débite","À vide, l'intensité est nulle.","U_{PN} = E − r·I.","gene"],
  ["Lire la caractéristique d'un générateur","E est la tension pour I = 0.","La pente de la droite est −r.","param"],
  ["Le moteur d'un ventilateur","Pour un récepteur : U_{AB} = E' + r'·I.","La puissance utile est E'·I.","rece"],
  ["Bilan d'énergie d'un électrolyseur","10 min = 600 s.","Énergie reçue = énergie utile + énergie thermique.","bilan"],
  ["Appliquer la loi de Pouillet","Ajoute toutes les résistances du circuit.","Le conducteur ohmique n'a pas de force contre-électromotrice.","pouillet"],
  ["Un circuit avec un moteur","Loi de Pouillet : somme des f.é.m. moins somme des f.c.é.m., divisée par la somme des résistances.","Rendement global = puissance utile divisée par E·I.","pouillet"],
  ["Pile neuve, pile usée","Un voltmètre laisse passer un courant presque nul.","I = {{E|R + r}}, puis U = R·I.","gene"]
 ],
 'application-2': [
  ["Vrai ou faux","Pense au terme r·I.","Le rendement compare l'énergie utile à l'énergie totale.","rend"],
  ["Compléter le tableau","Une seule relation : U_{PN} = E − r·I.","Isole l'inconnue avant de calculer.","gene"],
  ["La caractéristique d'un récepteur","L'ordonnée à l'origine du prolongement est E'.","La pente est r'.","param"],
  ["Le rendement d'une batterie","Rendement du générateur : {{U_{PN}|E}}.","L'énergie perdue est r·I^{2}·Δt.","rend"],
  ["Trois piles en série","Multiplie par le nombre de piles.","Utilise ensuite la loi de Pouillet.","pouillet"],
  ["Série ou dérivation ?","Deux résistances égales en dérivation : {{R|2}}.","Puissance fournie = R_{eq}·I^{2}.","asso"],
  ["Respecter les limites","Puissance maximale : R·I_{max}^{2}.","Écris la loi de Pouillet avec I = I_{max}.","limite"]
 ],
 'travail-1': [
  ["Déterminer E et r au laboratoire","Que change-t-on quand on déplace le curseur ?","Prends deux points éloignés de la droite pour la pente.","param"],
  ["Au moment du démarrage","Le terme r·I devient grand quand I est grande.","Contrôle : totale = fournie + dissipée.","gene"],
  ["La trottinette électrique","Isole E' dans U = E' + r'·I.","Pour une force dans le sens du mouvement : P = F·v.","rece"],
  ["Produire de l'hydrogène","Prolonge la droite jusqu'à I = 0.","La puissance utile est proportionnelle à I, la puissance Joule à I^{2}.","param"],
  ["Bilan complet d'un circuit","U_{PN} = U_{R} + U_{AB}.","Simplifie par I dans l'expression du rendement.","bilan"],
  ["Allumer d'autres lampes","Quatre résistances égales en dérivation : {{R|4}}.","Calcule d'abord la tension commune aux lampes.","asso"],
  ["La puissance fournie dépend du circuit","Utilise la loi de Pouillet, puis R·I^{2}.","Rendement : {{U|E}} = {{R|R + r}}.","pmax"],
  ["La batterie d'un téléphone","Pendant la charge, la batterie est un récepteur.","Énergie stockée : E·I·Δt.","rece"],
  ["Combien de piles faut-il ?","En série, les f.é.m. et les résistances internes s'ajoutent.","Ajoute R à la somme des résistances dans la loi de Pouillet.","pouillet"]
 ],
 'travail-2': [
  ["La dynamo du vélo","La lampe et la dynamo ont la même tension.","Puissance mécanique reçue = E·I + frottements.","gene"],
  ["Quelle pile choisir ?","Lis l'ordonnée à l'origine, puis calcule la pente.","À l'intersection, les deux tensions sont égales.","param"],
  ["Le point de fonctionnement","Les bornes des deux dipôles sont communes.","Écris chaque rendement avec des tensions.","param"],
  ["Le drone","En dérivation, le courant de la batterie se partage.","Durée = énergie stockée divisée par la puissance totale.","bilan"],
  ["Reconnaître trois dipôles","Calcule {{U|I}}, puis la variation de U.","Pour Y et Z, prolonge jusqu'à I = 0.","param"],
  ["Deux résistances chauffantes","Commence par R_{eq} : 2R ; R ; {{R|2}}.","Puissance de chauffage = R_{eq}·I^{2}.","asso"],
  ["Le bateau électrique","Le câble est une résistance de plus dans la loi de Pouillet.","Chaque résistance dissipe R·I^{2}.","bilan"],
  ["La lampe torche","Commence par I = {{P|U}} pour la lampe.","La pile retournée s'oppose aux deux autres, mais sa résistance reste dans le circuit.","pouillet"],
  ["Les limites d'une alimentation","Compare chaque valeur à la valeur maximale indiquée.","Pour un conducteur ohmique : P_{max} = {{U_{max}^{2}|R}}.","limite"]
 ],
 'entrainement-1': [
  ["La puissance maximale","Commence par la loi de Pouillet.","(R + r)^{2} = (R − r)^{2} + 4·R·r.","pmax"],
  ["Deux mesures suffisent","E est la même dans les deux expériences.","L'ampèremètre est en série avec la pile.","param"],
  ["Une grue qui récupère de l'énergie","Montée : E'·I = m·g·v + frottements.","Descente : le poids fournit la puissance, les frottements en prennent une partie.","rece"],
  ["Un électrolyseur dans une dérivation","La tension U_{AB} est commune à R_{2} et à l'électrolyseur.","I = I_{2} + I_{e} donne une équation à une inconnue.","bilan"],
  ["Recharger une batterie sans l'abîmer","La batterie en charge est un récepteur.","Bornes inversées : la batterie devient un générateur en série avec le chargeur.","pouillet"],
  ["Lire un graphe de rendement","Rendement d'un générateur : {{U_{PN}|E}}.","Lis les deux points où la droite coupe les axes.","rend"],
  ["Démarrer un gros moteur","Un moteur qui ne tourne pas est un simple conducteur ohmique.","U = E' + (r' + R_{h})·I à chaque instant.","rece"],
  ["Stocker l'énergie avec l'hydrogène","Multiplie E et r par le nombre de cellules.","La pile consomme une puissance chimique E·I.","rend"],
  ["Pourquoi les phares faiblissent-ils ?","Les phares et le démarreur ont la même tension que la batterie.","Calcule R_{eq}, puis I, puis U.","asso"],
  ["Une jauge électrique","Ajoute les quatre résistances, l'ampèremètre idéal ayant une résistance nulle.","Le reste du circuit joue le rôle d'une résistance interne r + R_{0}.","pouillet"],
  ["Synthèse : le fauteuil roulant électrique","Les câbles sont en série : ajoute leur résistance.","À vitesse constante, le travail moteur compense le poids et les frottements.","bilan"]
 ],
 'entrainement-2': [
  ["Cinq questions « Pourquoi ? »","Écris la loi d'Ohm du dipôle concerné.","Cherche ce que devient l'intensité.","gene"],
  ["Même puissance en série et en dérivation","Écris R_{d} sous la forme {{R_{1}·R_{2}|R_{1} + R_{2}}}.","Puissance extérieure : R_{eq}·I^{2}.","asso"],
  ["Les mesures d'un moteur","Prolonge la droite moyenne jusqu'à I = 0.","Rendement du moteur : {{E'|U}}.","param"],
  ["La batterie d'une voiture électrique","Multiplie par 96, puis convertis les milliohms.","En charge : U = E + r·I ; puissance stockée : E·I.","rece"],
  ["Rendre un graphe rectiligne","Inverse les deux membres de I = {{E|R + r}}.","Compare avec y = a·x + b.","param"],
  ["Les dangers du court-circuit","En court-circuit, R = 0.","Durée = énergie divisée par la puissance totale E·I.","limite"],
  ["Deux générateurs dans un même circuit","En opposition, les f.é.m. se soustraient.","Un générateur traversé en sens inverse se comporte comme un récepteur.","pouillet"],
  ["Deux vitesses pour un ventilateur","Applique deux fois la loi de Pouillet.","Le rendement global ne contient que E et E'.","rend"],
  ["Un générateur qui ne suit pas la loi du cours","Le point de fonctionnement est sur la courbe et vérifie U = R·I.","Calcule U·I pour chaque point lu.","pmax"],
  ["Synthèse : un refuge en montagne","Chaque branche est soumise à 12 V.","Batterie en charge : U = E + r·I et puissance stockée E·I.","bilan"]
 ]
};
SIMS['1bac/se/comportement'] = 'pouillet';

/* ===== 1ère Bac SE – Physique – Champ magnétique ===== */
FLASH['1bac/se/champmag'] = [
 {r:"Quels corps un aimant attire-t-il ?", v:"Le fer, l'acier, le nickel et le cobalt."},
 {r:"Que font deux pôles de même nom ?", v:"Ils se repoussent."},
 {r:"Peut-on isoler un pôle nord ?", v:"Non : les pôles sont inséparables."},
 {r:"Comment met-on en évidence un champ magnétique ?", v:"Avec une aiguille aimantée : elle dévie."},
 {r:"Que montre l'expérience d'Œrsted ?", v:"Un courant électrique crée un champ magnétique."},
 {r:"Direction du vecteur champ magnétique ?", v:"Celle de l'aiguille aimantée placée au point étudié."},
 {r:"Sens du vecteur champ magnétique ?", v:"Du pôle sud vers le pôle nord de l'aiguille."},
 {r:"Unité et appareil de mesure ?", v:"Le tesla (T) ; le teslamètre."},
 {r:"Qu'est-ce qu'une ligne de champ ?", v:"Une courbe tangente en chaque point au vecteur champ, orientée dans son sens."},
 {r:"Qu'est-ce qu'un spectre magnétique ?", v:"L'ensemble des lignes de champ, dessiné par la limaille de fer."},
 {r:"Sens des lignes à l'extérieur d'un aimant ?", v:"Du pôle nord vers le pôle sud."},
 {r:"Où le champ d'un aimant droit est-il le plus intense ?", v:"Près des pôles : les lignes y sont serrées."},
 {r:"Qu'est-ce qu'un champ uniforme ?", v:"Même direction, même sens, même valeur en tout point ; lignes parallèles."},
 {r:"Où trouve-t-on un champ uniforme ?", v:"Entre les branches d'un aimant en U."},
 {r:"Principe de superposition ?", v:"Le champ résultant est la somme vectorielle des champs."},
 {r:"Deux champs perpendiculaires ?", v:"B = √(B_{1}^{2} + B_{2}^{2}) ; tan α = {{B_{2}|B_{1}}}."},
 {r:"Ordre de grandeur du champ terrestre ?", v:"Environ 50 µT, soit 5 × 10^{−5} T."},
 {r:"Quel pôle magnétique est près du nord géographique ?", v:"Un pôle sud magnétique."},
 {r:"Qu'est-ce que l'inclinaison I ?", v:"L'angle entre l'horizontale et le champ terrestre."},
 {r:"Qu'est-ce que la déclinaison D ?", v:"L'angle entre le nord géographique et le nord magnétique."},
 {r:"Composantes du champ terrestre ?", v:"B_{H} = B_{T}·cos I ; B_{V} = B_{T}·sin I."},
 {r:"Déviation d'une boussole ?", v:"tan α = {{B_{a}|B_{H}}} si les deux champs sont perpendiculaires."}
];
ESSENTIEL['1bac/se/champmag'] = [
 "Un aimant a deux pôles inséparables ; même nom : répulsion ; noms différents : attraction.",
 "Le champ magnétique en M : direction de l'aiguille aimantée, sens sud vers nord de l'aiguille, valeur en tesla.",
 "Les lignes de champ sortent du pôle nord et entrent par le pôle sud ; plus elles sont serrées, plus le champ est intense.",
 "Champ uniforme : même direction, même sens, même valeur ; exemple : entre les branches d'un aimant en U.",
 "Superposition : somme vectorielle ; champs perpendiculaires : B = √(B_{1}^{2} + B_{2}^{2}).",
 "Champ terrestre : B_{H} = B_{T}·cos I et B_{V} = B_{T}·sin I ; boussole déviée : tan α = {{B_{a}|B_{H}}}."
];
METHODES['1bac/se/champmag'] = [
 {id:"pole", titre:"Trouver les pôles d'un aimant", quand:"Les pôles ne sont pas marqués.",
  etapes:["Observer une aiguille aimantée ou un second aimant.","Son nord s'éloigne de l'aimant : la face est un pôle nord.","Son nord pointe vers l'aimant : la face est un pôle sud.","Seule la répulsion prouve qu'il y a deux aimants."],
  exemple:"Sur l'axe, le nord de l'aiguille pointe vers l'aimant : cette face est un pôle sud.",
  piege:"Croire que l'attraction suffit pour reconnaître un aimant.", ex:"Application 1 : Ex 1 · Application 2 : Ex 2 · Travail 1 : Ex 9 · Entraînement 2 : Ex 1"},
 {id:"vect", titre:"Décrire et représenter un champ", quand:"On donne l'aiguille et la valeur du champ.",
  etapes:["Origine : le point M.","Direction : l'axe de l'aiguille.","Sens : du sud vers le nord de l'aiguille.","Longueur : valeur divisée par l'échelle."],
  exemple:"B = 6,0 mT, échelle 1 cm pour 2,0 mT : vecteur de 3,0 cm.",
  piege:"Dessiner le vecteur du nord vers le sud de l'aiguille.", ex:"Application 1 : Ex 2 · Application 2 : Ex 4"},
 {id:"conv", titre:"Convertir, comparer et lire un graphe", quand:"On donne des valeurs en mT, en µT ou une courbe.",
  etapes:["1 mT = 10^{−3} T et 1 µT = 10^{−6} T.","Mettre les valeurs dans la même unité.","Comparer par un quotient.","Sur un graphe : tracer les traits de lecture."],
  exemple:"0,10 T divisé par 50 µT : {{0,10|5,0 × 10^{−5}}} = 2 000.",
  piege:"Comparer des mT et des µT sans convertir.", ex:"Application 1 : Ex 3 · Application 2 : Ex 3 · Travail 1 : Ex 2 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 5, 7"},
 {id:"lign", titre:"Exploiter un spectre", quand:"On donne des lignes de champ.",
  etapes:["Orienter les lignes : du nord vers le sud à l'extérieur.","Tracer le champ tangent à la ligne.","Comparer l'écartement des lignes.","Lignes parallèles : champ uniforme."],
  exemple:"Des lignes qui s'écartent entre deux aimants : pôles de même nom, donc répulsion.",
  piege:"Dessiner deux lignes qui se coupent.", ex:"Application 1 : Ex 4 · Application 2 : Ex 1 · Travail 1 : Ex 1 · Travail 2 : Ex 1 · Entraînement 2 : Ex 2"},
 {id:"unif", titre:"Étudier un aimant en U", quand:"Le point est entre les branches.",
  etapes:["Repérer les pôles.","Tracer des droites parallèles du nord vers le sud.","Donner le même vecteur en tout point.","Ajouter les autres champs s'il y en a."],
  exemple:"80 mT en M : 80 mT aussi 1 cm plus loin, entre les branches.",
  piege:"Appliquer l'uniformité à l'extérieur de l'aimant.", ex:"Application 1 : Ex 5 · Travail 1 : Ex 7"},
 {id:"supe", titre:"Additionner deux champs", quand:"Deux sources agissent au même point.",
  etapes:["Tracer chaque champ avec son sens.","Même sens : ajouter ; sens contraires : soustraire.","Perpendiculaires : Pythagore, puis tangente.","L'aiguille s'oriente suivant la somme."],
  exemple:"6,0 et 2,5 mT perpendiculaires : B = 6,5 mT et tan α = {{2,5|6,0}}, soit 22,6°.",
  piege:"Ajouter les valeurs de deux champs perpendiculaires.", ex:"Application 1 : Ex 6, 7 · Application 2 : Ex 7 · Travail 1 : Ex 3, 4, 8 · Travail 2 : Ex 2, 7, 9 · Entraînement 1 : Ex 2, 9 · Entraînement 2 : Ex 8"},
 {id:"proj", titre:"Additionner par projection", quand:"L'angle entre les champs n'est ni 0°, ni 90°, ni 180°.",
  etapes:["Choisir deux axes perpendiculaires.","Projeter chaque champ : cosinus et sinus.","Additionner les composantes avec leur signe.","Calculer √(B_{x}^{2} + B_{y}^{2}) et l'angle."],
  exemple:"4,0 et 3,0 mT à 60° : B_{x} = 5,5, B_{y} = 2,6, donc B ≈ 6,1 mT.",
  piege:"Oublier le signe d'une composante.", ex:"Travail 2 : Ex 3 · Entraînement 1 : Ex 1, 5, 8 · Entraînement 2 : Ex 3, 11"},
 {id:"devi", titre:"Étudier une boussole déviée", quand:"Un champ perpendiculaire s'ajoute à B_{H}.",
  etapes:["Tracer B_{H} et le champ ajouté.","Écrire tan α = {{B_{a}|B_{H}}}.","Calculer l'angle ou le champ inconnu.","Indiquer le côté de la déviation."],
  exemple:"B_{H} = 20 µT et B_{a} = 15 µT : tan α = 0,75, donc α ≈ 36,9°.",
  piege:"Dire que l'angle double quand le champ double.", ex:"Travail 1 : Ex 5 · Travail 2 : Ex 4, 6, 8 · Entraînement 1 : Ex 3, 10 · Entraînement 2 : Ex 4, 9, 10"},
 {id:"terre", titre:"Étudier le champ terrestre", quand:"On parle d'inclinaison ou de déclinaison.",
  etapes:["Dessiner le plan vertical du méridien magnétique.","B_{H} = B_{T}·cos I ; B_{V} = B_{T}·sin I.","tan I = {{B_{V}|B_{H}}}.","Déclinaison : corriger la direction de la boussole."],
  exemple:"B_{T} = 44 µT et I = 50° : B_{H} ≈ 28,3 µT et B_{V} ≈ 33,7 µT.",
  piege:"Confondre l'inclinaison et la déclinaison.", ex:"Application 2 : Ex 5, 6 · Travail 1 : Ex 6 · Travail 2 : Ex 5 · Entraînement 1 : Ex 4, 6 · Entraînement 2 : Ex 6"}
];
AIDES['1bac/se/champmag'] = {
 'application-1': [
  ["Attraction ou répulsion ?","Compare les deux pôles qui sont en face l'un de l'autre.","Les pôles d'un aimant sont inséparables.","pole"],
  ["Décrire un vecteur champ magnétique","L'aiguille donne la direction et le sens ; le teslamètre donne la valeur.","Longueur = valeur divisée par échelle.","vect"],
  ["Convertir et comparer","1 mT = 10^{−3} T et 1 µT = 10^{−6} T.","Divise deux valeurs exprimées dans la même unité.","conv"],
  ["Le spectre d'un aimant droit","Les lignes sortent d'un pôle et entrent par l'autre.","L'aiguille se place le long de la ligne qui passe par le point.","lign"],
  ["L'aimant en U","Observe les lignes entre les deux branches.","Champ uniforme : même direction, même sens, même valeur en tout point.","unif"],
  ["Deux champs de même direction","Ajoute les vecteurs avant de calculer les valeurs.","Sens contraires : on soustrait la plus petite valeur.","supe"],
  ["Deux champs perpendiculaires","Le champ s'éloigne du pôle nord de chaque aimant.","Triangle rectangle : théorème de Pythagore et tangente.","supe"]
 ],
 'application-2': [
  ["Vrai ou faux","Pense à une canette en aluminium.","Relis la définition d'une ligne de champ et celle d'un champ uniforme.","lign"],
  ["Trouver les pôles","La pointe rouge est le nord de l'aiguille.","À l'extérieur, le champ va du pôle nord vers le pôle sud.","pole"],
  ["Le champ diminue avec la distance","Calcule le produit B·d pour chaque colonne.","Calcule la valeur cherchée, puis situe-la dans le tableau.","conv"],
  ["L'expérience d'Œrsted","Quelles sont les deux sources de champ magnétique ?","Observe les trois schémas.","vect"],
  ["Le champ magnétique terrestre","L'angle I est entre l'horizontale et B_{T}.","Cosinus pour le côté adjacent, sinus pour le côté opposé.","terre"],
  ["Corriger une boussole","Fais un schéma vu de dessus avec les deux nords.","Triangle rectangle : écart = distance × sin D.","terre"],
  ["Deux aimants identiques","B sort du pôle nord et entre par le pôle sud.","Deux valeurs égales : la résultante est la bissectrice.","supe"]
 ],
 'travail-1': [
  ["Cartographier le champ d'un aimant","Commence par l'aiguille placée sur l'axe.","En chaque point, le champ a une seule direction.","lign"],
  ["B en fonction de la distance","Lis le graphe avec soin : trace des traits horizontaux et verticaux.","Négliger = comparer les deux valeurs par un quotient.","conv"],
  ["Deux aimants sur le même axe","Pour chaque aimant, demande-toi : le pôle tourné vers M est-il nord ou sud ?","Les vecteurs ont la même direction : on ajoute ou on soustrait.","supe"],
  ["Deux aimants perpendiculaires","B_{2} s'éloigne du pôle nord de A_{2}.","Sans A_{2}, il ne reste que B_{1}.","supe"],
  ["Un aimant près de la boussole","L'aiguille s'aligne toujours sur le champ résultant.","Tangente = côté opposé sur côté adjacent.","devi"],
  ["Mesurer le champ terrestre","Projette B_{T} sur l'horizontale et sur la verticale.","Que vaut cos 90° ?","terre"],
  ["Un aimant droit et un aimant en U","Repère le pôle nord de chaque aimant.","L'angle est mesuré depuis la verticale : le côté adjacent est B_{1}.","unif"],
  ["Retrouver un champ inconnu","B_{2} est un côté de l'angle droit ; B est l'hypoténuse.","Le champ entre dans l'aimant par son pôle sud.","supe"],
  ["Trois barres qui se ressemblent","Quels métaux sont attirés par un aimant ?","Où sont les pôles d'un aimant droit ?","pole"]
 ],
 'travail-2': [
  ["Deux spectres à comparer","Cherche des lignes qui passent d'un aimant à l'autre.","Somme de deux vecteurs opposés.","lign"],
  ["Une sonde à deux axes","B est l'hypoténuse d'un triangle rectangle.","Soustrais le décalage avant de refaire le calcul.","supe"],
  ["Deux champs qui forment un angle de 60°","Construis un parallélogramme.","Projette B_{2} : cosinus sur l'axe (Mx), sinus sur l'axe (My).","proj"],
  ["La boussole du navire","La boussole s'aligne sur la somme des deux champs horizontaux.","Pour annuler un champ, il faut un champ opposé.","devi"],
  ["Le champ terrestre en trois lieux","La boussole ne sent que B_{H}.","Plus on est près du pôle, plus l'inclinaison est grande.","terre"],
  ["Un courant fait tourner la boussole","Deux champs perpendiculaires : utilise la tangente.","Si les deux champs sont parallèles et de même sens, la direction ne change pas.","devi"],
  ["Le détecteur d'ouverture d'une porte","Compare chaque valeur au seuil.","Même direction : ajoute ou soustrais les champs.","supe"],
  ["Mesurer la composante horizontale","Dessine le triangle rectangle formé par B_{H} et B.","La pente se calcule avec deux points de la droite.","devi"],
  ["Annuler un champ","Un champ nul demande une somme vectorielle nulle.","Le champ sort du pôle nord : place l'aimant du côté opposé au sens de B_{3}.","supe"]
 ],
 'entrainement-1': [
  ["L'angle entre deux champs égaux","Un parallélogramme dont deux côtés consécutifs sont égaux est un losange.","Coupe le losange en triangles rectangles.","proj"],
  ["Le champ entre deux aimants","Le second aimant est à la distance 10 − x du point.","Deux pôles nord en regard : les champs ont des sens contraires.","supe"],
  ["Le téléphone du randonneur","La déclinaison et la déviation sont du même côté.","Déviation : tan α = champ perpendiculaire divisé par B_{H}.","devi"],
  ["Le champ terrestre complet","Trouve d'abord B_{H} avec la boussole.","L'aiguille ne peut tourner que dans son plan : garde seulement la composante contenue dans ce plan.","terre"],
  ["L'orientation de la sonde","Projette le vecteur B sur l'axe de la sonde.","Deux mesures perpendiculaires donnent les deux composantes.","proj"],
  ["La tortue et l'inclinaison","Calcule d'abord la tangente, puis l'angle.","Distance = différence de latitude × 111 km.","terre"],
  ["Le compteur de vitesse d'un vélo","Cherche d tel que B = 4,0 mT.","Une impulsion par tour : la durée entre deux impulsions est la période.","conv"],
  ["Valeur maximale et valeur minimale","Somme et différence des valeurs donnent un système simple.","Développe le carré, puis utilise cos^{2} θ + sin^{2} θ = 1.","proj"],
  ["Une canalisation sous le sol","Le champ mesuré est la somme des deux champs.","Même direction et même sens : on soustrait les valeurs pour trouver l'inconnue.","supe"],
  ["Synthèse : la boussole de laboratoire","Pour chaque aimant, cherche le sens du champ en O.","Perpendiculaire à B_{H} : tangente. Parallèle à B_{H} : addition ou soustraction.","devi"]
 ],
 'entrainement-2': [
  ["Cinq questions « Pourquoi ? »","Compare les pôles géographiques et les pôles magnétiques.","Appuie-toi sur la définition du vecteur champ.","pole"],
  ["Quatre pôles à trouver","À l'extérieur d'un aimant, le champ va du nord vers le sud.","En P, fais un schéma : les deux champs sont symétriques par rapport à la verticale.","lign"],
  ["Lire des champs sur un quadrillage","Compte les carreaux horizontaux et verticaux avec leur signe.","Additionne séparément les composantes.","proj"],
  ["La boussole d'une voiture","Le champ de la voiture tourne avec elle.","Pour le nord-est, projette le champ de la voiture sur les deux axes.","devi"],
  ["Vérifier une loi par un graphe","Compare la loi avec y = a·x.","La pente est le quotient de B par {{1|d^{3}}}.","conv"],
  ["L'aiguille d'inclinaison","Une composante perpendiculaire au plan ne fait pas tourner l'aiguille dans ce plan.","Remplace B_{H} par sa projection dans le plan de l'aiguille.","terre"],
  ["La sécurité autour d'un appareil IRM","Trace une droite horizontale à la valeur limite.","Exprime les deux valeurs en tesla avant de diviser.","conv"],
  ["Trois aimants à 120°","Additionne d'abord B_{2} et B_{3}.","Utilise la relation B_{2} + B_{3} = −B_{1} (vecteurs) dans toutes les questions.","supe"],
  ["Une boussole pour mesurer un courant","Pente = variation de tan α divisée par variation de I.","B_{f} = B_{H}·tan α.","devi"],
  ["Un aimant et deux écrans","L'aiguille s'aligne sur la somme de deux champs perpendiculaires.","Champ arrêté = champ initial − champ restant.","devi"],
  ["Synthèse : la boussole électronique du drone","Commence par le plan horizontal (x, y).","Le champ parasite tourne avec le drone, pas le champ terrestre.","proj"]
 ]
};
SIMS['1bac/se/champmag'] = 'aimant';

/* ===== 1ère Bac SM – Physique – Énergie potentielle d'une charge électrique dans un champ électrostatique uniforme ===== */
FLASH['1bac/sm/epelec'] = [
 {r:"Travail dans un champ uniforme ?", v:"W = q·E·AB·cos α"},
 {r:"Travail et tension ?", v:"W_{A→B} = q·U_{AB} = q·(V_{A} − V_{B})"},
 {r:"Le travail dépend-il du chemin ?", v:"Non : seulement du départ et de l'arrivée."},
 {r:"Définition de U_{AB} ?", v:"U_{AB} = V_{A} − V_{B}, en volts."},
 {r:"Champ entre deux plaques ?", v:"E = {{U|d}}"},
 {r:"Sens du champ ?", v:"Vers les potentiels décroissants."},
 {r:"Potentiel à la distance x de la plaque − ?", v:"V = E·x, si V = 0 sur la plaque −."},
 {r:"Équipotentielle ?", v:"Ensemble des points de même potentiel."},
 {r:"Équipotentielles d'un champ uniforme ?", v:"Des plans perpendiculaires au champ."},
 {r:"Travail sur une équipotentielle ?", v:"Nul."},
 {r:"Énergie potentielle ?", v:"E_{p} = q·V + C"},
 {r:"Variation d'énergie potentielle ?", v:"ΔE_{p} = −W = q·(V_{B} − V_{A})"},
 {r:"Où va un proton lâché ?", v:"Vers les potentiels bas."},
 {r:"Où va un électron lâché ?", v:"Vers les potentiels élevés."},
 {r:"Énergie mécanique ?", v:"{{1|2}}·m·v² + q·V : constante si seule la force électrostatique travaille."},
 {r:"Un électronvolt ?", v:"1,6 × 10^{−19} J"},
 {r:"Énergie d'une charge e sous 1 kV ?", v:"1 keV"},
 {r:"Vitesse depuis le repos ?", v:"v = racine carrée de {{2·∣q∣·U|m}}"},
 {r:"Tension multipliée par 9 ?", v:"Vitesse finale multipliée par 3."},
 {r:"Quand une particule freinée atteint-elle la plaque ?", v:"Si son énergie cinétique de départ est au moins ∣q∣·U."},
 {r:"Pente de V(x) ?", v:"Valeur du champ E."},
 {r:"Point commun avec la pesanteur ?", v:"Force constante, travail indépendant du chemin, énergie potentielle."}
];
ESSENTIEL['1bac/sm/epelec'] = [
 "Champ uniforme : W = q·E·AB·cos α. Ce travail ne dépend pas du chemin suivi.",
 "Tension : U_{AB} = V_{A} − V_{B} et W_{A→B} = q·U_{AB}, avec le signe de q.",
 "Entre deux plaques : E = {{U|d}}. Le champ va vers les potentiels décroissants.",
 "Les équipotentielles sont perpendiculaires au champ ; la force n'y travaille pas.",
 "Énergie potentielle : E_{p} = q·V + C et ΔE_{p} = −W.",
 "Seule la force électrostatique agit : E_{c} + E_{p} est constante. 1 eV = 1,6 × 10^{−19} J."
];
METHODES['1bac/sm/epelec'] = [
 {id:"trav", titre:"Calculer un travail avec le champ", quand:"On connaît le champ et le déplacement.",
  etapes:["Tracer le champ et la force.","Projeter le déplacement sur le champ.","W = q·E·AB·cos α, avec le signe de q.","Conclure : moteur ou résistant."],
  exemple:"4,0 nC, 5,0 × 10^{4} V·m^{−1}, 6,0 cm : 1,2 × 10^{−5} J.",
  piege:"Perpendiculaire au champ : travail nul.", ex:"Application 1 : Ex 1, 3 · Travail 1 : Ex 4"},
 {id:"pot", titre:"Utiliser les potentiels", quand:"On connaît des potentiels ou des tensions.",
  etapes:["Écrire U_{AB} = V_{A} − V_{B}.","W_{A→B} = q·U_{AB}.","Garder tous les signes.","Vérifier avec le sens de la force."],
  exemple:"V_{A} = 80 V, V_{B} = −20 V : U_{AB} = 100 V.",
  piege:"L'ordre des indices compte.", ex:"Application 1 : Ex 4 · Entraînement 1 : Ex 1"},
 {id:"plaq", titre:"Relier champ et tension", quand:"Deux plaques parallèles sont sous tension.",
  etapes:["Repérer la plaque de potentiel élevé.","Le champ va vers l'autre plaque.","E = {{U|d}} avec d en mètres.","V = E·x si V = 0 sur la plaque −."],
  exemple:"600 V et 4,0 cm : 1,5 × 10^{4} V·m^{−1}.",
  piege:"Pas de tension entre deux plaques : pas de champ.", ex:"Application 1 : Ex 2 · Travail 1 : Ex 2 · Travail 2 : Ex 3, 9"},
 {id:"equi", titre:"Exploiter des équipotentielles", quand:"La figure donne des lignes de même potentiel.",
  etapes:["Lire le potentiel de chaque point.","Le champ est perpendiculaire aux lignes.","Son sens : potentiels décroissants.","E = écart de potentiel divisé par la distance."],
  exemple:"100 V d'écart pour 1,0 cm : 1,0 × 10^{4} V·m^{−1}.",
  piege:"Prendre la distance perpendiculaire aux lignes.", ex:"Application 1 : Ex 6 · Application 2 : Ex 1, 6 · Travail 1 : Ex 9 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 7"},
 {id:"ep", titre:"Calculer une énergie potentielle", quand:"On demande E_{p} ou sa variation.",
  etapes:["Choisir l'origine.","E_{p} = q·V + C.","ΔE_{p} = q·(V_{B} − V_{A}).","Relier au travail : ΔE_{p} = −W."],
  exemple:"−5,0 nC à 300 V : −1,5 × 10^{−6} J.",
  piege:"Une énergie potentielle peut être négative.", ex:"Application 1 : Ex 7 · Application 2 : Ex 4 · Travail 1 : Ex 10 · Travail 2 : Ex 5, 10"},
 {id:"acc", titre:"Trouver la vitesse d'une particule accélérée", quand:"Une particule part du repos sous une tension U.",
  etapes:["Vérifier qu'elle est accélérée.","Énergie gagnée : E_{c} = ∣q∣·U.","Convertir en joules.","v = racine carrée de {{2·E_{c}|m}}."],
  exemple:"Électron sous 200 V : 8,4 × 10^{6} m·s^{−1}.",
  piege:"Ne pas garder les électronvolts dans le calcul de v.", ex:"Application 2 : Ex 2 · Travail 1 : Ex 1, 3, 5 · Travail 2 : Ex 1, 6 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 4"},
 {id:"cons", titre:"Appliquer la conservation de l'énergie", quand:"La particule passe d'un point à un autre, accélérée ou freinée.",
  etapes:["Écrire E_{c} + E_{p} aux deux points.","Remplacer E_{p} par q·V.","Isoler l'énergie cinétique cherchée.","Si elle est négative, le point n'est pas atteint."],
  exemple:"Proton de 500 eV freiné par 300 V : il reste 200 eV.",
  piege:"Avec des frottements, l'énergie mécanique diminue.", ex:"Application 2 : Ex 5, 7 · Travail 1 : Ex 8 · Travail 2 : Ex 4 · Entraînement 1 : Ex 3, 7 · Entraînement 2 : Ex 2, 10"},
 {id:"ev", titre:"Travailler en électronvolts", quand:"Les énergies de particules sont petites.",
  etapes:["Énergie en eV = nombre de charges e × tension en volts.","Vers les joules : multiplier par 1,6 × 10^{−19}.","Vers les eV : diviser.","Plusieurs étapes : additionner les énergies."],
  exemple:"Charge 2e sous 250 V : 500 eV.",
  piege:"1 keV = 1000 eV ; 1 MeV = 10^{6} eV.", ex:"Application 1 : Ex 5 · Entraînement 1 : Ex 5, 9 · Entraînement 2 : Ex 8, 11"},
 {id:"graph", titre:"Exploiter un graphe", quand:"On donne V(x), E_{p}(x), E_{c}(U) ou v²(U).",
  etapes:["Écrire la relation théorique.","Calculer la pente en unités SI.","V(x) : la pente donne E.","E_{c}(U) : la pente donne la charge ; v²(U) : elle donne aussi la masse."],
  exemple:"250 V sur 5,0 cm : 5,0 × 10^{3} V·m^{−1}.",
  piege:"Le champ va dans le sens où V diminue.", ex:"Application 2 : Ex 3 · Travail 1 : Ex 7 · Travail 2 : Ex 7 · Entraînement 1 : Ex 4, 11 · Entraînement 2 : Ex 1"},
 {id:"dev", titre:"Étudier un faisceau dévié", quand:"Des particules traversent des plaques et sortent déviées.",
  etapes:["Projeter la sortie sur l'axe d'entrée.","La tension utile est E × déviation.","Énergie gagnée = charge × cette tension.","Comparer à l'énergie d'entrée."],
  exemple:"400 V, 4,0 cm, déviation 1,0 cm : 100 eV gagnés.",
  piege:"La tension utile n'est pas la tension entre les plaques.", ex:"Travail 2 : Ex 8 · Entraînement 2 : Ex 5, 9"},
 {id:"pes", titre:"Tenir compte du poids", quand:"Bille, goutte ou pendule : le poids n'est plus négligeable.",
  etapes:["Faire le bilan des forces.","Calculer le travail du poids et celui de la force électrostatique.","Théorème de l'énergie cinétique avec les deux travaux.","Équilibre : la somme des forces est nulle."],
  exemple:"Bille de 1,0 g, 1,0 µC, 10 cm, E = 5,0 × 10^{3} vers le bas : 1,7 m·s^{−1}.",
  piege:"Hauteur pour le poids, déplacement suivant E pour l'autre force.", ex:"Travail 1 : Ex 6 · Travail 2 : Ex 2 · Entraînement 1 : Ex 2, 6, 10 · Entraînement 2 : Ex 3, 6, 12"}
];
AIDES['1bac/sm/epelec'] = {
 'application-1': [
  ["Un déplacement le long du champ","La force est constante : utilise le produit scalaire.","Convertis AB en mètres.","trav"],
  ["Entre deux plaques","Le champ va des grands potentiels vers les petits.","Le champ est la tension divisée par la distance.","plaq"],
  ["Trois chemins","Un travail est nul si la force est perpendiculaire au déplacement.","Force constante : seul le point de départ et le point d'arrivée comptent.","trav"],
  ["Potentiels et tensions","Attention au signe de chaque potentiel.","Le travail est le produit de la charge, avec son signe, par la tension.","pot"],
  ["L'électronvolt","De eV vers J : multiplie par e.","Énergie en eV = nombre de charges e × tension en volts.","ev"],
  ["Lire des équipotentielles","Tous les points d'une équipotentielle ont le même potentiel.","Divise l'écart de potentiel par la distance entre les lignes.","equi"],
  ["L'énergie potentielle","Garde le signe de la charge.","Le travail est l'opposé de la variation d'énergie potentielle.","ep"]
 ],
 'application-2': [
  ["Vrai ou faux ?","Dans un condensateur, le champ va de + vers −.","La force est constante dans un champ uniforme.","equi"],
  ["Un électron accéléré","Applique le théorème de l'énergie cinétique.","Dans la formule de la vitesse, l'énergie est en joules.","acc"],
  ["Le potentiel sur un graphe","Convertis les centimètres en mètres avant de calculer la pente.","Le potentiel diminue dans le sens du champ.","graph"],
  ["Le signe du travail","Trouve d'abord le sens de la force.","Le travail et la variation d'énergie potentielle sont opposés.","ep"],
  ["Un proton freiné","Une charge positive est freinée quand elle va vers les potentiels élevés.","Travaille directement en électronvolts.","cons"],
  ["Trois points dans un champ","Projette le déplacement sur la direction du champ.","Les équipotentielles sont perpendiculaires au champ.","equi"],
  ["Un bilan en électronvolts","La somme des deux énergies reste constante.","Le travail en eV est le nombre de charges fois la tension.","cons"]
 ],
 'travail-1': [
  ["L'ion hélium accéléré","Le produit scalaire du champ et du déplacement est la tension.","Le théorème de l'énergie cinétique donne la vitesse.","acc"],
  ["Choisir une origine des potentiels","Le potentiel est défini à une constante près.","Une tension ne dépend pas de l'origine choisie.","plaq"],
  ["Le canon à électrons","La force sur un électron est contraire au champ.","La distance n'apparaît pas dans l'expression de la vitesse.","acc"],
  ["Le tour du triangle","Projette chaque côté sur la direction du champ.","Sur un trajet fermé, l'énergie potentielle reprend sa valeur.","trav"],
  ["Les deux isotopes du lithium","Même charge et même tension : même énergie.","Écris l'égalité des énergies cinétiques.","acc"],
  ["Déplacer une goutte en équilibre","La force électrostatique compense le poids.","Le travail est l'opposé de la variation d'énergie potentielle.","pes"],
  ["L'énergie d'un proton sur un graphe","Au départ, l'énergie cinétique est nulle.","À chaque abscisse, la somme Ec + Ep est la même.","graph"],
  ["Un proton lancé contre le champ","À l'arrêt, toute l'énergie cinétique est devenue potentielle.","Compare l'état initial et le retour au même point.","cons"],
  ["Une carte de potentiels","Le champ est perpendiculaire aux équipotentielles.","Une charge négative va d'elle-même vers les potentiels élevés.","equi"],
  ["La copie à corriger","Le signe de la charge compte partout.","Un travail positif augmente l'énergie cinétique.","ep"]
 ],
 'travail-2': [
  ["Vitesse au milieu du parcours","L'énergie cinétique est proportionnelle à la distance parcourue.","La vitesse varie comme la racine carrée de l'énergie.","acc"],
  ["Écarter un pendule chargé","Le déplacement horizontal de la boule est ℓ·sin θ.","Lentement : la variation d'énergie cinétique est nulle.","pes"],
  ["Deux accélérations et un repos","Pas de tension, pas de champ.","Dans un champ uniforme, le potentiel varie comme une droite.","plaq"],
  ["Accélérer puis freiner","Chaque champ va vers les potentiels décroissants.","L'énergie cinétique dépend seulement du potentiel du point.","cons"],
  ["L'origine de l'énergie potentielle","Le travail de M vers l'origine donne directement l'énergie potentielle en M.","Calcule Ep en N avec chaque choix, puis soustrais.","ep"],
  ["Proton contre particule alpha","L'énergie dépend de la charge, pas de la masse.","Écris le rapport avant de remplacer par des nombres.","acc"],
  ["Identifier des ions","Une énergie en eV divisée par une tension en V donne un nombre de charges e.","La pente contient seulement la charge.","graph"],
  ["Le faisceau dévié","O et K sont sur la même équipotentielle.","Seule la tension entre O et M compte pour l'énergie.","dev"],
  ["Le champ de l'orage","Le potentiel diminue dans le sens du champ.","Un kWh vaut 3,6 millions de joules.","plaq"],
  ["Vrai ou faux, avec une preuve","Le champ est lié à la variation du potentiel, pas à sa valeur.","Pense au signe de la charge.","ep"]
 ],
 'entrainement-1': [
  ["Du travail au potentiel","Le produit scalaire garde seulement la composante suivant x.","Un joule par coulomb est un volt.","pot"],
  ["Une chute modifiée","Deux forces travaillent : le poids et la force électrostatique.","Applique le théorème de l'énergie cinétique dans chaque cas.","pes"],
  ["L'électron atteindra-t-il la plaque ?","Compare l'énergie cinétique initiale à e·U.","L'énergie perdue est proportionnelle à la distance.","cons"],
  ["Une énergie potentielle négative","Une énergie potentielle peut être négative : l'origine est choisie.","Ici, Ec et Ep sont opposées.","graph"],
  ["L'accélérateur en étapes","L'énergie augmente de la même quantité à chaque espace.","Le nombre d'espaces est un entier : arrondis au-dessus.","ev"],
  ["Un pendule lâché dans un champ","Le fil ne travaille pas : il reste perpendiculaire au mouvement.","À l'angle maximal, la vitesse est nulle.","pes"],
  ["Trier des ions avec une tension","En eV, l'énergie perdue est z × U.","Compare la tension d'arrêt de chaque ion avec U.","cons"],
  ["Trois potentiels pour un champ","Cherche deux points de même potentiel.","L'aire du triangle s'écrit de deux façons.","equi"],
  ["Le tube à rayons X","Une puissance est une énergie par seconde.","La chaleur reçue élève la température de la cible.","ev"],
  ["Une bille retenue par un champ","Projette chaque force sur la direction de la pente.","Le champ freine la descente : son travail est négatif.","pes"],
  ["Peser un ion avec une droite","Écris le théorème de l'énergie cinétique et isole v².","La pente contient la charge et la masse.","graph"],
  ["Un proton et un électron face à face","Deux signes changent à la fois : la charge et le sens du trajet.","Même énergie, masses différentes.","acc"]
 ],
 'entrainement-2': [
  ["Lire un profil de potentiel","La pente du graphe donne la valeur du champ.","Le champ va vers les potentiels décroissants.","graph"],
  ["Démontrer la conservation","Mets les termes de A d'un côté et ceux de B de l'autre.","Garde le signe de la tension.","cons"],
  ["L'ascenseur électrostatique","Compare la force électrostatique au poids.","Après la coupure, seul le poids agit.","pes"],
  ["Le spectromètre à temps de vol","Deux étapes : accélération, puis mouvement uniforme.","La durée varie comme la racine carrée de la masse.","acc"],
  ["L'oscilloscope","La tension est proportionnelle à la distance suivant le champ.","En eV, ajoute la tension traversée.","dev"],
  ["La goutte et les deux énergies","À l'équilibre, les deux forces ont la même valeur.","Écris les deux énergies potentielles en fonction de z.","pes"],
  ["Des points sur un cercle","Projette chaque rayon sur la direction du champ.","Le chemin le long du cercle n'a pas d'importance.","equi"],
  ["Un ion traverse une membrane","Le champ va du potentiel le plus élevé au plus bas.","Le travail change de signe avec la charge et avec le sens.","ev"],
  ["L'imprimante à jet d'encre","Convertis les millimètres en mètres.","Compare le travail à l'énergie cinétique de départ.","dev"],
  ["Une poussière à vitesse constante","Vitesse constante en ligne droite : la somme des forces est nulle.","Les frottements dissipent l'énergie.","cons"],
  ["Accélérer deux fois avec la même tension","Le changement de signe de la charge permet la deuxième accélération.","Chaque étape apporte |q| × U.","ev"],
  ["Une perle sur un rail","Chaque force a son déplacement utile : h pour le poids, ℓ pour l'autre.","Sans vitesse à l'arrivée : la somme des travaux est nulle.","pes"]
 ]
};
SIMS['1bac/sm/epelec'] = 'accel';
/* fin 1bac/sm/epelec */

/* ===== 1ère Bac SM – Physique – Champ électrostatique ===== */
FLASH['1bac/sm/champelec'] = [
 {r:"Que se passe-t-il pendant un frottement ?", v:"Des électrons passent d'un corps à l'autre."},
 {r:"Charge élémentaire ?", v:"e = 1,6 × 10^{−19} C"},
 {r:"Charge d'un corps ?", v:"q = ± N·e"},
 {r:"Trois façons d'électriser ?", v:"Frottement, contact, influence."},
 {r:"Deux sphères identiques se touchent ?", v:"Chacune prend q = {{q_{A} + q_{B}|2}}."},
 {r:"Loi de Coulomb ?", v:"F = {{k·∣q_{A}·q_{B}∣|d²}}"},
 {r:"Valeur de k ?", v:"9,0 × 10^{9} N·m²·C^{−2}"},
 {r:"Charges de même signe ?", v:"Répulsion."},
 {r:"Distance doublée ?", v:"La force est divisée par 4."},
 {r:"Définition du vecteur champ ?", v:"E = {{F|q}}"},
 {r:"Unités du champ ?", v:"N·C^{−1} ou V·m^{−1}."},
 {r:"Champ d'une charge ponctuelle ?", v:"E = {{k·∣q∣|d²}}"},
 {r:"Sens du champ d'une charge positive ?", v:"Il s'éloigne de la charge."},
 {r:"Force sur une charge négative ?", v:"De sens contraire à E."},
 {r:"Superposition ?", v:"Le champ total est la somme vectorielle des champs."},
 {r:"Ligne de champ ?", v:"Courbe tangente à E en chaque point, orientée comme E."},
 {r:"Départ et arrivée des lignes ?", v:"Des charges + vers les charges −."},
 {r:"Champ uniforme ?", v:"Même direction, même sens, même valeur partout."},
 {r:"Champ entre deux plaques ?", v:"Uniforme, de la plaque + vers la plaque −."},
 {r:"Pendule dans un champ horizontal ?", v:"tan θ = {{∣q∣·E|m·g}}"},
 {r:"Goutte immobile ?", v:"∣q∣·E = m·g"},
 {r:"Champ nul, charges de même signe ?", v:"Entre les deux charges, plus près de la plus petite."}
];
ESSENTIEL['1bac/sm/champelec'] = [
 "Électriser un corps, c'est lui faire gagner ou perdre des électrons : q = ± N·e.",
 "Loi de Coulomb : F = {{k·∣q_{A}·q_{B}∣|d²}}. Même signe : répulsion ; signes contraires : attraction.",
 "Vecteur champ : E = {{F|q}}. Une charge négative subit une force de sens contraire à E.",
 "Charge ponctuelle : E = {{k·∣q∣|d²}}. Le champ s'éloigne d'une charge + et va vers une charge −.",
 "Plusieurs charges : on additionne les vecteurs champs, pas leurs valeurs.",
 "Champ uniforme entre deux plaques : pendule, tan θ = {{∣q∣·E|m·g}} ; goutte immobile, ∣q∣·E = m·g."
];
METHODES['1bac/sm/champelec'] = [
 {id:"elec", titre:"Expliquer une électrisation", quand:"Frottement, influence, nombre d'électrons.",
  etapes:["Dire quel corps a gagné les électrons.","Donner le signe des charges.","Calculer N = {{∣q∣|e}}.","Vérifier que la charge totale est conservée."],
  exemple:"−4,8 nC : 3,0 × 10^{10} électrons en excès.",
  piege:"Les protons ne se déplacent pas.", ex:"Application 1 : Ex 1 · Application 2 : Ex 7 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 10"},
 {id:"cont", titre:"Étudier un contact entre deux sphères", quand:"Deux sphères métalliques identiques se touchent.",
  etapes:["Additionner les charges avec leurs signes.","Diviser par 2.","Appliquer la loi de Coulomb avec les nouvelles charges."],
  exemple:"+8 nC et −2 nC : +3 nC chacune.",
  piege:"Garder les signes dans l'addition.", ex:"Application 2 : Ex 3 · Travail 2 : Ex 1 · Entraînement 2 : Ex 1"},
 {id:"coul", titre:"Utiliser la loi de Coulomb", quand:"On cherche une force, une charge ou une distance.",
  etapes:["Trouver le sens : attraction ou répulsion.","Écrire la loi et isoler l'inconnue.","Convertir en coulombs et en mètres.","Si la charge est en équilibre, relier F aux autres forces."],
  exemple:"40 nC et 60 nC à 3,0 cm : 24 mN.",
  piege:"Mettre la distance au carré après la conversion.", ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 2 · Travail 1 : Ex 1, 10 · Travail 2 : Ex 2, 8, 9 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 5, 7"},
 {id:"champ", titre:"Calculer un champ ou une force", quand:"Une charge ponctuelle crée un champ en M.",
  etapes:["Tracer E : il s'éloigne d'une charge +, va vers une charge −.","Calculer E = {{k·∣q∣|d²}}.","Force sur q' : F = ∣q'∣·E.","Inverser le sens si q' est négative."],
  exemple:"5,0 nC à 3,0 cm : 5,0 × 10^{4} N·C^{−1}.",
  piege:"Ne pas confondre la charge source et la charge qui subit.", ex:"Application 1 : Ex 4, 7 · Travail 2 : Ex 10 · Entraînement 2 : Ex 6"},
 {id:"super", titre:"Additionner deux champs", quand:"Deux charges ou deux sources agissent au même point.",
  etapes:["Tracer chaque champ au point étudié.","Calculer les deux valeurs.","Même sens : ajouter. Sens contraires : soustraire.","Perpendiculaires : Pythagore."],
  exemple:"4,0 et 3,0 × 10^{4} perpendiculaires : 5,0 × 10^{4} N·C^{−1}.",
  piege:"Ne jamais ajouter les valeurs sans regarder les directions.", ex:"Application 2 : Ex 4 · Travail 1 : Ex 2, 4 · Travail 2 : Ex 5 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 4"},
 {id:"nul", titre:"Trouver un point de champ nul", quand:"On cherche où les champs se compensent.",
  etapes:["Chercher la région où les deux champs sont de sens contraires.","Écrire l'égalité des valeurs.","Prendre la racine carrée.","Vérifier que le point est dans la bonne région."],
  exemple:"9 nC et 4 nC à 10 cm : 6 cm de la première.",
  piege:"Signes contraires : le point est à l'extérieur.", ex:"Travail 1 : Ex 3 · Travail 2 : Ex 4 · Entraînement 1 : Ex 8"},
 {id:"geo", titre:"Utiliser une symétrie", quand:"Triangle, carré, rectangle, médiatrice.",
  etapes:["Repérer les distances égales.","Tracer tous les vecteurs champs.","Regrouper ceux qui se compensent.","Projeter les autres sur l'axe de symétrie."],
  exemple:"Centre d'un triangle équilatéral, charges égales : champ nul.",
  piege:"Prendre l'angle entre le vecteur et l'axe choisi.", ex:"Travail 2 : Ex 3 · Entraînement 1 : Ex 1, 11 · Entraînement 2 : Ex 3, 9"},
 {id:"spec", titre:"Lire un spectre", quand:"On donne un dessin de lignes de champ.",
  etapes:["Regarder si les lignes sortent ou arrivent.","En déduire les signes.","Tracer E tangent à la ligne.","Lignes serrées : champ intense."],
  exemple:"Lignes de A vers B : A positive, B négative.",
  piege:"Une ligne de champ n'est pas la trajectoire d'une charge.", ex:"Application 1 : Ex 5 · Application 2 : Ex 1 · Travail 1 : Ex 9 · Entraînement 2 : Ex 12"},
 {id:"unif", titre:"Étudier une charge dans un champ uniforme", quand:"Une charge est entre deux plaques.",
  etapes:["Tracer E de la plaque + vers la plaque −.","F = ∣q∣·E, la même partout.","Donner le sens selon le signe de q.","Comparer au poids."],
  exemple:"3,0 nC dans 2,0 × 10^{4} N·C^{−1} : 6,0 × 10^{−5} N.",
  piege:"Le poids d'un électron est négligeable, pas celui d'une boule.", ex:"Application 1 : Ex 6 · Application 2 : Ex 6 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 8"},
 {id:"pend", titre:"Étudier un pendule ou une bille en équilibre", quand:"Une boule chargée est immobile sous trois forces.",
  etapes:["Faire le bilan : poids, tension ou réaction, force électrostatique.","Écrire que la somme est nulle.","Projeter sur l'horizontale et la verticale.","Diviser : tan θ = {{F|P}} si F est horizontale."],
  exemple:"50 nC, 2,0 × 10^{5} N·C^{−1}, 2,0 g : 27°.",
  piege:"C'est tan θ qui est proportionnelle à E, pas θ.", ex:"Travail 1 : Ex 5, 6 · Travail 2 : Ex 6, 7 · Entraînement 1 : Ex 2, 5 · Entraînement 2 : Ex 11"},
 {id:"goutte", titre:"Étudier une goutte immobile", quand:"Une goutte chargée flotte entre deux plaques horizontales.",
  etapes:["Calculer la masse si elle n'est pas donnée.","Écrire ∣q∣·E = m·g.","La force est vers le haut : trouver le signe de q.","Diviser ∣q∣ par e : on doit trouver un entier."],
  exemple:"q = −4,8 × 10^{−19} C : 3 électrons.",
  piege:"Arrondir le nombre d'électrons à un entier.", ex:"Travail 1 : Ex 7 · Entraînement 1 : Ex 3"},
 {id:"pente", titre:"Exploiter une droite ou une courbe", quand:"On donne F, E ou tan θ sur un graphe.",
  etapes:["Écrire la loi théorique.","Choisir la grandeur qui donne une droite.","Calculer la pente en unités SI.","Identifier la pente et isoler l'inconnue."],
  exemple:"E en fonction de {{1|d²}} : pente = k·∣q∣.",
  piege:"Convertir les cm et les nC avant de calculer la pente.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 8 · Entraînement 1 : Ex 9, 12 · Entraînement 2 : Ex 2"}
];
AIDES['1bac/sm/champelec'] = {
 'application-1': [
  ["Qui gagne, qui perd ?","Seuls les électrons peuvent passer d'un corps à l'autre.","Une charge est un multiple entier de la charge élémentaire.","elec"],
  ["Calculer une force","Convertis les charges en coulombs et la distance en mètres.","La force varie comme l'inverse du carré de la distance.","coul"],
  ["Représenter les forces","Les deux forces sont portées par la droite (AB).","Utilise le principe des actions réciproques.","coul"],
  ["Champ créé par une charge","Une charge positive crée un champ qui s'éloigne d'elle.","La force et le champ sont opposés si la charge est négative.","champ"],
  ["Reconnaître un spectre","Une ligne de champ sort d'une charge positive.","En un point, E est tangent à la ligne qui y passe.","spec"],
  ["Une charge entre deux plaques","Le champ va du plus vers le moins.","Uniforme : même direction, même sens, même valeur partout.","unif"],
  ["Vers la charge inconnue","Le champ est le rapport de la force à la charge.","Le champ ne dépend pas de la charge qui le détecte.","champ"]
 ],
 'application-2': [
  ["Vrai ou faux ?","Pense aux échanges d'électrons et au carré de la distance.","En un point, le champ a une seule direction.","spec"],
  ["À quelle distance ?","Isole d au carré, puis prends la racine.","Le microcoulomb vaut un millionième de coulomb.","coul"],
  ["Le contact de deux boules","La charge totale se conserve.","Deux boules identiques se partagent la charge en deux parts égales.","cont"],
  ["Le champ au milieu","Dessine chaque champ comme si l'autre charge n'existait pas.","Ensuite, fais la somme vectorielle.","super"],
  ["Une droite qui donne le champ","Convertis les nanocoulombs et les micronewtons avant de calculer.","Compare la droite à la relation entre F, q et E.","pente"],
  ["L'électron et son poids","La charge de l'électron est négative.","Pour comparer deux forces, calcule leur rapport.","unif"],
  ["Lire un électroscope","Le métal laisse circuler les électrons.","Influence : la charge totale reste nulle. Contact : elle change.","elec"]
 ],
 'travail-1': [
  ["L'atome d'hydrogène","Écris les deux lois avec le même r.","Dans le rapport, simplifie avant de calculer.","coul"],
  ["Trois charges sur une droite","Étudie l'action de A seule, puis celle de B seule.","Deux forces de même sens s'ajoutent.","super"],
  ["Où le champ s'annule-t-il ?","Compare les sens des deux champs dans chaque région.","Le point est plus proche de la petite charge.","nul"],
  ["Deux champs perpendiculaires","Place les deux vecteurs en M, pas sur les charges.","Les deux champs forment un angle droit : utilise Pythagore.","super"],
  ["Un pendule entre deux plaques","La boule va vers la plaque qui l'attire.","Projette sur l'horizontale et sur la verticale, puis divise.","pend"],
  ["Deux pendules identiques","Fais le bilan des forces sur une seule boule.","La distance entre les boules est le double du côté opposé à α.","pend"],
  ["La goutte d'huile","La force électrostatique compense le poids.","Une charge est un nombre entier de fois e.","goutte"],
  ["Vérifier la loi en inverse du carré","Convertis d en mètres avant de prendre l'inverse du carré.","Compare la pente à la formule du champ d'une charge.","pente"],
  ["Lire une carte de champ","Compte les lignes qui touchent chaque charge.","Lignes serrées : champ intense.","spec"],
  ["La copie à corriger","Vérifie les unités, le carré et le signe.","Ne confonds pas le champ créé et la force subie.","coul"]
 ],
 'travail-2': [
  ["Trois sphères et deux contacts","À chaque contact, la charge totale des deux sphères se partage en deux.","Perdre une charge positive, c'est gagner des électrons.","cont"],
  ["La bille en lévitation","À l'équilibre, les deux forces verticales ont la même valeur.","La distance est proportionnelle à l'inverse de la racine de la masse.","coul"],
  ["Le champ d'un dipôle sur la médiatrice","Les deux champs ont la même valeur : la figure est symétrique.","Projette les deux vecteurs sur la direction (AB).","geo"],
  ["Un point nul à l'extérieur","Étudie les trois régions de la droite.","Prends la racine carrée des deux membres.","nul"],
  ["Deux champs uniformes croisés","Les deux champs sont perpendiculaires.","La force est opposée à E pour une charge négative.","super"],
  ["Trouver le champ avec un pendule","La boule s'écarte dans le sens de la force.","C'est la tangente de l'angle qui est proportionnelle au champ.","pend"],
  ["Bille sur un plan incliné","Sans frottement, la réaction est perpendiculaire au plan.","Projette sur l'horizontale et sur la verticale.","pend"],
  ["Les ions du sel","Un nanomètre vaut un milliardième de mètre.","Utilise la symétrie avant de calculer.","coul"],
  ["La balance de cuisine","La balance convertit une force verticale en masse.","Change en unités SI : grammes, centimètres, nanocoulombs.","coul"],
  ["Avant l'étincelle","Le champ est le plus grand à la surface de la sphère.","Utilise la proportionnalité avec le carré du rayon.","champ"]
 ],
 'entrainement-1': [
  ["Quatre charges sur un carré","Le centre est à la même distance des quatre sommets.","Regroupe les charges deux par deux, sur chaque diagonale.","geo"],
  ["Deux pendules qui s'attirent","Chaque boule est tirée vers l'autre.","Ajoute les deux écarts horizontaux à la distance des boules.","pend"],
  ["Mesurer la charge élémentaire","Cherche un diviseur commun à toutes les charges.","Seule la charge ajoutée crée le déséquilibre.","goutte"],
  ["Le champ sur l'axe de deux charges opposées","Écris les deux distances en fonction de x et de a.","Réduis au même dénominateur et développe les carrés.","super"],
  ["Un champ oblique","La force a une composante vers le haut qui allège la boule.","Divise les deux équations projetées.","pend"],
  ["Retenue par une charge fixe","Projette sur la direction de la pente.","À 90°, on retrouve la bille en lévitation.","coul"],
  ["Une pièce de cuivre chargée","Quantité de matière d'abord, puis nombre d'atomes.","Compare les ordres de grandeur.","elec"],
  ["Une troisième charge pour tout équilibrer","Commence par l'équilibre de Q : sa charge se simplifie.","Puis écris l'équilibre de A pour trouver la valeur de Q.","nul"],
  ["Exploiter une courbe","Choisis un point de la courbe qui tombe sur le quadrillage.","Le produit E × d² est constant.","pente"],
  ["Le dépoussiéreur électrostatique","Le poids et la force électrostatique sont perpendiculaires.","La force est proportionnelle au nombre d'électrons.","unif"],
  ["Au centre et au sommet du triangle","Une figure qui ne change pas quand on la tourne de 120° ne peut pas avoir de champ au centre.","Projette sur la hauteur issue de C.","geo"],
  ["La balance de Coulomb","Identifie la pente avec la loi de Coulomb.","Après le contact, une seule des deux charges change.","pente"]
 ],
 'entrainement-2': [
  ["Retrouver deux charges","Deux nombres connus par leur somme et leur produit sont les solutions d'une équation du second degré.","Travaille en nanocoulombs pour l'équation.","cont"],
  ["L'angle en fonction du champ","La pente contient q, m et g.","Lis un point éloigné de l'origine pour calculer la pente.","pente"],
  ["Le quatrième sommet du rectangle","Le champ de B a deux composantes.","Le cosinus et le sinus se lisent dans le triangle rectangle.","geo"],
  ["Une charge dans un champ uniforme","Compare en chaque point le sens du champ de Q à celui du champ uniforme.","Au point nul, les deux valeurs sont égales.","super"],
  ["Deux billes et un ressort","Chaque bille est soumise à deux forces horizontales opposées.","La distance entre les billes est la longueur totale du ressort.","coul"],
  ["Près d'un noyau d'or","Le champ se calcule sans utiliser la charge du noyau d'hélium.","Le carré de la distance donne la réponse sans refaire le calcul.","champ"],
  ["La boule suspendue à un dynamomètre","La première colonne donne l'effet du poids seul.","Si un produit reste constant, les grandeurs sont inversement proportionnelles.","coul"],
  ["Un fil sous tension","Le fil tire toujours la boule vers le point d'attache.","Compare la tension avec et sans champ.","unif"],
  ["Le champ sur la médiatrice","Utilise la symétrie pour trouver la direction.","Le sinus de l'angle en A vaut y divisé par AM.","geo"],
  ["Charger sans toucher","Dans un métal, les électrons sont libres de se déplacer.","La loi de Coulomb dépend de la distance.","elec"],
  ["Un pendule remis à la verticale","Le fil est vertical si la somme des forces horizontales est nulle.","La charge q se simplifie dans la dernière égalité.","pend"],
  ["Le vrai du faux sur les lignes de champ","Commence par calculer le champ au milieu.","Reviens toujours à la relation entre F, q et E.","spec"]
 ]
};
SIMS['1bac/sm/champelec'] = 'champe';
/* fin 1bac/sm/champelec */

/* ===== 1ère Bac SE – Physique – Forces électromagnétiques – Loi de Laplace ===== */
FLASH['1bac/se/laplace'] = [
 {r:"Force de Laplace ?", v:"Force subie par un conducteur parcouru par un courant dans un champ magnétique."},
 {r:"Loi de Laplace ?", v:"F = I·L·B·sin α"},
 {r:"Unités dans la loi de Laplace ?", v:"I en ampères, L en mètres, B en teslas, F en newtons."},
 {r:"Que représente L ?", v:"La longueur du conducteur dans le champ."},
 {r:"Direction de la force ?", v:"Perpendiculaire au conducteur et à B."},
 {r:"Point d'application ?", v:"Le milieu de la partie placée dans le champ."},
 {r:"Main droite ?", v:"Pouce : I ; index : B ; majeur : F."},
 {r:"Quand F est-elle nulle ?", v:"Pas de courant, pas de champ, ou conducteur parallèle à B."},
 {r:"Quand F est-elle maximale ?", v:"Quand le conducteur est perpendiculaire à B."},
 {r:"On inverse I ?", v:"La force change de sens."},
 {r:"On inverse I et B ?", v:"La force garde son sens."},
 {r:"Force sur un côté d'une bobine ?", v:"F = N·I·L·B"},
 {r:"Tige suspendue à l'équilibre ?", v:"tan θ = {{F|mg}}"},
 {r:"Balance de Cotton ?", v:"F·d = mg·d'"},
 {r:"Rails inclinés de α, B vertical ?", v:"F = mg·tan α"},
 {r:"Rails inclinés de α, B perpendiculaire aux rails ?", v:"F = mg·sin α"},
 {r:"Travail de la force sur les rails ?", v:"W = F·d = I·L·B·d"},
 {r:"Principe du haut-parleur ?", v:"La force de Laplace fait vibrer la bobine et la membrane."},
 {r:"Principe du moteur ?", v:"Le couple des forces de Laplace fait tourner la bobine."},
 {r:"Rôle du collecteur ?", v:"Inverser le courant dans la bobine à chaque demi-tour."},
 {r:"Couplage électromécanique ?", v:"Conversion entre énergie électrique et énergie mécanique avec un aimant et une bobine."},
 {r:"Conversion dans une dynamo ?", v:"Mécanique vers électrique."}
];
ESSENTIEL['1bac/se/laplace'] = [
 "Un conducteur parcouru par un courant dans un champ magnétique subit la force de Laplace.",
 "F = I·L·B·sin α, avec L la longueur dans le champ.",
 "Main droite : pouce I, index B, majeur F. La force est perpendiculaire au conducteur et à B.",
 "F est nulle si le conducteur est parallèle à B, maximale s'il est perpendiculaire.",
 "Équilibre : somme des forces nulle, ou moments égaux. Mouvement : W = F·d et énergie cinétique.",
 "Moteur et haut-parleur : électrique vers mécanique. Aimant tournant devant une bobine : mécanique vers électrique."
];
METHODES['1bac/se/laplace'] = [
 {id:"force", titre:"Calculer une force de Laplace", quand:"On connaît I, L, B et l'angle, ou F et on cherche une autre grandeur.",
  etapes:["Convertir L en mètres et B en teslas.","Repérer l'angle α entre le conducteur et B.","Appliquer F = I·L·B·sin α.","Pour une inconnue : isoler avant de calculer."],
  exemple:"5,0 A, 12 cm, 40 mT, 90° : 24 mN.",
  piege:"Un conducteur dans la feuille est toujours perpendiculaire à un champ ⊙ ou ⊗.", ex:"Application 1 : Ex 1, 5, 6 · Application 2 : Ex 1, 2 · Travail 2 : Ex 2, 6 · Entraînement 2 : Ex 8"},
 {id:"main", titre:"Trouver le sens de la force", quand:"On connaît le sens de I et celui de B.",
  etapes:["Pouce droit dans le sens du courant.","Index dans le sens de B.","Le majeur, plié, donne F."],
  exemple:"I vers la droite, B ⊙ : F vers le bas.",
  piege:"Avec la main gauche, le résultat est inversé.", ex:"Application 1 : Ex 2 · Application 2 : Ex 3 · Travail 2 : Ex 1 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 7"},
 {id:"inter", titre:"Retrouver le sens de I ou de B", quand:"On connaît le sens de la force ou du mouvement.",
  etapes:["Placer les deux doigts connus.","Lire le doigt qui manque.","Vérifier en refaisant la règle dans l'ordre normal."],
  exemple:"F vers la droite, B ⊙ : courant vers le haut dans la tige.",
  piege:"Pour le générateur, le courant sort par la borne positive.", ex:"Application 1 : Ex 3 · Travail 2 : Ex 5 · Entraînement 2 : Ex 4"},
 {id:"zone", titre:"Trouver la longueur utile", quand:"Le champ n'occupe qu'une partie de l'espace.",
  etapes:["Repérer la zone de champ.","Mesurer la partie du conducteur dans cette zone.","Placer F au milieu de cette partie."],
  exemple:"Fil de 60 cm, zone de 8 cm : L = 0,08 m.",
  piege:"Ne pas prendre toute la longueur du fil.", ex:"Application 2 : Ex 4"},
 {id:"equi", titre:"Étudier une tige suspendue", quand:"La tige est tenue par des fils et s'écarte de la verticale.",
  etapes:["Faire le bilan : poids, tension, force de Laplace.","Écrire que la somme des vecteurs est nulle.","Dans le triangle des forces : tan θ = {{F|mg}}."],
  exemple:"F = 48 mN, mg = 0,12 N : θ ≈ 21,8°.",
  piege:"Convertir la masse en kilogrammes.", ex:"Travail 1 : Ex 1, 6"},
 {id:"incl", titre:"Étudier une tige sur des rails inclinés", quand:"Les rails font un angle α avec l'horizontale.",
  etapes:["Tracer F perpendiculaire à B.","B vertical : F horizontale, F = mg·tan α.","B perpendiculaire aux rails : F parallèle aux rails, F = mg·sin α.","En déduire I."],
  exemple:"α = 15°, m = 20 g, B vertical : F ≈ 54 mN.",
  piege:"Lire l'énoncé : la direction de B change la formule.", ex:"Travail 2 : Ex 3 · Entraînement 1 : Ex 2"},
 {id:"mom", titre:"Utiliser les moments", quand:"Balance de Cotton, tige qui pivote, roue de Barlow.",
  etapes:["Choisir l'axe de rotation.","Calculer chaque moment : force × bras de levier.","À l'équilibre, égaler les moments des deux sens."],
  exemple:"Cotton : F·d = mg·d'.",
  piege:"Une force qui passe par l'axe a un moment nul.", ex:"Travail 1 : Ex 5 · Travail 2 : Ex 4 · Entraînement 1 : Ex 3, 6, 10"},
 {id:"rail", titre:"Analyser les rails de Laplace", quand:"Une tige est posée sur deux rails reliés à un générateur.",
  etapes:["Suivre le courant depuis la borne positive.","Trouver le sens de F avec la main droite.","Prendre L = distance entre les rails.","F doit être parallèle aux rails pour faire avancer la tige."],
  exemple:"4,0 A, 8,0 cm, 50 mT : 16 mN.",
  piege:"La tige dépasse souvent des rails : cette partie ne compte pas.", ex:"Application 1 : Ex 4 · Entraînement 2 : Ex 1"},
 {id:"trav", titre:"Utiliser le travail de la force de Laplace", quand:"La tige se déplace et on cherche une vitesse, une distance ou une puissance.",
  etapes:["Calculer F puis W = F·d.","Ajouter les travaux du poids et des frottements.","Écrire ΔE_{c} = somme des travaux.","Puissance : P = F·v."],
  exemple:"0,15 N sur 40 cm : 60 mJ.",
  piege:"Le travail est négatif si la force s'oppose au mouvement.", ex:"Travail 1 : Ex 3 · Travail 2 : Ex 8 · Entraînement 1 : Ex 1, 11 · Entraînement 2 : Ex 5, 9"},
 {id:"circ", titre:"Relier la force au circuit", quand:"On donne E, r et R.",
  etapes:["Calculer I avec la loi de Pouillet.","Calculer F avec cette intensité.","Si on impose F, chercher d'abord I, puis E ou R."],
  exemple:"6,0 V et 2,0 Ω au total : 3,0 A.",
  piege:"Deux tiges sur les mêmes rails sont en dérivation.", ex:"Travail 1 : Ex 2 · Entraînement 2 : Ex 11"},
 {id:"pente", titre:"Exploiter une droite", quand:"On donne F, x, m ou tan θ en fonction de I, B ou L.",
  etapes:["Calculer la pente en unités SI.","Écrire la loi de la leçon.","Identifier la pente.","Isoler la grandeur cherchée."],
  exemple:"F = f(I) : pente = L·B.",
  piege:"Convertir mN, cm et g avant de calculer la pente.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 4 · Travail 2 : Ex 7 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 3"},
 {id:"cadre", titre:"Étudier une bobine dans un champ", quand:"Une bobine rectangulaire est en partie dans le champ.",
  etapes:["Chercher les côtés placés dans le champ.","Les forces sur les deux côtés verticaux se compensent.","Côté horizontal : F = N·I·L·B.","Dynamomètre : ajouter ou retrancher F au poids."],
  exemple:"80 spires, 0,75 A, 6,0 cm, 0,10 T : 0,36 N.",
  piege:"Si toute la bobine est dans un champ uniforme, la résultante est nulle.", ex:"Application 2 : Ex 6 · Travail 1 : Ex 7 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 2"},
 {id:"mot", titre:"Étudier la bobine d'un moteur", quand:"Une bobine tourne entre deux pôles.",
  etapes:["Placer ⊙ et ⊗, puis B de N vers S.","Trouver les deux forces opposées.","Moment du couple : F × distance entre les droites d'action.","Puissance : moment × ω."],
  exemple:"0,80 N à 3,0 cm : 0,024 N·m.",
  piege:"Le moment est nul quand le plan de la bobine est perpendiculaire à B.", ex:"Application 2 : Ex 7 · Entraînement 1 : Ex 5 · Entraînement 2 : Ex 10"},
 {id:"hp", titre:"Étudier un haut-parleur", quand:"Une bobine liée à une membrane est dans un champ radial.",
  etapes:["Longueur du fil : L = N·π·D.","Force : F = I·L·B.","Trouver son sens en haut et en bas de la coupe.","Courant alternatif : la membrane vibre à la même fréquence."],
  exemple:"60 spires de 2,5 cm : 4,7 m de fil.",
  piege:"Avec une pile, la membrane se déplace mais ne vibre pas.", ex:"Travail 1 : Ex 8 · Entraînement 1 : Ex 8"},
 {id:"conv", titre:"Faire un bilan d'énergie", quand:"On parle de moteur, de dynamo, de rendement.",
  etapes:["Nommer l'énergie reçue et l'énergie utile.","Écrire : reçue = utile + pertes.","Rendement = {{utile|reçue}}."],
  exemple:"Reçu 6,0 W, utile 5,0 W : 83 %.",
  piege:"Le rendement est toujours inférieur à 100 %.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 9 · Travail 2 : Ex 9 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 6, 12"}
];
AIDES['1bac/se/laplace'] = {
 'application-1': [
  ["Calculer une force de Laplace","Convertis la longueur en mètres et le champ en teslas.","L'angle est celui entre le conducteur et B.","force"],
  ["Trouver le sens de la force","La force est perpendiculaire au conducteur et à B.","Main droite : pouce pour I, index pour B, majeur pour F.","main"],
  ["Compléter le schéma","Place d'abord les deux doigts connus.","Essaie un sens, puis change-le si la force obtenue est à l'envers.","inter"],
  ["Les rails de Laplace","Seule la partie de la tige entre les rails est parcourue par le courant.","Applique la main droite en suivant le courant de M vers N.","rail"],
  ["Quelle intensité ?","Isole I avant de remplacer.","Le poids se calcule avec la masse en kilogrammes.","force"],
  ["Trois phrases à juger","Relis la formule : quels facteurs peuvent l'annuler ?","Pense à la direction donnée par le majeur.","force"],
  ["Qui convertit quoi ?","Demande-toi ce qu'on fournit à l'appareil : un courant ou un mouvement ?","Le moteur et la dynamo font des conversions inverses.","conv"]
 ],
 'application-2': [
  ["Le tableau à compléter","Écris la formule, puis isole la grandeur cherchée.","Les millinewtons et les milliteslas portent le même facteur 10^{−3}.","force"],
  ["L'angle compte","Le sinus de 45° vaut environ 0,71.","La force est perpendiculaire au plan qui contient le conducteur et B.","force"],
  ["Dans un aimant en U","À l'extérieur d'un aimant, B va du nord vers le sud.","Pointe le pouce vers toi et l'index vers le bas.","main"],
  ["La longueur utile","Seule la partie du fil placée dans le champ subit une force.","La force s'applique au milieu de cette partie.","zone"],
  ["La force en fonction du courant","Prends un point éloigné de l'origine pour la pente.","Compare F = k·I et F = I·L·B.","pente"],
  ["Une bobine carrée","Les forces des spires s'ajoutent.","Regarde le sens du courant dans le côté du bas.","cadre"],
  ["La bobine d'un moteur","Le champ va du pôle nord vers le pôle sud.","Deux forces de sens contraires, de part et d'autre de l'axe, font tourner la bobine.","mot"]
 ],
 'travail-1': [
  ["La tige suspendue","Main droite : pouce vers toi, index vers le bas.","Additionne les trois forces bout à bout : elles forment un triangle rectangle.","equi"],
  ["Les rails dans un circuit","Le courant sort du générateur par la borne positive.","Calcule d'abord l'intensité nécessaire, puis la f.é.m.","circ"],
  ["Le travail de la force de Laplace","La force est constante : son travail vaut F·d.","Applique le théorème de l'énergie cinétique.","trav"],
  ["Vérifier la loi de Laplace","Convertis les longueurs en mètres pour la pente.","On ne change qu'une grandeur à la fois.","pente"],
  ["La balance de Cotton","Une balance est en équilibre quand les deux moments sont égaux.","Attention : 10 mg = 10^{−5} kg.","mom"],
  ["Un fil qui flotte","Écris l'équilibre pour une longueur L, puis simplifie.","Appelle µ la masse d'un mètre de fil.","equi"],
  ["La bobine et le dynamomètre","Le dynamomètre mesure le poids plus la force de Laplace dirigée vers le bas.","Il y a N conducteurs parcourus par le même courant.","cadre"],
  ["La bobine du haut-parleur","Une spire a pour longueur π·D.","Applique la main droite en haut, puis vérifie en bas.","hp"],
  ["Le moteur d'un ventilateur","Fais le bilan : reçu = utile + perdu.","Pour une rotation, la puissance vaut le moment multiplié par ω.","conv"]
 ],
 'travail-2': [
  ["Six conducteurs, six forces","Un champ perpendiculaire à la feuille est perpendiculaire à tous les conducteurs de la feuille.","La main droite s'utilise même quand le conducteur est oblique.","main"],
  ["Un fil dans un solénoïde","Le champ du solénoïde se calcule avec la leçon précédente.","Deux grandeurs changent dans I·L·B.","force"],
  ["Équilibre sur un plan incliné","La force est perpendiculaire à B, donc elle n'est pas parallèle aux rails ici.","Trace le triangle des forces : l'angle α y apparaît.","incl"],
  ["La tige pivotante","Le poids s'applique au milieu de la tige.","Le bras de levier du poids est OG·sin θ.","mom"],
  ["Retrouver les bornes du générateur","Tu connais F et B : cherche le pouce.","Le courant sort du générateur par la borne positive.","inter"],
  ["Une ligne électrique et le champ terrestre","Une droite perpendiculaire à un plan est perpendiculaire à toutes les droites de ce plan.","Exprime la force et le poids pour la même longueur.","force"],
  ["Deux droites sur un graphe","Quelle grandeur joue le rôle du coefficient directeur ?","Divise chaque pente par la longueur du conducteur.","pente"],
  ["Rails avec frottements","À vitesse constante, les forces se compensent.","Le travail d'une force de frottement est négatif.","trav"],
  ["De l'éolienne à la lampe","Que reçoit l'aimant ? Que fournit la bobine ?","Le rendement est le quotient de la puissance utile par la puissance reçue.","conv"]
 ],
 'entrainement-1': [
  ["La tige accélère, puis freine","Fais le bilan des forces horizontales.","Hors du champ, seul le frottement travaille.","trav"],
  ["Deux orientations du champ","Commence par tracer F perpendiculaire à B dans chaque cas.","En (a), trace le triangle des forces ; en (b), projette sur la pente.","incl"],
  ["Étalonner une balance de Cotton","La masse doit être en kilogrammes pour calculer la pente.","Une force dont la droite passe par l'axe ne fait pas tourner.","mom"],
  ["Une bobine qui s'enfonce dans le champ","Compare les courants dans le côté du haut et dans celui du bas.","La résultante est nulle quand toute la bobine est dans un champ uniforme.","cadre"],
  ["Du couple au moteur","Le moment d'un couple vaut F multiplié par la distance entre les deux droites d'action.","Convertis la vitesse de rotation en radians par seconde.","mot"],
  ["La roue de Barlow","Le rayon OA joue le rôle d'un conducteur rectiligne.","Regarde de quel côté part le bas de la roue.","mom"],
  ["Deux câbles côte à côte","Le câble 1 crée le champ, le câble 2 subit la force.","La force contient le produit des deux intensités.","main"],
  ["Le haut-parleur en chiffres","Le déplacement se calcule par proportionnalité.","Un son demande une vibration de la membrane.","hp"],
  ["L'angle et l'intensité","Le poids est vertical et la force de Laplace horizontale.","Compare l'équation de la droite avec la relation de la question 1.","pente"],
  ["La balançoire conductrice","Une force parallèle à l'axe a un moment nul.","Le bras de levier de F est a·cos θ, celui du poids de la base est a·sin θ.","mom"],
  ["Une tige qui monte la pente","Écris le théorème de l'énergie cinétique entre le départ et 80 cm.","Après la coupure, seul le poids travaille.","trav"],
  ["Synthèse : la voiture électrique miniature","Utilise la loi de Pouillet avec un moteur.","Pour une translation, la puissance vaut F·v.","conv"]
 ],
 'entrainement-2': [
  ["Cinq modifications","Reviens chaque fois à F = I·L·B·sin α.","Vérifie toujours si la force peut faire avancer la tige le long des rails.","rail"],
  ["Une boucle triangulaire","Mets les trois vecteurs bout à bout : quelle figure forment-ils ?","Applique la main droite côté par côté.","cadre"],
  ["La tige et le ressort","À l'équilibre, la force du ressort compense la force de Laplace.","Convertis les centimètres en mètres avant de calculer la pente.","pente"],
  ["Une balance électronique pour mesurer B","Traduis la variation d'affichage en newtons.","L'aimant agit sur le fil et le fil agit sur l'aimant avec des forces opposées.","inter"],
  ["La tige soulève une masse","Au repos, la tension du fil est égale au poids de M.","Applique le théorème à l'ensemble tige et masse.","trav"],
  ["Le treuil électrique","À vitesse constante, la force qui soulève est égale au poids.","Bilan : électrique = utile + Joule + frottements.","conv"],
  ["Le câble du puits","Traite chaque composante du champ séparément.","Place ta main droite dans l'espace : le nord devant toi, l'est à ta droite.","main"],
  ["La force en fonction de l'angle","Un même sinus correspond à deux angles entre 0° et 180°.","La valeur maximale correspond à sin α = 1.","force"],
  ["Une tige lancée contre la force","Le travail de la force est négatif pendant le freinage.","Compare l'énergie cinétique au travail maximal possible dans la zone.","trav"],
  ["Le galvanomètre à cadre mobile","Le moment d'un couple vaut la force multipliée par la distance entre les deux forces.","À l'équilibre, le moment du ressort est égal à celui du couple de Laplace.","mot"],
  ["Deux tiges sur les mêmes rails","Les deux tiges sont montées en dérivation.","Quand on retire une tige, la résistance équivalente change.","circ"],
  ["Synthèse : une pompe sans pièce mobile","Le liquide joue le rôle de la tige des rails de Laplace.","La pression est le quotient de la force par la surface.","conv"]
 ]
};
SIMS['1bac/se/laplace'] = 'laplace';
/* fin 1bac/se/laplace */

/* ===== 1ère Bac SE – Physique – Champ magnétique créé par un courant électrique ===== */
FLASH['1bac/se/champcourant'] = [
 {r:"Effet d'un courant sur une aiguille aimantée ?", v:"Il la fait dévier : le courant crée un champ magnétique."},
 {r:"Lien entre B et I ?", v:"B est proportionnel à I : B = k·I."},
 {r:"Valeur de µ_{0} ?", v:"4π × 10^{−7} SI."},
 {r:"Lignes de champ d'un fil ?", v:"Des cercles centrés sur le fil."},
 {r:"Champ d'un fil à la distance d ?", v:"B = {{µ_{0}·I|2π·d}}"},
 {r:"Main droite pour un fil ?", v:"Pouce : courant ; doigts : champ."},
 {r:"Main droite pour une bobine ?", v:"Doigts : courant ; pouce : champ."},
 {r:"Observateur d'Ampère ?", v:"Le courant va des pieds à la tête ; il regarde M ; son bras gauche montre B."},
 {r:"Que signifie ⊙ ?", v:"Courant ou champ dirigé vers nous."},
 {r:"Que signifie ⊗ ?", v:"Courant ou champ dirigé vers l'arrière."},
 {r:"Bobine plate ?", v:"N spires serrées, d'épaisseur très petite devant le rayon."},
 {r:"Champ au centre d'une bobine plate ?", v:"B = {{µ_{0}·N·I|2R}}"},
 {r:"Champ dans un solénoïde long ?", v:"B = µ_{0}·n·I"},
 {r:"Que vaut n ?", v:"{{N|L}} : nombre de spires par mètre."},
 {r:"Solénoïde long ?", v:"Longueur grande devant le rayon, en pratique L ≥ 10R."},
 {r:"Champ à l'intérieur d'un solénoïde ?", v:"Uniforme, parallèle à l'axe."},
 {r:"Face nord d'une bobine ?", v:"Le champ en sort ; vu de face, le courant tourne en sens inverse des aiguilles d'une montre."},
 {r:"Face sud ?", v:"Le champ y entre ; le courant tourne dans le sens des aiguilles d'une montre."},
 {r:"Comment échanger les faces ?", v:"On inverse le sens du courant."},
 {r:"Deux fils, courants de même sens : champ au milieu ?", v:"Nul si les intensités sont égales."},
 {r:"Déviation d'une aiguille dans une bobine ?", v:"tan α = {{B_{b}|B_{H}}}"},
 {r:"Avantage d'une bobine sur un aimant ?", v:"Son champ est réglable et disparaît quand on ouvre le circuit."}
];
ESSENTIEL['1bac/se/champcourant'] = [
 "Un courant crée un champ magnétique ; en un point, B est proportionnel à I.",
 "Fil rectiligne : cercles centrés sur le fil, B = {{µ_{0}·I|2π·d}}.",
 "Centre d'une bobine plate : B = {{µ_{0}·N·I|2R}}, suivant l'axe.",
 "Solénoïde long : champ uniforme à l'intérieur, B = µ_{0}·{{N|L}}·I.",
 "Main droite. Fil : pouce = courant. Bobine : pouce = champ.",
 "Le champ sort par la face nord d'une bobine et entre par la face sud."
];
METHODES['1bac/se/champcourant'] = [
 {id:"prop", titre:"Utiliser la proportionnalité entre B et I", quand:"On connaît B pour une intensité et on change l'intensité.",
  etapes:["Calculer k = {{B|I}}.","Écrire B' = k·I'.","Vérifier que le circuit et le point n'ont pas changé."],
  exemple:"1,5 mT pour 0,60 A donne 3,0 mT pour 1,2 A.",
  piege:"k change si on change de point ou de bobine.", ex:"Application 1 : Ex 7 · Application 2 : Ex 1 · Entraînement 2 : Ex 1"},
 {id:"fil", titre:"Calculer le champ d'un fil", quand:"Le conducteur est long et droit.",
  etapes:["Repérer la distance d entre le point et le fil.","Convertir d en mètres.","Appliquer B = {{µ_{0}·I|2π·d}}.","Pour chercher I : I = {{2π·d·B|µ_{0}}}."],
  exemple:"5,0 A à 2,0 cm : 50 µT.",
  piege:"d est la distance perpendiculaire au fil.", ex:"Application 1 : Ex 1 · Application 2 : Ex 2 · Travail 2 : Ex 8 · Entraînement 1 : Ex 9"},
 {id:"sens", titre:"Trouver le sens du champ d'un fil", quand:"On connaît le sens du courant, ou l'inverse.",
  etapes:["Placer le pouce droit dans le sens du courant.","Les doigts donnent le sens des cercles.","Tracer B tangent au cercle, au point demandé."],
  exemple:"Courant ⊙ : cercles en sens inverse des aiguilles d'une montre.",
  piege:"Utiliser la main gauche donne le résultat contraire.", ex:"Application 1 : Ex 2 · Application 2 : Ex 5 · Travail 2 : Ex 1"},
 {id:"plate", titre:"Calculer le champ d'une bobine plate", quand:"Les spires ont le même centre.",
  etapes:["Relever N, R et I.","Convertir R en mètres.","Appliquer B = {{µ_{0}·N·I|2R}}.","Isoler N, R ou I si besoin."],
  exemple:"N = 50, R = 10 cm, I = 0,80 A : 0,25 mT.",
  piege:"R est le rayon, pas le diamètre.", ex:"Application 1 : Ex 3, 4 · Application 2 : Ex 6 · Travail 2 : Ex 7 · Entraînement 2 : Ex 12"},
 {id:"sol", titre:"Calculer le champ d'un solénoïde", quand:"Les spires sont réparties sur une longueur L.",
  etapes:["Calculer n = {{N|L}} avec L en mètres.","Appliquer B = µ_{0}·n·I.","Vérifier que le solénoïde est long."],
  exemple:"400 spires sur 50 cm et 2,0 A : 2,0 mT.",
  piege:"Le rayon n'intervient pas.", ex:"Application 1 : Ex 5 · Application 2 : Ex 3 · Travail 1 : Ex 4 · Travail 2 : Ex 3 · Entraînement 2 : Ex 4"},
 {id:"face", titre:"Reconnaître les faces d'une bobine", quand:"On demande la face nord, une attraction ou une répulsion.",
  etapes:["Placer les doigts de la main droite dans le sens du courant.","Le pouce donne B : il sort par la face nord.","Raisonner ensuite comme avec un aimant droit."],
  exemple:"Courant vers le bas sur les spires visibles : face nord à droite.",
  piege:"Regarder le courant sur la partie visible des spires.", ex:"Application 1 : Ex 6 · Travail 1 : Ex 7 · Travail 2 : Ex 9"},
 {id:"spec", titre:"Reconnaître un circuit à son spectre", quand:"On montre des lignes de champ.",
  etapes:["Chercher des cercles : fil rectiligne.","Chercher des lignes parallèles : intérieur d'un solénoïde.","Une seule paire de points entourés : spire."],
  exemple:"Le spectre d'un solénoïde ressemble à celui d'un aimant droit.",
  piege:"Deux lignes de champ ne se coupent jamais.", ex:"Application 2 : Ex 7"},
 {id:"supe", titre:"Additionner les champs de plusieurs courants", quand:"Il y a deux fils, deux bobines ou un fil et une bobine.",
  etapes:["Calculer chaque valeur séparément.","Tracer chaque vecteur avec la main droite.","Même sens : ajouter ; sens contraires : retrancher.","Perpendiculaires : B = √(B_{1}^{2} + B_{2}^{2})."],
  exemple:"Deux fils de 8,0 A, même sens : champ nul au milieu.",
  piege:"Ne pas ajouter les valeurs sans schéma.", ex:"Travail 1 : Ex 2, 9 · Travail 2 : Ex 4 · Entraînement 1 : Ex 1, 2, 8, 10 · Entraînement 2 : Ex 2, 5, 6, 7, 9"},
 {id:"devi", titre:"Étudier la déviation d'une boussole", quand:"Un courant agit sur une aiguille soumise à B_{H}.",
  etapes:["Chercher la direction du champ du courant.","S'il est perpendiculaire à B_{H} : tan α = {{B|B_{H}}}.","S'il a la même direction : ajouter ou retrancher les valeurs."],
  exemple:"B = B_{H} : déviation de 45°.",
  piege:"Quand I double, c'est tan α qui double, pas α.", ex:"Travail 1 : Ex 6, 8 · Travail 2 : Ex 2 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 11"},
 {id:"pente", titre:"Exploiter une droite", quand:"On donne un graphe ou un tableau de mesures.",
  etapes:["Choisir deux points de la droite.","Calculer le coefficient directeur avec son unité.","L'identifier dans la formule.","En déduire la grandeur cherchée."],
  exemple:"B = f(I) pour un solénoïde : pente = µ_{0}·n.",
  piege:"Convertir les mT et les µT en teslas.", ex:"Application 2 : Ex 4 · Travail 1 : Ex 1, 3 · Travail 2 : Ex 6 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 10"},
 {id:"graph", titre:"Lire une courbe B en fonction de la position", quand:"La sonde se déplace sur un axe.",
  etapes:["Repérer le maximum ou le palier.","Palier : champ uniforme.","Pour deux sources, lire les deux valeurs à la même abscisse et les additionner."],
  exemple:"Au bord d'un solénoïde long, B vaut la moitié de la valeur au centre.",
  piege:"Bien lire les unités des axes.", ex:"Entraînement 1 : Ex 5 · Entraînement 2 : Ex 3"},
 {id:"fabr", titre:"Calculer l'enroulement d'une bobine", quand:"On donne le diamètre du fil ou sa longueur.",
  etapes:["Spires jointives : L = N·δ, donc n = {{1|δ}}.","Longueur du fil : ℓ = N·2π·r.","Plusieurs couches : multiplier n par le nombre de couches."],
  exemple:"Fil de 0,80 mm : 1250 spires par mètre.",
  piege:"Ne pas confondre le rayon du tube et le diamètre du fil.", ex:"Travail 1 : Ex 5 · Entraînement 1 : Ex 4, 7"},
 {id:"circ", titre:"Relier le champ au circuit électrique", quand:"La bobine est branchée à un générateur.",
  etapes:["Calculer I avec la loi d'Ohm ou la loi de Pouillet.","Calculer B avec I.","Vérifier l'intensité maximale et la puissance R·I^{2}."],
  exemple:"E = 12 V, R + r = 6,0 Ω : I = 2,0 A.",
  piege:"La résistance dépend de la longueur du fil.", ex:"Travail 2 : Ex 5 · Entraînement 1 : Ex 11, 12 · Entraînement 2 : Ex 8"},
 {id:"choix", titre:"Choisir la bonne formule", quand:"On ne sait pas quelle relation utiliser.",
  etapes:["Fil droit : distance d.","Spires de même centre : rayon R.","Spires étalées sur une longueur : longueur L.","Écrire la formule littérale, puis convertir."],
  exemple:"50 spires serrées de 10 cm de rayon : bobine plate.",
  piege:"Une bobine courte et large n'est pas un solénoïde long.", ex:""}
];
AIDES['1bac/se/champcourant'] = {
 'application-1': [
  ["Autour d'un fil","Convertis la distance en mètres avant de calculer.","Pour un fil, B est inversement proportionnel à la distance.","fil"],
  ["Le sens du champ autour d'un fil","Main droite : le pouce suit le courant.","B est tangent au cercle, jamais dirigé vers le fil.","sens"],
  ["Au centre d'une spire","Une spire est une bobine plate avec N = 1.","Enroule les doigts de la main droite dans le sens du courant : le pouce donne B.","plate"],
  ["Une bobine plate","R est le rayon, en mètres.","Isole I dans la formule avant de remplacer.","plate"],
  ["Un solénoïde","Le nombre n se calcule avec L en mètres.","B ne dépend pas du rayon du solénoïde.","sol"],
  ["Les faces d'un solénoïde","Pose la main droite sur les spires, les doigts dans le sens du courant.","Le champ sort toujours par la face nord.","face"],
  ["Le champ est proportionnel à l'intensité","Calcule d'abord le quotient de B par I.","Une situation de proportionnalité donne une droite.","prop"]
 ],
 'application-2': [
  ["Compléter les phrases","Relis l'essentiel de la leçon.","Pense au spectre de chaque circuit.","prop"],
  ["Quelle intensité ?","Remplace 50 µT par 50 × 10^{−6} T.","Le produit B·d est constant pour une intensité donnée.","fil"],
  ["Compter les spires","Isole n dans la formule du solénoïde.","N = n·L, avec L en mètres.","sol"],
  ["Lire un graphe","Choisis un point de la droite facile à lire.","Compare B = k·I et B = µ_{0}·n·I.","pente"],
  ["La boussole sous le fil","Imagine la main droite autour du fil, pouce dans le sens du courant.","Au-dessus et au-dessous du fil, B a des sens opposés.","sens"],
  ["Comparer deux bobines plates","B est proportionnel à N et inversement proportionnel à R.","Dans un rapport, µ_{0} et I se simplifient.","plate"],
  ["À chaque spectre son circuit","Un seul de ces spectres est formé de cercles centrés.","Champ uniforme = lignes parallèles.","spec"]
 ],
 'travail-1': [
  ["Vérifier la loi du fil rectiligne","Une droite qui passe par l'origine traduit une proportionnalité.","Compare la droite à la formule du fil : que vaut le coefficient ?","pente"],
  ["Deux fils parallèles","Trace d'abord les deux cercles qui passent par O.","Entre deux fils parcourus dans le même sens, les champs sont opposés.","supe"],
  ["Étudier un solénoïde","Trace la droite qui passe au plus près de tous les points.","Le coefficient directeur est égal à µ_{0}·N divisé par L.","pente"],
  ["Le champ le long de l'axe","Le solénoïde occupe l'intervalle de 10 cm à 50 cm.","Utilise la valeur au centre dans la formule du solénoïde.","sol"],
  ["Fabriquer un solénoïde","Dans une couche, chaque spire occupe une longueur égale au diamètre du fil.","Une deuxième couche double le nombre de spires par mètre.","fabr"],
  ["La bobine et la boussole","Le champ de la bobine est perpendiculaire à son plan.","tan α = B_{b} sur B_{H}.","devi"],
  ["Un solénoïde et un aimant","Main droite sur les spires visibles, doigts vers le haut.","Raisonne comme avec deux aimants.","face"],
  ["Sous une ligne électrique","Sous un fil horizontal, le champ est horizontal et perpendiculaire au fil.","Une boussole ne dévie que si le champ ajouté n'a pas la direction de B_{H}.","devi"],
  ["Deux bobines plates de même centre","Les deux champs sont portés par le même axe.","Champ nul : les deux valeurs sont égales.","supe"]
 ],
 'travail-2': [
  ["Retrouver le sens du courant","Utilise la main droite « à l'envers » : pars de B pour trouver I.","Pour une bobine, le pouce donne B et les doigts donnent le courant.","sens"],
  ["Un fil vertical et quatre positions","Dessine la vue de dessus avec le fil représenté par un cercle et un point.","Additionne les vecteurs, pas les valeurs.","devi"],
  ["Classer des solénoïdes","Seul le produit n·I compte pour comparer.","Vérifie que la longueur est en mètres.","sol"],
  ["Le point où le champ est nul","La distance de M au fil 2 est D − x.","Produit en croix, puis résous l'équation.","supe"],
  ["Un solénoïde dans un circuit","Loi de Pouillet : E divisé par la somme des résistances.","Cherche d'abord l'intensité qui donne le champ voulu.","circ"],
  ["Mesurer le champ terrestre avec un solénoïde","L'aiguille prend la direction du champ résultant.","Le coefficient directeur est égal à µ_{0}·n divisé par B_{H}.","pente"],
  ["L'influence du nombre de spires","Calcule B sur N pour chaque colonne.","Isole R dans la formule de la bobine plate.","plate"],
  ["Mesurer un courant sans couper le fil","Le capteur est près d'un fil rectiligne : quelle formule ?","Pense à la superposition des champs.","fil"],
  ["Deux bobines suspendues","Chaque bobine se comporte comme un petit aimant.","Faces de noms différents : attraction.","face"]
 ],
 'entrainement-1': [
  ["Trois fils aux sommets d'un triangle","Le champ d'un fil est perpendiculaire à la droite qui joint le fil au point.","Si la somme des trois est nulle, que vaut la somme de deux d'entre eux ?","supe"],
  ["Deux fils vus sous un angle droit","Deux droites perpendiculaires à deux droites perpendiculaires sont perpendiculaires.","Pythagore pour la valeur, tangente pour l'angle.","supe"],
  ["Annuler le champ terrestre","Deux champs se compensent s'ils ont même valeur et des sens opposés.","Le champ terrestre a aussi une composante verticale.","devi"],
  ["De la bobine de fil au solénoïde","Chaque spire utilise une longueur de fil 2πr.","Longueur du solénoïde = nombre de spires × diamètre du fil.","fabr"],
  ["Deux bobines pour un champ uniforme","Le maximum d'une courbe correspond au centre de la bobine.","Pour chaque abscisse, lis les deux valeurs puis ajoute-les.","graph"],
  ["Un graphe qui ne passe pas par l'origine","Que mesure la sonde quand le courant est nul ?","Le coefficient directeur ne dépend que de la distance au fil.","pente"],
  ["Le solénoïde d'un appareil IRM","Pars de B = µ_{0}·n·I.","Compare le nombre de spires par mètre à celui d'une seule couche.","fabr"],
  ["Un fil dans l'axe d'un solénoïde","Une ligne de champ du fil est un cercle autour de l'axe.","45° : les deux champs ont la même valeur.","supe"],
  ["La foudre et la boussole","30 kA = 3,0 × 10^{4} A.","Le champ d'un fil vertical est horizontal et tangent au cercle.","fil"],
  ["Le câble coaxial","À l'intérieur de la gaine, il ne reste que le fil central.","À l'extérieur, additionne les champs de deux fils de même axe.","supe"],
  ["Couper un solénoïde en deux","La résistance d'un fil est proportionnelle à sa longueur.","Que devient le nombre de spires par mètre après la coupure ?","circ"],
  ["Synthèse : un compteur de lampes","Loi des nœuds : les intensités des lampes s'ajoutent.","Arrondis le nombre de spires à l'entier supérieur.","circ"]
 ],
 'entrainement-2': [
  ["Cinq phrases à corriger","Reviens à la formule et à la règle de la main droite.","Teste la phrase avec un exemple simple.","prop"],
  ["Quatre fils aux sommets d'un carré","La distance d'un sommet au centre est la moitié de la diagonale.","Groupe les fils deux par deux, sur une même diagonale.","supe"],
  ["À chaque courbe son circuit","Où le champ est-il maximal pour chaque circuit ?","Le palier traduit un champ uniforme.","graph"],
  ["Deux solénoïdes emboîtés","À l'extérieur d'un solénoïde long, son champ est presque nul.","Pour chaque point, demande-toi : dans quel solénoïde est-il ?","sol"],
  ["Faire tourner le champ","Le champ résultant a pour composantes B_{x} et B_{y}.","Projette le champ voulu sur les deux axes.","supe"],
  ["Le tramway","Calcule d'abord la distance du point à chaque fil.","Entre les fils, les champs s'ajoutent ; à l'extérieur, ils se retranchent.","supe"],
  ["Une boucle sur un fil","Traite séparément la boucle (N = 1) et le fil.","Main droite pour le fil : que donne-t-elle au-dessus de lui ?","supe"],
  ["Choisir le bon solénoïde","Calcule d'abord I pour chaque solénoïde.","Vérifie deux limites : l'intensité maximale et la tension.","circ"],
  ["Deux fils croisés","Les deux champs sont perpendiculaires à la feuille : on ajoute ou on retranche.","La distance au fil (Ox) est y ; la distance au fil (Oy) est x.","supe"],
  ["Étalonner une sonde","Remplace B par son expression dans le solénoïde.","Coefficient directeur = a·µ_{0}·n.","pente"],
  ["La boussole qui ne sait plus où aller","Fais une vue de dessus avec le nord en haut.","Champ nul : valeurs égales et sens contraires.","devi"],
  ["Synthèse : la bobine sans étiquette","Le champ de la bobine est perpendiculaire à B_{H}.","Face nord : le courant vu de face tourne en sens inverse des aiguilles d'une montre.","plate"]
 ]
};
SIMS['1bac/se/champcourant'] = 'courant';
/* fin 1bac/se/champcourant */

/* ===== 1ère Bac SM – Chimie – Réactions d'oxydo-réduction ===== */
FLASH['1bac/sm/redox'] = [
 {r:"Oxydant ?", v:"Il capte des électrons : il est réduit."},
 {r:"Réducteur ?", v:"Il cède des électrons : il est oxydé."},
 {r:"Ordre pour une demi-équation en milieu acide ?", v:"Élément, O avec H_{2}O, H avec H^{+}, charge avec e^{−}."},
 {r:"Demi-équation de MnO_{4}^{−} ?", v:"MnO_{4}^{−} + 8 H^{+} + 5 e^{−} ⇌ Mn^{2+} + 4 H_{2}O"},
 {r:"Demi-équation de Cr_{2}O_{7}^{2−} ?", v:"Cr_{2}O_{7}^{2−} + 14 H^{+} + 6 e^{−} ⇌ 2 Cr^{3+} + 7 H_{2}O"},
 {r:"Demi-équation de NO_{3}^{−} et NO ?", v:"NO_{3}^{−} + 4 H^{+} + 3 e^{−} ⇌ NO + 2 H_{2}O"},
 {r:"Demi-équation de O_{2} et H_{2}O ?", v:"O_{2} + 4 H^{+} + 4 e^{−} ⇌ 2 H_{2}O"},
 {r:"Demi-équation de SO_{4}^{2−} et SO_{2} ?", v:"SO_{4}^{2−} + 4 H^{+} + 2 e^{−} ⇌ SO_{2} + 2 H_{2}O"},
 {r:"Dismutation ?", v:"La même espèce est oxydée et réduite."},
 {r:"Réaction inverse d'une dismutation ?", v:"Fe + 2 Fe^{3+} → 3 Fe^{2+}"},
 {r:"Les deux rôles de H_{2}O_{2} ?", v:"Oxydant (il donne H_{2}O) et réducteur (il donne O_{2})."},
 {r:"Bilan des électrons ?", v:"Électrons cédés = électrons captés."},
 {r:"Volume de H_{2} avec un métal M^{z+} ?", v:"V = {{z·m·V_{m}|2·M}}"},
 {r:"Variation de masse d'une lame ?", v:"Masse déposée moins masse dissoute."},
 {r:"Règle des dépôts, lame de A dans B^{b+} ?", v:"Δm = x·(a·M_{B} − b·M_{A})"},
 {r:"Diiode et thiosulfate ?", v:"I_{2} + 2 S_{2}O_{3}^{2−} → 2 I^{−} + S_{4}O_{6}^{2−}"},
 {r:"Pente de n en fonction de x ?", v:"Le coefficient, avec un signe − pour un réactif."},
 {r:"Trois réactifs : qui est limitant ?", v:"Celui qui a le plus petit quotient quantité sur coefficient."},
 {r:"Dichlore : classement avec Br_{2} et I_{2} ?", v:"Cl_{2} est le plus oxydant, puis Br_{2}, puis I_{2}."},
 {r:"Couleur de MnO_{4}^{−} et de Mn^{2+} ?", v:"Violet ; presque incolore."},
 {r:"Javel et acide ?", v:"Du dichlore toxique se forme : interdit."},
 {r:"Contrôle final d'une équation ?", v:"Les atomes et la charge totale."}
];
ESSENTIEL['1bac/sm/redox'] = [
 "Une oxydo-réduction est un transfert d'électrons du réducteur d'un couple à l'oxydant d'un autre couple.",
 "Demi-équation en milieu acide : élément, O avec H_{2}O, H avec H^{+}, puis charge avec les électrons.",
 "Équation : égaliser les électrons, additionner, simplifier H^{+} et H_{2}O, vérifier atomes et charge.",
 "Une espèce peut avoir deux rôles : Fe^{2+}, H_{2}O_{2} ; elle peut se dismuter ou être le produit unique.",
 "Bilan rapide : électrons cédés = électrons captés, pour les quantités qui ont réagi.",
 "Un graphe, une masse de lame, un volume de gaz ou une conductivité permettent de trouver l'avancement."
];
METHODES['1bac/sm/redox'] = [
 {id:"def", titre:"Reconnaître oxydation et réduction", quand:"On donne une transformation ou une affirmation à juger.",
  etapes:["Écrire les électrons pour égaliser la charge.","Électrons à droite : oxydation ; à gauche : réduction.","Pour une phrase avec « toujours », chercher un contre-exemple."],
  exemple:"2 Cr^{2+} → 2 Cr^{3+} + 2 e^{−} : oxydation.",
  piege:"L'oxydant est réduit, pas oxydé.", ex:"Application 1 : Ex 1 · Application 2 : Ex 1"},
 {id:"coup", titre:"Trouver les rôles et les couples", quand:"Une réaction ou son inverse est donnée.",
  etapes:["Repérer l'espèce qui cède des électrons : le réducteur.","Repérer celle qui en capte : l'oxydant.","Écrire chaque couple, oxydant en premier.","Dans le sens inverse, les produits deviennent les réactifs."],
  exemple:"Ag^{+} + Cu^{+} → Ag + Cu^{2+} : Cu^{+} est le réducteur.",
  piege:"Les rôles changent d'espèces quand la réaction s'inverse.", ex:"Entraînement 2 : Ex 10"},
 {id:"elec", titre:"Compter les électrons", quand:"On cherche une charge, un produit ou un coefficient.",
  etapes:["Calculer la quantité totale d'électrons.","La diviser par la quantité de l'espèce étudiée.","Le nombre obtenu donne la charge ou le produit."],
  exemple:"20 mmol d'électrons pour 10 mmol de chrome : Cr^{2+}.",
  piege:"H_{2} correspond à deux électrons, pas à un.", ex:"Application 2 : Ex 2 · Travail 1 : Ex 2 · Travail 2 : Ex 4, 6, 8 · Entraînement 2 : Ex 1"},
 {id:"acid", titre:"Établir une demi-équation en milieu acide", quand:"Le couple contient de l'oxygène.",
  etapes:["Équilibrer l'élément principal.","Équilibrer O avec H_{2}O.","Équilibrer H avec H^{+}.","Équilibrer la charge avec les électrons."],
  exemple:"2 IO_{3}^{−} + 12 H^{+} + 10 e^{−} ⇌ I_{2} + 6 H_{2}O",
  piege:"Compte la charge des ions H^{+} avant de placer les électrons.", ex:"Application 1 : Ex 2, 7 · Entraînement 2 : Ex 5"},
 {id:"eqme", titre:"Établir l'équation de la réaction", quand:"Deux couples sont donnés.",
  etapes:["Écrire les deux demi-équations dans le bon sens.","Multiplier pour avoir le même nombre d'électrons.","Additionner et simplifier H^{+} et H_{2}O.","Vérifier les atomes et la charge totale."],
  exemple:"O_{2} + 2 SO_{3}^{2−} → 2 SO_{4}^{2−}",
  piege:"Aucun électron ne reste dans l'équation.", ex:"Application 1 : Ex 4 · Application 2 : Ex 3, 5 · Travail 1 : Ex 6 · Travail 2 : Ex 3"},
 {id:"reco", titre:"Distinguer trois types de réactions", quand:"On demande de classer des équations.",
  etapes:["Chercher un proton échangé : acido-basique.","Chercher un changement de charge ou un corps simple : oxydo-réduction.","Des ions qui se réunissent sans changer : précipitation."],
  exemple:"2 Na + Cl_{2} → 2 NaCl : oxydo-réduction.",
  piege:"Consommer H^{+} ne suffit pas pour être acido-basique.", ex:"Application 1 : Ex 3"},
 {id:"lire", titre:"Remonter à l'état initial", quand:"On donne l'état final.",
  etapes:["Repérer le réactif limitant : quantité nulle.","Calculer x_{max} avec un produit.","Quantité initiale = quantité finale + coefficient × x_{max}.","Contrôler avec un ion spectateur."],
  exemple:"8 mmol d'Al^{3+} formés : x_{max} = 4 mmol.",
  piege:"Divise par le coefficient du produit.", ex:"Entraînement 2 : Ex 6"},
 {id:"litt", titre:"Démontrer une relation littérale", quand:"On demande une formule générale.",
  etapes:["Écrire les électrons cédés et captés avec des lettres.","Remplacer chaque quantité par {{m|M}}, C·V ou {{V|V_{m}}}.","Isoler la grandeur demandée.","Contrôler l'unité."],
  exemple:"V(H_{2}) = {{z·m·V_{m}|2·M}}",
  piege:"Ne remplace pas par des nombres avant la fin.", ex:"Application 1 : Ex 6"},
 {id:"bila", titre:"Faire un bilan de matière", quand:"Les quantités de tous les réactifs sont connues.",
  etapes:["Calculer les quantités initiales.","Diviser chacune par son coefficient : la plus petite valeur est x_{max}.","Calculer l'état final.","Diviser par le volume total."],
  exemple:"20 mmol d'Al et 15 mmol de Cu^{2+} : x_{max} = 5 mmol.",
  piege:"En milieu acide, H^{+} peut aussi être limitant.", ex:"Application 1 : Ex 5 · Application 2 : Ex 7 · Travail 1 : Ex 7 · Travail 2 : Ex 1 · Entraînement 2 : Ex 2"},
 {id:"gazh", titre:"Relier un gaz à un solide", quand:"Un gaz est produit dans des conditions données.",
  etapes:["Calculer n(gaz) avec V_{m} ou avec P·V = n·R·T.","Remonter au solide avec les coefficients.","Calculer la masse."],
  exemple:"83,2 mol de H_{2} demandent 41,6 mol de CaH_{2}.",
  piege:"Volume en m^{3} et température en kelvins.", ex:"Entraînement 1 : Ex 7, 12"},
 {id:"exac", titre:"Exploiter un volume qui réagit exactement", quand:"« Il faut exactement … mL ».",
  etapes:["Écrire l'équation.","Écrire l'égalité des quantités divisées par les coefficients.","Isoler la concentration cherchée.","Revenir à la solution de départ : dilution, prélèvement."],
  exemple:"C' = {{5·C·V|2·V'}} pour l'eau oxygénée.",
  piege:"N'oublie pas le facteur de dilution.", ex:"Travail 1 : Ex 4 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 12"},
 {id:"dism", titre:"Étudier une dismutation ou son inverse", quand:"Une même espèce apparaît dans deux couples.",
  etapes:["Écrire les deux couples où elle se trouve.","Écrire une demi-équation dans chaque sens.","Additionner et simplifier les coefficients."],
  exemple:"3 NO_{2} + H_{2}O → 2 HNO_{3} + NO",
  piege:"Divise tous les coefficients si c'est possible.", ex:"Application 2 : Ex 4 · Travail 1 : Ex 1 · Travail 2 : Ex 9 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 7, 9"},
 {id:"lame", titre:"Utiliser la masse d'une lame", quand:"Un métal se dépose sur une lame.",
  etapes:["Écrire l'équation.","Écrire ce que la lame perd et ce qu'elle gagne avec x.","Isoler x."],
  exemple:"Al dans Sn^{2+} : Δm = x·(3 × 119 − 2 × 27).",
  piege:"La lame peut devenir plus légère.", ex:"Application 2 : Ex 6 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1"},
 {id:"suit", titre:"Enchaîner plusieurs réactions", quand:"Un produit sert de réactif, ou deux réducteurs sont présents.",
  etapes:["Mettre les réactions dans l'ordre.","Faire le bilan de la première.","Prendre ce qui reste comme état initial de la seconde.","Vérifier avec un bilan d'électrons."],
  exemple:"Zn puis Cu avec Ag^{+} : 30 − 20 = 10 mmol pour le cuivre.",
  piege:"Le réducteur le plus fort réagit en premier.", ex:"Travail 1 : Ex 3, 8 · Travail 2 : Ex 5 · Entraînement 1 : Ex 2, 5 · Entraînement 2 : Ex 4, 8, 11"},
 {id:"grap", titre:"Exploiter un graphe", quand:"Une droite, une rupture ou un palier.",
  etapes:["Écrire la relation littérale entre les deux grandeurs.","Calculer la pente avec deux points éloignés.","Identifier la pente avec la relation.","Expliquer la rupture : un réactif a disparu."],
  exemple:"Pente {{C·V_{m}|2}} = 6,0 : C = 0,50 mol·L^{−1}.",
  piege:"Garde les unités de la pente.", ex:"Travail 1 : Ex 5 · Entraînement 1 : Ex 4, 6 · Entraînement 2 : Ex 3"},
 {id:"cond", titre:"Relier conductivité et avancement", quand:"On suit σ pendant la réaction.",
  etapes:["Écrire toutes les concentrations avec x.","Écrire σ comme une somme.","Regrouper les termes en x.","Le signe de la parenthèse donne le sens de variation."],
  exemple:"σ = σ_{0} + {{x|V}}·(λ_{Cu} − 2·λ_{Ag})",
  piege:"Les concentrations sont en mol·m^{−3}.", ex:"Travail 1 : Ex 9 · Entraînement 1 : Ex 10"},
 {id:"iden", titre:"Résoudre un système à deux inconnues", quand:"Un mélange de deux espèces est analysé.",
  etapes:["Choisir deux inconnues a et b.","Écrire la relation des électrons ou des ions.","Écrire la relation des masses.","Résoudre et contrôler."],
  exemple:"6a + 5b = 16 et 294a + 158b = 610 : a = 1 et b = 2.",
  piege:"Utilise des mg avec des mmol.", ex:"Travail 2 : Ex 7 · Entraînement 1 : Ex 9, 11"}
];
AIDES['1bac/sm/redox'] = {
 'application-1': [
  ["Oxydation ou réduction ?","La charge totale doit être la même des deux côtés.","Perte d'électrons : oxydation ; gain : réduction.","def"],
  ["La grille des demi-équations","Commence par l'oxygène : il donne d.","Le nombre n vient de la charge, en dernier.","acid"],
  ["Trois familles de réactions","Regarde si une charge change sans départ de H^{+}.","Un corps simple qui devient un composé : pense à l'oxydo-réduction.","reco"],
  ["L'étain (II) et le fer (III)","Sn^{2+} cède deux électrons.","Chaque Fe^{3+} capte un seul électron.","eqme"],
  ["Du nickel dans l'acide","Divise chaque quantité par son coefficient.","10 mmol de nickel consomment 20 mmol de H^{+}.","bila"],
  ["Une formule pour tous les métaux","Une mole de H_{2} demande deux moles d'électrons.","Remplace n par {{m|M}}.","litt"],
  ["Préparer du dichlore","Cl^{−} cède ses électrons à MnO_{2}.","M(MnO_{2}) = 87 g·mol^{−1}.","acid"]
 ],
 'application-2': [
  ["Vrai ou faux, avec justification","Reviens aux définitions avec les électrons.","Cherche un contre-exemple simple.","def"],
  ["La charge de l'ion or","n est le nombre d'électrons pour un atome d'or.","Le plus petit nombre commun de 3 et 2 est 6.","elec"],
  ["Une tache brune qui disparaît","Le soufre est toujours présent : équilibre O avec H_{2}O.","Regarde de quel côté se trouve H^{+}.","eqme"],
  ["Le flacon qui jaunit","O_{2} capte 4 électrons et donne 2 H_{2}O.","Écris les deux couples du fer.","dism"],
  ["Équilibrer par les électrons","Trouve d'abord le nombre d'électrons de chaque demi-équation.","Termine avec H^{+}, puis vérifie la charge.","eqme"],
  ["Une lame qui maigrit","Le dépôt reste sur la lame.","207 − 63,5 = 143,5.","lame"],
  ["Un bilan complet","Compare {{20|2}} et {{15|3}}.","Six électrons sont échangés.","bila"]
 ],
 'travail-1': [
  ["Le soufre aux deux visages","Le nombre de soufres change : équilibre S d'abord.","4 électrons dans chaque demi-équation.","dism"],
  ["Quel ion le chrome donne-t-il ?","Divise la quantité d'électrons par la quantité de chrome.","O_{2} capte 4 électrons.","elec"],
  ["Deux lames, une seule solution","Traite les deux réactions l'une après l'autre.","Tout l'argent a été déposé.","suit"],
  ["Le produit pour lentilles","10 électrons sont échangés.","N'oublie pas la dilution avant de comparer.","exac"],
  ["L'étain au goutte-à-goutte","Dans la première partie, l'acide est limitant.","Un atome d'aluminium cède 3 électrons.","grap"],
  ["La canette et la soude","6 électrons échangés.","Simplifie les ions HO^{−} présents des deux côtés.","eqme"],
  ["L'argenterie noircie","S^{2−} ne change pas : il est spectateur.","Deux ions Ag^{+} dans chaque Ag_{2}S.","bila"],
  ["Dépolluer un bain de chrome","Simplifie H^{+} et H_{2}O à la fin.","Un ion dichromate donne deux ions Cr^{3+}.","suit"],
  ["Suivre l'arbre d'argent","Les ions NO_{3}^{−} sont spectateurs.","À la fin, {{x|V}} = {{C|2}} = 25 mol·m^{−3}.","cond"]
 ],
 'travail-2': [
  ["Une couleur qui monte","S_{2}O_{8}^{2−} capte 2 électrons.","L'avancement est égal à la quantité de I_{2}.","bila"],
  ["Plus lourde ou plus légère ?","Un atome Zn part, un atome M arrive.","Compare Δm à la précision de la balance.","lame"],
  ["La chaudière et le dioxygène","20 m^{3} = 20 000 L.","Tous les ions H^{+} se simplifient.","eqme"],
  ["La rouille fait éclater le béton","O_{2} capte 4 électrons, Fe en cède 3.","M(FeO(OH)) = 89 g·mol^{−1}.","elec"],
  ["Combien de cuivre dans la pièce ?","Écris n(I_{2}) de deux façons.","Reviens aux 100 mL.","suit"],
  ["Un feu dans la glace","Quel élément reste-t-il après avoir pris l'oxygène de CO_{2} ?","Deux atomes de magnésium cèdent leurs électrons.","elec"],
  ["Deux oxydants dans un flacon","Compte les électrons, pas les molécules.","M(K_{2}Cr_{2}O_{7}) = 294 et M(KMnO_{4}) = 158 g·mol^{−1}.","iden"],
  ["Un volcan sur la table","L'oxydant et le réducteur sont dans le même solide.","L'eau est aussi un gaz à cette température.","elec"],
  ["Le jaune des volcans","H_{2}S perd des électrons, SO_{2} en gagne.","3 S pour 2 H_{2}S.","dism"]
 ],
 'entrainement-1': [
  ["La règle générale des dépôts","Le nombre total d'électrons échangés est a·b.","Pour la condition, divise l'inégalité par a·b.","lame"],
  ["Une poudre de fer déjà rouillée","Trois réactions se suivent.","Écris d'abord ce que deviennent les 2b ions Fe^{3+}.","suit"],
  ["Le minerai noir","Les ions Fe^{2+} se partagent entre deux oxydants.","Fe^{2+} total = réagi avec MnO_{2} + réagi avec MnO_{4}^{−}.","exac"],
  ["Trois droites et un métal inconnu","Calcule la pente de chaque droite.","Le volume du mélange est la somme des deux volumes.","grap"],
  ["Du cuivre au dichromate","SO_{2} est le produit de la première réaction et le réactif de la seconde.","Compte les électrons au départ et à l'arrivée.","suit"],
  ["L'équation écrite par un graphe","Une pente négative correspond à un réactif.","Le coefficient est la valeur absolue de la pente.","grap"],
  ["Le coussin gonflable","Deux ions N_{3}^{−} contiennent six atomes d'azote.","Le sodium de la première réaction est le réactif de la seconde.","gazh"],
  ["L'eau de Javel qui vieillit","Commence par la réaction qui donne le gaz.","ClO^{−} perdu = 3x + 2y.","dism"],
  ["Le titre d'un bijou en argent","Fais un seul bilan d'électrons pour les deux métaux.","Remplace a par 54,6 − 2b dans l'équation des masses.","iden"],
  ["Peut-on suivre avec un conductimètre ?","Cl^{−} est spectateur : il ne compte pas dans Δσ.","20 mmol·L^{−1} = 20 mol·m^{−3}.","cond"],
  ["Chlore, brome et iode","Le réducteur le plus fort réagit en premier.","Chaque ion Br^{−} ou I^{−} est remplacé par un ion Cl^{−}.","iden"],
  ["Gonfler un ballon-sonde","H^{−} peut céder un électron ou capter un proton.","Une mole de CaH_{2} donne deux moles de H_{2}.","gazh"]
 ],
 'entrainement-2': [
  ["Quel gaz se forme ?","Compte les électrons cédés par un seul azote.","Un ion MnO_{4}^{−} réagit avec cinq ions Fe^{2+}.","elec"],
  ["Quand l'acide manque","Il y a trois réactifs : compare trois rapports.","Le mélange est violet s'il reste des ions MnO_{4}^{−}.","bila"],
  ["Lire une composition sur une droite","Écris n(H_{2}) comme une somme de deux termes.","L'incertitude sur w est celle de V divisée par la pente.","grap"],
  ["Le dioxygène d'une rivière","Suis une molécule O_{2} à travers les trois réactions.","Les électrons partent du thiosulfate et arrivent à O_{2}.","suit"],
  ["Dissoudre l'or","Cl^{−} n'échange pas d'électrons.","HCl apporte aussi des ions H^{+}.","acid"],
  ["Le film à l'envers","Les ions Cl^{−} n'ont pas réagi : ils gardent la mémoire du début.","Une quantité initiale = quantité finale + coefficient × x_{max}.","lire"],
  ["Respirer dans un sous-marin","Une mole de CO_{2} demande une mole de Na_{2}O_{2}.","Compare 600 L et 6 × 10 × 25 L.","dism"],
  ["Le triangle du fer","Le graphe montre deux réactions l'une après l'autre.","Dans l'étape 2, l'avancement est n − 10.","suit"],
  ["Javel et eau oxygénée","H_{2}O_{2} appartient à deux couples.","Un volume de 24 L de Cl_{2} est une mole.","dism"],
  ["Les lunettes qui foncent au soleil","Dans le sens inverse, les rôles changent d'espèces.","Compte le nombre de fois 0,20 µmol.","coup"],
  ["De l'ammoniac à l'acide nitrique","Trouve le nombre d'électrons avec une seule demi-équation.","3 NO_{2} donnent 2 HNO_{3} et 1 NO.","suit"],
  ["Un seul produit pour purifier l'eau","12 électrons sont échangés avec l'eau.","Cl_{2} capte deux électrons.","exac"]
 ]
};
SIMS['1bac/sm/redox'] = 'electron';
/* fin 1bac/sm/redox */

/* ===== 1ère Bac SM – Chimie – Réactions acido-basiques ===== */
FLASH['1bac/sm/acidobase'] = [
 {r:"Acide et base de Brønsted ?", v:"L'acide cède H^{+}, la base capte H^{+}."},
 {r:"Combien de protons séparent deux espèces conjuguées ?", v:"Un seul."},
 {r:"Charge de la base par rapport à l'acide ?", v:"Elle est inférieure d'une unité."},
 {r:"Couple dont HO^{−} est l'acide ?", v:"HO^{−} avec O^{2−}."},
 {r:"Couple dont NH_{3} est l'acide ?", v:"NH_{3} avec NH_{2}^{−}."},
 {r:"Où sont les ampholytes dans une chaîne ?", v:"Au milieu, jamais aux extrémités."},
 {r:"Réaction entre deux molécules d'eau ?", v:"2 H_{2}O → H_{3}O^{+} + HO^{−}."},
 {r:"Triacide usuel ?", v:"H_{3}PO_{4}, l'acide phosphorique."},
 {r:"Dibase usuelle ?", v:"CO_{3}^{2−}, l'ion carbonate."},
 {r:"Extrémités d'une chaîne de trois espèces ?", v:"Elles réagissent et donnent l'espèce du milieu."},
 {r:"Fumée blanche entre HCl et NH_{3} ?", v:"NH_{4}Cl solide, formé sans eau."},
 {r:"Chaux vive et eau ?", v:"O^{2−} + H_{2}O → 2 HO^{−}."},
 {r:"CO_{2} dans la soude en excès ?", v:"CO_{2} + 2 HO^{−} → CO_{3}^{2−} + H_{2}O."},
 {r:"Premier proton capté par CO_{3}^{2−} ?", v:"Il donne HCO_{3}^{−}, sans gaz."},
 {r:"[HO^{−}] si la soude est en excès ?", v:"{{C_{B}V_{B} − C_{A}V_{A}|V_{A} + V_{B}}}"},
 {r:"Ion spectateur après mélange ?", v:"Même quantité, concentration plus petite."},
 {r:"Contrôle final d'un mélange ?", v:"La somme des charges + est égale à celle des charges −."},
 {r:"Concentration d'une solution commerciale ?", v:"C = {{1000·d·p|M}}, avec p en nombre décimal."},
 {r:"Masse molaire d'un diacide ?", v:"M = {{2·m|C_{B}·V_{B}}}"},
 {r:"Pourquoi σ diminue-t-elle quand on ajoute de la soude à un acide ?", v:"Na^{+} remplace H_{3}O^{+}, plus conducteur."},
 {r:"Pourquoi peu d'indicateur coloré ?", v:"C'est aussi un acide ou une base : il consommerait un réactif."},
 {r:"Écrire C en mol·m^{−3} ?", v:"Multiplier les mol·L^{−1} par 1000."}
];
ESSENTIEL['1bac/sm/acidobase'] = [
 "Un acide cède un proton, une base le capte ; deux espèces conjuguées diffèrent d'un seul proton.",
 "Une espèce au milieu d'une chaîne est un ampholyte : base avec un acide, acide avec une base.",
 "Un polyacide cède ses protons l'un après l'autre : si la base manque, on s'arrête à l'espèce du milieu.",
 "Équation : deux demi-équations, même nombre de H^{+}, puis somme ; vérifier atomes et charge.",
 "Bilan : x_{max} avec des lettres, puis division par le volume total ; contrôle par la neutralité.",
 "La conductivité change parce que des ions en remplacent d'autres ; au point de rupture, les quantités correspondent à l'équation."
];
METHODES['1bac/sm/acidobase'] = [
 {id:"def", titre:"Justifier acide, base ou aucun des deux", quand:"On demande de juger une affirmation.",
  etapes:["Écrire la perte ou le gain d'un proton.","Si on ne peut écrire ni l'un ni l'autre, l'espèce n'est ni acide ni base.","Pour une phrase avec « toujours », chercher un contre-exemple."],
  exemple:"« Une base est négative » : faux, NH_{3} n'a pas de charge.",
  piege:"La présence d'un H ne prouve rien : CH_{4} n'est pas un acide dans l'eau.", ex:"Application 2 : Ex 1"},
 {id:"conj", titre:"Compléter ou vérifier un couple", quand:"On donne une ou deux espèces.",
  etapes:["Enlever ou ajouter un seul H^{+}.","Changer la charge d'une unité.","Écrire la demi-équation et contrôler."],
  exemple:"HSO_{3}^{−} donne SO_{3}^{2−} ou SO_{2}, H_{2}O.",
  piege:"Deux protons d'écart : ce n'est pas un couple.", ex:"Application 1 : Ex 1, 2"},
 {id:"ampho", titre:"Travailler avec une chaîne et ses ampholytes", quand:"Plusieurs couples se suivent.",
  etapes:["Ranger les espèces de la plus riche en protons à la plus pauvre.","Les espèces du milieu sont des ampholytes.","Deux voisins d'une même espèce réagissent et la redonnent.","Une même espèce peut réagir avec elle-même."],
  exemple:"SO_{2}, H_{2}O + SO_{3}^{2−} → 2 HSO_{3}^{−}.",
  piege:"Une extrémité n'a qu'un seul rôle.", ex:"Application 1 : Ex 3, 4 · Travail 1 : Ex 1 · Entraînement 2 : Ex 3"},
 {id:"reco", titre:"Reconnaître une réaction acido-basique", quand:"On donne une équation.",
  etapes:["Séparer les ions des solides.","Chercher l'espèce qui perd H^{+} et celle qui le gagne.","Nommer les deux couples."],
  exemple:"CaO + H_{2}O → Ca(OH)_{2} : O^{2−} capte un proton de l'eau.",
  piege:"Une précipitation ou un échange d'électrons n'est pas acido-basique.", ex:"Application 1 : Ex 5"},
 {id:"eqab", titre:"Écrire une équation, même incomplète", quand:"On connaît les réactifs ou une partie des espèces.",
  etapes:["Repérer l'acide et la base.","Écrire les demi-équations.","Égaliser les protons et additionner.","Vérifier les atomes, puis la charge."],
  exemple:"NH_{2}^{−} + H_{2}O → NH_{3} + HO^{−}.",
  piege:"H_{2}O peut être un réactif : ne l'oublie pas dans le compte.", ex:"Application 2 : Ex 2, 5 · Travail 1 : Ex 9 · Travail 2 : Ex 8"},
 {id:"poly", titre:"Traiter un polyacide ou une polybase", quand:"L'espèce échange plusieurs protons.",
  etapes:["Écrire les étapes dans l'ordre.","Comparer n et n_{0}, puis n et 2·n_{0}.","L'avancement de l'étape 2 vaut n − n_{0}.","Utiliser la conservation : la somme des espèces vaut n_{0}."],
  exemple:"3 mmol de HO^{−} pour 2 mmol de H_{3}PO_{4} : 1 mmol de H_{2}PO_{4}^{−} et 1 mmol de HPO_{4}^{2−}.",
  piege:"N'écris l'équation globale que si le réactif suffit pour toutes les étapes.", ex:"Application 2 : Ex 4, 6 · Travail 1 : Ex 6, 7 · Entraînement 1 : Ex 1, 11"},
 {id:"bila", titre:"Faire un bilan de matière", quand:"On connaît les quantités initiales.",
  etapes:["Écrire l'équation, calculer les quantités.","Diviser chaque quantité par son coefficient.","La plus petite valeur est x_{max}.","Calculer ce qui reste et ce qui se forme."],
  exemple:"50 mmol d'acide et 30 mmol de CaCO_{3} : x_{max} = 25 mmol.",
  piege:"Compare n divisé par le coefficient, pas n directement.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 5 · Travail 2 : Ex 5 · Entraînement 2 : Ex 10"},
 {id:"litt", titre:"Établir une relation littérale", quand:"On lit « montrer que » ou « exprimer ».",
  etapes:["Écrire l'égalité des quantités à partir de l'équation.","Remplacer n par C·V, m par n·M.","Isoler la grandeur cherchée.","Vérifier l'unité, puis un cas simple."],
  exemple:"2·C·V_{1} = C_{A}V_{A} donne C = {{C_{A}V_{A}|2·V_{1}}}.",
  piege:"Ne remplace pas les lettres par des nombres avant la fin.", ex:"Application 1 : Ex 6 · Travail 2 : Ex 7 · Entraînement 1 : Ex 8, 9, 12 · Entraînement 2 : Ex 2"},
 {id:"conc", titre:"Passer de l'étiquette à la concentration", quand:"On donne une densité et un pourcentage, ou une masse dissoute.",
  etapes:["Prendre un litre : masse 1000·d en grammes.","Multiplier par le pourcentage.","Diviser par M.","Tenir compte des ions multiples et des dilutions."],
  exemple:"Ammoniaque : 900 × 0,25 = 225 g, donc 13,2 mol·L^{−1}.",
  piege:"Ca(OH)_{2} donne deux ions HO^{−} : [HO^{−}] = 2·C.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 3 · Entraînement 2 : Ex 6"},
 {id:"mela", titre:"Résoudre un mélange à plusieurs étapes", quand:"On mélange plus de deux solutions.",
  etapes:["Faire le bilan de chaque étape, dans l'ordre.","Noter ce qui reste après chacune.","Diviser à la fin par le volume total.","Contrôler par la neutralité et la conservation."],
  exemple:"300 mol d'acide, 200 mol de soude, 50 mol de NH_{3} : reste 50 mol de H_{3}O^{+}.",
  piege:"Les ions spectateurs comptent dans la neutralité.", ex:"Travail 2 : Ex 4, 6, 9 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 11"},
 {id:"iden", titre:"Identifier un corps ou un mélange", quand:"On cherche un métal, un indice x ou deux quantités.",
  etapes:["Trouver la quantité grâce à l'acide ou au gaz.","Un corps : M = {{m|n}}.","Deux corps : écrire une équation pour la masse et une pour la réaction.","Résoudre et vérifier."],
  exemple:"a + 2b = 0,040 et 53,5·a + 132·b = 2,39 donnent b = 10 mmol.",
  piege:"Reviens au volume total si tu as travaillé sur un prélèvement.", ex:"Travail 2 : Ex 1 · Entraînement 1 : Ex 2, 3 · Entraînement 2 : Ex 7"},
 {id:"grap", titre:"Exploiter un graphe à deux parties", quand:"La courbe est un triangle, une ligne brisée ou tend vers un palier.",
  etapes:["Écrire la réaction de chaque partie.","Au sommet ou à la rupture, écrire l'égalité des quantités.","Exprimer la grandeur dans chaque partie.","Vérifier avec un point de la courbe."],
  exemple:"HCO_{3}^{−} : n, puis 2·n_{0} − n.",
  piege:"Regarde bien ce que représente chaque axe.", ex:"Travail 1 : Ex 2, 4 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 4, 12"},
 {id:"gaz", titre:"Calculer avec un gaz", quand:"On demande un volume ou une pression.",
  etapes:["Trouver la quantité de gaz avec l'équation.","V = n·V_{m}, ou P·V = n·R·T.","Convertir : m^{3}, K, Pa."],
  exemple:"50 mmol à 180 °C : environ 1,9 L.",
  piege:"V_{m} dépend de la température : au four, utilise P·V = n·R·T.", ex:"Travail 2 : Ex 3 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 1, 8"},
 {id:"indi", titre:"Raisonner avec un indicateur coloré", quand:"On donne des couleurs ou des zones de pH.",
  etapes:["Chaque couleur donne un intervalle de pH.","Croiser les intervalles.","Après un mélange, chercher l'ion en excès."],
  exemple:"Hélianthine jaune et BBT jaune : pH entre 4,4 et 6,0.",
  piege:"« Incolore » avec la phénolphtaléine ne veut pas dire acide : le pH est inférieur à 8,2.", ex:"Application 2 : Ex 3 · Entraînement 2 : Ex 9"},
 {id:"cond", titre:"Suivre la réaction par conductivité", quand:"On donne σ ou des conductivités molaires.",
  etapes:["Écrire quels ions disparaissent et quels ions arrivent.","Pente = variation des λ divisée par V.","Calculer σ avec des mol·m^{−3}.","La rupture donne la quantité cherchée."],
  exemple:"NH_{4}^{+} remplacé par Na^{+} : σ baisse un peu.",
  piege:"Une molécule comme NH_{3} ne conduit pas.", ex:"Travail 1 : Ex 8 · Travail 2 : Ex 2 · Entraînement 1 : Ex 5, 7 · Entraînement 2 : Ex 5"}
];
AIDES['1bac/sm/acidobase'] = {
 'application-1': [
  ["La grille des couples","De l'acide à la base : un H de moins et une charge + de moins.","De la base à l'acide : un H de plus et une charge + de plus.","conj"],
  ["Conjuguées, oui ou non ?","Compte les protons qui séparent les deux espèces.","Un couple : un proton d'écart, ni plus ni moins.","conj"],
  ["L'ion du milieu","Écris une demi-équation dans chaque sens.","Avec un acide, l'ampholyte est une base ; avec une base, c'est un acide.","ampho"],
  ["Un solvant sans eau","Le premier NH_{3} perd H^{+}, le second le gagne.","Remplace NH_{3} par H_{2}O.","ampho"],
  ["Laquelle est acido-basique ?","Cherche l'espèce qui perd H^{+}.","L'ion oxyde O^{2−} capte un proton et devient HO^{−}.","reco"],
  ["Un mélange en lettres","Le réactif limitant est celui qui a la plus petite quantité.","Quantité restante, puis volume total.","litt"],
  ["L'eau de chaux","Chaque Ca(OH)_{2} donne deux ions HO^{−}.","Vérifie : [Cl^{−}] = 2[Ca^{2+}].","conc"]
 ],
 'application-2': [
  ["Vrai ou faux, avec justification","Cherche un contre-exemple.","Pense à NH_{4}^{+}, puis à deux gaz qui donnent une fumée blanche.","def"],
  ["Du nom à la formule","Repère d'abord l'acide et la base.","Vérifie la charge totale des deux côtés.","eqab"],
  ["Une couleur qui change","HIn cède un proton à HO^{−}.","L'indicateur réagit comme n'importe quel couple.","indi"],
  ["L'acide citrique","Un triacide cède trois protons.","La charge de la base finale est 3−.","poly"],
  ["La chaux vive","O^{2−} capte un proton.","La masse totale se conserve.","eqab"],
  ["Le lait de magnésie","Mg(OH)_{2} contient deux ions HO^{−}.","Un ion HCO_{3}^{−} capte un seul proton.","poly"],
  ["Un bilan complet","n = C·V, avec V en mL pour des mmol.","Volume total : 50 mL.","bila"]
 ],
 'travail-1': [
  ["Le soufre du vigneron","Chaque flèche rouge retire un proton.","M(NaHSO_{3}) = 104 g·mol^{−1}.","ampho"],
  ["Deux réactions, un seul acide","CO_{3}^{2−} capte un proton, puis un second.","Le gaz n'apparaît que dans la seconde partie.","grap"],
  ["L'ammoniac de ménage","Prends un litre de produit et cherche sa masse.","Une molécule NH_{3} capte un seul proton.","conc"],
  ["Souffler dans la chaux","Au sommet, tous les ions Ca^{2+} sont dans le solide.","À la fin, il reste seulement Ca^{2+} et HCO_{3}^{−}.","grap"],
  ["L'acide qui ne se dissout pas","M(C_{6}H_{5}COOH) = 122 g·mol^{−1}.","Retire la masse qui reste dissoute : 2,4 g.","bila"],
  ["Une base à deux mains","Chaque azote capte un proton : la charge augmente de 1 à chaque fois.","Une mole de sel contient deux moles de quinine.","poly"],
  ["Un engrais à fabriquer","Un diacide a besoin de deux molécules NH_{3}.","Divise la masse d'acide pur par 0,98.","poly"],
  ["Une conductivité en lettres","20 mmol·L^{−1} = 20 mol·m^{−3}.","Seuls les ions participent à la conductivité.","cond"],
  ["Quatre énoncés à trous","Compte les atomes et les charges de chaque côté.","Un produit a un proton de plus, l'autre un proton de moins.","eqab"]
 ],
 'travail-2': [
  ["Quel métal dans l'hydroxyde ?","Chaque M(OH)_{2} donne deux ions HO^{−}.","Passe de 20 mL à 100 mL avant de calculer M.","iden"],
  ["L'acide remplace un ion par un autre","Un ion CH_{3}COO^{−} disparaît et un ion Cl^{−} arrive.","C en mol·m^{−3} : 1 mmol dans 0,2 L donne 5 mol·m^{−3}.","cond"],
  ["Le gâteau qui gonfle","HT^{−} est l'acide, HCO_{3}^{−} la base.","T = 180 + 273 en kelvins.","gaz"],
  ["Des cuves à vider","1 m^{3} = 1000 L.","Dans A + B, l'acide est en excès de 100 mol.","mela"],
  ["Le savon et les eaux acides","M(acide stéarique) = 284 g·mol^{−1}.","Compare la quantité de H_{3}O^{+} à celle du savon.","bila"],
  ["L'effort du sprinteur","L'ion HCO_{3}^{−} est ici la base.","Chaque sprint enlève 6 mmol par litre.","mela"],
  ["Le vinaigre dit-il vrai ?","Le facteur 10 de la dilution se simplifie avec les 100 mL.","Le calcaire a besoin de deux molécules d'acide.","litt"],
  ["La trace blanche du mur","La base capte le proton, ici venu de CO_{2}, H_{2}O.","Deux protons pour un ion carbonate.","eqab"],
  ["L'ordre change-t-il le résultat ?","Fais un bilan après chaque étape, en unités de CV.","Volume total : 3V.","mela"]
 ],
 'entrainement-1': [
  ["Compter les protons","Le premier HO^{−} prend toujours le premier proton disponible.","Pour 1 < r < 2, l'avancement de la seconde réaction vaut n − n_{0}.","poly"],
  ["Deux sels dans le même sac","Une mole de sulfate d'ammonium donne deux moles de gaz.","Les cas limites sont les deux sels purs.","iden"],
  ["L'eau cachée dans la soude des blanchisseurs","M(Na_{2}CO_{3}) = 106 g·mol^{−1}.","La quantité de carbonate du sac ne change pas.","iden"],
  ["Le mélange le plus chaud","Le sommet correspond à des quantités égales.","V_{B} = 60 − V_{A}.","grap"],
  ["La lampe s'éteint, puis se rallume","Quatre ions disparaissent dans le même mélange.","Après l'extinction, seuls les ions de l'acide en excès conduisent.","cond"],
  ["L'azote de la farine","La soude finale mesure l'acide qui n'a pas servi.","Un atome d'azote donne une molécule NH_{3}.","mela"],
  ["Une pente qui donne un ion","Un ion remplace un autre ion : compare leurs conductivités.","0,50 L = 0,50 × 10^{−3} m^{3} ; attention aux mS.","cond"],
  ["Le marbre et la pluie","1 mm de pluie donne 1 L par mètre carré.","Convertis tout en mètres : [H_{3}O^{+}] = 0,10 mol·m^{−3}.","litt"],
  ["La soude qui vieillit","Les ions Na^{+} ne réagissent pas.","CO_{3}^{2−} capte un proton pour HCO_{3}^{−}, deux pour CO_{2}.","litt"],
  ["Nourrir les plantes de l'aquarium","Un triacide réagit avec trois ions HCO_{3}^{−}.","R = 8,31 en unités SI.","gaz"],
  ["Une odeur d'œuf pourri","L'ion S^{2−} est la base.","Fais une proportion entre la masse de FeS et celle de gaz.","poly"],
  ["La cuve qui se remplit","Le volume versé à l'instant t est D·t.","Après t_{1}, c'est HO^{−} qui reste.","litt"]
 ],
 'entrainement-2': [
  ["La poudre du biscuitier","Le solide contient un acide et une base.","À 200 °C, l'eau est aussi un gaz.","gaz"],
  ["Un rapport à suivre","Fais d'abord le tableau d'avancement.","Écris la fraction en deux morceaux.","litt"],
  ["Fabriquer du carbonate de sodium","Deux NaHCO_{3} pour un Na_{2}CO_{3}.","La moitié du CO_{2} revient au départ.","ampho"],
  ["Le béton respire","Si d est proportionnel à √t, alors t est proportionnel à d².","Calcule d'abord la profondeur après 25 ans.","grap"],
  ["La moyenne trompeuse","Une conductivité en mS·m^{−1} divisée par des mS·m²·mol^{−1} donne des mol·m^{−3}.","Le minimum : tous les ions H_{3}O^{+} ont disparu.","cond"],
  ["Pourquoi vend-on le sel ?","M(BHCl) = 234 + 36,5.","Un ion HCO_{3}^{−} capte un seul proton.","conc"],
  ["Calcaire ou dolomie ?","La dolomie contient deux ions carbonate.","M(CaMg(CO_{3})_{2}) = 184 g·mol^{−1}.","iden"],
  ["Deux ballons et un robinet","Même pression et même température : n est proportionnel à V.","Seul le gaz en excès reste.","gaz"],
  ["L'enquête des trois indicateurs","Croise les trois informations pour chaque solution.","2,0 mmol·L^{−1} d'ions H_{3}O^{+} : la solution est nettement acide.","indi"],
  ["La balance raconte la réaction","Chaque mole d'avancement libère 44 g de gaz.","Divise la quantité d'acide par 2 avant de comparer.","bila"],
  ["L'eau du puits à contrôler","Un ion 2+ compte deux fois dans la neutralité.","Écris d'abord HCO_{3}^{−} + HO^{−}.","mela"],
  ["Qui a versé quoi dans quoi ?","Regarde quel réactif est en excès au début.","50 mL à 0,20 mol·L^{−1} : 10 mmol.","grap"]
 ]
};
SIMS['1bac/sm/acidobase'] = 'proton';
/* fin 1bac/sm/acidobase */

/* ===== 1ère Bac SE – Chimie – Réactions d'oxydo-réduction ===== */
FLASH['1bac/se/redox'] = [
 {r:"Oxydant ?", v:"Espèce qui peut capter des électrons."},
 {r:"Réducteur ?", v:"Espèce qui peut céder des électrons."},
 {r:"Oxydation ?", v:"Perte d'électrons."},
 {r:"Réduction ?", v:"Gain d'électrons."},
 {r:"Demi-équation d'un couple ?", v:"Ox + n e^{−} ⇌ Red."},
 {r:"Que devient l'oxydant pendant la réaction ?", v:"Il est réduit."},
 {r:"Que devient le réducteur pendant la réaction ?", v:"Il est oxydé."},
 {r:"Demi-équation de Cu^{2+} et Cu ?", v:"Cu^{2+} + 2 e^{−} ⇌ Cu."},
 {r:"Demi-équation de Ag^{+} et Ag ?", v:"Ag^{+} + e^{−} ⇌ Ag."},
 {r:"Demi-équation de Fe^{3+} et Fe^{2+} ?", v:"Fe^{3+} + e^{−} ⇌ Fe^{2+}."},
 {r:"Demi-équation de H^{+} et H_{2} ?", v:"2 H^{+} + 2 e^{−} ⇌ H_{2}."},
 {r:"Demi-équation de I_{2} et I^{−} ?", v:"I_{2} + 2 e^{−} ⇌ 2 I^{−}."},
 {r:"Demi-équation de MnO_{4}^{−} et Mn^{2+} ?", v:"MnO_{4}^{−} + 8 H^{+} + 5 e^{−} ⇌ Mn^{2+} + 4 H_{2}O."},
 {r:"Demi-équation de Cr_{2}O_{7}^{2−} et Cr^{3+} ?", v:"Cr_{2}O_{7}^{2−} + 14 H^{+} + 6 e^{−} ⇌ 2 Cr^{3+} + 7 H_{2}O."},
 {r:"Ordre à suivre en milieu acide ?", v:"Élément principal, O avec H_{2}O, H avec H^{+}, charge avec e^{−}."},
 {r:"Fer et ions Cu^{2+} ?", v:"Fe + Cu^{2+} → Fe^{2+} + Cu."},
 {r:"Aluminium et acide ?", v:"2 Al + 6 H^{+} → 2 Al^{3+} + 3 H_{2}."},
 {r:"Fer et ions Fe^{3+} ?", v:"Fe + 2 Fe^{3+} → 3 Fe^{2+}."},
 {r:"Diiode et thiosulfate ?", v:"I_{2} + 2 S_{2}O_{3}^{2−} → 2 I^{−} + S_{4}O_{6}^{2−}."},
 {r:"Tests à la soude ?", v:"Cu^{2+} : bleu ; Fe^{2+} : vert ; Fe^{3+} : rouille."},
 {r:"Test du dihydrogène ?", v:"Petite détonation avec une flamme."},
 {r:"Couleur des ions MnO_{4}^{−} et Mn^{2+} ?", v:"Violet ; incolore."}
];
ESSENTIEL['1bac/se/redox'] = [
 "Un oxydant capte des électrons, un réducteur en cède.",
 "L'oxydation est une perte d'électrons ; la réduction est un gain d'électrons.",
 "Un couple s'écrit avec l'oxydant en premier ; sa demi-équation est Ox + n e^{−} ⇌ Red.",
 "En milieu acide : O avec H_{2}O, H avec H^{+}, puis la charge avec e^{−}.",
 "On multiplie les demi-équations pour échanger le même nombre d'électrons : ils n'apparaissent pas dans l'équation finale.",
 "Bilan : on divise chaque quantité initiale par son coefficient ; la plus petite valeur est x_{max}."
];
METHODES['1bac/se/redox'] = [
 {id:"def", titre:"Reconnaître un oxydant ou un réducteur", quand:"On donne une espèce ou un échange d'électrons.",
  etapes:["Chercher qui perd et qui gagne des électrons.","Il en gagne : c'est l'oxydant.","Il en perd : c'est le réducteur."],
  exemple:"Cu^{2+} devient Cu : il gagne deux électrons, c'est un oxydant.",
  piege:"L'oxydant est réduit, il n'est pas oxydé.", ex:"Application 1 : Ex 1 · Application 2 : Ex 1"},
 {id:"coup", titre:"Former un couple", quand:"On donne une liste d'espèces.",
  etapes:["Regrouper les espèces qui contiennent le même élément.","Mettre l'oxydant en premier.","Vérifier en écrivant la demi-équation."],
  exemple:"Al^{3+} et Al ; I_{2} et I^{−}.",
  piege:"Fe^{2+} appartient à deux couples différents.", ex:"Application 2 : Ex 2"},
 {id:"demi", titre:"Écrire une demi-équation simple", quand:"Le couple ne contient pas l'élément oxygène.",
  etapes:["Équilibrer l'élément.","Compter les charges des deux côtés.","Ajouter les électrons du côté de l'oxydant."],
  exemple:"I_{2} + 2 e^{−} ⇌ 2 I^{−}.",
  piege:"Équilibre l'élément avant de compter les électrons.", ex:"Application 1 : Ex 2"},
 {id:"acid", titre:"Écrire une demi-équation en milieu acide", quand:"Le couple contient l'élément oxygène.",
  etapes:["Équilibrer l'élément principal.","Équilibrer O avec H_{2}O.","Équilibrer H avec H^{+}.","Équilibrer la charge avec e^{−}."],
  exemple:"NO_{3}^{−} + 4 H^{+} + 3 e^{−} ⇌ NO + 2 H_{2}O.",
  piege:"N'ajoute jamais O_{2} pour équilibrer l'oxygène.", ex:"Application 1 : Ex 7 · Application 2 : Ex 6 · Travail 1 : Ex 3, 7 · Travail 2 : Ex 5"},
 {id:"eqme", titre:"Écrire l'équation de la réaction", quand:"On connaît l'oxydant et le réducteur qui réagissent.",
  etapes:["Écrire les deux demi-équations dans le bon sens.","Multiplier pour égaliser les électrons.","Additionner et simplifier.","Vérifier éléments et charges."],
  exemple:"2 Al + 3 Cu^{2+} → 2 Al^{3+} + 3 Cu.",
  piege:"Vérifier seulement les atomes ne suffit pas : contrôle aussi la charge.", ex:"Application 1 : Ex 3 · Application 2 : Ex 3, 5 · Travail 2 : Ex 7"},
 {id:"lire", titre:"Lire une équation d'oxydo-réduction", quand:"L'équation est donnée, ou on parle d'électrons échangés.",
  etapes:["Repérer l'élément dont la charge change.","Écrire les deux couples.","Compter les électrons cédés et captés : ils sont égaux.","Nommer l'espèce oxydée et l'espèce réduite."],
  exemple:"4 Fe + 3 O_{2} → 2 Fe_{2}O_{3} : 12 électrons échangés.",
  piege:"Dans un oxyde, l'oxygène est l'ion O^{2−}.", ex:"Application 1 : Ex 4 · Travail 1 : Ex 5, 8 · Entraînement 1 : Ex 7, 8 · Entraînement 2 : Ex 8, 11"},
 {id:"reco", titre:"Distinguer redox, acido-basique et précipitation", quand:"On demande le type de réaction.",
  etapes:["Chercher un transfert d'électrons : redox.","Chercher un transfert de H^{+} : acido-basique.","Aucun transfert, un solide se forme : précipitation."],
  exemple:"Cu^{2+} + 2 HO^{−} → Cu(OH)_{2} est une précipitation.",
  piege:"La présence de H^{+} ne prouve pas que la réaction est acido-basique.", ex:"Application 1 : Ex 5 · Entraînement 2 : Ex 7"},
 {id:"test", titre:"Identifier un ion avec la soude", quand:"Un précipité coloré se forme.",
  etapes:["Regarder la couleur du précipité.","Bleu : Cu^{2+} ; vert : Fe^{2+} ; rouille : Fe^{3+}.","Écrire l'hydroxyde formé."],
  exemple:"Précipité vert : Fe^{2+} + 2 HO^{−} → Fe(OH)_{2}.",
  piege:"Le nombre de HO^{−} est égal à la charge de l'ion.", ex:"Application 2 : Ex 4 · Travail 2 : Ex 8"},
 {id:"bila", titre:"Faire un bilan de matière", quand:"On donne les quantités, masses ou volumes des réactifs.",
  etapes:["Calculer les quantités initiales.","Diviser chacune par son coefficient.","La plus petite valeur est x_{max}.","Calculer les quantités finales."],
  exemple:"20 mmol de Al et 30 mmol de H^{+} : {{20|2}} = 10 et {{30|6}} = 5, donc x_{max} = 5 mmol.",
  piege:"Ne compare pas directement les quantités.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 1, 2 · Travail 2 : Ex 1, 3 · Entraînement 1 : Ex 5"},
 {id:"gazh", titre:"Calculer un volume ou une pression de gaz", quand:"Un métal et un acide donnent H_{2}.",
  etapes:["Écrire l'équation.","Trouver n(H_{2}) avec les coefficients.","Volume : V = n·V_{m}.","Pression : utiliser l'augmentation de pression dans PV = nRT."],
  exemple:"0,020 mol de H_{2} : 0,020 × 24 = 0,48 L.",
  piege:"La pression de l'air du flacon ne compte pas.", ex:"Application 1 : Ex 6 · Entraînement 1 : Ex 9"},
 {id:"exac", titre:"Utiliser un volume qui fait réagir exactement", quand:"On donne le volume exact d'un réactif, comme le permanganate.",
  etapes:["Calculer la quantité connue : n = C·V.","Diviser chaque quantité par son coefficient et écrire l'égalité.","En déduire la quantité, puis la concentration cherchée."],
  exemple:"0,32 mmol de MnO_{4}^{−} réagissent avec 5 × 0,32 = 1,6 mmol de Fe^{2+}.",
  piege:"N'oublie pas la dilution ou la prise d'essai.", ex:"Travail 1 : Ex 6 · Travail 2 : Ex 2 · Entraînement 1 : Ex 3, 10 · Entraînement 2 : Ex 4, 6, 9"},
 {id:"pure", titre:"Trouver une masse, un pourcentage ou un métal", quand:"On connaît le gaz formé ou la quantité de l'autre réactif.",
  etapes:["Calculer la quantité connue.","Utiliser les coefficients.","m = n·M, ou M = {{m|n}}.","Avec deux métaux, écrire deux équations."],
  exemple:"0,030 mol de H_{2} : 0,030 mol de Zn, soit 1,95 g.",
  piege:"Pour Al, il faut {{2|3}} de la quantité de H_{2}.", ex:"Travail 1 : Ex 9 · Travail 2 : Ex 6 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 1, 2, 5"},
 {id:"grap", titre:"Exploiter un graphe avec une rupture", quand:"On ajoute un réactif peu à peu.",
  etapes:["Lire la valeur de départ.","Repérer le point de rupture : un réactif est épuisé.","Écrire l'égalité avec les coefficients.","Identifier les espèces : réactif qui diminue, produit qui augmente."],
  exemple:"n(Cu^{2+}) s'annule pour 0,28 g de fer, soit 5,0 mmol.",
  piege:"Après la rupture, le réactif ajouté est en excès.", ex:"Travail 1 : Ex 4 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 3, 10"},
 {id:"dism", titre:"Étudier une espèce à deux rôles", quand:"La même espèce est dans deux couples, comme H_{2}O_{2}, Cl_{2} ou Fe^{2+}.",
  etapes:["Écrire la demi-équation où elle est oxydant.","Écrire celle où elle est réducteur.","Égaliser les électrons et additionner."],
  exemple:"2 H_{2}O_{2} → O_{2} + 2 H_{2}O.",
  piege:"Les coefficients se simplifient parfois à la fin.", ex:"Travail 2 : Ex 4, 9 · Entraînement 1 : Ex 6"},
 {id:"lame", titre:"Utiliser la variation de masse d'une lame", quand:"Une lame est pesée avant et après la réaction.",
  etapes:["Compter la masse de métal déposé.","Compter la masse de métal dissous.","Variation = masse déposée − masse dissoute.","En déduire x."],
  exemple:"Cu dans Ag^{+} : Δm = x·(2 × 108 − 63,5).",
  piege:"La variation de masse n'est pas la masse déposée.", ex:"Entraînement 1 : Ex 2 · Entraînement 2 : Ex 12"},
 {id:"deux", titre:"Traiter deux réactions successives", quand:"Un métal réagit avec deux ions l'un après l'autre.",
  etapes:["Écrire les deux équations.","Faire le bilan de la première réaction.","Utiliser le réactif restant pour la deuxième.","Additionner les produits communs."],
  exemple:"10 mmol de Fe : 5 mmol pour Ag^{+}, puis 5 mmol pour Cu^{2+}.",
  piege:"Ne donne pas tout le fer aux deux réactions.", ex:"Entraînement 1 : Ex 11"},
 {id:"cond", titre:"Suivre la réaction avec la conductivité", quand:"On donne les conductivités molaires des ions.",
  etapes:["Exprimer les concentrations avec {{x|V}}.","Ajouter les produits λ·[X].","Isoler x.","Travailler en mol·m^{−3}."],
  exemple:"Zn et H^{+} : σ diminue car Zn^{2+} remplace deux ions H^{+}.",
  piege:"0,010 mol·L^{−1} = 10 mol·m^{−3}.", ex:"Entraînement 1 : Ex 12"}
];
AIDES['1bac/se/redox'] = {
 'application-1': [
  ["Donner ou prendre des électrons","Suis la flèche jaune.","Un oxydant capte des électrons, un réducteur en cède.","def"],
  ["Combien d'électrons ?","La charge totale est la même des deux côtés.","Chaque électron apporte une charge −1.","demi"],
  ["Le clou dans la solution bleue","Le cuivre est un métal rouge.","Additionne les deux demi-équations.","eqme"],
  ["Lire une équation","Oxydation = perte d'électrons.","Dans un couple, l'oxydant s'écrit en premier.","lire"],
  ["Redox ou acido-basique ?","Cherche un métal qui devient un ion, ou un ion dont la charge change.","Électrons : redox ; protons : acido-basique.","reco"],
  ["Le ruban de magnésium","L'oxydant est H^{+}, le réducteur est Mg.","Une mole de Mg donne une mole de H_{2}.","gazh"],
  ["L'ion permanganate, pas à pas","On équilibre O avec H_{2}O, puis H avec H^{+}.","Les électrons ramènent la charge de +7 à +2.","acid"]
 ],
 'application-2': [
  ["Vrai ou faux ?","Oxydant : capte ; réducteur : cède.","Il n'y a pas d'électrons libres dans l'eau.","def"],
  ["Former les couples","Les deux espèces d'un couple contiennent le même élément.","L'oxydant est l'espèce la plus chargée positivement.","coup"],
  ["L'arbre d'argent","Un ion Ag^{+} capte un seul électron.","Le cuivre en cède deux : il faut deux ions Ag^{+}.","eqme"],
  ["Reconnaître un ion avec la soude","Bleu : cuivre (II) ; vert : fer (II) ; rouille : fer (III).","Le précipité est un hydroxyde.","test"],
  ["Écrire l'équation","Égalise d'abord le nombre d'électrons.","Contrôle les charges des deux côtés.","eqme"],
  ["L'ion dichromate","Il y a deux atomes Cr dans l'ion dichromate.","Il faut 6 électrons pour passer de +12 à +6.","acid"],
  ["Zinc contre cuivre","Les coefficients valent 1.","Une mole de Cu^{2+} donne une mole de Cu.","bila"]
 ],
 'travail-1': [
  ["Le zinc dans l'acide","Un atome Zn réagit avec deux ions H^{+}.","Divise n(H^{+}) par 2 avant de comparer.","bila"],
  ["Cuivre et nitrate d'argent","Deux ions Ag^{+} pour un atome Cu.","La ligne « en cours » utilise les coefficients : 10 − 2x.","bila"],
  ["Quatre demi-équations en milieu acide","Commence toujours par l'élément autre que O et H.","Le nombre de H^{+} est le double du nombre de H_{2}O ajoutés, sauf si H est déjà présent.","acid"],
  ["La solution bleue se décolore","Au départ, la masse de fer ajoutée est nulle.","Quand la droite touche l'axe, n(Fe) ajouté = n(Cu^{2+}) initial.","grap"],
  ["Souder des rails","Un ion Fe^{3+} qui devient Fe gagne trois électrons.","Il faut deux moles de Al pour une mole de Fe_{2}O_{3}.","lire"],
  ["La solution violette","Un ion MnO_{4}^{−} capte 5 électrons, un ion Fe^{2+} en cède un.","n(MnO_{4}^{−}) = {{n(Fe^{2+})|5}}.","exac"],
  ["Eau de Javel et acide : danger","Il faut deux ions ClO^{−} pour former une molécule Cl_{2}.","Les coefficients de la somme sont tous pairs : on simplifie.","acid"],
  ["Quel métal réagit ?","Un dépôt montre qu'une réaction a lieu.","Le métal de la lame est le réducteur, l'ion de la solution est l'oxydant.","lire"],
  ["Combien de zinc dans le laiton ?","Une mole de Zn donne une mole de H_{2}.","Pourcentage = {{masse de zinc|masse de laiton}}.","pure"]
 ],
 'travail-2': [
  ["De l'oxyde noir au métal rouge","Compte les atomes O des deux côtés.","Compare {{n(CuO)|2}} et n(C).","bila"],
  ["L'antiseptique brun","Il y a 4 atomes S dans S_{4}O_{6}^{2−}, donc deux ions S_{2}O_{3}^{2−}.","n(I_{2}) = {{n(S_{2}O_{3}^{2−})|2}}.","exac"],
  ["L'aluminium et l'acide","Il faut 6 électrons dans chaque demi-équation.","Divise chaque quantité par son coefficient.","bila"],
  ["L'eau oxygénée sur une blessure","Les deux demi-équations échangent deux électrons.","Il faut deux molécules H_{2}O_{2} pour une molécule O_{2}.","dism"],
  ["L'ancien alcootest","Échange 12 électrons : 2 × 6 et 3 × 4.","28 H^{+} à gauche et 12 H^{+} à droite : il en reste 16 à gauche.","acid"],
  ["La paille de fer rouillée","Lis la hauteur du palier.","n(Fe) = n(H_{2}).","pure"],
  ["Quatre équations à équilibrer","Égalise le nombre d'électrons avant d'additionner.","Simplifie H^{+} et H_{2}O qui apparaissent des deux côtés.","eqme"],
  ["Récupérer l'argent","n(Cu) = {{n(Ag^{+})|2}}.","Le test à la soude donne la couleur de l'hydroxyde.","test"],
  ["Du fer dans une solution de fer (III)","L'ion Fe^{2+} est réducteur dans un couple et oxydant dans l'autre.","L'ion Fe^{2+} vient des deux réactifs : coefficient 3.","dism"]
 ],
 'entrainement-1': [
  ["Un alliage léger","Deux moles de Al donnent trois moles de H_{2}.","Tu as deux inconnues et deux équations : la masse et le gaz.","pure"],
  ["La lame devient plus lourde","Le cuivre quitte la lame, l'argent s'y dépose.","Un atome Cu part pour deux atomes Ag déposés.","lame"],
  ["Le fer d'un minerai","Cinq ions Fe^{2+} pour un ion MnO_{4}^{−}.","La solution complète est 10 fois plus grande que la prise de 25,0 mL.","exac"],
  ["L'acide oxalique et le permanganate","Chaque atome de carbone perd un électron : deux électrons pour H_{2}C_{2}O_{4}.","{{n(H_{2}C_{2}O_{4})|5}} = {{n(MnO_{4}^{−})|2}} au point de rupture.","grap"],
  ["Le cuivre et l'acide nitrique","Trois réactifs : divise chaque quantité par son coefficient.","Charges positives : 2[Cu^{2+}] + [H^{+}].","bila"],
  ["Fabriquer l'eau de Javel","Équilibre d'abord Cl : un Cl_{2} donne deux ClO^{−}.","H^{+} + HO^{−} → H_{2}O.","dism"],
  ["Du minerai au fer","Dans Fe_{2}O_{3}, deux ions Fe^{3+} gagnent 6 électrons.","Une molécule CO cède deux électrons.","lire"],
  ["Le zinc protège le bateau","Une molécule O_{2} capte 4 électrons.","Fer et zinc cèdent chacun deux électrons.","lire"],
  ["Mesurer la pression","Seule l'augmentation de pression vient de H_{2}.","T = 298 K et V = 5,00 × 10^{−4} m^{3}.","gazh"],
  ["Un comprimé de vitamine C","I_{2} apporté = I_{2} pour la vitamine + I_{2} en excès.","200 mL, c'est 20 fois 10,0 mL.","exac"],
  ["Deux ions pour un seul métal","Traite les deux réactions l'une après l'autre.","Le dépôt contient les deux métaux : Ag et Cu.","deux"],
  ["Suivre la réaction avec la conductivité","0,010 mol·L^{−1}, c'est 10 mol·m^{−3}.","2 × 35,0 − 10,6 = 59,4.","cond"]
 ],
 'entrainement-2': [
  ["Séparer trois métaux","Trois moles de H_{2} viennent de deux moles de Al.","Une mole de Fe donne une mole de H_{2}.","pure"],
  ["Identifier deux métaux","n(M) = n(H_{2}) pour un ion M^{2+}.","Pour N^{3+}, trois H_{2} pour deux N.","pure"],
  ["Quatre droites sur un graphe","Un réactif diminue, un produit augmente puis reste constant.","À la rupture, 6 mmol de Fe^{3+} et 2 mmol de Cr^{3+}.","grap"],
  ["L'eau oxygénée a-t-elle vieilli ?","Une mole de O_{2} vient de deux moles de H_{2}O_{2}.","{{n(MnO_{4}^{−})|2}} = {{n(H_{2}O_{2})|5}}.","exac"],
  ["Graver un circuit imprimé","35 µm = 0,0035 cm.","Deux ions Fe^{3+} pour un atome Cu.","pure"],
  ["Des abricots secs conformes ?","Le soufre reste seul élément à compter : SO_{2} donne SO_{4}^{2−}.","50,0 g = 0,0500 kg.","exac"],
  ["L'eau rouillée du puits","100 m^{3} = 10^{5} L.","Quatre ions Fe^{2+} pour une molécule O_{2}.","reco"],
  ["La chaufferette","Fe devient Fe^{3+} et O devient O^{2−}.","E = P·t, avec t en secondes.","lire"],
  ["Fer (II) ou fer (III) ?","Le permanganate oxyde Fe^{2+}, pas Fe^{3+}.","La différence des deux essais donne Fe^{3+}.","exac"],
  ["Le bon volume d'acide","Avant la rupture, H^{+} est limitant.","À la rupture, n(H^{+}) = 2n(Zn).","grap"],
  ["Les quatre couleurs du vanadium","Une étape = un électron capté.","Compte les électrons cédés par le zinc.","lire"],
  ["Cuivrer une clé","La variation de masse vaut x·(M(Cu) − M(Fe)).","Épaisseur = {{volume|surface}}.","lame"]
 ]
};
SIMS['1bac/se/redox'] = 'electron';
/* fin 1bac/se/redox */

/* ===== 1ère Bac SE – Chimie – Réactions acido-basiques ===== */
FLASH['1bac/se/acidobase'] = [
 {r:"Acide selon Brønsted ?", v:"Espèce qui peut céder un proton H^{+}."},
 {r:"Base selon Brønsted ?", v:"Espèce qui peut capter un proton H^{+}."},
 {r:"Demi-équation d'un couple ?", v:"acide ⇌ base + H^{+}."},
 {r:"Que signifie « conjuguées » ?", v:"Les deux espèces diffèrent d'un seul proton H^{+}."},
 {r:"Base conjuguée de CH_{3}COOH ?", v:"CH_{3}COO^{−}, l'ion éthanoate."},
 {r:"Acide conjugué de NH_{3} ?", v:"NH_{4}^{+}, l'ion ammonium."},
 {r:"Base conjuguée de HCl ?", v:"Cl^{−}."},
 {r:"Acide conjugué de CO_{3}^{2−} ?", v:"HCO_{3}^{−}."},
 {r:"Couple où l'eau est une base ?", v:"H_{3}O^{+} avec H_{2}O."},
 {r:"Couple où l'eau est un acide ?", v:"H_{2}O avec HO^{−}."},
 {r:"Ampholyte ?", v:"Acide d'un couple et base d'un autre couple."},
 {r:"Deux exemples d'ampholytes ?", v:"H_{2}O et HCO_{3}^{−}."},
 {r:"Diacide ?", v:"Acide qui peut céder deux protons, comme H_{2}SO_{4}."},
 {r:"Réaction acido-basique ?", v:"Transfert de H^{+} de l'acide d'un couple à la base d'un autre."},
 {r:"Acide chlorhydrique et soude ?", v:"H_{3}O^{+} + HO^{−} → 2 H_{2}O."},
 {r:"NH_{4}^{+} et HO^{−} ?", v:"NH_{4}^{+} + HO^{−} → NH_{3} + H_{2}O."},
 {r:"HCO_{3}^{−} et H_{3}O^{+} ?", v:"HCO_{3}^{−} + H_{3}O^{+} → CO_{2} + 2 H_{2}O."},
 {r:"Calcaire et acide ?", v:"CaCO_{3} + 2 H_{3}O^{+} → Ca^{2+} + CO_{2} + 3 H_{2}O."},
 {r:"Ion spectateur ?", v:"Ion présent qui ne réagit pas, comme Na^{+} ou Cl^{−}."},
 {r:"Indicateur coloré ?", v:"Couple dont les deux formes n'ont pas la même couleur."},
 {r:"Couleurs du BBT ?", v:"Jaune en milieu acide, vert en milieu neutre, bleu en milieu basique."},
 {r:"Volume à utiliser après un mélange ?", v:"La somme des volumes : V = V_{1} + V_{2}."}
];
ESSENTIEL['1bac/se/acidobase'] = [
 "Un acide cède un proton H^{+} ; une base capte un proton H^{+}.",
 "Un couple s'écrit avec l'acide en premier ; sa demi-équation est acide ⇌ base + H^{+}.",
 "L'eau est la base de H_{3}O^{+} et l'acide conjugué de HO^{−} : c'est un ampholyte.",
 "Une réaction acido-basique transfère H^{+} de l'acide d'un couple à la base d'un autre couple ; H^{+} n'apparaît pas dans l'équation finale.",
 "Bilan : quantités initiales, réactif limitant, x_{max}, puis division par le volume du mélange.",
 "BBT : jaune si H_{3}O^{+} est en excès, bleu si HO^{−} est en excès, vert si le milieu est neutre."
];
METHODES['1bac/se/acidobase'] = [
 {id:"def", titre:"Reconnaître un acide ou une base", quand:"On donne une espèce ou une transformation.",
  etapes:["Chercher si l'espèce perd ou gagne H^{+}.","Elle perd H^{+} : acide.","Elle gagne H^{+} : base.","Un ion comme Na^{+} n'est ni l'un ni l'autre."],
  exemple:"NH_{4}^{+} devient NH_{3} : il a cédé H^{+}, c'est un acide.",
  piege:"Une charge + ne suffit pas pour être un acide.", ex:"Application 1 : Ex 1 · Application 2 : Ex 1"},
 {id:"demi", titre:"Écrire une demi-équation", quand:"On donne un acide ou un couple.",
  etapes:["Écrire l'acide à gauche.","Enlever un H et baisser la charge de 1 pour trouver la base.","Ajouter H^{+} à droite.","Vérifier la charge totale."],
  exemple:"HSO_{4}^{−} ⇌ SO_{4}^{2−} + H^{+} : 1− des deux côtés.",
  piege:"La charge change toujours quand un proton part.", ex:"Application 2 : Ex 2"},
 {id:"conj", titre:"Trouver l'espèce conjuguée", quand:"On demande la base conjuguée d'un acide ou l'acide conjugué d'une base.",
  etapes:["Base conjuguée : enlever H^{+}.","Acide conjugué : ajouter H^{+}.","Écrire le couple avec l'acide en premier."],
  exemple:"ClO^{−} + H^{+} donne HClO.",
  piege:"On ajoute ou on enlève un seul proton.", ex:"Application 1 : Ex 2 · Travail 1 : Ex 2 · Travail 2 : Ex 1"},
 {id:"eau", titre:"Montrer qu'une espèce est un ampholyte", quand:"L'espèce apparaît dans deux couples.",
  etapes:["Écrire la demi-équation où elle cède H^{+}.","Écrire la demi-équation où elle capte H^{+}.","Conclure : les deux rôles sont possibles."],
  exemple:"HS^{−} donne S^{2−} ou H_{2}S.",
  piege:"Dans une chaîne, seules les espèces du milieu sont des ampholytes.", ex:"Application 1 : Ex 3 · Application 2 : Ex 4 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 7"},
 {id:"reco", titre:"Reconnaître une réaction acido-basique", quand:"On donne une équation ou un mélange.",
  etapes:["Chercher un acide et une base de deux couples différents.","Vérifier qu'un proton passe de l'un à l'autre.","Citer les deux couples."],
  exemple:"HCOOH + NH_{3} → HCOO^{−} + NH_{4}^{+}.",
  piege:"Deux bases ensemble ne donnent pas de réaction acido-basique.", ex:"Application 1 : Ex 5 · Travail 1 : Ex 9"},
 {id:"eqab", titre:"Écrire l'équation de la réaction", quand:"On connaît l'acide et la base qui réagissent.",
  etapes:["Écrire la demi-équation de l'acide.","Écrire celle de la base, dans l'autre sens.","Égaliser le nombre de H^{+}.","Additionner et vérifier."],
  exemple:"CH_{3}COOH + HO^{−} → CH_{3}COO^{−} + H_{2}O.",
  piege:"H^{+} ne doit pas rester dans l'équation finale.", ex:"Application 1 : Ex 4 · Application 2 : Ex 5 · Travail 1 : Ex 3"},
 {id:"bila", titre:"Faire un bilan de matière", quand:"On mélange deux réactifs en quantités connues.",
  etapes:["Calculer les quantités initiales.","Construire le tableau d'avancement.","Annuler chaque réactif : x_{max} est la plus petite valeur.","Calculer les quantités finales."],
  exemple:"8,0 mmol de H_{3}O^{+} et 5,0 mmol de HCO_{3}^{−} : x_{max} = 5,0 mmol.",
  piege:"Compare les quantités, pas les volumes ni les concentrations.", ex:"Application 1 : Ex 7 · Application 2 : Ex 7 · Travail 1 : Ex 1, 5 · Travail 2 : Ex 5 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 3, 8, 10"},
 {id:"conc", titre:"Calculer une concentration après un mélange", quand:"On demande la concentration d'un ion à la fin.",
  etapes:["Trouver la quantité finale de l'ion.","Ajouter les volumes mélangés.","[X] = {{n|V_{1} + V_{2}}}.","Contrôler avec la neutralité électrique."],
  exemple:"1,0 mmol de HO^{−} dans 70 mL : 1,4 × 10^{−2} mol·L^{−1}.",
  piege:"Un ion spectateur garde sa quantité, mais sa concentration change.", ex:"Travail 1 : Ex 6 · Travail 2 : Ex 7 · Entraînement 1 : Ex 3, 6 · Entraînement 2 : Ex 5"},
 {id:"gaz", titre:"Calculer un volume de gaz", quand:"La réaction dégage CO_{2} ou NH_{3}.",
  etapes:["Écrire l'équation.","Trouver x_{max} avec le réactif limitant.","En déduire la quantité de gaz.","V = n·V_{m}."],
  exemple:"0,025 mol de CO_{2} : 0,025 × 24 = 0,60 L.",
  piege:"Vérifie le coefficient du gaz dans l'équation.", ex:"Application 1 : Ex 6 · Application 2 : Ex 6 · Travail 1 : Ex 7 · Travail 2 : Ex 3"},
 {id:"indi", titre:"Prévoir la couleur d'un indicateur", quand:"On ajoute du BBT à un mélange.",
  etapes:["Trouver l'ion en excès.","H_{3}O^{+} en excès : milieu acide.","HO^{−} en excès : milieu basique.","Aucun excès entre acide chlorhydrique et soude : milieu neutre."],
  exemple:"2,5 mmol de HO^{−} et 1,0 mmol de H_{3}O^{+} : BBT bleu.",
  piege:"Les couleurs changent d'un indicateur à l'autre.", ex:"Application 2 : Ex 3 · Travail 2 : Ex 4"},
 {id:"poly", titre:"Traiter une espèce qui échange plusieurs protons", quand:"On a un diacide, un triacide, un carbonate ou un hydroxyde.",
  etapes:["Écrire les étapes une par une.","Compter le nombre total de H^{+} échangés.","Multiplier la quantité par ce nombre.","Si la quantité est insuffisante, la première étape se fait d'abord."],
  exemple:"1,10 mmol de H_{2}T demande 2,20 mmol de HO^{−}.",
  piege:"Un ion CO_{3}^{2−} capte deux protons, un ion HCO_{3}^{−} un seul.", ex:"Travail 1 : Ex 4 · Travail 2 : Ex 8, 9 · Entraînement 1 : Ex 2, 5, 11 · Entraînement 2 : Ex 1, 6, 11"},
 {id:"pure", titre:"Trouver une masse, une pureté ou une masse molaire", quand:"On connaît la quantité de réactif ou de gaz qui correspond exactement.",
  etapes:["Calculer la quantité connue.","Utiliser les coefficients de l'équation.","m = n·M, ou M = {{m|n}}.","Pourcentage = {{masse pure|masse de l'échantillon}}."],
  exemple:"15,0 mmol de NaHSO_{4} : 1,80 g sur 2,00 g, soit 90 %.",
  piege:"Ne confonds pas la masse pure et la masse de l'échantillon.", ex:"Travail 2 : Ex 6 · Entraînement 1 : Ex 8, 9, 10 · Entraînement 2 : Ex 2"},
 {id:"grap", titre:"Exploiter un graphe avec un point de rupture", quand:"On suit une quantité ou un volume de gaz pendant un ajout.",
  etapes:["Lire la valeur de départ.","Repérer le point où la droite change.","En ce point, un réactif est juste épuisé.","Écrire l'égalité des quantités avec les coefficients."],
  exemple:"n(HO^{−}) s'annule pour 20 mL d'acide : 4,0 mmol dans 20 mL, donc 0,20 mol·L^{−1}.",
  piege:"Après la rupture, le réactif limitant n'est plus le même.", ex:"Travail 1 : Ex 8 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 4, 12"},
 {id:"cond", titre:"Utiliser la conductivité", quand:"On donne les conductivités molaires des ions.",
  etapes:["Trouver les ions présents après la réaction.","Calculer leurs concentrations en mol·m^{−3}.","Ajouter les produits λ·[X].","Comparer avant et après."],
  exemple:"Acide et soude en quantités égales : il reste Na^{+} et Cl^{−}, σ diminue.",
  piege:"Ne fais pas la moyenne des deux conductivités.", ex:"Entraînement 1 : Ex 7 · Entraînement 2 : Ex 9"}
];
AIDES['1bac/se/acidobase'] = {
 'application-1': [
  ["Céder ou capter","Suis la flèche rouge.","Un acide cède H^{+}, une base capte H^{+}.","def"],
  ["Les partenaires","La base a un H et une charge + de moins que l'acide.","Pour trouver l'acide, ajoute H^{+} à la base.","conj"],
  ["L'eau change de rôle","Cherche les deux couples de l'eau dans les données.","Acide : elle perd H^{+} ; base : elle gagne H^{+}.","eau"],
  ["Une réaction, deux couples","L'acide est CH_{3}COOH et la base est HO^{−}.","Ajoute les deux demi-équations : H^{+} disparaît.","eqab"],
  ["Acido-basique ou non ?","Cherche si H^{+} passe d'une espèce à l'autre.","Une réaction acido-basique met en jeu deux couples.","reco"],
  ["Des bulles dans le vinaigre","Couple CO_{2},H_{2}O avec HCO_{3}^{−}.","Une mole de HCO_{3}^{−} donne une mole de CO_{2}.","gaz"],
  ["Un premier bilan","mol·L^{−1} × mL donne des mmol.","Le volume du mélange est 50 mL.","bila"]
 ],
 'application-2': [
  ["Vrai ou faux ?","Reviens aux définitions de Brønsted.","Pour céder H^{+}, il faut contenir l'élément hydrogène.","def"],
  ["De l'acide à la base","Enlève un H et baisse la charge de 1.","− devient 2−, + devient 0, 0 devient −.","demi"],
  ["Le bleu de bromothymol","La soude contient des ions HO^{−}.","En milieu acide, la forme acide est la plus présente.","indi"],
  ["Un ion à double visage","Il apparaît dans deux couples des données.","Base : il capte H^{+}.","eau"],
  ["Écrire l'équation","L'acide perd un H^{+}, la base le gagne.","Contrôle les charges des deux côtés.","eqab"],
  ["Une odeur piquante","NH_{4}^{+} cède un proton à HO^{−}.","M(NH_{4}Cl) = 53,5 g·mol^{−1}.","gaz"],
  ["L'acide lactique du lait","Les coefficients sont tous égaux à 1.","Compare 1,5 mmol et la quantité de HO^{−}.","bila"]
 ],
 'travail-1': [
  ["Des boules pour comprendre","Compte les boules de chaque sorte.","Une boule AH réagit avec une boule B.","bila"],
  ["L'eau de Javel et l'acide","Ajoute H^{+} à ClO^{−}.","L'eau est un acide dans le couple H_{2}O avec HO^{−}.","conj"],
  ["L'odeur du poisson","L'azote de la base fixe le proton.","Une mole d'acide pour une mole de base.","eqab"],
  ["La bouilloire entartrée","CO_{3}^{2−} devient HCO_{3}^{−}, puis CO_{2} et H_{2}O.","Il faut deux ions H_{3}O^{+} pour un CaCO_{3}.","poly"],
  ["Un comprimé contre l'acidité","M(NaHCO_{3}) = 84 g·mol^{−1}, donc 84 mg par mmol.","On garde 100 mL comme volume de la solution.","bila"],
  ["Le détartrant en poudre","M = 97 g·mol^{−1}.","Calcule les deux quantités en mmol.","conc"],
  ["La fumée blanche","Le solide est ionique : NH_{4}^{+} et Cl^{−}.","Les coefficients valent 1.","gaz"],
  ["Une droite qui descend","Au départ, V = 0.","Quand la droite touche l'axe, les quantités apportées sont égales.","grap"],
  ["Quatre flacons au laboratoire","Une réaction acido-basique demande un acide et une base.","Le volume du mélange est 50 mL.","reco"]
 ],
 'travail-2': [
  ["La piqûre de fourmi","Le proton part de l'acide et arrive sur la base.","M(HCOOH) = 46 ; M(NaHCO_{3}) = 84 g·mol^{−1}.","conj"],
  ["Le dioxyde de carbone et l'océan","L'espèce du milieu appartient aux deux couples.","L'acide CO_{2},H_{2}O cède un proton à CO_{3}^{2−}.","eau"],
  ["Un mélange interdit au jardin","Chaque formule apporte deux ions NH_{4}^{+} ou deux ions HO^{−}.","M = 132 et 74 g·mol^{−1}.","gaz"],
  ["Prévoir une couleur","Compare les quantités, pas seulement les volumes.","Divise par le volume du mélange.","indi"],
  ["L'aspirine effervescente","mg divisé par g·mol^{−1} donne des mmol.","Le réactif limitant est celui qui donne le plus petit avancement.","bila"],
  ["Le produit « pH moins » de la piscine","Dans l'eau, le solide donne Na^{+} et HSO_{4}^{−}.","Une mole de HO^{−} pour une mole de HSO_{4}^{−}.","pure"],
  ["Un gaz très soluble","HCl cède son proton à l'eau.","L'eau joue le rôle de base.","conc"],
  ["L'acide d'une boisson au cola","À chaque flèche, un H^{+} part et la charge baisse de 1.","M(H_{3}PO_{4}) = 98 g·mol^{−1}.","poly"],
  ["Un camion-citerne accidenté","Une mole de H_{2}SO_{4} donne deux moles de H_{3}O^{+}.","M(Na_{2}CO_{3}) = 106 g·mol^{−1}.","poly"]
 ],
 'entrainement-1': [
  ["Chacun son rôle","Relie deux espèces qui diffèrent par un seul H^{+}.","Un ampholyte peut jouer les deux rôles dans la même réaction.","eau"],
  ["Deux médicaments à comparer","Un ion HO^{−} capte un proton : compte les HO^{−} de chaque formule.","Additionne 2n(Mg(OH)_{2}) et 3n(Al(OH)_{3}).","poly"],
  ["Trois solutions dans un bécher","Les deux acides apportent le même ion H_{3}O^{+}.","Cl^{−}, NO_{3}^{−} et K^{+} sont spectateurs : leur quantité ne change pas.","conc"],
  ["Une montée, puis un palier","Sur le palier, ajouter du solide ne donne plus de gaz : l'acide est épuisé.","Au point de rupture, les quantités sont égales.","grap"],
  ["L'acide de la rhubarbe","La masse molaire comprend les deux molécules d'eau : 126 g·mol^{−1}.","La deuxième étape commence quand la première est finie.","poly"],
  ["Un déboucheur très concentré","Commence par la masse de 1 L de produit.","Un ion HO^{−} réagit avec une molécule d'acide.","conc"],
  ["Quand la conductivité chute","1 mmol·L^{−1} = 1 mol·m^{−3}.","Cherche d'abord les ions présents après la réaction.","cond"],
  ["Contrôler l'étiquette d'un engrais","Un NH_{4}^{+} donne un NH_{3}.","Chaque formule NH_{4}NO_{3} contient deux atomes N.","pure"],
  ["La pression dénonce la craie","PV = nRT, avec P en Pa, V en m^{3} et T en K.","Une mole de CO_{2} consomme deux moles de H_{3}O^{+}.","pure"],
  ["Qui est cette amine ?","Une mole de H_{3}O^{+} pour une mole d'amine.","M = 14n + 17.","pure"],
  ["Respirer dans l'espace","CO_{2},H_{2}O cède deux protons.","M(LiOH) = 24 g·mol^{−1}.","poly"],
  ["Sauver un lac","1 m^{3} = 1000 L.","Deux H_{3}O^{+} pour un CaCO_{3}, un seul pour un HO^{−}.","bila"]
 ],
 'entrainement-2': [
  ["Deux sels dans une poudre","Chaque ion donne une molécule de CO_{2}.","Remplace y par 20,0 − x dans la relation de la masse.","poly"],
  ["Retrouver un acide","Une mole de HO^{−} pour une mole de AH.","Avec deux protons, la quantité d'acide est deux fois plus petite.","pure"],
  ["La coquille d'œuf","Quantité consommée = quantité de départ − quantité restante.","Deux H_{3}O^{+} pour un CaCO_{3}.","bila"],
  ["Quatre courbes à identifier","Deux ions sont spectateurs : l'un était déjà là, l'autre arrive avec la soude.","Le volume total est 20 + V.","grap"],
  ["L'acide d'une batterie","Commence par la masse de 1 L de solution.","Le volume de soude est proportionnel à la quantité d'acide.","conc"],
  ["Le jus de raisin","Deux ions HO^{−} par molécule H_{2}T.","L'anion du dépôt est l'espèce du milieu de la chaîne.","poly"],
  ["Un acide aminé","Cherche la partie positive et la partie négative.","Compare les deux quantités en mmol.","eau"],
  ["Nettoyer l'air d'un élevage","M(NH_{3}) = 17 g·mol^{−1}.","Une mole de (NH_{4})_{2}SO_{4} contient deux moles de NH_{4}^{+}.","bila"],
  ["Soude ou potasse ?","0,273 S·m^{−1} = 273 mS·m^{−1}.","Calcule C avant d'utiliser σ.","cond"],
  ["Le tube qui saute","Annule chaque réactif : 5,00 − x = 0 et 20,0 − 3x = 0.","100 mL = 1,00 × 10^{−4} m^{3}.","bila"],
  ["Choisir la bonne base","1 m^{3} = 1000 L.","Une mole de Ca(OH)_{2} apporte deux moles de HO^{−}.","poly"],
  ["Deux flacons sans étiquette","Le carbonate capte un premier proton sans former de gaz.","Sur le graphe, le gaz commence quand tout CO_{3}^{2−} est devenu HCO_{3}^{−}.","grap"]
 ]
};
SIMS['1bac/se/acidobase'] = 'proton';
/* fin 1bac/se/acidobase */

/* ===== 1ère Bac SM – Chimie – Concentration et solutions électrolytiques ===== */
FLASH['1bac/sm/solutions'] = [
 {r:"Comment trouver p et q dans X_{p}Y_{q} ?", v:"Neutralité : p·a = q·b, avec les plus petits entiers."},
 {r:"Quelle force assure la cohésion du cristal ?", v:"L'attraction électrique entre ions voisins de signes contraires."},
 {r:"Compte d'un ion au centre d'une face ?", v:"{{1|2}} : il est partagé entre deux cubes."},
 {r:"Quand une molécule est-elle polaire ?", v:"Quand les centres des charges positives et négatives sont différents."},
 {r:"Pourquoi CO_{2} n'est-il pas polaire ?", v:"La molécule est droite et symétrique."},
 {r:"Deux effets de l'eau sur un cristal ?", v:"Elle attire les ions et affaiblit la force entre eux (80 fois)."},
 {r:"Trois étapes de la dissolution ?", v:"Dissociation, solvatation, dispersion."},
 {r:"Qu'est-ce qu'un électrolyte ?", v:"Un corps qui donne des ions en se dissolvant."},
 {r:"Le sel solide conduit-il le courant ?", v:"Non : ses ions ne peuvent pas se déplacer."},
 {r:"Dissolution de H_{2}SO_{4} dans l'eau ?", v:"H_{2}SO_{4} → 2 H^{+} + SO_{4}^{2−}."},
 {r:"Que devient l'eau d'un cristal hydraté ?", v:"Elle rejoint le solvant ; elle compte dans M."},
 {r:"Différence entre C et [X] ?", v:"C : soluté apporté ; [X] : ion réellement présent."},
 {r:"[Y] en fonction de [X] pour X_{p}Y_{q} ?", v:"[Y] = {{q|p}}·[X]."},
 {r:"Neutralité avec Mg^{2+}, Na^{+} et Cl^{−} ?", v:"2[Mg^{2+}] + [Na^{+}] = [Cl^{−}]."},
 {r:"Concentration d'une solution commerciale ?", v:"C = {{10·p·d|M}}."},
 {r:"Masse à peser ?", v:"m = C·V·M."},
 {r:"Relation de dilution ?", v:"C_{0}·V_{0} = C_{1}·V_{1}."},
 {r:"Facteur de deux dilutions successives ?", v:"F = F_{1} × F_{2}."},
 {r:"Concentration d'un ion après mélange ?", v:"{{n_{1} + n_{2}|V_{1} + V_{2}}}."},
 {r:"Pourquoi faire plusieurs petits rinçages ?", v:"Chaque rinçage divise la concentration restante : l'effet se multiplie."},
 {r:"Qu'est-ce qu'une solution saturée ?", v:"Elle contient la quantité maximale de soluté à cette température."},
 {r:"Eau évaporée quand C_{0} devient C ?", v:"V_{0}·(1 − {{C_{0}|C}})."}
];
ESSENTIEL['1bac/sm/solutions'] = [
 "Solide ionique X_{p}Y_{q} : neutre, p·a = q·b.",
 "L'eau, solvant polaire, attire les ions et affaiblit la force entre eux : dissociation, solvatation, dispersion.",
 "C = {{m|M·V}} (apporté) ; [X] = p·C et [Y] = q·C (effectives).",
 "Neutralité : la somme des charges positives est égale à la somme des charges négatives.",
 "Solution commerciale : C = {{10·p·d|M}} ; dilution : C_{0}V_{0} = C_{1}V_{1}.",
 "Mélange : [X] = {{n_{1} + n_{2}|V_{1} + V_{2}}} ; on n'ajoute jamais les concentrations."
];
METHODES['1bac/sm/solutions'] = [
 {id:"formule", titre:"Trouver la formule d'un solide", quand:"On donne les ions, une maille, une masse ou une concentration.",
  etapes:["Neutralité : p·a = q·b.","Maille : sommet {{1|8}}, face {{1|2}}, centre 1.","Avec des mesures : calculer les quantités de chaque ion.","Prendre le rapport le plus simple."],
  exemple:"0,150 mol de Cl^{−} et 0,0500 mol de fer : FeCl_{3}.",
  piege:"Garde les ions polyatomiques entre parenthèses.", ex:"Application 1 : Ex 1, 2 · Travail 2 : Ex 4 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 11"},
 {id:"polaire", titre:"Utiliser la polarité", quand:"On compare des molécules ou des solubilités.",
  etapes:["Repérer l'atome le plus électronégatif : δ^{−}.","Regarder la forme : symétrique ou non.","Polaire dans polaire, non polaire dans non polaire.","Conclure sur la solubilité."],
  exemple:"I_{2} passe de l'eau au cyclohexane.",
  piege:"La forme peut annuler l'effet des liaisons.", ex:"Application 1 : Ex 3, 4 · Travail 2 : Ex 6 · Entraînement 2 : Ex 1, 2"},
 {id:"equa", titre:"Écrire une équation de dissolution", quand:"Un corps donne des ions dans l'eau.",
  etapes:["État du corps : (s), (l) ou (g).","Écrire les ions avec leur nombre.","Vérifier les éléments.","Vérifier la charge."],
  exemple:"(NH_{4})_{2}SO_{4} → 2 NH_{4}^{+} + SO_{4}^{2−}.",
  piege:"Na et Cl ne sont pas des atomes neutres dans l'eau.", ex:"Application 1 : Ex 5"},
 {id:"solv", titre:"Raisonner sur les forces entre ions", quand:"Cohésion d'un cristal, ions hydratés, distance entre ions.",
  etapes:["F = k·{{q·q'|d^{2}}}, d en mètres.","Dans l'eau : diviser par 80.","Oxygène vers les cations, hydrogènes vers les anions.","Comparer avant de conclure."],
  exemple:"NaCl : 2,9 × 10^{−9} N dans le cristal, 3,6 × 10^{−11} N dans l'eau.",
  piege:"Si d double, F est divisée par 4.", ex:"Application 1 : Ex 6, 7 · Travail 1 : Ex 1 · Entraînement 1 : Ex 3"},
 {id:"conc", titre:"Calculer une concentration apportée", quand:"On donne une masse et un volume de solution.",
  etapes:["Calculer M.","C = {{m|M·V}}, V en litres.","Isoler l'inconnue si besoin.","C_{m} = C·M."],
  exemple:"2,06 g de NaBr dans 200 mL : 0,100 mol·L^{−1}.",
  piege:"V est le volume de la solution, pas de l'eau.", ex:"Application 2 : Ex 3, 4 · Travail 1 : Ex 5, 8 · Entraînement 2 : Ex 12"},
 {id:"eff", titre:"Passer de C aux ions", quand:"On connaît C et la formule.",
  etapes:["Écrire l'équation de dissolution.","[X] = p·C et [Y] = q·C.","Additionner si plusieurs solutés donnent le même ion.","Contrôler la neutralité."],
  exemple:"K_{3}PO_{4} à 0,200 mol·L^{−1} : [K^{+}] = 0,600.",
  piege:"Les molécules comme le glucose ne donnent pas d'ions.", ex:"Application 2 : Ex 1, 2 · Entraînement 1 : Ex 8"},
 {id:"neutre", titre:"Utiliser la neutralité", quand:"Une concentration manque ou il y a deux inconnues.",
  etapes:["Lister tous les ions.","Multiplier chaque concentration par la charge.","Égaler les deux sommes.","Isoler l'inconnue."],
  exemple:"2 × 0,15 + 0,10 = 0,40 = [Cl^{−}].",
  piege:"Un ion oublié fausse tout.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 7 · Travail 2 : Ex 9 · Entraînement 1 : Ex 2"},
 {id:"dilu", titre:"Diluer, évaporer, rincer", quand:"Le volume change, pas la quantité de soluté.",
  etapes:["C_{0}V_{0} = C_{1}V_{1}.","F = {{V_{1}|V_{0}}}.","Plusieurs étapes : multiplier les facteurs.","Choisir une pipette et une fiole."],
  exemple:"Facteur 200 : 10 mL dans 100 mL, puis 5 mL dans 100 mL.",
  piege:"Une évaporation augmente la concentration.", ex:"Application 2 : Ex 6 · Travail 2 : Ex 3 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 7, 9"},
 {id:"melange", titre:"Faire un bilan de mélange", quand:"Mélange de solutions, débits, recette à trouver.",
  etapes:["Écrire la quantité de chaque ion apportée.","Diviser par le volume total.","Recette : une équation par ion imposé.","Résoudre, puis vérifier."],
  exemple:"{{40 + 30|400}} = 0,175 mol·L^{−1} en Na^{+}.",
  piege:"Le volume total est la somme des volumes.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 2 · Travail 2 : Ex 5, 7 · Entraînement 1 : Ex 4, 6, 7 · Entraînement 2 : Ex 4, 8"},
 {id:"prep", titre:"Choisir et décrire un protocole", quand:"On demande une préparation ou sa précision.",
  etapes:["Calculer la masse ou le volume.","Comparer à la précision du matériel.","Erreur relative : {{erreur|valeur}}.","Décrire les gestes dans l'ordre."],
  exemple:"1,66 g à 0,01 g près : 0,6 %.",
  piege:"Une masse trop petite ne se pèse pas : dilue.", ex:"Travail 1 : Ex 9"},
 {id:"hydr", titre:"Traiter un solide hydraté", quand:"La formule contient x H_{2}O.",
  etapes:["M = M(anhydre) + 18x.","Une mole d'hydrate donne une mole de solide anhydre.","Trouver x : {{M − M(anhydre)|18}}.","L'eau du cristal rejoint le solvant."],
  exemple:"MgSO_{4}, 7 H_{2}O : M = 246 g·mol^{−1}.",
  piege:"Ne pèse pas la masse du solide anhydre.", ex:"Travail 2 : Ex 1 · Entraînement 1 : Ex 5, 11 · Entraînement 2 : Ex 6"},
 {id:"satu", titre:"Raisonner à saturation", quand:"Solubilité, dépôt, gaz dissous.",
  etapes:["Calculer la quantité maximale dissoute.","Comparer à la quantité apportée.","Le reste est au fond (ou s'échappe).","Refaire le calcul si V ou θ change."],
  exemple:"50 g de KCl dans 100 mL : 34 g dissous, 16 g au fond.",
  piege:"À saturation, ajouter du solide ne change plus rien.", ex:"Travail 1 : Ex 6 · Entraînement 1 : Ex 9, 10 · Entraînement 2 : Ex 10"},
 {id:"comm", titre:"Lire une étiquette commerciale", quand:"On donne p et d.",
  etapes:["Un litre pèse 1000·d grammes.","Soluté : 10·p·d grammes.","C = {{10·p·d|M}}.","Puis diluer."],
  exemple:"NaOH à 20 %, d = 1,20 : 6,0 mol·L^{−1}.",
  piege:"p est en pour cent : 20, pas 0,20.", ex:"Travail 1 : Ex 3"},
 {id:"tests", titre:"Identifier des ions", quand:"On donne des tests et des mesures.",
  etapes:["Lire chaque test, positif ou négatif.","Éliminer les ions impossibles.","Neutralité : première équation.","Masse des solides : deuxième équation."],
  exemple:"a + 2b = 0,500 et 58,5a + 134,5b = 32,75.",
  piege:"Un test négatif donne aussi une information.", ex:"Entraînement 2 : Ex 5"},
 {id:"graph", titre:"Exploiter un graphe de concentrations", quand:"On donne une droite ou une courbe.",
  etapes:["Écrire la relation littérale entre les deux grandeurs.","Identifier la pente.","Lire deux points éloignés.","Une rupture de pente indique un changement (saturation)."],
  exemple:"[Br^{−}] en fonction de [Ca^{2+}] : pente 2, CaBr_{2}.",
  piege:"Vérifie les unités des axes.", ex:"Travail 1 : Ex 4 · Travail 2 : Ex 2, 8 · Entraînement 2 : Ex 3"}
];
AIDES['1bac/sm/solutions'] = {
 'application-1': [
  ["Croiser les ions","La somme des charges de la formule est nulle.","Dis l'anion d'abord, puis le cation.","formule"],
  ["Le cristal de fluorine","Un sommet compte pour {{1|8}}, une face pour {{1|2}}.","Simplifie le rapport des nombres d'ions.","formule"],
  ["Vrai ou faux, avec justification","Pense à la forme de la molécule.","Le courant dans une solution : un déplacement d'ions.","polaire"],
  ["L'ammoniac et le méthane","Compare les électronégativités de N et de H.","Un solvant polaire dissout bien les corps polaires ou ioniques.","polaire"],
  ["Équations à compléter","Les ions polyatomiques restent entiers.","Additionne les charges de chaque côté de la flèche.","equa"],
  ["Deux ions masqués","Un ion attire la partie de l'eau de signe contraire.","Regarde quel atome touche l'ion.","solv"],
  ["Qui laisse passer le courant ?","Il faut des charges, et qu'elles puissent bouger.","Soluble ne veut pas dire électrolyte.","solv"]
 ],
 'application-2': [
  ["Une solution de chlorure de fer (III)","C_{m} = C·M.","Une mole de FeCl_{3} donne trois moles de Cl^{−}.","eff"],
  ["Le phosphate de potassium","M = 3 × 39 + 31 + 4 × 16.","Multiplie chaque concentration par la charge de l'ion.","eff"],
  ["Deux fois plus d'ions que de soluté","V en litres : 0,500 L.","Compte les deux ions formés.","conc"],
  ["Combien de soluté dans un prélèvement ?","m = C·V·M.","n(Cl^{−}) = 2·C·V.","conc"],
  ["Un ion manquant","Chaque concentration est multipliée par la charge.","Associe chaque cation à l'ion chlorure.","neutre"],
  ["Diluer du nitrate de sodium","Passe d'abord en mol·L^{−1}.","La quantité de soluté ne change pas.","dilu"],
  ["Le même soluté, deux concentrations","Ajoute les quantités de matière, jamais les concentrations.","Calcule C − C_{1}, puis C_{2} − C.","melange"]
 ],
 'travail-1': [
  ["Pourquoi l'eau casse-t-elle le cristal ?","Convertis d en mètres.","Pour MgO, chaque charge est doublée.","solv"],
  ["Le liquide de Ringer","Pour l'hydrate : M = 111 + 36.","Les trois solutés apportent des ions chlorure.","melange"],
  ["Un déboucheur dangereux","Prends un litre de solution.","Conserve la quantité de soluté.","comm"],
  ["Le rapport des deux ions","Élimine C entre les deux relations.","Calcule la pente de chaque droite.","graph"],
  ["Quel halogène ?","Dans NaX, n(Na^{+}) = n(NaX).","Encadre M avec les valeurs extrêmes.","conc"],
  ["Le plâtre et le gypse","Même quantité de matière de CaSO_{4} dans les deux solides.","Au maximum, 2,1 g se dissolvent par litre.","satu"],
  ["L'adoucisseur d'eau","Compare les charges qui sortent et celles qui entrent.","Utilise la même relation pour la régénération.","neutre"],
  ["Le fluor du dentifrice","1450 mg par kg = 1,45 mg par gramme.","Une mole de NaF (42 g) contient 19 g de fluor.","conc"],
  ["Peser ou diluer ?","Erreur relative : erreur divisée par la valeur mesurée.","Compare la masse à 0,01 g.","prep"]
 ],
 'travail-2': [
  ["Un sel, trois ions","Compte tous les atomes, y compris l'eau du cristal.","L'eau du cristal rejoint le solvant.","hydr"],
  ["L'oxygène des poissons","Compare la polarité du gaz et celle du solvant.","Trace la droite horizontale à 9,0 mg·L^{−1}.","graph"],
  ["Le flacon oublié","La quantité de soluté se conserve.","Il reste 200 mL dans le flacon.","dilu"],
  ["Trouver l'indice x","La masse du solide est la somme des masses des ions.","x est un nombre entier.","formule"],
  ["Cultiver sans terre","Deux solides apportent des ions nitrate.","m = C·V·M pour chaque solide.","melange"],
  ["L'iode change de liquide","Le liquide le moins dense flotte.","Un corps se dissout bien dans un solvant qui lui ressemble.","polaire"],
  ["Régler une perfusion","n = C·V.","Ajoute les quantités de K^{+}, puis divise par 510 mL.","melange"],
  ["L'œuf qui flotte","L'ordonnée à l'origine est la densité de l'eau.","L'œuf flotte quand la densité de la solution dépasse la sienne.","graph"],
  ["Le sel allégé","Chaque sel apporte un ion chlorure par formule.","La somme [Na^{+}] + [K^{+}] doit être égale à [Cl^{−}].","neutre"]
 ],
 'entrainement-1': [
  ["Un cube avec un ion au centre","Un sommet compte pour {{1|8}}.","La grande diagonale d'un cube vaut a√3.","formule"],
  ["La mer Morte","Multiplie chaque concentration par la charge.","Pour la masse : [X]·M(X) pour chaque ion.","neutre"],
  ["À quelle distance sont les ions ?","Une mole de NaCl donne deux moles d'ions.","0,10 mol·L^{−1} = 100 mol·m^{−3}.","solv"],
  ["Dessaler l'eau de mer","Sel entré = sel de l'eau douce + sel de la saumure.","1 g·L^{−1} = 1 kg·m^{−3}.","melange"],
  ["Une droite pour trouver x","n = C·V, puis m = n·M.","Pente = M·V, avec V = 0,500 L.","hydr"],
  ["Une recette à deux inconnues","Seule A apporte des ions sulfate.","Les deux solutions apportent des ions Na^{+}.","melange"],
  ["Le débit d'une rivière","Compte le sel qui arrive et le sel qui part.","Mets toutes les concentrations dans la même unité.","melange"],
  ["Une perfusion sans danger","Compte 2 particules pour NaCl et 3 pour CaCl_{2}.","Le glucose reste sous forme de molécules.","eff"],
  ["Séparer deux sels","Compare chaque masse à la valeur lue sur la courbe.","Avec 50 g d'eau, divise les solubilités par 2.","satu"],
  ["La bouteille de soda","Force = différence de pression × surface.","Compare les concentrations avant et après.","satu"],
  ["Un comprimé de fer","Une mole de solide contient 56 g de fer.","Remonte de la solution diluée à la solution S.","hydr"],
  ["Bien rincer la verrerie","Le soluté restant se conserve pendant l'ajout d'eau.","Chaque rinçage multiplie par le même facteur.","dilu"]
 ],
 'entrainement-2': [
  ["La fontaine d'ammoniac","Le volume d'eau entrée est égal au volume de gaz dissous.","Écris C avec ce même volume.","polaire"],
  ["Le filet d'eau dévié","Les charges de signes contraires s'attirent.","Une molécule AB_{2} droite et symétrique est non polaire.","polaire"],
  ["Verser sans s'arrêter","Compte les quantités en mmol : (mol·L^{−1}) × (mL).","Pour linéariser, reviens à la quantité de matière.","graph"],
  ["Deux puits pour une ville","Prends 1 L de mélange : x litre de A et 1 − x litre de B.","1 g·m^{−3} = 1 mg·L^{−1}.","melange"],
  ["Une enquête ionique","La neutralité donne la première équation.","La deuxième vient de la masse par litre.","tests"],
  ["Le solide qui boit l'humidité","Deux ions Cl^{−} pour un CaCl_{2}.","Le produit garde la même composition : fais une proportion.","hydr"],
  ["Quelles dilutions sont possibles ?","Le facteur est {{V_{fiole}|V_{pipette}}}.","Deux dilutions successives : les facteurs se multiplient.","dilu"],
  ["Le coureur qui boit trop","Fais le bilan de Na^{+} et celui du volume.","Il reste 12,5 L avant de boire.","melange"],
  ["Un verre d'eau dans l'océan","Passe par la quantité de matière d'eau.","Les facteurs de dilution se multiplient.","dilu"],
  ["Le sel qui ne se dissout plus","Cherche la masse au point où la droite s'arrête.","Le palier ne dépend pas du volume.","satu"],
  ["L'ion à deux visages","n(Na^{+}) = x·n(solide).","Calcule la quantité totale : 0,100 mol, donc 0,050 mol de chacun.","formule"],
  ["Le lait en poudre","La masse d'un litre de lait est 1030 g.","Même soluté, plus de volume : c'est une dilution.","conc"]
 ]
};
SIMS['1bac/sm/solutions'] = 'dissol';
/* fin 1bac/sm/solutions */

/* ===== 1ère Bac SM – Chimie – Grandeurs physiques liées aux quantités de matière ===== */
FLASH['1bac/sm/grandeurs'] = [
 {r:"Relation entre n, m et M ?", v:"n = {{m|M}}."},
 {r:"Pourcentage en masse de A dans A_{x}B_{y} ?", v:"{{x·M_{A}|M}} × 100."},
 {r:"Trouver x quand on connaît %A et M ?", v:"x = {{%A·M|100·M_{A}}}."},
 {r:"Démontre n pour un liquide de volume V.", v:"m = d·ρ_{e}·V, donc n = {{d·ρ_{e}·V|M}}."},
 {r:"Volume d'un atome dans un solide ?", v:"v = {{M|ρ·N_{A}}}."},
 {r:"Quelles sont les variables d'état d'un gaz ?", v:"P, V, T et n."},
 {r:"Loi de Boyle-Mariotte ?", v:"À T et n constants : P·V = constante."},
 {r:"Comment linéariser cette loi ?", v:"Tracer P en fonction de {{1|V}}."},
 {r:"Pourquoi pousser le piston lentement ?", v:"Pour garder la température constante."},
 {r:"Zéro absolu ?", v:"0 K, soit −273 °C : la pression d'un gaz parfait y serait nulle."},
 {r:"Équation d'état du gaz parfait ?", v:"P·V = n·R·T."},
 {r:"Valeur de R en atm·L·K^{−1}·mol^{−1} ?", v:"Environ 0,082."},
 {r:"À P et n constants, quelle relation ?", v:"{{V_{1}|T_{1}}} = {{V_{2}|T_{2}}}."},
 {r:"Équation d'état d'un mélange ?", v:"P·V = (n_{1} + n_{2})·R·T."},
 {r:"Pression sous un piston chargé ?", v:"P = P_{0} + {{mg|S}}."},
 {r:"Démontre l'expression de V_{m}.", v:"On prend n = 1 mol dans PV = nRT : V_{m} = {{RT|P}}."},
 {r:"Démontre d = {{M|29}}.", v:"Même n dans des volumes égaux : d = {{n·M|n·29}}."},
 {r:"Masse volumique d'un gaz ?", v:"ρ = {{PM|RT}}, avec M en kg·mol^{−1}."},
 {r:"Masse molaire d'une vapeur pesée ?", v:"M = {{mRT|PV}}."},
 {r:"Masse d'une mole d'un mélange ?", v:"x_{1}M_{1} + x_{2}M_{2}, avec x_{1} + x_{2} = 1."},
 {r:"Quand un gaz réel est-il presque parfait ?", v:"Quand sa pression est faible."},
 {r:"Que reste-t-il dans une bouteille « vide » ?", v:"Du gaz à la pression extérieure."}
];
ESSENTIEL['1bac/sm/grandeurs'] = [
 "n = {{m|M}} ; pour un liquide ou un solide : n = {{d·ρ_{e}·V|M}}.",
 "Composition en masse : %A = {{x·M_{A}|M}} × 100.",
 "Boyle-Mariotte : P·V constant à T et n constants ; P en fonction de {{1|V}} est une droite par l'origine.",
 "Gaz parfait : PV = nRT, avec T = θ + 273 ; pour un mélange, n est la quantité totale.",
 "Volume molaire : V_{m} = {{RT|P}}, le même pour tous les gaz.",
 "Densité : d = {{M|29}} ; masse volumique : ρ = {{PM|RT}}."
];
METHODES['1bac/sm/grandeurs'] = [
 {id:"mole", titre:"Passer entre masse, moles et entités", quand:"On donne une masse, une formule ou un graphe m(n).",
  etapes:["Calculer M avec la formule.","n = {{m|M}} et N = n·N_{A}.","Les indices donnent les moles d'atomes ou d'ions.","Sur un graphe m(n), la pente est M."],
  exemple:"0,010 mol de C_{6}H_{12}O_{6} : 0,12 mol d'atomes H.",
  piege:"Mets la masse en grammes.", ex:"Application 1 : Ex 2, 3, 4 · Travail 1 : Ex 9"},
 {id:"pct", titre:"Utiliser une composition en masse", quand:"On donne ou on cherche des pourcentages.",
  etapes:["Prendre une mole : masse M.","Masse de l'élément : x·M_{A}.","%A = {{x·M_{A}|M}} × 100, ou l'inverse pour trouver x.","Mélange d'isotopes : moyenne pondérée."],
  exemple:"40,0 % de C et M = 60 : x = {{40,0 × 60|1200}} = 2.",
  piege:"Arrondis les indices à un nombre entier.", ex:"Application 1 : Ex 1 · Travail 1 : Ex 1, 2 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 8"},
 {id:"liq", titre:"Volume d'un solide ou d'un liquide", quand:"On donne d ou ρ, ou les dimensions d'un cristal.",
  etapes:["ρ = d·ρ_{e}.","m = ρ·V, puis n = {{m|M}}.","Volume d'une entité : {{M|ρ·N_{A}}}.","Isoler l'inconnue avant de calculer."],
  exemple:"0,200 mol d'éther (M = 74, d = 0,71) : 20,8 mL.",
  piege:"V_{m} = 24 L·mol^{−1} ne concerne que les gaz.", ex:"Application 1 : Ex 5, 6, 7 · Travail 1 : Ex 3 · Entraînement 1 : Ex 5, 7 · Entraînement 2 : Ex 4, 6"},
 {id:"unit", titre:"Changer d'unités pour un gaz", quand:"Avant tout calcul avec R.",
  etapes:["1 bar = 10^{5} Pa ; 1 atm = 1,013 × 10^{5} Pa ; 1 hPa = 100 Pa.","1 L = 10^{−3} m^{3}.","T = θ + 273.","La valeur de R dépend des unités choisies."],
  exemple:"8,314 divisé par 101,3 donne 0,0821.",
  piege:"Ne mélange pas atm et Pa.", ex:"Travail 2 : Ex 1"},
 {id:"boyle", titre:"Appliquer Boyle-Mariotte", quand:"T et n constantes : seringue, tube, pompe.",
  etapes:["Repérer le volume réel du gaz (tuyau, tube, poudre).","Écrire P_{1}V_{1} = P_{2}V_{2}.","Section constante : remplacer V par une longueur.","Isoler l'inconnue."],
  exemple:"20 × 60 = p × 75 : p = 16 mmHg.",
  piege:"Vérifie que rien ne sort et que la température ne change pas.", ex:"Application 2 : Ex 2 · Entraînement 1 : Ex 1, 2, 6 · Entraînement 2 : Ex 3, 12"},
 {id:"abs", titre:"Exploiter une droite avec la température", quand:"Graphe de P, V, L ou PV en fonction de θ ou de T.",
  etapes:["En fonction de θ : la droite coupe l'axe à −273 °C.","En fonction de T : elle passe par l'origine.","Identifier la pente : {{nR|V}}, {{nR|P}} ou nR.","En déduire n ou V."],
  exemple:"PV : pente 0,417, donc n = {{0,417|8,314}} ≈ 0,050 mol.",
  piege:"Prends deux points éloignés sur la droite.", ex:"Travail 1 : Ex 4 · Travail 2 : Ex 2 · Entraînement 1 : Ex 9"},
 {id:"pvnrt", titre:"Utiliser PV = nRT", quand:"On connaît trois des quatre variables.",
  etapes:["Convertir en Pa, m^{3} et K.","Isoler l'inconnue.","Calculer, puis comparer à l'ordre de grandeur.","Pour un gaz réel, calculer l'écart relatif."],
  exemple:"10^{−5} Pa dans 1,0 L à 293 K : 4,1 × 10^{−12} mol.",
  piege:"La pression est la pression totale, pas celle du manomètre de pneu.", ex:"Application 2 : Ex 6 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 7"},
 {id:"etats", titre:"Comparer deux états", quand:"Le même gaz change d'état.",
  etapes:["Écrire {{P_{1}V_{1}|T_{1}}} = {{P_{2}V_{2}|T_{2}}}.","Simplifier ce qui est constant.","Volume limité : vérifier s'il atteint son maximum.","Calculer en kelvins."],
  exemple:"0,80 bar de 293 K à 473 K : 1,29 bar.",
  piege:"Doubler θ ne double pas T.", ex:"Application 2 : Ex 1, 5, 7 · Travail 1 : Ex 6 · Entraînement 2 : Ex 1, 2"},
 {id:"vm", titre:"Utiliser le volume molaire", quand:"On connaît le volume d'un gaz.",
  etapes:["V_{m} = {{RT|P}} dans les conditions données.","n = {{V|V_{m}}}.","m = n·M."],
  exemple:"À 100 °C : V_{m} ≈ 30,6 L·mol^{−1}.",
  piege:"24 L·mol^{−1} : seulement à 20 °C sous 1,013 × 10^{5} Pa.", ex:"Application 2 : Ex 3 · Entraînement 1 : Ex 8"},
 {id:"dgaz", titre:"Identifier un gaz", quand:"On donne d, ρ ou la masse d'un volume.",
  etapes:["M = 29·d, ou M = {{mRT|PV}}.","Écrire M avec la formule générale.","Résoudre pour trouver l'indice.","Dire si le gaz monte ou descend."],
  exemple:"d = 4,17 : M = 121, donc CCl_{2}F_{2}.",
  piege:"Vérifie que l'indice trouvé est entier.", ex:"Application 2 : Ex 4 · Travail 2 : Ex 6, 9 · Entraînement 2 : Ex 10"},
 {id:"rho", titre:"Masse volumique d'un gaz", quand:"Air chaud, air humide, autre planète.",
  etapes:["ρ = {{PM|RT}}.","M en kg·mol^{−1}.","Mélange : calculer d'abord la masse d'une mole.","Comparer à l'air dans les mêmes conditions."],
  exemple:"Mars : {{610 × 0,044|8,314 × 210}} ≈ 0,015 kg·m^{−3}.",
  piege:"Plus T est grande, plus ρ est petite.", ex:"Travail 1 : Ex 7 · Entraînement 1 : Ex 11 · Entraînement 2 : Ex 5"},
 {id:"melg", titre:"Mélanges, remplissages et fuites", quand:"Du gaz est ajouté, partagé ou retiré.",
  etapes:["Écrire la conservation de la quantité de matière.","À T constante, ajouter les produits P·V.","Ne pas oublier le gaz qui reste.","Mélange : PV = (n_{1} + n_{2})RT."],
  exemple:"20 L à 150 bar : {{149 × 20|3,0}} = 993 ballons.",
  piege:"Une bouteille ouverte garde du gaz à la pression extérieure.", ex:"Travail 1 : Ex 5, 8 · Travail 2 : Ex 3, 5, 7, 8 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 9"},
 {id:"pist", titre:"Piston, couvercle et force", quand:"Un gaz pousse une surface.",
  etapes:["Bilan des forces sur le piston ou le couvercle.","Équilibre : P = P_{0} + {{mg|S}}.","Force résultante : (P − P_{ext})·S.","Butées : après le contact, V est constant."],
  exemple:"10 kg sur 20 cm^{2} : P augmente de 0,50 bar.",
  piege:"Convertis la surface en m^{2}.", ex:"Travail 2 : Ex 4 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 11"}
];
AIDES['1bac/sm/grandeurs'] = {
 'application-1': [
  ["Composition en masse","Pourcentage : masse de l'élément dans une mole, divisée par M.","Vérifie que la somme fait 100 %.","pct"],
  ["Le plus d'atomes d'hydrogène","Multiplie n par le nombre d'atomes H de la formule.","N = n·N_{A}.","mole"],
  ["Une goutte d'eau","Volume, puis masse, puis moles.","Une molécule : {{M|N_{A}}}.","mole"],
  ["Un comprimé effervescent","Calcule d'abord les trois masses molaires.","Une mole de NaHCO_{3} contient une mole de sodium.","mole"],
  ["Du volume à la quantité de matière","Remplace m, puis ρ.","Isole V avant de calculer.","liq"],
  ["Le mercure liquide","Pour une mole, m = M.","Mets les deux volumes dans la même unité.","liq"],
  ["Un mélange équimolaire","La masse totale est la somme des deux masses.","V = {{m|ρ}} pour chaque liquide.","liq"]
 ],
 'application-2': [
  ["Vrai ou faux, avec justification","Les rapports de température se font en kelvins.","Écris V = {{nRT|P}}.","etats"],
  ["Un graphe presque vide","Le produit P·V ne dépend que de n et de T.","Lis les ordonnées : elles sont en Pa·m^{3}.","boyle"],
  ["Le volume molaire n'est pas toujours 24 L","Le volume molaire : volume d'une mole.","m = n·M avec n = {{V|V_{m}}}.","vm"],
  ["Monter ou descendre dans l'air","Des volumes égaux contiennent la même quantité de matière.","29 g : masse d'une mole d'air.","dgaz"],
  ["L'ampoule qui chauffe","Cherche les grandeurs qui ne changent pas.","Convertis les deux températures en kelvins.","etats"],
  ["Un vide qui n'est pas vide","1,0 L = 1,0 × 10^{−3} m^{3}.","Multiplie par N_{A} = 6,02 × 10^{23}.","pvnrt"],
  ["Un piston libre","P et n sont constantes : V est proportionnel à T.","Reviens en degrés Celsius à la fin.","etats"]
 ],
 'travail-1': [
  ["Le magnésium des feuilles","Un atome Mg par molécule.","Même quantité de matière de magnésium et de chlorophylle.","pct"],
  ["Trouver une formule","Densité d'un gaz : d = {{M|29}}.","Écris la masse de carbone dans une mole de deux façons.","pct"],
  ["La taille d'un atome","Divise le volume d'une mole par le nombre d'atomes.","Racine cubique : a^{3} = v.","liq"],
  ["Une droite dans le plan (θ ; PV)","Remplace T par θ + 273.","Pente : différence des ordonnées sur différence des abscisses.","abs"],
  ["Gonfler des ballons de fête","À T constante, raisonne avec les produits P·V.","La bouteille garde du gaz à la pression p.","melg"],
  ["Le pain qui gonfle","P et n constantes : V proportionnel à T.","1 L = 10^{6} mm^{3}.","etats"],
  ["L'air humide est-il plus lourd ?","Prends une mole de mélange : x mole d'eau et 1 − x mole d'air.","M en kg·mol^{−1} dans la formule.","rho"],
  ["Le gaz caché du soda","La masse dissoute : concentration × volume.","Additionne les deux quantités avant de calculer V.","melg"],
  ["Deux hydroxydes, deux droites","Choisis un point éloigné de l'origine.","Retire la masse de deux groupes OH.","mole"]
 ],
 'travail-2': [
  ["Les visages de la constante R","Convertis chaque unité séparément.","Divise 8,314 par la valeur d'une unité nouvelle.","unit"],
  ["Deux récipients, la même quantité de gaz","Écris P en fonction de T.","Compare les pressions à la même température.","abs"],
  ["L'autocuiseur","L'équation d'état s'applique à la quantité totale de gaz.","Force résultante : différence de pression × surface.","melg"],
  ["Un piston que l'on charge","Fais le bilan des forces verticales sur le piston.","Prends l'inverse de V pour trouver une droite.","pist"],
  ["La composition de l'air","Prends une mole d'air : 0,78 mol, 0,21 mol et 0,01 mol.","Pourcentage en masse : masse du gaz sur masse totale.","melg"],
  ["Un ancien gaz de réfrigérateur","Il y a x atomes Cl et 4 − x atomes F.","M = 29·d.","dgaz"],
  ["La cartouche du cycliste","Ajoute la quantité d'air et la quantité de CO_{2}, ou leurs pressions.","Fais le rapport des températures avec la pression totale.","melg"],
  ["Compter les injections","La quantité totale est n_{0} + n_{i}.","Convertis les hPa et les mmol.","melg"],
  ["Peser une vapeur","Remplace n par {{m|M}}.","Avec m en grammes, M est en g·mol^{−1}.","dgaz"]
 ],
 'entrainement-1': [
  ["Faire le vide, coup après coup","Applique Boyle-Mariotte pendant que le cylindre s'ouvre.","Recommence le raisonnement avec P_{1} à la place de P_{0}.","boyle"],
  ["Le tube qui mesure la pression","Ouverture en haut : le mercure appuie sur l'air enfermé.","La section est la même : remplace les volumes par les longueurs.","boyle"],
  ["Reconnaître un hydrocarbure","Compare les quantités d'atomes H et C dans 100 g.","La masse d'une mole de mélange de densité 1 est 29 g.","pct"],
  ["Quand le gaz n'est plus parfait","Un gaz parfait donnerait une droite horizontale.","Pente : (2388 − 2602) divisé par 20.","pvnrt"],
  ["Compter les atomes avec un cristal","Un sommet compte pour un huitième.","Écris la masse d'un cube de deux façons ; 1 nm = 10^{−7} cm.","liq"],
  ["Remonter à la surface","La bouteille garde du gaz à la pression p.","Fais le bilan des produits P·V pour les deux bouteilles et le réservoir.","boyle"],
  ["50 + 50 ne font pas 100","Additionne les masses, jamais les volumes ici.","Le volume du mélange est celui qu'on lit.","liq"],
  ["Dix mille litres d'air par jour","Calcule d'abord le volume de O_{2} consommé : 21 % − 16 %.","Volume disponible : la différence entre 21 % et 17 %.","vm"],
  ["L'index qui voyage","Écris l'équilibre de la goutte, sans frottement.","Fais le rapport de L et de L_{0}.","abs"],
  ["Le pot de confiture","V et n constants.","Force : différence de pression × surface du disque.","pist"],
  ["L'air de la planète Mars","M en kg·mol^{−1} pour trouver ρ en kg·m^{−3}.","Le volume aspiré est {{m|ρ}}.","rho"],
  ["L'azote trop lourd de Lord Rayleigh","Masse d'un litre de mélange : somme des deux masses.","M = ρ·V_{m}.","melg"]
 ],
 'entrainement-2': [
  ["Un voyage dans le plan (T ; V)","Compare les rapports {{V|T}} en A et en B.","Sur un trajet vertical du graphe, T est constante.","etats"],
  ["Le sachet qui gonfle dans l'avion","Teste d'abord le cas où la pression intérieure égale la pression extérieure.","Si le volume est bloqué, la pression intérieure est plus grande.","etats"],
  ["Mesurer le volume d'une poudre","Le volume de l'air est V − x.","Développe, puis isole V − x.","boyle"],
  ["La feuille d'or","Volume de la feuille : surface × épaisseur.","a est la racine cubique de v.","liq"],
  ["La grotte où les chiens s'endorment","Compare les masses volumiques avec {{PM|RT}}.","Volume de la couche : S·h.","rho"],
  ["Acheter l'essence le matin","La masse contenue dans la citerne ne change pas quand on chauffe.","Pour le gaz : V proportionnel à T.","liq"],
  ["Retrouver R au laboratoire","500 mL = 5,00 × 10^{−4} m^{3} et 1 hPa = 100 Pa.","Divise chaque valeur de {{PV|T}} par n.","pvnrt"],
  ["Deux sortes de chlore","La masse d'une mole d'atomes est la somme des deux parts.","Une molécule mixte peut se former de deux façons.","pct"],
  ["Peser une bouteille de gaz","m est une fonction affine de P.","Convertis la pente : 1 bar = 10^{5} Pa.","melg"],
  ["Le danger dans la mine","Compare la densité du méthane à 1.","En régime constant, tout le méthane qui arrive repart.","dgaz"],
  ["Un piston arrêté par des butées","Le piston est libre tant qu'il ne touche pas les butées.","Pour chaque étape, écris ce qui est constant.","pist"],
  ["Le baromètre qui ment","Pression atmosphérique = hauteur du mercure + pression de l'air enfermé.","Le tube a une section constante : utilise les longueurs.","boyle"]
 ]
};
SIMS['1bac/sm/grandeurs'] = 'etat';
/* fin 1bac/sm/grandeurs */

/* ===== 1ère Bac SM – Chimie – Importance de la mesure en chimie ===== */
FLASH['1bac/sm/importance'] = [
 {r:"Les trois buts de la mesure ?", v:"Informer, surveiller et protéger, agir."},
 {r:"Qu'est-ce qu'une norme ?", v:"Une valeur limite ou un intervalle auquel on compare le résultat."},
 {r:"Démontre C_{m} = C·M.", v:"C_{m} = {{m|V}} = {{n·M|V}} = C·M."},
 {r:"Définition de la densité ?", v:"d = {{ρ|ρ_{e}}} = {{m|m_{e}}}, pour des volumes égaux."},
 {r:"Densité par trois pesées ?", v:"d = {{m_{3} − m_{1}|m_{2} − m_{1}}} : vide, eau, liquide."},
 {r:"Masse d'un litre de solution de densité d ?", v:"1000·d grammes."},
 {r:"C_{m} avec un pourcentage p et une densité d ?", v:"C_{m} = 10·p·d, en g·L^{−1}."},
 {r:"C avec p et d ?", v:"C = {{10·p·d|M}}."},
 {r:"Concentration d'un mélange du même soluté ?", v:"{{C_{1}V_{1} + C_{2}V_{2}|V_{1} + V_{2}}}."},
 {r:"Que se conserve-t-il pendant une dilution ?", v:"La quantité et la masse de soluté."},
 {r:"Encadrement d'une mesure x précise à Δx près ?", v:"De x − Δx à x + Δx."},
 {r:"Quand un quotient {{m|V}} est-il maximal ?", v:"m maximale et V minimal."},
 {r:"Écart relatif ?", v:"Écart avec la référence, divisé par la référence."},
 {r:"La norme est dans l'intervalle : que faire ?", v:"Utiliser une technique plus précise."},
 {r:"Résultats groupés mais faux : cause possible ?", v:"Un appareil mal réglé."},
 {r:"Comment réduire une erreur due au hasard ?", v:"Répéter la mesure et prendre la moyenne."},
 {r:"Avantage de la mesure en continu ?", v:"On voit les variations rapides et les pics."},
 {r:"Quand choisir une technique non destructive ?", v:"Quand l'échantillon est rare ou doit servir après."},
 {r:"pH d'un lait frais ?", v:"Entre 6,5 et 6,7."},
 {r:"Densité d'un lait entier ?", v:"Entre 1,030 et 1,034."},
 {r:"Limite en nitrate dans l'eau potable ?", v:"50 mg·L^{−1}."},
 {r:"1 mg·L^{−1} en g·m^{−3} ?", v:"1 g·m^{−3}."}
];
ESSENTIEL['1bac/sm/importance'] = [
 "On mesure pour informer, pour surveiller et protéger, et pour agir.",
 "C_{m} = {{m|V}} ; C = {{n|V}} ; C_{m} = C·M car m = n·M.",
 "Densité : d = {{ρ|ρ_{e}}}, sans unité ; un litre de solution pèse 1000·d grammes.",
 "Pourcentage en masse : C_{m} = 10·p·d, en g·L^{−1}.",
 "Un résultat s'encadre : on conclut seulement si la norme est en dehors de l'intervalle.",
 "Une technique se choisit selon la précision, la durée et l'échantillon."
];
METHODES['1bac/sm/importance'] = [
 {id:"but", titre:"Trouver le but d'une mesure", quand:"On décrit une situation.",
  etapes:["Chercher qui utilise le résultat.","Composition affichée : informer.","Comparaison à une norme : surveiller et protéger.","Décision qui suit : agir."],
  exemple:"Cholestérol élevé, puis régime : agir.",
  piege:"Une même mesure peut avoir deux buts.", ex:"Application 1 : Ex 2"},
 {id:"cm", titre:"Passer d'une concentration à l'autre", quand:"On donne une masse, une quantité ou une concentration.",
  etapes:["Calculer M.","C_{m} = C·M ou C = {{C_{m}|M}}.","Masse dans un volume : m = C_{m}·V.","Attention aux mmol et aux mg."],
  exemple:"0,57 g·L^{−1} d'urée : 9,5 mmol·L^{−1}.",
  piege:"mg avec M en g·mol^{−1} donne des mmol.", ex:"Application 1 : Ex 1, 3 · Travail 1 : Ex 4, 5 · Entraînement 1 : Ex 9"},
 {id:"dens", titre:"Établir une densité", quand:"On donne des pesées ou un flotteur.",
  etapes:["Masse du liquide : différence de deux pesées.","Masse d'eau du même volume.","d = {{m|m_{e}}}, d'abord en lettres.","Flotteur : poids = poids du liquide déplacé."],
  exemple:"d = {{90,2 − 36,7|50,0}} = 1,070.",
  piege:"Le volume doit être le même pour l'eau et le liquide.", ex:"Application 1 : Ex 4 · Entraînement 1 : Ex 3"},
 {id:"norme", titre:"Interpréter une analyse", quand:"On donne un résultat et un intervalle.",
  etapes:["Mettre dans la même unité.","Situer le résultat.","Calculer l'excès ou le manque.","Proposer une décision."],
  exemple:"9,5 mmol·L^{−1} d'urée dépasse 8,0 : trop élevé.",
  piege:"Vérifie toujours l'unité de l'intervalle.", ex:"Application 1 : Ex 5 · Travail 1 : Ex 2"},
 {id:"encad", titre:"Encadrer un résultat", quand:"On donne la précision des appareils.",
  etapes:["Écrire les valeurs minimale et maximale de chaque mesure.","Produit : les minimales ensemble, les maximales ensemble.","Quotient : m minimale avec V maximal, puis l'inverse.","Comparer l'intervalle à la norme."],
  exemple:"39,2 ± 0,1 g et 50,0 ± 0,5 mL : 0,774 < ρ < 0,794.",
  piege:"Pour une différence de pesées, les erreurs s'ajoutent.", ex:"Application 1 : Ex 6 · Travail 1 : Ex 7 · Entraînement 1 : Ex 2"},
 {id:"melm", titre:"Mélange : masses et volumes", quand:"On mélange deux liquides, ou on retire une partie.",
  etapes:["Ajouter (ou retirer) les masses.","Ajouter (ou retirer) les volumes.","ρ = {{masse totale|volume total}}.","Isoler l'inconnue."],
  exemple:"ρ = ρ_{1} + x(ρ_{2} − ρ_{1}).",
  piege:"On n'ajoute jamais des densités.", ex:"Travail 1 : Ex 1 · Entraînement 1 : Ex 1"},
 {id:"comm", titre:"Pourcentage en masse et densité", quand:"On donne une étiquette : p % et d.",
  etapes:["Prendre un litre : masse 1000·d.","Soluté : {{p|100}} × 1000·d = 10·p·d.","C = {{10·p·d|M}}.","Diluer ensuite si nécessaire."],
  exemple:"3,6 % et d = 1,05 : 37,8 g·L^{−1}.",
  piege:"p concerne la masse, pas le volume.", ex:"Travail 1 : Ex 6 · Entraînement 1 : Ex 6, 12"},
 {id:"dilu", titre:"Dilution et volume inconnu", quand:"On injecte ou on verse une solution connue dans un volume inconnu.",
  etapes:["Masse introduite : m = C_{0}·V_{0}.","Enlever la part perdue si elle existe.","V = {{m|C_{1}}}.","Vérifier l'ordre de grandeur."],
  exemple:"100 mg donnent 34,5 mg·L^{−1} : V ≈ 2,90 L.",
  piege:"Attendre que le mélange soit homogène.", ex:"Entraînement 1 : Ex 4"},
 {id:"flux", titre:"Raisonner avec un débit", quand:"Rivière, pluie, ventilation, usine.",
  etapes:["Choisir une durée : 1 s, 1 h ou 1 an.","Masse = débit × concentration × durée.","Ajouter les masses et les volumes.","Diviser pour trouver la concentration."],
  exemple:"{{5,0 × 8,0 + 0,40 × 120|5,4}} ≈ 16 mg·L^{−1}.",
  piege:"1 mg·L^{−1} = 1 g·m^{−3}.", ex:"Travail 1 : Ex 3 · Entraînement 1 : Ex 5, 11"},
 {id:"graph", titre:"Exploiter un graphe", quand:"On donne une droite d'étalonnage ou une évolution.",
  etapes:["Lire les axes et les unités.","Droite : pente avec deux points éloignés, puis ordonnée à l'origine.","Tracer la ligne de la norme.","Conclure par une durée, une valeur ou un seuil."],
  exemple:"U = 0,030·C_{m} + 0,50 : 1,70 V donne 40 mg·L^{−1}.",
  piege:"Une droite qui ne passe pas par l'origine n'est pas une proportionnalité.", ex:"Travail 1 : Ex 8 · Entraînement 1 : Ex 8, 10"},
 {id:"tech", titre:"Choisir une technique", quand:"On compare des instruments ou des laboratoires.",
  etapes:["Calculer l'erreur relative de chacun.","Comparer à la précision nécessaire.","La grandeur change vite : mesure en continu.","Échantillon rare : technique non destructive."],
  exemple:"Pipette jaugée : 0,25 % ; bécher : 10 %.",
  piege:"Groupé ne veut pas dire juste.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 9 · Entraînement 1 : Ex 7"}
];
AIDES['1bac/sm/importance'] = {
 'application-1': [
  ["Deux eaux à comparer","Convertis les mg en g avant de diviser par M.","V = {{m|C_{m}}}, avec la même unité de masse.","cm"],
  ["Vrai ou faux, avec justification","Regarde les unités de ρ et de ρ_{e}.","Trois buts : informer, surveiller, agir.","but"],
  ["Démontrer une relation","Remplace m par n·M dans la définition.","Compte deux groupes NH_{2} dans M.","cm"],
  ["La densité d'un jus","La masse du jus est une différence.","Même volume d'eau : 50,0 mL.","dens"],
  ["Une analyse de sang","Multiplie chaque borne par M.","Compare dans la même unité.","norme"],
  ["Une bandelette et un encadrement","Multiplie les deux bornes par le volume.","Teste le cas le plus défavorable.","encad"],
  ["Choisir sa verrerie","Divise l'erreur par le volume mesuré.","Une technique précise n'est pas toujours nécessaire.","tech"]
 ],
 'travail-1': [
  ["De l'huile d'argan coupée","Prends 1 mL de mélange et ajoute les deux masses.","Isole x dans la relation démontrée.","melm"],
  ["Un bilan sanguin","Lis la position de chaque triangle.","La masse à éliminer dépend de la différence entre les deux concentrations.","norme"],
  ["L'acide tombé du ciel","350 mm de pluie : une couche d'eau de 0,350 m.","Note μ la masse d'acide reçue par unité de surface.","flux"],
  ["Combien de cafés ?","C = {{m|M·V}}.","N est un nombre entier : arrondis vers le bas.","cm"],
  ["Le résidu à sec","Compare la masse perdue à la masse de 2 mol de HCO_{3}^{−}.","Calcule d'abord pour un litre.","cm"],
  ["Une eau de Javel pour l'hôpital","Prends 1 L de solution : quelle est sa masse ?","La masse de chlore se conserve pendant la dilution.","comm"],
  ["Encadrer une masse volumique","ρ est maximale quand m est maximale et V minimal.","Regarde si chaque valeur est dans l'intervalle.","encad"],
  ["Étalonner une sonde","Lis l'ordonnée à l'origine, puis un point éloigné.","Isole C_{m} dans l'équation.","graph"],
  ["Le lait qui tourne","Trace les droites pH = 6,5 et pH = 4,6.","Compare la précision à la largeur de l'intervalle.","tech"]
 ],
 'entrainement-1': [
  ["La fraude parfaite ?","Enlève la masse et le volume de la crème.","L'eau ajoutée : 1 g par mL. Pose d_{2} = 1,032.","melm"],
  ["Filtrer pour connaître l'air","Un jour contient 1440 minutes.","L'erreur sur une différence : ajoute les deux erreurs de pesée.","encad"],
  ["Le pèse-lait","Équilibre : poids du flotteur = poids du liquide déplacé.","La différence des volumes immergés est le volume s·h de tige.","dens"],
  ["Le volume du sang","C'est une dilution dans un volume inconnu.","V_{p} = {{m|C_{1}}}, avec la masse réellement présente.","dilu"],
  ["Le bon rejet au bon moment","1 mg·L^{−1} = 1 g·m^{−3}.","Fais le bilan de masse pendant une seconde.","flux"],
  ["Le sel iodé","Une mole de KIO_{3} contient une mole d'iode.","30 mg par kg = 30 µg par g.","comm"],
  ["Précis ou juste ?","Lis les cinq valeurs sur l'axe.","Une erreur constante se corrige, une erreur au hasard se réduit avec la moyenne.","tech"],
  ["Le chlore qui reste","Tant que le chlore restant est nul, tout est consommé.","1 mg·L^{−1} = 1 g·m^{−3}.","graph"],
  ["Trois formes de cholestérol","Le total est la somme des trois formes.","Remplace C_{TG} par c_{TG}·M(triglycérides).","cm"],
  ["Un médicament dans le corps","Trace la droite C = 2,0 mg·L^{−1}.","Lis la concentration à 2 h, 4 h, 6 h et 8 h.","graph"],
  ["L'air de la salle de classe","1 m^{3} = 1000 L.","En régime constant : volume de CO_{2} emporté = volume rejeté.","flux"],
  ["La solution sucrée du laboratoire","Prends un litre de solution.","Compare les quotients {{C_{m}|p}}.","comm"]
 ]
};
/* fin 1bac/sm/importance */

/* ===== 1ère Bac SE – Chimie – Mesure des quantités de matière en solution par conductimétrie ===== */
FLASH['1bac/se/conductimetrie'] = [
 {r:"Qui transporte le courant dans une solution ?", v:"Les ions : cations et anions."},
 {r:"Où vont les anions ?", v:"Vers la plaque reliée à la borne +."},
 {r:"Définition de la conductance ?", v:"G = {{I|U}} = {{1|R}}."},
 {r:"Unité de la conductance ?", v:"Le siemens (S)."},
 {r:"Pourquoi une tension alternative ?", v:"Pour ne pas transformer la solution ni les plaques."},
 {r:"Comment brancher l'ampèremètre et le voltmètre ?", v:"L'ampèremètre en série, le voltmètre aux bornes des plaques."},
 {r:"Effet de S sur G ?", v:"G est proportionnelle à S."},
 {r:"Effet de L sur G ?", v:"G est inversement proportionnelle à L."},
 {r:"Effet de la température ?", v:"G et σ augmentent quand la température augmente."},
 {r:"Qu'est-ce qu'une courbe d'étalonnage ?", v:"Le graphe de G en fonction de C pour des solutions connues."},
 {r:"Quand G est-elle proportionnelle à C ?", v:"Quand la solution est diluée : C ≤ 10^{−2} mol·L^{−1}."},
 {r:"Relation entre G et σ ?", v:"G = σ·{{S|L}}."},
 {r:"Unité de la conductivité ?", v:"S·m^{−1}."},
 {r:"De quoi dépend σ ?", v:"Des ions, de leurs concentrations et de la température."},
 {r:"Que vaut k ?", v:"k = {{S|L}}, en mètres."},
 {r:"Expression de σ avec les ions ?", v:"σ = λ_{1}[X_{1}] + λ_{2}[X_{2}] + …"},
 {r:"Unité de [X] dans cette relation ?", v:"mol·m^{−3}."},
 {r:"Convertir 1 mmol·L^{−1} ?", v:"1 mol·m^{−3}."},
 {r:"Convertir 1 mS·cm^{−1} ?", v:"0,1 S·m^{−1}."},
 {r:"Quels ions conduisent le mieux dans l'eau ?", v:"H_{3}O^{+}, puis HO^{−}."},
 {r:"Que faire si la solution est trop concentrée ?", v:"La diluer, puis multiplier par le facteur de dilution."},
 {r:"Que faire entre deux mesures ?", v:"Rincer la cellule à l'eau distillée et l'essuyer."}
];
ESSENTIEL['1bac/se/conductimetrie'] = [
 "Dans une solution, le courant est dû aux ions : cations vers la borne −, anions vers la borne +.",
 "Conductance : G = {{I|U}} = {{1|R}}, en siemens, mesurée en tension alternative.",
 "G augmente avec S, C et la température ; elle diminue quand L augmente.",
 "Étalonnage : pour une solution diluée, G = a·C ; même cellule et même température.",
 "Conductivité : G = σ·{{S|L}} ; σ dépend de la solution, pas de la cellule.",
 "σ = λ_{1}[X_{1}] + λ_{2}[X_{2}] + …, avec [X] en mol·m^{−3}."
];
METHODES['1bac/se/conductimetrie'] = [
 {id:"migr", titre:"Trouver le sens de déplacement des ions", quand:"On donne un circuit avec deux plaques et une solution.",
  etapes:["Repérer les bornes + et − du générateur.","Lister les cations et les anions de la solution.","Cations vers la borne −, anions vers la borne +.","Dans les fils, parler d'électrons."],
  exemple:"Solution de CuSO_{4} : Cu^{2+} va vers −, SO_{4}^{2−} vers +.",
  piege:"Aucun électron libre ne traverse la solution.", ex:"Application 1 : Ex 1 · Travail 1 : Ex 1 · Entraînement 2 : Ex 11"},
 {id:"gui", titre:"Calculer une conductance", quand:"On donne U et I, ou un tableau de mesures.",
  etapes:["Convertir I en ampères.","G = {{I|U}}.","R = {{1|G}} si on la demande.","Avec un graphe I = f(U), G est le coefficient directeur."],
  exemple:"2,0 V et 5,0 mA : G = 2,5 mS et R = 400 Ω.",
  piege:"Ne calcule pas {{U|I}} : c'est la résistance.", ex:"Application 1 : Ex 2 · Application 2 : Ex 1 · Travail 1 : Ex 2 · Travail 2 : Ex 1 · Entraînement 2 : Ex 1"},
 {id:"fact", titre:"Prévoir l'effet d'un facteur", quand:"On modifie la cellule, la concentration ou la température.",
  etapes:["Chercher ce qui change et ce qui reste constant.","Cellule : utiliser G = σ·{{S|L}}.","Solution : utiliser G proportionnelle à C.","Température : G augmente avec elle."],
  exemple:"S divisée par 2 : G est divisée par 2, σ ne change pas.",
  piege:"G et σ ne réagissent pas de la même façon.", ex:"Application 1 : Ex 3 · Application 2 : Ex 2 · Travail 1 : Ex 8 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 8"},
 {id:"cell", titre:"Utiliser la constante de cellule", quand:"On donne S et L, ou G et σ.",
  etapes:["Convertir S en m^{2} et L en m.","k = {{S|L}}, en mètres.","G = σ·k, donc σ = {{G|k}}.","Avec une autre solution, k reste la même."],
  exemple:"S = 2,0 cm^{2}, L = 1,0 cm : k = 2,0 × 10^{−2} m.",
  piege:"Certains exercices appellent constante l'inverse {{L|S}} : regarde l'unité.", ex:"Application 1 : Ex 4 · Application 2 : Ex 3 · Travail 1 : Ex 3 · Travail 2 : Ex 2 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 9, 12"},
 {id:"unit", titre:"Convertir les unités", quand:"Les données sont en cm^{2}, mS·cm^{−1} ou mol·L^{−1}.",
  etapes:["1 cm^{2} = 10^{−4} m^{2}.","1 mS·cm^{−1} = 0,1 S·m^{−1} ; 1 µS·cm^{−1} = 10^{−4} S·m^{−1}.","1 mol·L^{−1} = 1000 mol·m^{−3}.","Astuce : λ en mS·m^{2}·mol^{−1} et C en mmol·L^{−1} donnent σ en mS·m^{−1}."],
  exemple:"600 µS·cm^{−1} = 0,060 S·m^{−1}.",
  piege:"Ne mélange pas mS et S dans un même calcul.", ex:"Application 1 : Ex 5 · Travail 1 : Ex 5"},
 {id:"sig", titre:"Calculer une conductivité", quand:"On connaît le soluté, C et les λ.",
  etapes:["Écrire l'équation de dissolution.","Donner les concentrations des ions en mol·m^{−3}.","Écrire σ comme la somme des λ·[X].","Remplacer et vérifier l'unité."],
  exemple:"NaCl à 10 mmol·L^{−1} : σ = 12,64 × 10 = 126 mS·m^{−1}.",
  piege:"Oublier le 2 de [Cl^{−}] = 2C dans CaCl_{2}.", ex:"Application 1 : Ex 6 · Application 2 : Ex 4 · Travail 1 : Ex 6, 9 · Travail 2 : Ex 4 · Entraînement 1 : Ex 2"},
 {id:"csig", titre:"Trouver une concentration à partir de σ", quand:"On donne σ, ou bien G et la cellule.",
  etapes:["Si on donne G : σ = {{G|k}}.","Écrire σ = (somme des λ)·C.","C = {{σ|somme des λ}}, en mol·m^{−3}.","Continuer avec n = C·V et m = n·M."],
  exemple:"NaCl, σ = 0,0632 S·m^{−1} : C = 5,0 mmol·L^{−1}.",
  piege:"La somme des λ tient compte des indices de la formule.", ex:"Application 2 : Ex 6 · Travail 2 : Ex 3, 8 · Entraînement 1 : Ex 7, 12 · Entraînement 2 : Ex 2, 5, 6, 7, 10"},
 {id:"etal", titre:"Exploiter une courbe d'étalonnage", quand:"On donne G = f(C) et la conductance d'une solution inconnue.",
  etapes:["Vérifier : même soluté, même cellule, même température.","Placer G sur l'axe vertical et lire C.","Le coefficient directeur vaut k·(somme des λ).","Multiplier par le facteur de dilution si la solution a été diluée."],
  exemple:"G = 0,82 mS donne C ≈ 6,5 mmol·L^{−1}.",
  piege:"Ne prolonge pas la droite vers les grandes concentrations.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 4 · Travail 2 : Ex 5 · Entraînement 1 : Ex 1, 10"},
 {id:"dilu", titre:"Tenir compte d'une dilution", quand:"On ajoute de l'eau ou on dilue avant de mesurer.",
  etapes:["La quantité de soluté ne change pas.","Facteur F = {{volume final|volume prélevé}}.","C, G et σ sont divisées par F (solution diluée).","Pour revenir au départ : C_{0} = F·C_{1}."],
  exemple:"Dilué 20 fois, C_{1} = 7,7 mmol·L^{−1} : C_{0} = 0,154 mol·L^{−1}.",
  piege:"La cellule doit rester immergée de la même façon.", ex:"Application 2 : Ex 7 · Entraînement 1 : Ex 5 · Entraînement 2 : Ex 3"},
 {id:"ident", titre:"Identifier un ion ou une solution", quand:"On donne σ et C pour un soluté inconnu.",
  etapes:["Calculer la somme des λ : {{σ|C}}.","Enlever le λ de l'ion connu.","Comparer avec les valeurs du tableau.","Vérifier avec une autre donnée : masse ou test."],
  exemple:"KX : 15,15 − 7,35 = 7,8, donc X^{−} est Br^{−}.",
  piege:"Cl^{−}, Br^{−} et I^{−} ont presque la même valeur.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 7 · Travail 2 : Ex 7 · Entraînement 1 : Ex 4"},
 {id:"melc", titre:"Conductivité d'un mélange", quand:"On réunit deux solutions sans réaction.",
  etapes:["Calculer la quantité de chaque ion.","Diviser par le volume total.","Ajouter tous les λ·[X].","Contrôle : σ est entre les deux valeurs de départ."],
  exemple:"200 mL de KCl à 3,0 et 300 mL de NaNO_{3} à 2,0 mmol·L^{−1} : σ ≈ 32,6 mS·m^{−1}.",
  piege:"N'ajoute pas les conductivités des deux solutions.", ex:"Travail 2 : Ex 9 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 4"},
 {id:"neutc", titre:"Deux inconnues : σ et la neutralité", quand:"Une solution contient deux solutés et on cherche deux concentrations.",
  etapes:["Écrire la neutralité électrique.","Écrire σ avec les λ.","Remplacer une inconnue par l'autre.","Calculer, puis vérifier dans σ."],
  exemple:"x + y = 5,00 et 5,01x + 7,35y = 32,05 : y ≈ 3,0 et x ≈ 2,0.",
  piege:"Garde les mêmes unités dans les deux relations.", ex:"Entraînement 1 : Ex 8"},
 {id:"limi", titre:"Discuter la validité de la méthode", quand:"On demande si le résultat est fiable.",
  etapes:["La solution est-elle diluée (C ≤ 10^{−2} mol·L^{−1}) ?","Le soluté est-il connu et seul ?","La température est-elle celle de l'étalonnage ?","Sinon : diluer, corriger ou changer de méthode."],
  exemple:"L'eau de mer est trop concentrée : on la dilue 100 fois.",
  piege:"Une valeur calculée n'est pas forcément une valeur correcte.", ex:"Travail 2 : Ex 6 · Entraînement 1 : Ex 11"}
];
AIDES['1bac/se/conductimetrie'] = {
 'application-1': [
  ["Le courant dans une solution","Une solution ne contient pas d'électrons libres.","Des charges de signes contraires s'attirent.","migr"],
  ["Calculer une conductance","Mets l'intensité en ampères.","R est l'inverse de G.","gui"],
  ["Augmente ou diminue ?","G dépend de la cellule et de la solution.","σ dépend seulement de la solution et de la température.","fact"],
  ["De la conductivité à la conductance","1 cm^{2} = 10^{−4} m^{2} et 1 cm = 10^{−2} m.","G = σ·k.","cell"],
  ["Convertir","1 mS·cm^{−1} = 0,1 S·m^{−1}.","1 mol·L^{−1} = 1000 mol·m^{−3}.","unit"],
  ["La conductivité de l'eau salée","1 mmol·L^{−1} = 1 mol·m^{−3}.","Ajoute les contributions des deux ions.","sig"],
  ["Lire une courbe d'étalonnage","Une droite par l'origine traduit une proportionnalité.","Pars de 1,0 mS sur l'axe vertical.","etal"]
 ],
 'application-2': [
  ["La loi d'Ohm dans une solution","Regarde la forme du graphe.","I = G·U : la pente vaut G.","gui"],
  ["Changer la cellule","G est proportionnelle à S.","G est inversement proportionnelle à L.","fact"],
  ["Retrouver la conductivité","Convertis S en m^{2} et L en m.","σ = {{G|k}}.","cell"],
  ["Une solution de chlorure de calcium","Un ion calcium pour deux ions chlorure.","Multiplie chaque λ par la concentration de son ion.","sig"],
  ["Quel ion conduit le mieux ?","Compare les hauteurs des barres.","Ajoute les λ des deux ions de chaque solution.","ident"],
  ["Trouver une concentration","Les deux ions ont la même concentration.","Divise σ par la somme des λ en S·m^{2}·mol^{−1}.","csig"],
  ["Diluer avant de mesurer","La dilution divise la concentration par 10.","C_{0}V_{0} = C_{1}V_{1}.","dilu"]
 ],
 'travail-1': [
  ["Deux taches en mouvement","Un cation va vers la borne négative.","Le papier contient aussi les ions du nitrate de potassium.","migr"],
  ["Quatre mesures, une seule valeur","Calcule le rapport {{I|U}} pour chaque mesure.","σ ne change pas quand on change de cellule.","gui"],
  ["Des plaques plus ou moins plongées","G = σ{{S|L}}.","1 cm^{2} = 10^{−4} m^{2}.","cell"],
  ["L'eau de cuisson des pâtes","La courbe s'arrête à 10 mmol·L^{−1}.","Multiplie par le facteur de dilution.","etal"],
  ["Quatre eaux très différentes","1 µS·cm^{−1} = 10^{−4} S·m^{−1}.","G = σ·k.","unit"],
  ["Un engrais en solution","M(KNO_{3}) = 101 g·mol^{−1}.","σ = (λ_{K^{+}} + λ_{NO_{3}^{−}})·C.","sig"],
  ["Trois béchers à identifier","Compare seulement les sommes des λ.","Écris σ_{KCl} = 85,3 mS·m^{−1}.","ident"],
  ["La mesure et la température","Utilise le quadrillage.","À 25 °C, G = 1,50 mS correspond à 10 mmol·L^{−1}.","fact"],
  ["Le chlorure de magnésium","Un ion Mg^{2+} pour deux ions Cl^{−}.","Avec λ en mS·m^{2}·mol^{−1} et [X] en mol·m^{−3}, σ est en mS·m^{−1}.","sig"]
 ],
 'travail-2': [
  ["Le montage de mesure","G = {{I|U}}.","G est proportionnelle à la surface immergée.","gui"],
  ["Deux cellules, une solution","La conductivité est la même pour les deux cellules.","S = k·L avec L en mètres.","cell"],
  ["De la conductivité à la masse","Écris σ en mS·m^{−1} : 45,5.","Le volume final est 750 mL.","csig"],
  ["L'eau de chaux","Deux ions HO^{−} par formule.","Pour CaCl_{2} : σ = (λ_{Ca^{2+}} + 2λ_{Cl^{−}})·C.","sig"],
  ["Le sérum est-il conforme ?","Facteur 20 : 5 mL dans 100 mL.","C_{m} = C·M.","etal"],
  ["Quand la droite devient une courbe","500 mol·m^{−3} = 0,50 mol·L^{−1}.","Lis la courbe pleine, pas les pointillés.","limi"],
  ["L'ion mystère","Divise σ par C, avec C en mol·m^{−3}.","Retire λ_{K^{+}} de la somme.","ident"],
  ["Un rejet dans la rivière","1 µS·cm^{−1} = 0,1 mS·m^{−1}.","Divise l'augmentation par λ_{Na^{+}} + λ_{Cl^{−}}.","csig"],
  ["Mélanger, puis mesurer","Travaille en mS·m^{−1} et en mol·m^{−3}.","Les quatre quantités de matière sont égales.","melc"]
 ],
 'entrainement-1': [
  ["L'ampoule de l'hôpital","200 = 10 × 20.","Une droite par l'origine : G = a·C, et a = (λ_{K^{+}} + λ_{Cl^{−}})·k.","etal"],
  ["À masse égale","Une masse n'est pas une quantité de matière.","Pour CaCl_{2}, compte deux fois λ_{Cl^{−}}.","sig"],
  ["L'adoucisseur d'eau","La solution doit rester électriquement neutre.","Fais une somme pour l'entrée et une autre pour la sortie.","melc"],
  ["Prévoir sans mesurer","Écris chaque σ comme une somme de deux termes.","KCl et NaCl ont le même anion : leur différence ne dépend que des cations.","ident"],
  ["De l'eau ajoutée dans le bécher","La quantité de KCl ne change pas.","Convertis V en litres avant de calculer l'inverse.","dilu"],
  ["Un capteur de niveau","La surface immergée est un rectangle.","Ici, I est proportionnelle à h.","cell"],
  ["Préparer une solution étalon","σ et C sont proportionnelles.","Après l'évaporation, la même quantité de sel est dans 90 % du volume.","csig"],
  ["Le sel de régime","Les seuls ions sont Na^{+}, K^{+} et Cl^{−}.","Remplace x par 5,00 − y.","neutc"],
  ["Trois erreurs de manipulation","G est proportionnelle à la surface utile.","C est proportionnelle à G : utilise le rapport {{12,0|1,50}}.","fact"],
  ["Trois droites, une cellule","Pour CaCl_{2}, [Cl^{−}] = 2C.","Teste chaque sel : calcule C à partir de la masse, puis G.","etal"],
  ["Dessaler l'eau de mer","1 mS·cm^{−1} = 0,1 S·m^{−1}.","La relation σ = ΣλC demande une solution diluée.","limi"],
  ["Un comprimé de sel dans un bécher","G est proportionnelle à la quantité de sel déjà dissoute.","La moitié du comprimé donne la moitié de la conductance finale.","csig"]
 ],
 'entrainement-2': [
  ["Une cellule dans un circuit","Loi d'Ohm aux bornes de R_{0}.","Additivité des tensions dans le circuit en série.","gui"],
  ["Le lait et la santé des vaches","1 mS·cm^{−1} = 0,1 S·m^{−1}.","Divise l'augmentation par λ_{Na^{+}} + λ_{Cl^{−}}.","csig"],
  ["Le sel perdu pendant un marathon","σ en mS·m^{−1} et C en mol·m^{−3}.","La masse perdue dépend du volume de sueur.","dilu"],
  ["Mélanger pour régler la conductivité","Pour un mélange, ajoute les quantités d'ions et divise par 100 mL.","Écris [K^{+}] et [Na^{+}] en fonction de V_{A}.","melc"],
  ["La solubilité de l'hydroxyde de calcium","Deux ions HO^{−} par formule.","La solution saturée est 10 fois plus concentrée que la solution diluée.","csig"],
  ["Combien d'eau dans le cristal ?","Somme : λ_{Ca^{2+}} + 2λ_{Cl^{−}} = 27,16 mS·m^{2}·mol^{−1}.","M(hydraté) = 111 + 18x.","csig"],
  ["Un sol trop salé ?","Convertis d'abord 1,2 mS·cm^{−1}.","Le liquide a un volume de 100 mL.","csig"],
  ["Corriger la température","Remplace θ par sa valeur dans la relation.","Les λ du tableau sont valables à 25 °C.","fact"],
  ["Choisir la bonne cellule","k = {{S|L}} avec S en m^{2} et L en m.","Calcule G = σ·k pour chaque cellule.","cell"],
  ["Mesurer le volume d'un bassin","Les ions déjà présents gardent leur contribution.","Avec λ en mS·m^{2}·mol^{−1} et n en mol, V est en m³.","csig"],
  ["Des ions qui avancent","Un anion va vers la borne positive.","Vitesse = distance divisée par durée.","migr"],
  ["L'électricité et l'eau","G = σ{{S|L}} avec S en m^{2}.","I = G·U.","cell"]
 ]
};
SIMS['1bac/se/conductimetrie'] = 'cond';
/* fin 1bac/se/conductimetrie */

/* ===== 1ère Bac SE – Chimie – Concentration et solutions électrolytiques ===== */
FLASH['1bac/se/solutions'] = [
 {r:"Qu'est-ce qu'un solide ionique ?", v:"Un solide neutre formé d'anions et de cations bien rangés."},
 {r:"Qu'est-ce qui assure la cohésion du cristal ?", v:"L'attraction électrique entre ions de signes contraires."},
 {r:"Formule du chlorure de fer (III) ?", v:"FeCl_{3}."},
 {r:"Formule du sulfate d'aluminium ?", v:"Al_{2}(SO_{4})_{3}."},
 {r:"Quand une liaison est-elle polarisée ?", v:"Quand les deux atomes ont des électronégativités différentes."},
 {r:"Quand une molécule est-elle polaire ?", v:"Quand les centres des charges + et − sont séparés."},
 {r:"Pourquoi CO_{2} n'est-il pas polaire ?", v:"La molécule est droite et symétrique."},
 {r:"Qu'est-ce qu'une solution électrolytique ?", v:"Une solution qui contient des ions et conduit le courant."},
 {r:"Les trois étapes de la dissolution ?", v:"Dissociation, solvatation, dispersion."},
 {r:"Vers quel ion se tourne l'oxygène de l'eau ?", v:"Vers un cation."},
 {r:"Équation de la dissolution de HCl ?", v:"HCl(g) → H^{+}(aq) + Cl^{−}(aq)."},
 {r:"Équation de la dissolution de H_{2}SO_{4} ?", v:"H_{2}SO_{4}(l) → 2 H^{+}(aq) + SO_{4}^{2−}(aq)."},
 {r:"Définition de C ?", v:"C = {{n|V}}, quantité de soluté apporté par litre de solution."},
 {r:"Définition de [X] ?", v:"[X] = {{n(X)|V}}, pour une espèce présente dans la solution."},
 {r:"Relation entre C_{m} et C ?", v:"C_{m} = C·M."},
 {r:"[Cl^{−}] dans une solution de CaCl_{2} ?", v:"[Cl^{−}] = 2C."},
 {r:"Que dit la neutralité électrique ?", v:"La somme des charges + est égale à la somme des charges −."},
 {r:"Masse à peser pour préparer une solution ?", v:"m = C·V·M."},
 {r:"Relation de dilution ?", v:"C_{0}V_{0} = C_{1}V_{1}."},
 {r:"Facteur de dilution ?", v:"F = {{C_{0}|C_{1}}} = {{V_{1}|V_{0}}}."},
 {r:"Comment calculer [X] dans un mélange ?", v:"On ajoute les quantités de X, puis on divise par le volume total."},
 {r:"Comment reconnaître les ions SO_{4}^{2−} ?", v:"Avec le chlorure de baryum : précipité blanc."}
];
ESSENTIEL['1bac/se/solutions'] = [
 "Un solide ionique est neutre : sa formule équilibre les charges des ions.",
 "L'eau est une molécule polaire : elle sépare les ions, les entoure et les disperse.",
 "Équation de dissolution : CaCl_{2}(s) → Ca^{2+}(aq) + 2 Cl^{−}(aq).",
 "Soluté apporté : C = {{n|V}} ; massique : C_{m} = C·M ; effective : [X] = {{n(X)|V}}.",
 "Neutralité : la somme des charges + est égale à la somme des charges −.",
 "Dilution : C_{0}V_{0} = C_{1}V_{1} ; mélange : on ajoute les quantités, jamais les concentrations."
];
METHODES['1bac/se/solutions'] = [
 {id:"formule", titre:"Trouver la formule d'un solide ionique", quand:"On donne le nom du solide ou ses ions.",
  etapes:["Écrire les deux ions avec leurs charges.","Chercher les plus petits nombres qui donnent une charge totale nulle.","Écrire le cation, puis l'anion, avec les indices.","Mettre des parenthèses autour d'un ion à plusieurs atomes s'il est répété."],
  exemple:"Al^{3+} et SO_{4}^{2−} : 2 × 3 = 3 × 2, donc Al_{2}(SO_{4})_{3}.",
  piege:"Les charges n'apparaissent pas dans la formule du solide.", ex:"Application 1 : Ex 1, 2 · Travail 1 : Ex 1 · Entraînement 1 : Ex 1"},
 {id:"polaire", titre:"Dire si une molécule est polaire", quand:"On donne une molécule et des électronégativités.",
  etapes:["Comparer les électronégativités : la liaison est-elle polarisée ?","Placer δ^{−} sur l'atome le plus électronégatif.","Regarder la forme de la molécule.","Centres des charges séparés : polaire ; confondus : non polaire."],
  exemple:"H_{2}O est coudée : polaire. CO_{2} est droite : non polaire.",
  piege:"Des liaisons polarisées ne suffisent pas.", ex:"Application 1 : Ex 3, 4 · Travail 2 : Ex 1"},
 {id:"equa", titre:"Écrire une équation de dissolution", quand:"Un solide, un liquide ou un gaz donne des ions dans l'eau.",
  etapes:["À gauche : la formule avec son état (s), (l) ou (g).","À droite : les ions avec (aq).","Ajuster les nombres avec les indices de la formule.","Vérifier : charge totale nulle à droite."],
  exemple:"Na_{2}SO_{4}(s) → 2 Na^{+}(aq) + SO_{4}^{2−}(aq).",
  piege:"SO_{4}^{2−} reste un seul ion : il ne se coupe pas.", ex:"Application 1 : Ex 5, 6 · Travail 1 : Ex 2 · Travail 2 : Ex 6"},
 {id:"solv", titre:"Expliquer une dissolution", quand:"On demande de décrire ce qui se passe dans l'eau.",
  etapes:["Dissociation : l'eau attire les ions de la surface.","Solvatation : l'oxygène se tourne vers les cations, les hydrogènes vers les anions.","Dispersion : les ions se répartissent partout.","Conclure sur la conduction du courant."],
  exemple:"Autour de Na^{+}, les atomes O sont vers l'ion.",
  piege:"Un sucre se dissout aussi, mais il ne donne pas d'ions.", ex:"Application 1 : Ex 7 · Entraînement 1 : Ex 12 · Entraînement 2 : Ex 7"},
 {id:"conc", titre:"Calculer une concentration apportée", quand:"On donne une masse et un volume de solution.",
  etapes:["Calculer M.","n = {{m|M}}.","C = {{n|V}} avec V en litres.","Concentration massique : C_{m} = C·M."],
  exemple:"11,7 g de NaCl dans 500 mL : C = 0,400 mol·L^{−1}.",
  piege:"V est le volume de la solution, pas celui de l'eau versée.", ex:"Application 2 : Ex 1, 4 · Travail 2 : Ex 9 · Entraînement 2 : Ex 11"},
 {id:"eff", titre:"Passer de C aux concentrations effectives", quand:"On connaît C et la formule du soluté.",
  etapes:["Écrire l'équation de dissolution.","Lire les nombres devant les ions.","Multiplier C par ces nombres.","Vérifier la neutralité."],
  exemple:"AlCl_{3} à 0,10 : [Al^{3+}] = 0,10 et [Cl^{−}] = 0,30 mol·L^{−1}.",
  piege:"C et [X] sont souvent différentes.", ex:"Application 2 : Ex 2, 3 · Travail 1 : Ex 5 · Travail 2 : Ex 2 · Entraînement 1 : Ex 11"},
 {id:"neutre", titre:"Utiliser la neutralité électrique", quand:"Une concentration manque ou on veut vérifier un résultat.",
  etapes:["Lister tous les ions.","Multiplier chaque concentration par la charge de l'ion.","Égaler les deux totaux.","Calculer l'inconnue."],
  exemple:"Na^{+} : 0,15 ; Mg^{2+} : 0,10 ; donc [Cl^{−}] = 0,15 + 2 × 0,10 = 0,35 mol·L^{−1}.",
  piege:"Un ion Mg^{2+} compte pour deux charges.", ex:"Application 2 : Ex 5 · Travail 2 : Ex 3 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 1"},
 {id:"dilu", titre:"Diluer une solution", quand:"On ajoute de l'eau à une solution.",
  etapes:["La quantité de soluté se conserve : C_{0}V_{0} = C_{1}V_{1}.","Calculer le volume V_{0} à prélever.","Volume d'eau ajouté : V_{1} − V_{0}.","Prélever à la pipette jaugée, compléter dans une fiole jaugée."],
  exemple:"100 mL à 0,010 à partir de 0,20 mol·L^{−1} : V_{0} = 5,0 mL.",
  piege:"Garde la même unité pour les deux volumes.", ex:"Application 2 : Ex 6 · Travail 2 : Ex 5 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 3, 8"},
 {id:"melange", titre:"Mélanger deux solutions", quand:"On réunit deux solutions sans réaction entre les ions.",
  etapes:["Calculer la quantité de chaque ion dans chaque solution.","Ajouter les quantités d'un même ion.","Diviser par le volume total.","Vérifier la neutralité."],
  exemple:"100 mL de NaCl à 0,10 et 100 mL de KCl à 0,20 : [Cl^{−}] = 0,15 mol·L^{−1}.",
  piege:"N'ajoute jamais directement les concentrations.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 4, 8 · Travail 2 : Ex 7 · Entraînement 1 : Ex 2, 8 · Entraînement 2 : Ex 5, 9"},
 {id:"prep", titre:"Préparer une solution par dissolution", quand:"On demande un protocole.",
  etapes:["Calculer m = C·V·M.","Peser dans une coupelle.","Verser dans la fiole jaugée et rincer la coupelle.","Dissoudre dans un peu d'eau, puis compléter au trait et agiter."],
  exemple:"250 mL de KMnO_{4} à 0,020 mol·L^{−1} : m = 0,79 g.",
  piege:"Si le trait est dépassé, il faut recommencer.", ex:"Travail 1 : Ex 3 · Entraînement 1 : Ex 9"},
 {id:"hydr", titre:"Traiter un solide hydraté", quand:"La formule contient de l'eau : CuSO_{4}, 5 H_{2}O.",
  etapes:["Ajouter la masse des molécules d'eau dans M.","Dans l'équation, écrire l'eau à droite avec (l).","Une mole de solide donne les mêmes ions que le solide anhydre.","Par chauffage, la perte de masse donne la quantité d'eau."],
  exemple:"CuSO_{4}, 5 H_{2}O : M = 249,5 g·mol^{−1}.",
  piege:"À masse égale, le solide hydraté donne une solution moins concentrée.", ex:"Travail 1 : Ex 6 · Entraînement 1 : Ex 3, 6 · Entraînement 2 : Ex 10"},
 {id:"satu", titre:"Raisonner sur une solution saturée", quand:"On donne une solubilité ou il reste du solide au fond.",
  etapes:["Calculer la masse maximale que l'on peut dissoudre dans ce volume.","Comparer à la masse versée.","Solide restant = masse versée − masse dissoute.","Tant qu'il reste du solide, la concentration est fixée."],
  exemple:"1,7 g·L^{−1} et 2,0 L : au maximum 3,4 g dissous.",
  piege:"Ajouter du solide à une solution saturée ne change pas sa concentration.", ex:"Travail 2 : Ex 4 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 6"},
 {id:"comm", titre:"Exploiter une étiquette commerciale", quand:"On donne une densité et un pourcentage en masse.",
  etapes:["Prendre un litre de solution : masse = d × 1000 g.","Masse de soluté = pourcentage × masse du litre.","Diviser par M : on trouve C_{0}.","Utiliser ensuite la dilution."],
  exemple:"HCl à 37 %, d = 1,18 : C_{0} ≈ 12 mol·L^{−1}.",
  piege:"Le pourcentage concerne la masse, pas le volume.", ex:"Travail 1 : Ex 7 · Entraînement 1 : Ex 5 · Entraînement 2 : Ex 2"},
 {id:"tests", titre:"Identifier les ions d'une solution", quand:"On donne des réactifs et des observations.",
  etapes:["Lire chaque test : ion présent ou absent.","Trouver le cation et l'anion.","Écrire la formule neutre.","Si un solide se forme, enlever ses ions du bilan."],
  exemple:"Précipité rouille avec la soude et blanc avec le nitrate d'argent : FeCl_{3}.",
  piege:"Les ions qui ont précipité ne sont plus en solution.", ex:"Travail 1 : Ex 9 · Travail 2 : Ex 8 · Entraînement 2 : Ex 4"}
];
AIDES['1bac/se/solutions'] = {
 'application-1': [
  ["Écrire la formule d'un solide ionique","Compte les charges : le total doit être nul.","Croise les charges : la charge du cation donne le nombre d'anions, et inversement.","formule"],
  ["Le cristal de sel","Compte les signes + et les signes −.","Deux charges de signes contraires s'attirent.","formule"],
  ["Liaison polarisée ou non","Compare les électronégativités des deux atomes.","L'atome le plus électronégatif attire le doublet : il porte δ^{−}.","polaire"],
  ["La molécule d'eau","Compare 3,5 et 2,1.","Cherche où se trouve le milieu des charges positives.","polaire"],
  ["La lampe témoin","Ce sont les ions qui transportent le courant dans une solution.","Dissoudre ne veut pas toujours dire former des ions.","equa"],
  ["Équations de dissolution","Écris d'abord la formule du soluté.","Les indices de la formule deviennent des coefficients devant les ions.","equa"],
  ["Un ion dans l'eau","Regarde l'orientation des petites boules blanches.","Des charges de signes contraires s'attirent.","solv"]
 ],
 'application-2': [
  ["De la balance à la concentration","Convertis le volume en litres.","Écris l'équation de dissolution avant de parler des ions.","conc"],
  ["Deux ions chlorure pour un ion calcium","Les coefficients de l'équation donnent les proportions.","Multiplie la concentration de chaque ion par sa charge.","eff"],
  ["Le sulfate d'aluminium","La parenthèse multiplie le soufre et les quatre oxygènes par 3.","2 ions aluminium et 3 ions sulfate par formule.","eff"],
  ["Le bon ordre de grandeur","C = {{C_{m}|M}}.","Le glucose est un corps moléculaire.","conc"],
  ["Compléter grâce à la neutralité","L'ion magnésium porte deux charges.","Somme des charges positives = somme des charges négatives.","neutre"],
  ["Diluer une solution","On ajoute seulement de l'eau.","C_{1} = {{C_{0}V_{0}|V_{1}}} : garde les mêmes unités de volume.","dilu"],
  ["Mélanger deux solutions","Calcule d'abord les quantités de matière de chaque ion.","Les ions chlorure viennent des deux solutions.","melange"]
 ],
 'travail-1': [
  ["Du nom à la solution","Utilise la neutralité du solide.","Compte les ions donnés par une seule formule.","formule"],
  ["Le jet d'eau rouge","Que devient la pression quand la quantité de gaz diminue ?","n = {{V|V_{m}}}, puis divise par le volume de la solution.","equa"],
  ["Une solution violette","m = C_{0}·V·M avec V en litres.","Dilution : C_{0}V_{0} = C_{1}V_{1}.","prep"],
  ["L'eau de l'Atlantique","Les ions chlorure ont deux origines.","Multiplie la concentration de Mg^{2+} par 2 dans la neutralité.","melange"],
  ["Trois droites pour trois sels","La pente est le nombre d'ions chlorure dans la formule.","Calcule d'abord n(Cl^{−}), puis la quantité de sel.","eff"],
  ["Deux sulfates de cuivre","Ajoute la masse molaire des cinq molécules d'eau.","La même masse contient moins de moles si M est plus grande.","hydr"],
  ["L'acide du commerce","Prends toujours un litre de solution pour raisonner.","C_{0} = masse de HCl dans un litre, divisée par M(HCl).","comm"],
  ["Un mélange de sulfate et de chlorure","Une mole de Na_{2}SO_{4} donne deux moles de Na^{+}.","Le volume total est la somme des deux volumes.","melange"],
  ["Quel est ce solide jaune ?","Lis le tableau des tests.","Trois ions chlorure pour un ion fer (III).","tests"]
 ],
 'travail-2': [
  ["Polaire ou non ?","Compare les électronégativités des atomes liés.","La forme de la molécule compte autant que les liaisons.","polaire"],
  ["Le nettoyant sans mousse","Trois ions sodium pour un ion phosphate.","Multiplie [PO_{4}^{3−}] par 3 dans la neutralité.","eff"],
  ["L'étiquette incomplète","Chaque ion Ca^{2+}, Mg^{2+} ou SO_{4}^{2−} compte pour deux charges.","Égalise les charges positives et négatives.","neutre"],
  ["Des cristaux au refroidissement","Ramène la masse à un litre d'eau.","Cherche sur la courbe le point d'ordonnée 850 g·L^{−1}.","satu"],
  ["Une échelle de teintes","Chaque tube est une dilution de S_{0}.","Le tube supplémentaire doit avoir la concentration du milieu.","dilu"],
  ["L'acide sulfurique","Une mole d'acide donne deux moles de H^{+}.","Le volume final est 800 mL.","equa"],
  ["L'engrais liquide","Les ions nitrate viennent des deux engrais.","L'azote est présent dans NO_{3}^{−} et dans NH_{4}^{+}.","melange"],
  ["Un ion qui disparaît","Deux ions chlorure par formule BaCl_{2}, deux ions sodium par formule Na_{2}SO_{4}.","Le volume total est 40,0 mL.","tests"],
  ["L'eau sucrée-salée","Un soluté moléculaire ne donne pas d'ions.","Compare les quantités de matière, pas les masses.","conc"]
 ],
 'entrainement-1': [
  ["Au cœur du cristal de sel","Le cube contient quatre formules NaCl.","ρ = {{m|a^{3}}}.","formule"],
  ["Trois solutions dans une fiole","Fais un tableau : une ligne par ion, une colonne par solution.","Divise par le volume total, 0,500 L.","melange"],
  ["L'alun qui soigne les coupures","Un ion K^{+} et un ion Al^{3+} pour deux ions sulfate.","N'oublie pas les 12 molécules d'eau dans M.","hydr"],
  ["Le marais salant","La masse de sel dissous reste constante jusqu'aux premiers cristaux.","Ensuite, la solution reste saturée à 360 g·L^{−1}.","satu"],
  ["Un gaz très soluble","Le volume de la solution n'est pas 1,00 L.","Additionne les masses, puis utilise la densité.","comm"],
  ["Combien de molécules d'eau ?","x est le nombre de moles d'eau pour une mole de Na_{2}CO_{3}.","La dilution divise toutes les concentrations par le même facteur.","hydr"],
  ["Ajouter de l'eau","Seule l'eau est ajoutée : la quantité d'ions est constante.","Volume d'eau ajouté = V − V_{0}.","dilu"],
  ["Un sachet contre la déshydratation","Travaille en millimoles : c'est plus simple.","Les ions sodium viennent de deux solutés.","melange"],
  ["Un trait dépassé","Compte la masse des six molécules d'eau.","La solution est homogène : en retirer ne change pas sa concentration.","prep"],
  ["Deux sels, une même solution","Commence par l'ion qui n'a qu'une seule origine.","Une mole de CaCl_{2} donne deux moles de Cl^{−}.","neutre"],
  ["Une droite pour reconnaître un sel","Une mole de sel donne x moles d'ions chlorure.","Divise la pente par le volume 0,200 L pour trouver {{M|x}}.","eff"],
  ["Les étapes d'une dissolution","Cherche le schéma où le cristal est encore visible.","Une formule CaCl_{2} donne trois ions.","solv"]
 ],
 'entrainement-2': [
  ["Lire une analyse de sang","Un ion Ca^{2+} compte pour deux charges.","Écris la neutralité électrique du plasma.","neutre"],
  ["L'acide de la batterie","Raisonne sur un litre de solution commerciale.","Masse d'un litre = densité × 1000 g.","comm"],
  ["L'eau trop salée de la piscine","Le volume retiré contient du sel à 6,0 g·L^{−1}.","L'évaporation enlève seulement de l'eau.","dilu"],
  ["Trois flacons sans étiquette","Le nitrate d'argent révèle Cl^{−}, le chlorure de baryum révèle SO_{4}^{2−}.","La lampe reste éteinte quand il n'y a pas d'ions.","tests"],
  ["Deux ions fer dans un bécher","Fais le bilan ion par ion, puis divise par 0,200 L.","Égalise les quantités de matière des deux ions fer.","melange"],
  ["L'eau de chaux","Compare la masse versée à la masse maximale dissoute.","Dans une solution saturée, la concentration ne dépend pas de la masse de solide restant.","satu"],
  ["Assez d'eau pour tous les ions ?","Une mole de NaCl donne deux moles d'ions.","Divise la quantité d'eau par la quantité totale d'ions.","solv"],
  ["Diluer, diluer encore","Chaque étape divise la concentration par 100.","Multiplie C_{k} par 0,100 L, puis par N_{A}.","dilu"],
  ["Atteindre la bonne concentration","Écris la quantité d'ions sodium de deux façons.","Remplace V_{B} par 100 − V_{A}.","melange"],
  ["Rendre l'eau limpide","1 m³ = 1000 L : la dose est 0,040 g par litre.","Deux ions Al^{3+} et trois ions sulfate par formule.","hydr"],
  ["Deux masses, une même concentration","n(MgCl_{2}) est la moitié de n(Cl^{−}).","La masse de soluté se conserve pendant la dilution.","conc"]
 ]
};
SIMS['1bac/se/solutions'] = 'dissol';
/* fin 1bac/se/solutions */

/* ===== 1ère Bac SE – Chimie – Grandeurs physiques liées aux quantités de matière ===== */
FLASH['1bac/se/grandeurs'] = [
 {r:"Qu'est-ce qu'une mole ?", v:"Un ensemble de 6,02 × 10^{23} entités identiques."},
 {r:"Relation entre n et m ?", v:"n = {{m|M}}."},
 {r:"Relation entre N et n ?", v:"N = n·N_{A}."},
 {r:"Comment calculer une masse molaire moléculaire ?", v:"On ajoute les masses molaires de tous les atomes."},
 {r:"Définition de la masse volumique ?", v:"ρ = {{m|V}}."},
 {r:"Densité d'un liquide ?", v:"d = {{ρ|ρ_{e}}}, sans unité."},
 {r:"Quantité de matière d'un liquide de volume V ?", v:"n = {{ρ·V|M}}."},
 {r:"Quelles sont les quatre variables d'état d'un gaz ?", v:"P, V, T et n."},
 {r:"Origine de la pression d'un gaz ?", v:"Les chocs des molécules sur les parois."},
 {r:"Loi de Boyle-Mariotte ?", v:"P·V = constante, si T et n sont constants."},
 {r:"1 bar en pascals ?", v:"10^{5} Pa."},
 {r:"1 mL en m³ ?", v:"10^{−6} m³."},
 {r:"Relation entre T et θ ?", v:"T = θ + 273."},
 {r:"Valeur du zéro absolu ?", v:"0 K, soit −273 °C."},
 {r:"Équation d'état du gaz parfait ?", v:"P·V = n·R·T."},
 {r:"Unités dans PV = nRT ?", v:"Pa, m³, mol, K ; R = 8,314 SI."},
 {r:"À V et n constants, quelle relation ?", v:"{{P_{1}|T_{1}}} = {{P_{2}|T_{2}}}."},
 {r:"Loi d'Avogadro-Ampère ?", v:"Mêmes V, T et P : même quantité de matière, quel que soit le gaz."},
 {r:"Expression du volume molaire ?", v:"V_{m} = {{RT|P}}."},
 {r:"V_{m} à 0 °C et 1,013 × 10^{5} Pa ?", v:"22,4 L·mol^{−1}."},
 {r:"V_{m} à 20 °C et 1,013 × 10^{5} Pa ?", v:"24,0 L·mol^{−1}."},
 {r:"Densité d'un gaz par rapport à l'air ?", v:"d = {{M|29}}."}
];
ESSENTIEL['1bac/se/grandeurs'] = [
 "Pour tous les corps : n = {{m|M}} ; pour un liquide : n = {{ρ·V|M}} avec ρ = d·ρ_{e}.",
 "Un gaz est décrit par P, V, T et n.",
 "Boyle-Mariotte : à T et n constants, P_{1}V_{1} = P_{2}V_{2}.",
 "Échelle absolue : T(K) = θ(°C) + 273 ; zéro absolu : −273 °C.",
 "Gaz parfait : PV = nRT avec P en Pa, V en m³, T en K et R = 8,314 SI.",
 "Volume molaire : V_{m} = {{RT|P}} ; n = {{V|V_{m}}} ; densité d'un gaz : d = {{M|29}}."
];
METHODES['1bac/se/grandeurs'] = [
 {id:"mole", titre:"Passer entre masse, moles et entités", quand:"On donne une masse, une formule ou un nombre d'entités.",
  etapes:["Calculer M à partir de la formule.","n = {{m|M}}.","N = n·N_{A} pour compter les entités.","Dans une formule, les indices donnent les moles d'atomes."],
  exemple:"36 g d'eau : {{36|18}} = 2,0 mol.",
  piege:"Mets la masse en grammes.", ex:"Application 1 : Ex 1, 2, 3 · Travail 2 : Ex 3 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 6"},
 {id:"liq", titre:"Utiliser le volume d'un solide ou d'un liquide", quand:"On donne V et d, ou V et ρ.",
  etapes:["ρ = d × 1,00 g·mL^{−1}.","m = ρ·V.","n = {{m|M}}."],
  exemple:"50 mL d'éthanol (d = 0,79) : m = 39,5 g ; n ≈ 0,86 mol.",
  piege:"N'utilise jamais V_{m} pour un liquide.", ex:"Application 1 : Ex 4, 5 · Travail 1 : Ex 1, 8 · Travail 2 : Ex 1 · Entraînement 1 : Ex 6, 10 · Entraînement 2 : Ex 8"},
 {id:"unit", titre:"Convertir les unités d'un gaz", quand:"Avant tout calcul avec PV = nRT.",
  etapes:["Pression : 1 bar = 10^{5} Pa ; 1 hPa = 100 Pa.","Volume : 1 L = 10^{−3} m³ ; 1 mL = 10^{−6} m³.","Température : ajouter 273."],
  exemple:"2,5 bar ; 40 L ; 15 °C : 2,5 × 10^{5} Pa ; 0,040 m³ ; 288 K.",
  piege:"R = 8,314 impose le pascal et le mètre cube.", ex:"Application 2 : Ex 1"},
 {id:"boyle", titre:"Appliquer la loi de Boyle-Mariotte", quand:"Un gaz enfermé change de volume à température constante.",
  etapes:["Vérifier : T constante, n constante.","P_{1}V_{1} = P_{2}V_{2}.","Garder la même unité des deux côtés.","Sur un graphe : P en fonction de l'inverse de V est une droite par l'origine."],
  exemple:"1000 hPa et 60 mL : à 40 mL, P = 1500 hPa.",
  piege:"Pense au volume du tuyau s'il n'est pas négligeable.", ex:"Application 1 : Ex 7 · Application 2 : Ex 2 · Travail 1 : Ex 2 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1"},
 {id:"abs", titre:"Exploiter une droite P(θ)", quand:"Un graphe donne P en fonction de la température en °C.",
  etapes:["Prolonger la droite jusqu'à P = 0 : on lit −273 °C.","Passer en kelvins.","Vérifier que {{P|T}} est constant.","Pente : {{nR|V}}."],
  exemple:"900 hPa à 273 K : {{900|273}} ≈ 3,30 hPa·K^{−1}.",
  piege:"P n'est pas proportionnelle à θ, mais à T.", ex:"Travail 1 : Ex 6"},
 {id:"pvnrt", titre:"Calculer n avec PV = nRT", quand:"On connaît P, V et T d'un gaz.",
  etapes:["Convertir les trois données.","n = {{PV|RT}}.","Trouver ensuite m = n·M ou N."],
  exemple:"1,0 × 10^{5} Pa ; 1,5 × 10^{−3} m³ ; 293 K : n ≈ 0,062 mol.",
  piege:"Un litre d'air contient environ 0,04 mol : vérifie l'ordre de grandeur.", ex:"Application 2 : Ex 3, 7 · Travail 1 : Ex 7 · Travail 2 : Ex 4, 6, 9"},
 {id:"etats", titre:"Comparer deux états d'un gaz", quand:"Le même gaz passe d'un état 1 à un état 2.",
  etapes:["Chercher ce qui reste constant.","Si n est constante : {{P_{1}V_{1}|T_{1}}} = {{P_{2}V_{2}|T_{2}}}.","Simplifier par les grandeurs constantes.","Si du gaz sort ou entre, calculer n dans chaque état."],
  exemple:"V constant, 288 K à 323 K : P est multipliée par 1,12.",
  piege:"Les rapports se font en kelvins.", ex:"Application 2 : Ex 6 · Travail 1 : Ex 4, 9 · Travail 2 : Ex 5, 8 · Entraînement 1 : Ex 4, 7, 11 · Entraînement 2 : Ex 1, 3, 9"},
 {id:"vm", titre:"Utiliser le volume molaire", quand:"On connaît le volume d'un gaz et les conditions.",
  etapes:["Calculer V_{m} = {{RT|P}} si les conditions ne sont pas usuelles.","Multiplier par 1000 pour passer en litres.","n = {{V|V_{m}}}."],
  exemple:"4,8 L avec V_{m} = 24 L·mol^{−1} : 0,20 mol.",
  piege:"24 L·mol^{−1} n'est valable qu'à 20 °C et 1,013 × 10^{5} Pa.", ex:"Application 1 : Ex 6 · Application 2 : Ex 4 · Travail 1 : Ex 3 · Travail 2 : Ex 7 · Entraînement 2 : Ex 2, 7"},
 {id:"dgaz", titre:"Identifier un gaz", quand:"On donne une densité ou la masse d'un volume de gaz.",
  etapes:["n = {{V|V_{m}}}, puis M = {{m|n}} ; ou M = 29·d.","Écrire M à partir de la formule générale.","Trouver le nombre d'atomes.","Si deux gaz ont la même masse molaire, proposer un test."],
  exemple:"d = 2 : M = 58 g·mol^{−1}, c'est C_{4}H_{10}.",
  piege:"29 g·mol^{−1} est la masse d'une mole d'air.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 5 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 11"},
 {id:"rho", titre:"Calculer la masse volumique d'un gaz", quand:"Montgolfière, altitude, air chaud.",
  etapes:["n = {{m|M}} dans PV = nRT.","ρ = {{PM|RT}}.","M en kg·mol^{−1} donne ρ en kg·m^{−3}."],
  exemple:"Air à 10 °C et 10^{5} Pa : ρ ≈ 1,23 kg·m^{−3}.",
  piege:"Plus l'air est chaud, plus il est léger.", ex:"Entraînement 1 : Ex 3 · Entraînement 2 : Ex 4"},
 {id:"melg", titre:"Étudier un mélange de gaz", quand:"Deux gaz dans un récipient, ou un gaz que l'on ajoute.",
  etapes:["Ajouter les quantités de matière.","Appliquer PV = nRT à la quantité totale.","Masse d'une mole de mélange : x·M_{1} + (1 − x)·M_{2}.","Résoudre pour trouver x."],
  exemple:"CH_{4} et CO_{2} avec d = 0,90 : x ≈ 0,64.",
  piege:"On n'ajoute ni les densités ni les volumes pris à des pressions différentes.", ex:"Entraînement 1 : Ex 5, 8 · Entraînement 2 : Ex 5, 10"}
];
AIDES['1bac/se/grandeurs'] = {
 'application-1': [
  ["Des atomes à la mole","Une mole contient 6,02 × 10^{23} atomes.","m = n·M.","mole"],
  ["Calculer des masses molaires","L'indice placé après une parenthèse multiplie tout le groupe.","n = {{m|M}}.","mole"],
  ["Peser pour connaître la quantité de matière","Calcule d'abord M du saccharose.","Le nombre d'entités est proportionnel à n, pas à la masse.","mole"],
  ["Prélever un liquide","Enchaîne : n, puis m, puis V.","V = {{m|ρ}} avec ρ en g par mL.","liq"],
  ["Un cube de métal","1 cm³ = 1 mL.","Passe par la masse volumique, puis par M.","liq"],
  ["Un ballon de fête","n = {{V|V_{m}}}.","Le volume molaire est le même pour tous les gaz dans les mêmes conditions.","vm"],
  ["La seringue fermée","Le produit P·V garde la même valeur.","Isole P_{2} ; garde la même unité de volume des deux côtés.","boyle"]
 ],
 'application-2': [
  ["Convertir avant de calculer","1 hPa = 100 Pa ; 1 bar = 10^{5} Pa ; 1 L = 10^{−3} m³.","T = θ + 273, donc θ = T − 273.","unit"],
  ["Vérifier la loi de Boyle-Mariotte","Multiplie colonne par colonne.","Utilise la valeur moyenne du produit.","boyle"],
  ["Air enfermé dans un flacon","Elles figurent toutes dans PV = nRT.","Volume en m³ et température en kelvin.","pvnrt"],
  ["Le volume molaire","Le volume molaire est le volume de 1 mol.","Le résultat est en m³ par mol : multiplie par 1000.","vm"],
  ["Plus lourd ou plus léger que l'air ?","Calcule d'abord les deux masses molaires.","Compare d à 1.","dgaz"],
  ["La bombe aérosol au soleil","Isole {{P|T}} dans PV = nRT.","Les températures doivent être en kelvin.","etats"],
  ["Trouver la masse d'un gaz","Écris n = {{PV|RT}} avec les unités du Système international.","M(O_{2}) = 32 g·mol^{−1}.","pvnrt"]
 ],
 'travail-1': [
  ["Trois liquides du laboratoire","Une case connue sur trois suffit : passe toujours par la masse.","m = d·ρ_{e}·V et n = {{m|M}}.","liq"],
  ["Une droite pour vérifier une loi","Une droite par l'origine traduit une proportionnalité.","P·V = nRT : le coefficient directeur est nRT.","boyle"],
  ["La bouteille de butane","Masse en grammes avant de diviser par M.","Calcule le volume molaire à 20 °C avec {{RT|P}}.","vm"],
  ["Le pneu sur la route","À volume constant et n constant, {{P|T}} est constant.","Quand on ouvre la valve, n change : reprends PV = nRT.","etats"],
  ["Identifier un hydrocarbure","La masse molaire est la masse divisée par la quantité de matière.","Écris M = 12n + 1 × (2n + 2) et résous.","dgaz"],
  ["Vers le zéro absolu","Cherche où la partie en pointillés coupe l'axe horizontal.","Pente : {{nR|V}}.","abs"],
  ["Une craie dans l'acide","Applique PV = nRT au gaz recueilli.","Une mole de carbonate donne une mole de gaz : les deux quantités sont égales.","pvnrt"],
  ["Le laiton de la clé","Commence par les deux masses : 7,00 g et 3,00 g.","Calcule le volume de chaque métal séparément.","liq"],
  ["Le ballon-sonde","Utilise PV = nRT à chaque altitude.","Compare le volume calculé au volume d'éclatement.","etats"]
 ],
 'travail-2': [
  ["Trois droites, trois métaux","m est proportionnelle à V ; compare les pentes.","ρ = {{m|V}} pour le bijou.","liq"],
  ["L'autonomie du plongeur","La température est constante : loi de Boyle-Mariotte.","Retire les 12 L d'air qui restent dans la bouteille.","boyle"],
  ["L'arôme de banane","Commence par le volume d'une seule goutte.","N = n·N_{A}.","mole"],
  ["L'air de la salle","Une mole d'air contient 0,80 mol de N_{2} et 0,20 mol de O_{2}.","Portes ouvertes : P et V ne changent pas, n change.","pvnrt"],
  ["Deux flacons reliés","L'air de A occupe à la fin tout le volume disponible.","Écris n_{total} = n_{A} + n_{B}, puis remplace n par {{PV|RT}}.","etats"],
  ["Le coussin gonflable","Applique PV = nRT au gaz du coussin.","Pour 1 mol de N_{2}, il faut {{2|3}} mol de NaN_{3}.","pvnrt"],
  ["À la montagne","V_{m} = {{RT|P}} avec T en K et P en Pa.","Pour une même quantité de gaz, V est proportionnel à V_{m}.","vm"],
  ["Un thermomètre à gaz","Isole {{V|T}} dans PV = nRT.","Le rapport {{V|T}} donne aussi la variation de volume pour 1 K.","etats"],
  ["L'oxygène de l'hôpital","À T et V constants, n est proportionnel à P.","Passe de 30 bar à 1 bar avec la loi de Boyle-Mariotte.","pvnrt"]
 ],
 'entrainement-1': [
  ["Le volume oublié","L'air occupe la seringue et le tuyau.","Sur le graphe, la droite coupe l'axe vertical en −v_{0}.","boyle"],
  ["Trois gaz et une balance","Dans les quatre pesées, la masse du verre est la même.","Le rapport des masses est le rapport des masses molaires.","dgaz"],
  ["Le vol de la montgolfière","Remplace n par {{m|M}} dans PV = nRT.","À P et V constants, la masse d'air est inversement proportionnelle à T.","rho"],
  ["Un piston entre deux gaz","Un piston libre s'arrête quand les deux pressions sont égales.","Écris P = {{nRT|V}} de chaque côté.","etats"],
  ["Le biogaz de la ferme","Pour un mélange aussi, d = {{M|29}}.","Fais le bilan de masse pour une mole de mélange.","melg"],
  ["L'antigel du radiateur","La masse se conserve, le volume non.","Lis l'abscisse du point d'ordonnée 1,03.","liq"],
  ["La bulle du plongeur","n est constant : {{PV|T}} garde la même valeur.","Cherche le nombre dont le cube vaut {{V_{2}|V_{1}}}.","etats"],
  ["La pompe à vélo","Additionne les quantités de matière, pas les pressions du pneu et de la pompe.","La quantité ajoutée est la même à chaque coup.","melg"],
  ["Les cristaux bleus","x est le nombre de moles d'eau pour une mole de CuSO_{4}.","Divise les deux quantités de matière, puis arrondis à l'entier le plus proche.","mole"],
  ["Le bracelet est-il en or pur ?","Une équation pour les volumes, une autre pour les masses.","Remplace V_{2} par 2,0 − V_{1}.","liq"],
  ["Deux ballons, deux températures","Même pression et même volume dans les deux ballons.","Résous le système : n_{A} + n_{B} = 0,080 et 273·n_{A} = 373·n_{B}.","etats"]
 ],
 'entrainement-2': [
  ["Trois transformations d'un gaz","Vérifie le produit P·V aux deux extrémités de la courbe.","Entre B et C, {{V|T}} est constant.","etats"],
  ["Mesurer un volume molaire","La masse de gaz est la différence des deux pesées.","Deux pesées : les deux erreurs peuvent s'ajouter.","vm"],
  ["La bouteille fuit-elle ?","Compare la pression lue à la pression prévue pour la même quantité de gaz.","Perte relative : {{n_{1} − n_{2}|n_{1}}}.","etats"],
  ["Respirer au sommet du Toubkal","Attention aux unités : M en kg par mole et P en Pa.","Compare les quantités de dioxygène, pas les volumes.","rho"],
  ["L'extincteur","À V et T constants, P est proportionnelle à la quantité totale.","Proportion : quantité de CO_{2} divisée par la quantité totale.","melg"],
  ["Le sac d'engrais","Une mole de KNO_{3} contient une mole de K et une mole de N.","NH_{4}NO_{3} contient deux atomes d'azote.","mole"],
  ["Du liquide au gaz","Divise le volume molaire par le nombre d'Avogadro.","L'arête est la racine cubique du volume.","vm"],
  ["Une voiture et son réservoir","Passe du volume d'essence à la masse, puis à la quantité de matière.","Utilise ensuite les proportions 1 ; 12,5 ; 8.","liq"],
  ["Le bouchon qui saute","La pression maximale est 1,2 bar.","Après l'ouverture, applique PV = nRT avec la nouvelle quantité d'air.","etats"],
  ["Un mélange pour la plongée","Masse molaire moyenne : masse totale divisée par quantité totale.","Écris M = 32x + 4(1 − x).","melg"],
  ["Quatre points pour un gaz","Le coefficient directeur est {{M|V_{m}}}.","Pour un même volume, le rapport des masses est la densité.","dgaz"]
 ]
};
SIMS['1bac/se/grandeurs'] = 'etat';
/* fin 1bac/se/grandeurs */

/* ===== 1ère Bac SE – Chimie – Importance de la mesure en chimie ===== */
FLASH['1bac/se/importance'] = [
 {r:"Quels sont les trois buts de la mesure en chimie ?", v:"Informer, surveiller et protéger, agir."},
 {r:"À quoi sert une étiquette ?", v:"À informer le consommateur."},
 {r:"Donne un exemple de mesure pour agir.", v:"Une analyse de sang suivie d'un traitement."},
 {r:"Qu'est-ce qu'une norme ?", v:"Une valeur limite ou un intervalle à respecter."},
 {r:"Définition de la concentration massique ?", v:"C_{m} = {{m|V}}, en g·L^{−1}."},
 {r:"Définition de la concentration molaire ?", v:"C = {{n|V}}, en mol·L^{−1}."},
 {r:"Relation entre les deux concentrations ?", v:"C_{m} = C·M."},
 {r:"Comment calculer la masse d'un ion dans une bouteille ?", v:"m = C_{m} × V, avec V en litres."},
 {r:"Définition de la densité d'un liquide ?", v:"d = {{m|m_{e}}} : masses de volumes égaux du liquide et d'eau."},
 {r:"Unité de la densité ?", v:"Aucune."},
 {r:"Densité d'un lait entier pur ?", v:"Entre 1,030 et 1,034."},
 {r:"pH d'un lait frais ?", v:"Entre 6,5 et 6,7."},
 {r:"Que devient la densité d'un lait si l'on ajoute de l'eau ?", v:"Elle diminue et se rapproche de 1."},
 {r:"Limite en ions nitrate dans l'eau potable ?", v:"50 mg·L^{−1}."},
 {r:"Glycémie normale à jeun ?", v:"Entre 0,70 et 1,10 g·L^{−1}."},
 {r:"Papier pH ou pH-mètre : lequel est précis ?", v:"Le pH-mètre."},
 {r:"Technique destructive : que veut dire ce mot ?", v:"L'échantillon est transformé, il ne peut plus servir."},
 {r:"Avantage de la mesure en continu ?", v:"On voit toutes les variations et l'alerte est immédiate."},
 {r:"Pourquoi contrôler seulement quelques comprimés d'un lot ?", v:"Parce que l'analyse les détruit."},
 {r:"Écart relatif ?", v:"Différence avec la référence, divisée par la référence."},
 {r:"Que se conserve-t-il pendant une dilution ?", v:"La masse et la quantité de matière du soluté."},
 {r:"1 m³ correspond à combien de litres ?", v:"1000 L."}
];
ESSENTIEL['1bac/se/importance'] = [
 "On mesure pour informer, pour surveiller et protéger, et pour agir.",
 "C_{m} = {{m|V}} en g·L^{−1} ; C = {{n|V}} en mol·L^{−1} ; C_{m} = C·M.",
 "Densité : d = {{m|m_{e}}} pour des volumes égaux ; elle n'a pas d'unité.",
 "Un résultat s'interprète en le comparant à une norme, dans la même unité.",
 "Une technique est approximative ou précise, en continu ou par prélèvement, destructive ou non destructive.",
 "Écart relatif : différence avec la référence, divisée par la référence."
];
METHODES['1bac/se/importance'] = [
 {id:"but", titre:"Trouver le but d'une mesure", quand:"On décrit une situation de la vie courante.",
  etapes:["Chercher qui utilise le résultat.","Composition affichée : informer.","Comparaison régulière à une norme : surveiller et protéger.","Décision ou traitement : agir."],
  exemple:"Test de l'eau d'une piscine puis ajout de chlore : surveiller, puis agir.",
  piege:"Une même mesure peut avoir deux buts.", ex:"Application 1 : Ex 2"},
 {id:"cm", titre:"Calculer une concentration ou une masse", quand:"On connaît une masse, un volume ou une étiquette.",
  etapes:["Convertir le volume en litres.","C_{m} = {{m|V}}, ou m = C_{m}·V.","Pour la concentration molaire : C = {{C_{m}|M}}."],
  exemple:"9,0 g dans 0,500 L : C_{m} = 18 g·L^{−1}.",
  piege:"Ne laisse pas V en mL.", ex:"Application 1 : Ex 1, 3 · Travail 1 : Ex 1, 4 · Entraînement 1 : Ex 7"},
 {id:"dens", titre:"Utiliser la densité", quand:"On donne une masse et un volume, ou une densité.",
  etapes:["Retirer la masse du récipient vide.","Masse du même volume d'eau : 1,00 g par mL.","d = {{m|m_{e}}} ; un litre pèse d·1000 grammes.","Comparer à la valeur attendue."],
  exemple:"50,0 mL pèsent 51,6 g : d = 1,032.",
  piege:"Les masses s'ajoutent, pas toujours les volumes.", ex:"Application 1 : Ex 4 · Travail 1 : Ex 2, 8 · Entraînement 1 : Ex 1, 8, 9"},
 {id:"norme", titre:"Interpréter une analyse", quand:"On donne un résultat et un intervalle normal.",
  etapes:["Mettre les valeurs dans la même unité.","Placer le résultat par rapport à l'intervalle.","Conclure : normal, trop faible ou trop élevé.","Proposer la suite : agir, puis mesurer à nouveau."],
  exemple:"1,35 g·L^{−1} dépasse 1,10 g·L^{−1} : trop élevé.",
  piege:"Vérifie l'unité : g·L^{−1} ou mmol·L^{−1}.", ex:"Application 1 : Ex 6 · Travail 1 : Ex 5 · Entraînement 1 : Ex 5, 10"},
 {id:"melange", titre:"Mélanger pour respecter une norme", quand:"On mélange deux eaux, ou on ajoute de l'eau pure.",
  etapes:["Calculer la masse apportée par chaque solution.","Additionner les masses et les volumes.","Diviser la masse totale par le volume total.","Imposer la norme et résoudre."],
  exemple:"744 mg dans 15 L : 49,6 mg·L^{−1}.",
  piege:"On n'additionne jamais des concentrations.", ex:"Travail 1 : Ex 3 · Entraînement 1 : Ex 2, 4"},
 {id:"dilu", titre:"Diluer une solution", quand:"On prépare des solutions à partir d'une solution mère.",
  etapes:["Écrire la conservation : C_{0}·V_{0} = C_{1}·V_{1}.","Isoler le volume à prélever.","Volume d'eau : V_{1} − V_{0}."],
  exemple:"200 mg·L^{−1} vers 80 mg·L^{−1}, 10 mL : V_{0} = 4,0 mL.",
  piege:"Garde la même unité de volume des deux côtés.", ex:"Entraînement 1 : Ex 6"},
 {id:"tech", titre:"Choisir une technique de mesure", quand:"On compare deux techniques.",
  etapes:["Chercher la précision nécessaire.","Chercher si le résultat peut changer vite.","Demander si l'échantillon doit rester intact.","Calculer l'écart relatif si les deux valeurs sont connues."],
  exemple:"Un détecteur de gaz doit mesurer en continu.",
  piege:"La technique la plus précise n'est pas toujours la plus utile.", ex:"Application 1 : Ex 5 · Travail 1 : Ex 6, 9"},
 {id:"graph", titre:"Exploiter un graphe ou un histogramme", quand:"Le résultat est donné par une courbe ou des barres.",
  etapes:["Lire les titres et les unités des axes.","Tracer la ligne de la norme.","Lire les points demandés.","Conclure avec une durée, un maximum ou un dépassement."],
  exemple:"Rivière : moins de 5 mg·L^{−1} pendant 4 h environ.",
  piege:"Compte bien la valeur d'une petite graduation.", ex:"Application 1 : Ex 7 · Travail 1 : Ex 7 · Entraînement 1 : Ex 3, 11, 12"}
];
AIDES['1bac/se/importance'] = {
 'application-1': [
  ["L'étiquette d'une eau minérale","Compare les valeurs de la dernière colonne.","La masse est la concentration massique multipliée par le volume en litres.","cm"],
  ["Pourquoi mesure-t-on ?","Demande-toi ce que l'on fait du résultat.","Agir : une décision suit la mesure.","but"],
  ["Préparer une boisson sucrée","Convertis d'abord le volume en litres.","C_{m} = C·M, donc C = {{C_{m}|M}}.","cm"],
  ["Contrôler un lait","La balance pèse aussi la fiole : soustrais sa masse.","Le même volume d'eau, 100 mL, a une masse de 100 g.","dens"],
  ["Choisir une technique de mesure","Lis la plus petite différence que chaque technique peut montrer.","Compare cette différence à la largeur de l'intervalle.","tech"],
  ["Lire une analyse de sang","Place la valeur sur la barre et regarde la zone verte.","C = {{C_{m}|M}}, puis multiplie par 1000 pour passer en mmol.","norme"],
  ["La qualité de l'air","Cherche les barres qui dépassent la ligne rouge.","Moyenne : somme des cinq valeurs divisée par 5.","graph"]
 ],
 'travail-1': [
  ["Deux eaux, deux consommateurs","Compare ligne par ligne les deux étiquettes.","Pour C, mets la concentration massique en g par litre avant de diviser par M.","cm"],
  ["Un lait mouillé","La densité s'obtient avec la masse et le volume mesurés.","La masse du mélange est la somme des masses de lait pur et d'eau.","dens"],
  ["L'eau du puits","C_{m} = C·M ; pense à passer de mmol à mol.","Quand on ajoute de l'eau pure, la masse de nitrate ne change pas.","melange"],
  ["L'eau de la piscine","Convertis le volume en litres : 1 m³ = 1000 L.","Raisonne par proportionnalité pour le pH, en deux étapes.","cm"],
  ["Un ionogramme","Place chaque valeur par rapport à la zone verte.","m = ΔC·V·M avec C en mol par litre.","norme"],
  ["Bandelette ou appareil ?","Regarde les cases voisines sur l'échelle.","Écart relatif : différence divisée par la valeur la plus précise.","tech"],
  ["L'oxygène de la rivière","Lis les points extrêmes de la courbe.","Trace la droite horizontale 5 et lis les deux heures d'intersection.","graph"],
  ["L'étiquette d'un vinaigre","Un litre de vinaigre pèse d·1000 grammes.","Prends 6 % de cette masse, puis divise par M.","dens"],
  ["Contrôle de comprimés","Calcule la moyenne, puis vérifie chaque valeur séparément.","Pense à ce que devient le comprimé après la mesure.","tech"]
 ],
 'entrainement-1': [
  ["Trois verreries pour une densité","Même volume d'eau : 50 mL, donc 50 g.","Écart relatif : différence avec la référence, divisée par la référence.","dens"],
  ["Dessaler l'eau de mer","C = {{C_{m}|M}} avec M(NaCl) = 58,5.","Conserve la masse de sel : ce qui entre est égal à ce qui sort.","melange"],
  ["Le détecteur de monoxyde de carbone","Lis l'intersection avec la ligne rouge, puis le sommet de la courbe.","La masse est la concentration multipliée par le volume de la pièce ; travaille d'abord pour 1 m³.","graph"],
  ["Deux puits et une norme","Cherche d'abord la masse de nitrate apportée par chaque puits.","Écris V_{2} = 1000 − V_{1} et résous l'équation.","melange"],
  ["Le sucre dans le sang","Lis les deux courbes à t = 0 et à t = 2 h.","Applique séparément le repère à jeun et le repère à 2 heures.","norme"],
  ["Une échelle de teintes","La masse prélevée dans la solution mère est celle que l'on retrouve dans le tube.","Un facteur de dilution 50 multiplie la concentration par 50 quand on revient au produit.","dilu"],
  ["Le sirop du petit frère","2,4 g pour 100 mL : convertis en mg par mL.","Calcule d'abord la masse par prise, puis divise par la concentration massique.","cm"],
  ["L'huile d'olive","L'échantillon pèse 10 g et l'acidité se rapporte à 100 g.","Raisonne sur un litre d'huile, dont la masse vaut 916 g.","dens"],
  ["L'alcool désinfectant","Conserve les masses, jamais les volumes.","Compare la densité à celle de l'eau et à celle de l'éthanol pur.","dens"],
  ["Le fer dans l'assiette","100 mL est un dixième de litre : multiplie par 10.","Raisonne par étapes : masse d'hémoglobine, puis masse de fer.","norme"],
  ["Mesurer sans détruire","Repère le point de la droite pour une concentration nulle.","Isole C_{m} : C_{m} = {{d − 1|a}}.","graph"],
  ["Le lac est-il en bonne santé ?","Compare les deux séries de barres à la ligne du seuil.","Augmentation relative : différence divisée par la valeur de départ.","graph"]
 ]
};
/* fin 1bac/se/importance */


/* ===== 2ème Bac PC – Chimie – Transformations liées aux réactions acido-basiques ===== */
FLASH['2bac/pc/acidobase'] = [
 {r:"Produit ionique de l'eau à 25 °C ?", v:"K_e = [H_{3}O^{+}][HO^{−}] = 1,0×10^{−14}  (pK_e = 14). Il ne dépend que de la température."},
 {r:"Définition du pH et relation inverse ?", v:"pH = −log[H_{3}O^{+}]  et  [H_{3}O^{+}] = 10^{−pH}  (en mol·L^{−1})."},
 {r:"Calculer [HO^{−}] connaissant le pH (25 °C) ?", v:"[HO^{−}] = {{K_e|[H_{3}O^{+}]}} = 10^{pH−14}."},
 {r:"Quand une solution est-elle neutre ? (autre température)", v:"[H_{3}O^{+}] = [HO^{−}] soit pH = {{pK_e|2}} ; à 50 °C (pK_e = 13,26) le pH neutre vaut 6,63."},
 {r:"Définition du taux d'avancement final ?", v:"τ = {{x_f|x_{max}}}. Réaction totale : τ = 1 ; limitée : τ < 1."},
 {r:"Calculer τ pour un acide AH de concentration C connaissant le pH ?", v:"τ = {{[H_{3}O^{+}]|C}} = {{10^{−pH}|C}}."},
 {r:"Calculer τ pour une base B de concentration C connaissant le pH ?", v:"τ = {{[HO^{−}]|C}} = {{10^{pH−14}|C}}."},
 {r:"Effet de la dilution sur τ d'un acide faible ?", v:"τ augmente quand C diminue ; le pH augmente de moins d'une unité pour une dilution 10 fois (d'une unité exactement pour un acide fort)."},
 {r:"Définition de K_A et de pK_A ?", v:"K_A = {{[A^{−}]_{éq}[H_{3}O^{+}]_{éq}|[AH]_{éq}}} ; pK_A = −log K_A. Ne dépend que de la température."},
 {r:"Relation entre pH et pK_A ?", v:"pH = pK_A + log{{[A^{−}]|[AH]}}  ;  pH = pK_A ⟺ [A^{−}] = [AH]."},
 {r:"Comment comparer la force de deux acides ? de deux bases ?", v:"À concentration égale : acide plus fort = τ plus grand, K_A plus grand, pK_A plus petit. Base plus forte = pK_A du couple plus grand."},
 {r:"Domaines de prédominance du couple AH/A^{−} ?", v:"pH < pK_A : AH prédomine ; pH > pK_A : A^{−} prédomine ; pH = pK_A : [AH] = [A^{−}]."},
 {r:"Pourcentage de AH dans le diagramme de distribution ?", v:"%AH = {{100|1 + 10^{pH−pK_A}}} ; %A^{−} = 100 − %AH ; les courbes se coupent en pH = pK_A (50 % chacune)."},
 {r:"À pH = pK_A − 1 et pH = pK_A + 1, quels pourcentages ?", v:"pK_A − 1 : 91 % de AH, 9 % de A^{−} ; pK_A + 1 : 9 % de AH, 91 % de A^{−}."},
 {r:"Constante d'équilibre de AH_1 + A_2^{−} ⇌ A_1^{−} + A_{2}H ?", v:"K = {{K_{A1}|K_{A2}}} = 10^{pK_A2−pK_A1}  (réaction favorable si pK_{A1} < pK_{A2})."},
 {r:"À partir de quelle valeur de K la réaction est-elle quasi totale ?", v:"K ≥ 10^{4} environ ; si K < 1 la réaction est peu avancée dans ce sens (le sens inverse est favorisé)."},
 {r:"Comment prévoir le sens d'évolution spontané ?", v:"Comparer Q_{r,i} et K : Q_{r,i} < K → sens direct ; Q_{r,i} > K → sens inverse ; Q_{r,i} = K → équilibre."},
 {r:"Zone de virage d'un indicateur coloré HIn/In^{−} ?", v:"pH ∈ [pK_i − 1 ; pK_i + 1] ; en dessous teinte acide (HIn), au-dessus teinte basique (In^{−})."},
 {r:"Conductivité d'une solution d'acide faible AH (ions H_{3}O^{+} et A^{−}) ?", v:"σ = (λ(H_{3}O^{+}) + λ(A^{−}))[H_{3}O^{+}] ; [H_{3}O^{+}] = {{σ|λ(H_{3}O^{+}) + λ(A^{−})}} (σ en S·m^{−1}, [X] en mol·m^{−3})."},
 {r:"Pourquoi ne peut-on pas comparer deux acides par leur seul pH ?", v:"Le pH dépend de la concentration : comparer à C égale (τ, pH) ou utiliser le pK_A."}
];

ESSENTIEL['2bac/pc/acidobase'] = [
 "K_e = [H_{3}O^{+}][HO^{−}] = 10^{−14} (25 °C) ; pH = −log[H_{3}O^{+}] ; acide si pH < 7, basique si pH > 7.",
 "τ = {{x_f|x_{max}}} : acide fort τ = 1 ; acide faible τ < 1 et τ augmente par dilution.",
 "K_A = {{[A^{−}][H_{3}O^{+}]|[AH]}} ; pK_A = −log K_A ; acide plus fort ⟹ pK_A plus petit.",
 "pH = pK_A + log{{[A^{−}]|[AH]}} : prédomine AH si pH < pK_A, A^{−} si pH > pK_A.",
 "Réaction acide-base : K = 10^{pK_A2−pK_A1} (règle du gamma) ; quasi totale si K ≥ 10^{4}.",
 "Indicateur coloré : zone de virage pK_i ± 1 ; mesure par conductimétrie : σ = Σ λ_i[X_i]."
];

METHODES['2bac/pc/acidobase'] = [
 {id:'ph', titre:"Passer du pH aux concentrations (K_e)", quand:"Un pH est donné ou demandé : calcul de [H_{3}O^{+}], [HO^{−}], caractère acide ou basique.",
  etapes:["[H_{3}O^{+}] = 10^{−pH} (en mol·L^{−1}).",
   "[HO^{−}] = {{K_e|[H_{3}O^{+}]}} avec K_e = 1,0×10^{−14} à 25 °C.",
   "Caractère : pH < 7 acide, pH = 7 neutre, pH > 7 basique (à 25 °C).",
   "Si la température change, utiliser K_e correspondant : neutre ⟺ pH = {{pK_e|2}}."],
  exemple:"pH = 10,6 : [H_{3}O^{+}] = 2,5×10^{−11} mol·L^{−1} ; [HO^{−}] = {{10^{−14}|2,5×10^{−11}}} = 4,0×10^{−4} mol·L^{−1} ; solution basique.",
  piege:"Dire « pH < 7 donc acide » sans préciser la température ; oublier l'unité mol·L^{−1} dans le logarithme.",
  ex:"Application 1 : Ex 1, 2 · Travail 1 : Ex 1 · Entraînement 2 : Ex 5"},
 {id:'tau', titre:"Calculer le taux d'avancement final τ", quand:"On connaît C et le pH (ou la conductivité) d'un acide ou d'une base ; on demande « fort ou faible ? ».",
  etapes:["Écrire la réaction avec l'eau et le tableau d'avancement : x_{max} = C·V.",
   "Acide : [H_{3}O^{+}]_{éq} = 10^{−pH} ; base : [HO^{−}]_{éq} = 10^{pH−14} ; ou par la conductivité : [H_{3}O^{+}] = {{σ|λ_1 + λ_2}}.",
   "x_f = [espèce formée]·V, donc τ = {{x_f|x_{max}}} = {{[H_{3}O^{+}]|C}}.",
   "Conclure : τ = 1 réaction totale (fort) ; τ < 1 limitée (faible)."],
  exemple:"C = 1,0×10^{−2} mol·L^{−1}, pH = 3,40 : [H_{3}O^{+}] = 4,0×10^{−4} ; τ = 0,040 = 4,0 % : acide faible.",
  piege:"Oublier le facteur 1000 entre mol·m^{−3} et mol·L^{−1} dans σ ; prendre le pH d'un acide faible égal à −log C.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 2, 3, 4, 5 · Travail 1 : Ex 3 · Entraînement 1 : Ex 1, 5"},
 {id:'ka', titre:"Déterminer K_A et pK_A", quand:"« Calculer la constante d'acidité du couple » à partir de C, du pH ou de σ.",
  etapes:["Écrire K_A = {{[A^{−}][H_{3}O^{+}]|[AH]}} (concentrations à l'équilibre).",
   "[A^{−}] = [H_{3}O^{+}] ; [AH] = C − [H_{3}O^{+}].",
   "Calculer K_A = {{[H_{3}O^{+}]^{2}|C − [H_{3}O^{+}]}} = {{C·τ^{2}|1 − τ}} puis pK_A = −log K_A.",
   "Pour une base : K_b = {{[HO^{−}]^{2}|C − [HO^{−}]}} ; K_A = {{K_e|K_b}}."],
  exemple:"Acide éthanoïque C = 1,0×10^{−2}, pH = 3,40 : K_A = {{(4,0×10^{−4})^{2}|9,6×10^{−3}}} = 1,7×10^{−5} ; pK_A = 4,8.",
  piege:"Utiliser C au lieu de C − [H_{3}O^{+}] au dénominateur ; mélanger K_b et K_A ; oublier que K_A ne dépend pas de la concentration.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 3, 4 · Travail 1 : Ex 2, 3, 7 · Travail 2 : Ex 2, 4 · Entraînement 1 : Ex 1, 5 · Entraînement 2 : Ex 4"},
 {id:'pred', titre:"Prédominance et diagramme de distribution", quand:"Un graphe de distribution est donné, ou « quelle espèce prédomine à tel pH ? ».",
  etapes:["Identifier : courbe décroissante = acide AH ; croissante = base A^{−}.",
   "pK_A = abscisse de l'intersection (50 % chacune).",
   "pH < pK_A : AH prédomine ; pH > pK_A : A^{−} prédomine.",
   "Calcul : {{[A^{−}]|[AH]}} = 10^{pH−pK_A} ; %AH = {{100|1 + 10^{pH−pK_A}}} ; [X] = pourcentage × concentration totale."],
  exemple:"pK_A = 7,5 et pH = 7,2 : {{[ClO^{−}]|[HClO]}} = 10^{−0,3} = 0,50 ; %HClO = 67 %.",
  piege:"Confondre l'ordre des courbes ; oublier que les pourcentages portent sur la concentration totale du couple.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 6 · Travail 1 : Ex 4 · Travail 2 : Ex 3, 6 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 1, 3"},
 {id:'kreac', titre:"Sens d'évolution et constante d'une réaction acide-base", quand:"On mélange deux couples : écrire la réaction, la caractériser, calculer l'état final.",
  etapes:["Placer les pK_A sur un axe : acide le plus fort + base la plus forte (règle du gamma).",
   "K = 10^{pK_A2−pK_A1} (pK_{A1} < pK_{A2}).",
   "Calculer Q_{r,i} et le comparer à K pour le sens d'évolution.",
   "Tableau d'avancement : K = Q_{r,éq} ; avec quantités initiales égales, {{x_f|c − x_f}} = √K ; pH = pK_A + log{{[A^{−}]|[AH]}} avec l'un ou l'autre couple."],
  exemple:"HF + CH_{3}COO^{−} : K = 10^{4,8−3,2} = 40 ; Q_{r,i} = 1 < K : sens direct ; x_f = 0,073 mol·L^{−1} pour c = 0,10 mol·L^{−1}.",
  piege:"Inverser K et son inverse (écrire K = 10^{pK_A1−pK_A2}) ; oublier de conclure sur le sens avant de poser le tableau.",
  ex:"Application 1 : Ex 5, 6 · Travail 1 : Ex 5 · Travail 2 : Ex 5, 7 · Entraînement 1 : Ex 2, 5 · Entraînement 2 : Ex 2, 3, 6"},
 {id:'ind', titre:"Choisir et interpréter un indicateur coloré", quand:"On donne la zone de virage d'un indicateur et un pH, ou on cherche le pK_i.",
  etapes:["pK_i ≈ milieu de la zone de virage.",
   "pH < pK_i − 1 : teinte de la forme acide ; pH > pK_i + 1 : teinte de la forme basique ; entre les deux : teinte sensible.",
   "Calcul du rapport : {{[In^{−}]|[HIn]}} = 10^{pH−pK_i}.",
   "On ajoute quelques gouttes seulement pour ne pas modifier le pH de la solution."],
  exemple:"Hélianthine (3,1 − 4,4) : pK_i ≈ 3,75 ; en pH = 2,9 : rapport 0,14, teinte rouge (acide).",
  piege:"Utiliser un indicateur dont la zone de virage ne contient pas le pH à repérer ; oublier que la zone est approximative (±1).",
  ex:"Travail 1 : Ex 6 · Entraînement 1 : Ex 4"}
];

AIDES['2bac/pc/acidobase'] = {
 'application-1': [
  ["Vrai ou faux", "Pense à K_e à 25 °C, à la définition du pH, à τ = 1 ou τ < 1 et à ce qui change quand on dilue.", "Une solution neutre à 25 °C a pH = 7 ; un acide faible réagit partiellement ; la dilution augmente τ."],
  ["pH et concentrations", "[H_{3}O^{+}] = 10^{−pH} puis [HO^{−}] = {{K_e|[H_{3}O^{+}]}}.", "Pour [H_{3}O^{+}] donné : pH = −log[H_{3}O^{+}] ; neutre pour pH = 7.", 'ph'],
  ["L'acide éthanoïque", "Tableau d'avancement : x_{max} = C·V ; [H_{3}O^{+}] = 10^{−pH}.", "τ = {{[H_{3}O^{+}]|C}} ; K_A = {{[H_{3}O^{+}]^{2}|C − [H_{3}O^{+}]}} puis pK_A = −log K_A.", 'ka'],
  ["Prédominance", "Compare le pH au pK_A de chaque couple.", "pH < pK_A : l'acide prédomine ; pH > pK_A : la base prédomine.", 'pred'],
  ["Constante d'une réaction", "K = 10^{pK_A2−pK_A1} avec pK_{A1} < pK_{A2}.", "Si K < 1 la réaction est peu avancée dans ce sens ; calcule τ avec {{x_f|c − x_f}} = √K.", 'kreac'],
  ["Écrire des équations", "Un acide cède H^{+} à l'eau ; une base capte H^{+} de l'eau.", "Pour un mélange : acide le plus fort + base la plus forte.", 'kreac']
 ],
 'application-2': [
  ["QCM", "Relis les relations pH, τ, K_A, pK_A et la règle du gamma.", "Élimine les propositions qui contredisent τ ≤ 1 ou la prédominance selon le pK_A."],
  ["Trois acides de même concentration", "À même C, plus le pH est faible, plus τ = {{10^{−pH}|C}} est grand.", "Classe-les par τ puis par pK_A (acide fort = τ = 1).", 'tau'],
  ["Conductivité de l'acide méthanoïque", "σ = (λ_1 + λ_2)[H_{3}O^{+}] avec [H_{3}O^{+}] en mol·m^{−3}.", "Passe de mol·m^{−3} à mol·L^{−1} (÷ 1000) puis calcule pH, τ et K_A.", 'tau'],
  ["L'ammoniac", "Pour une base : [HO^{−}] = 10^{pH−14}.", "τ = {{[HO^{−}]|C}} ; K_b = {{[HO^{−}]^{2}|C − [HO^{−}]}} ; K_A = {{K_e|K_b}}.", 'ka'],
  ["Dilution de l'acide éthanoïque", "Calcule τ pour chaque concentration : τ = {{10^{−pH}|C}}.", "Compare les K_A : constante ; τ augmente quand C diminue ; Q_{r,éq} = K_A.", 'tau'],
  ["Diagramme de distribution", "La courbe décroissante est l'acide ; l'intersection donne le pK_A.", "%AH = {{100|1 + 10^{pH−pK_A}}} ; multiplie par la concentration totale.", 'pred']
 ],
 'travail-1': [
  ["K_e et la température", "pK_e = −log K_e ; neutre ⟺ pH = {{pK_e|2}}.", "Compare le pH de la solution au pH neutre à la température considérée.", 'ph'],
  ["Identifier quatre acides", "À même C, calcule τ ou K_A pour chaque pH.", "Compare le pK_A trouvé aux valeurs tabulées.", 'ka'],
  ["Ammoniac et conductimétrie", "σ = (λ(HO^{−}) + λ(NH_{4}^{+}))[HO^{−}].", "Calcule pH, τ puis K_b ; K_A = {{K_e|K_b}} et pK_A.", 'tau'],
  ["Distribution de l'acide éthanoïque", "Identifie les courbes, lis le pK_A à l'intersection.", "%AH = {{100|1 + 10^{pH−pK_A}}}.", 'pred'],
  ["CH_{3}COOH + NH_{3}", "K = 10^{pK_A2−pK_A1} avec les deux pK_A.", "Réaction quasi totale si K ≥ 10^{4} ; τ avec {{x_f|c − x_f}} = √K.", 'kreac'],
  ["Indicateurs colorés", "pK_i ≈ milieu de la zone de virage.", "Compare le pH à pK_i ± 1 pour trouver la teinte.", 'ind'],
  ["Problème : le vinaigre", "Partie A : pH → [H_{3}O^{+}], τ, K_A. Partie B : dilution ×100 → recalcule τ.", "Compare les τ : l'acide faible est plus dissocié après dilution.", 'tau']
 ],
 'travail-2': [
  ["Chlorure d'hydrogène et dilution", "n = {{V_g|V_m}} puis C = {{n|V}} ; acide fort : pH = −log C.", "Dilution ×100 : pH +2 pour un acide fort ; compare avec l'acide faible (< 1 par dilution ×10).", 'tau'],
  ["Deux acides, deux concentrations", "Le pH dépend de C : ne compare pas les pH bruts.", "Calcule τ et K_A pour chaque solution ; compare les pK_A.", 'ka'],
  ["Conservateur : l'acide benzoïque", "pH = pK_A + log{{[A^{−}]|[AH]}} : droite de pente 1.", "pK_A = valeur de pH pour log r = 0 ; %AH = {{100|1 + r}}.", 'pred'],
  ["La méthylamine", "Base : [HO^{−}] = 10^{pH−14} ; tableau d'avancement.", "K_b = {{[HO^{−}]^{2}|C − [HO^{−}]}} ; K_A = {{K_e|K_b}} ; compare τ avec NH_{3}.", 'ka'],
  ["Sens d'évolution", "K = 10^{pK_A2−pK_A1} ; Q_{r,i} = 1 pour concentrations égales.", "Q_{r,i} < K : sens direct ; {{x_f|c − x_f}} = √K.", 'kreac'],
  ["Désinfection d'une piscine", "Courbes : HClO décroissante, ClO^{−} croissante ; pK_A à l'intersection.", "%HClO = {{100|1 + 10^{pH−pK_A}}} ; il reste 50 % pour pH = pK_A.", 'pred'],
  ["Problème : l'acide chloroéthanoïque", "Partie A : tableau d'avancement, τ puis K_A. Partie B : réaction avec HCOO^{−}.", "K = 10^{0,9} ; calcul de τ ; pH par l'un ou l'autre couple (même valeur).", 'kreac']
 ],
 'entrainement-1': [
  ["Acide méthanoïque", "Partie A : τ = {{10^{−pH}|C}} ; K_A = {{C·τ^{2}|1 − τ}} ; σ = (λ_1 + λ_2)[H_{3}O^{+}].", "Partie B : dilution F = {{V_f|V_i}} ; résous C·τ^{2} + K_A·τ − K_A = 0 ; Partie C : Q_r = {{K_A|10}}.", 'tau'],
  ["Acide benzoïque et méthylamine", "Règle du gamma puis K = 10^{pK_A2−pK_A1}.", "Quantités initiales égales : {{x_f|n_0 − x_f}} = √K ; pH = {{pK_{A1} + pK_{A2}|2}} car les rapports sont inverses.", 'kreac'],
  ["Diagramme de distribution", "Courbes → pK_A ; ultra-majoritaire si pH = pK_A ± 1.", "Concentrations = pourcentages × c ; pour 1 % de AH : {{[A^{−}]|[AH]}} = 99.", 'pred'],
  ["Indicateur coloré", "pK_i = milieu de la zone ; teinte selon pH et pK_i ± 1.", "Rapport {{[In^{−}]|[HIn]}} = 10^{pH−pK_i} ; très peu d'indicateur pour ne pas perturber le pH.", 'ind'],
  ["Deux bases en solution", "σ = (λ(HO^{−}) + λ(NH_{4}^{+}))[HO^{−}] puis pH, τ, K_b, K_A.", "Base plus forte : τ plus grand et pK_A plus grand ; mélange NH_{3} + CH_{3}NH_{3}^{+} : K = 10^{−1,5}, pH = moyenne des pK_A.", 'ka']
 ],
 'entrainement-2': [
  ["L'aspirine", "n = {{m|M}} ; K_A = {{h^{2}|C − h}} donne h² + K_A·h − K_A·C = 0.", "%AH = {{100|1 + 10^{pH−pK_A}}} ; seule la forme neutre AH traverse la paroi.", 'pred'],
  ["HCOOH + ClO^{−}", "K = 10^{7,5−3,8} ; tableau avec c identique : τ = {{√K|1 + √K}}.", "pH = {{pK_{A1} + pK_{A2}|2}} ; en milieu acide ClO^{−} → HClO.", 'kreac'],
  ["Identifier un acide par un graphe", "pH = pK_A + log r : pente 1, ordonnée à l'origine pK_A.", "log r = 0 donne pK_A ; r = 10 donne pH = pK_A + 1 ; K = 10^{pK_A2−pK_A1}.", 'pred'],
  ["Conductimétrie à plusieurs C", "[H_{3}O^{+}] = {{σ|λ_1 + λ_2}} (σ en S·m^{−1}, résultat en mol·m^{−3}).", "τ, K_A pour chaque C : K_A constante (Q_{r,éq} = K_A) ; τ augmente quand C diminue.", 'tau'],
  ["Vrai ou faux argumenté", "Pense à K_e(T), à τ lors de la dilution, à pH = pK_A + log r et à K < 1.", "Un contre-exemple chiffré suffit pour une affirmation fausse.", 'ph'],
  ["Benzoate de sodium", "Dissolution totale ; Na^{+} spectateur ; l'ion benzoate est une base faible.", "[HO^{−}] = 10^{pH−14} ; τ ; K_b = {{K_e|K_A}} ; compare avec le méthanoate par τ et pK_A.", 'ka']
 ]
};

SIMS['2bac/pc/acidobase'] = 'ab';

/* ===== 2ème Bac SM – Chimie – Transformations liées aux réactions acido-basiques ===== */
FLASH['2bac/sm/acidobase'] = [
 {r:"K_e et neutralité à une température quelconque ?", v:"K_e = [H_{3}O^{+}][HO^{−}] dépend de T (pK_e = 14,0 à 25 °C ; 13,26 à 50 °C) ; neutre ⟺ pH = {{pK_e|2}}."},
 {r:"pH d'une base forte de concentration C à la température T ?", v:"[HO^{−}] = C ⟹ pH = pK_e + log C (ex. C = 10^{−2} à 50 °C : pH = 11,26)."},
 {r:"Démontrer la relation entre K_A, C et τ ?", v:"[A^{−}] = [H_{3}O^{+}] = Cτ ; [AH] = C(1 − τ) ⟹ K_A = {{Cτ^{2}|1 − τ}} soit Cτ^{2} + K_Aτ − K_A = 0."},
 {r:"Relation entre τ et pH pour un acide faible seul ?", v:"τ = {{[A^{−}]|C}} = {{1|1 + 10^{pK_A−pH}}} : τ = 50 % pour pH = pK_A."},
 {r:"Linéarisation pour obtenir K_A à partir de τ ?", v:"{{τ^{2}|1 − τ}} = K_A·{{1|C}} : droite passant par l'origine, de pente K_A."},
 {r:"Linéarisation avec [H_{3}O^{+}] ?", v:"[H_{3}O^{+}]^{2} = K_A(C − [H_{3}O^{+}]) : [H_{3}O^{+}]^{2} en fonction de C − [H_{3}O^{+}] est une droite de pente K_A."},
 {r:"Linéarisation conductimétrique ?", v:"[H_{3}O^{+}] = {{σ|Λ}} ⟹ {{C|σ}} = {{1|Λ}} + {{σ|Λ^{2}K_A}} : ordonnée à l'origine {{1|Λ}}, pente {{1|Λ^{2}K_A}}."},
 {r:"Droite log([A^{−}]/[AH]) = f(pH) ?", v:"log{{[A^{−}]|[AH]}} = pH − pK_A : pente 1, coupe l'axe des pH en pK_A."},
 {r:"Relation K_A·K_b pour un couple ?", v:"K_b = {{[BH^{+}][HO^{−}]|[B]}} ; K_A·K_b = K_e ; pK_A + pK_b = pK_e."},
 {r:"τ d'une base B de concentration C ?", v:"τ = {{[HO^{−}]|C}} = {{10^{pH−pK_e}|C}}."},
 {r:"Mélange équimolaire A_{1}H + A_2^{−} : τ et pH ?", v:"K = {{τ^{2}|(1 − τ)^{2}}} ⟹ τ = {{√K|1 + √K}} ; pH = {{pK_A1 + pK_A2|2}}."},
 {r:"Mélange de concentrations c_1 ≠ c_2 ?", v:"K = {{x^{2}|(c_1 − x)(c_2 − x)}} ⟹ (K − 1)x^{2} − K(c_1 + c_2)x + Kc_{1}c_{2} = 0 ; garder 0 < x < min(c_1, c_2)."},
 {r:"Et si les produits sont présents au départ ?", v:"Calculer Q_{r,i} : si Q_{r,i} > K, évolution dans le sens inverse (avancement y dans ce sens)."},
 {r:"Qu'est-ce que la réaction prépondérante ?", v:"Un acide face à plusieurs bases réagit d'abord avec la base la plus forte (constante K la plus grande)."},
 {r:"Acide faible en présence d'un acide fort ?", v:"[H_{3}O^{+}] est imposé par l'acide fort ⟹ τ ≈ {{K_A|[H_{3}O^{+}]}} très faible : la dissociation recule."},
 {r:"Constante de AH + HO^{−} ⇌ A^{−} + H_{2}O ?", v:"K = {{K_A|K_e}} (ex. CH_{3}COOH : 10^{9,2}) : réaction totale."},
 {r:"Constante de H_{3}O^{+} + HO^{−} ⇌ 2H_{2}O ?", v:"K = {{1|K_e}} = 10^{14} à 25 °C : réaction totale."},
 {r:"Effet d'une dilution ×10 sur le pH d'un acide faible ?", v:"τ augmente : le pH augmente de moins d'une unité (exactement une unité pour un acide fort)."},
 {r:"Même pH pour un acide fort et un acide faible : comparer C ?", v:"L'acide faible doit être bien plus concentré : C_{faible} = [H_{3}O^{+}] + {{[H_{3}O^{+}]^{2}|K_A}}."},
 {r:"Zone de virage et choix d'un indicateur ?", v:"Zone pK_i ± 1 ; l'indicateur montre de quel côté de pK_i se trouve le pH de la solution."}
];

ESSENTIEL['2bac/sm/acidobase'] = [
 "K_e dépend de T : neutre ⟺ pH = {{pK_e|2}} ; base forte : pH = pK_e + log C.",
 "Acide faible seul : K_A = {{Cτ^{2}|1 − τ}} ⟺ Cτ^{2} + K_Aτ − K_A = 0 ; τ = {{1|1 + 10^{pK_A−pH}}}.",
 "Linéarisations : {{τ^{2}|1 − τ}} = {{K_A|C}} ; [H_{3}O^{+}]^{2} = K_A(C − [H_{3}O^{+}]) ; log{{[A^{−}]|[AH]}} = pH − pK_A.",
 "K_A·K_b = K_e ; K(AH + HO^{−}) = {{K_A|K_e}} ; K(A_{1}H + A_2^{−}) = 10^{pK_A2−pK_A1}.",
 "Mélanges : (K − 1)x^{2} − K(c_1 + c_2)x + Kc_{1}c_{2} = 0 ; Q_{r,i} > K ⟹ sens inverse ; réaction prépondérante avec la base la plus forte.",
 "Conductimétrie : [H_{3}O^{+}] = {{σ|λ(H_{3}O^{+}) + λ(A^{−})}} (mol·m^{−3}) ; indicateur : zone pK_i ± 1."
];

METHODES['2bac/sm/acidobase'] = [
 {id:'tau', titre:"Résoudre un acide (ou une base) faible seul", quand:"On donne C et K_A (ou pK_A) et on demande τ et le pH sans mesure, ou l'inverse.",
  etapes:["Tableau d'avancement : [A^{−}] = [H_{3}O^{+}] = Cτ ; [AH] = C(1 − τ).",
   "Écrire K_A = {{Cτ^{2}|1 − τ}} puis Cτ^{2} + K_Aτ − K_A = 0.",
   "Garder la racine positive : τ = {{−K_A + √(K_A^{2} + 4CK_A)|2C}}.",
   "Base : τ = {{[HO^{−}]|C}} et K_b = {{K_e|K_A}} jouent les mêmes rôles."],
  exemple:"Éthanoïque C = 5,0×10^{−3}, K_A = 1,6×10^{−5} : τ = 5,5 % ; [H_{3}O^{+}] = 2,7×10^{−4} ; pH = 3,56.",
  piege:"Utiliser l'approximation τ ≪ 1 sans la vérifier ; garder la racine négative ; oublier K_b = {{K_e|K_A}} pour une base.",
  ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 2, 4 · Travail 1 : Ex 6, 7 · Entraînement 1 : Ex 1, 4"},
 {id:'lin', titre:"Exploiter une linéarisation", quand:"Un graphe non usuel est donné : {{τ^{2}|1 − τ}} = f({{1|C}}), [H_{3}O^{+}]^{2} = f(C − [H_{3}O^{+}]), {{C|σ}} = f(σ), log{{[A^{−}]|[AH]}} = f(pH).",
  etapes:["Partir de K_A = {{[A^{−}][H_{3}O^{+}]|[AH]}} et réécrire la relation sous la forme y = a·x + b avec les grandeurs des axes.",
   "Identifier littéralement a et b en fonction de K_A (et de Λ en conductimétrie).",
   "Lire la pente (deux points éloignés de la droite) et l'ordonnée à l'origine, avec les unités et les puissances de 10 des axes.",
   "En déduire K_A, pK_A, puis exploiter (τ pour une autre C, pH…)."],
  exemple:"{{τ^{2}|1 − τ}} = f({{1|C}}) : pente {{25,2×10^{−3}|2000}} = 1,26×10^{−5} ⟹ pK_A = 4,9 (acide propanoïque).",
  piege:"Oublier le facteur ×10^{−3} écrit sur un axe ; prendre un point mesuré au lieu de la droite ; mal identifier la pente avec {{1|Λ^{2}K_A}}.",
  ex:"Travail 1 : Ex 2, 3 · Travail 2 : Ex 1, 3 · Entraînement 1 : Ex 1, 3 · Entraînement 2 : Ex 3"},
 {id:'ph', titre:"pK_e, température et solutions fortes", quand:"La température n'est pas 25 °C, ou la solution contient un acide fort ou une base forte.",
  etapes:["Lire ou calculer pK_e à la température donnée (courbe pK_e = f(θ)).",
   "Neutre : pH = {{pK_e|2}} ; acide fort : pH = −log C ; base forte : pH = pK_e + log C.",
   "Acide faible avec un acide fort : [H_{3}O^{+}] ≈ C_{fort} et τ ≈ {{K_A|[H_{3}O^{+}]}}.",
   "Mélange acide fort + base forte : réaction totale (K = {{1|K_e}}), faire le bilan de l'excès."],
  exemple:"Soude 1,0×10^{−2} mol·L^{−1} à 50 °C (pK_e = 13,26) : pH = 13,26 − 2 = 11,26.",
  piege:"Écrire pH = 14 + log C à toute température ; conclure « acide » pour pH < 7 à 37 °C ou 50 °C.",
  ex:"Travail 1 : Ex 1 · Travail 2 : Ex 2 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 6"},
 {id:'mel', titre:"Mélange : sens d'évolution et état final", quand:"On mélange un acide et une base de deux couples différents (éventuellement avec des produits au départ).",
  etapes:["Écrire l'équation et K = 10^{pK_A2−pK_A1} = {{K_{A1}|K_{A2}}}.",
   "Calculer Q_{r,i} : Q_{r,i} < K sens direct ; Q_{r,i} > K sens inverse.",
   "Tableau d'avancement puis K = {{(a + x)(b + x)|(c_1 − x)(c_2 − x)}} : résoudre l'équation du second degré, garder la racine physique.",
   "pH = pK_A + log{{[A^{−}]|[AH]}} avec l'un ou l'autre couple (même résultat)."],
  exemple:"c_1 = c_2 : τ = {{√K|1 + √K}} et pH = {{pK_A1 + pK_A2|2}} ; HNO_{2} + NH_{3} : pH = 6,25.",
  piege:"Oublier les produits présents au départ dans Q_{r,i} ; garder une racine x > min(c_1, c_2) ; inverser K et {{1|K}}.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 5, 6 · Travail 1 : Ex 4, 5 · Travail 2 : Ex 5, 6 · Entraînement 1 : Ex 2"},
 {id:'prep', titre:"Réaction prépondérante", quand:"Plusieurs acides ou plusieurs bases sont en présence.",
  etapes:["Placer tous les couples sur une échelle de pK_A.",
   "Calculer la constante de chaque réaction possible : la plus grande est prépondérante (acide le plus fort + base la plus forte).",
   "Si K est très grand : réaction totale, faire le bilan ; puis vérifier que les autres espèces ne réagissent pas (prédominance au pH obtenu).",
   "Calculer le pH avec le couple qui contient les deux formes en quantités notables."],
  exemple:"HNO_{2} face à NH_{3} et CH_{3}COO^{−} : K = 10^{5,9} ≫ 10^{1,5} ⟹ réaction avec NH_{3} ; pH = 9,2.",
  piege:"Faire réagir toutes les bases en même temps ; oublier de vérifier la prédominance au pH final.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 5 · Travail 2 : Ex 6 · Entraînement 2 : Ex 2"},
 {id:'pred', titre:"Distribution, prédominance et indicateurs", quand:"Un diagramme de distribution ou une zone de virage est donné.",
  etapes:["Courbe décroissante : forme acide ; croissante : forme basique ; intersection : pK_A.",
   "%A^{−} = {{100|1 + 10^{pK_A−pH}}} ; {{[A^{−}]|[AH]}} = 10^{pH−pK_A}.",
   "Plusieurs couples : repérer chaque intersection, lire les pourcentages à un pH donné.",
   "Indicateur : zone de virage pK_i ± 1 ; la teinte donne un encadrement du pH."],
  exemple:"Acide ascorbique (pK_A = 4,1) : 99,7 % de forme acide dans l'estomac (pH 1,6) ; 0,05 % dans le sang (pH 7,4).",
  piege:"Confondre les courbes de la forme acide et de la forme basique ; lire pK_A ailleurs qu'à 50 %.",
  ex:"Application 1 : Ex 5, 6 · Travail 1 : Ex 4, 6 · Travail 2 : Ex 4, 7 · Entraînement 2 : Ex 1, 4"}
];

AIDES['2bac/sm/acidobase'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Pour chaque affirmation, cherche une relation du cours qui la confirme ou un contre-exemple chiffré.", "Pense à pK_e(T), à τ < 1 pour un acide faible et à l'effet de la dilution sur τ."],
  ["Acide nitreux", "τ = {{[H_{3}O^{+}]|C}} avec [H_{3}O^{+}] = 10^{−pH}.", "Exprime K_A en fonction de C et τ : K_A = {{Cτ^{2}|1 − τ}}, puis pK_A.", 'tau'],
  ["Éthylamine", "Base : [HO^{−}] = 10^{pH−14} et τ = {{[HO^{−}]|C}}.", "K de la réaction avec l'eau = K_b = {{K_e|K_A}}.", 'tau'],
  ["Mélange HNO_{2} + CH_{3}COO^{−}", "Calcule K = 10^{pK_A2−pK_A1} et Q_{r,i} avec les produits présents au départ.", "Q_{r,i} < K : sens direct ; tableau d'avancement puis résolution du second degré.", 'mel'],
  ["Pourcentage de la base", "Démontre %A^{−} = {{100|1 + 10^{pK_A−pH}}} à partir de K_A.", "Pour 80 % : 10^{pK_A−pH} = 0,25 ⟹ pH = pK_A + log 4.", 'pred'],
  ["Solution de NH_{4}Cl et indicateurs", "NH_{4}^{+} est un acide faible : résous Cτ^{2} + K_Aτ − K_A = 0.", "Compare le pH obtenu aux zones de virage pK_i ± 1.", 'pred']
 ],
 'application-2': [
  ["QCM justifié", "Écris la relation utilisée pour chaque proposition avant de choisir.", "Méfie-toi des propositions vraies seulement à 25 °C ou seulement pour un acide fort."],
  ["Conductimétrie de HNO_{2}", "[H_{3}O^{+}] = {{σ|λ(H_{3}O^{+}) + λ(NO_{2}^{−})}} en mol·m^{−3}.", "Convertis en mol·L^{−1} (÷1000) puis pH, τ et K_A.", 'tau'],
  ["Dilution et quotient", "Après dilution par F, chaque concentration est divisée par F : Q_r = {{K_A|F}}.", "Q_r < K_A : évolution dans le sens direct, τ augmente ; recalcule τ avec l'équation du second degré.", 'tau'],
  ["Ammoniac", "[HO^{−}] = 10^{pH−14} ; K_b = {{[HO^{−}]^{2}|C − [HO^{−}]}}.", "Vérifie K_A·K_b = K_e ; pour NH_{4}Cl utilise K_A.", 'tau'],
  ["HNO_{2} + éthylamine", "K = 10^{10,8−3,3} : réaction totale, fais le bilan de l'excès.", "Le pH est fixé par le couple de l'éthylamine (base en excès et son acide conjugué).", 'prep'],
  ["Masse d'éthanoate pour un pH", "pH = pK_A + log{{[A^{−}]|[AH]}} ⟹ rapport voulu.", "Rapport ⟹ n(A^{−}) puis m = n·M.", 'mel']
 ],
 'travail-1': [
  ["pK_e et température", "Lis pK_e à 37 °C sur la courbe.", "Neutre ⟺ pH = {{pK_e|2}} : compare 7,40 à cette valeur.", 'ph'],
  ["Linéarisation (acide propanoïque)", "Démontre {{τ^{2}|1 − τ}} = K_A·{{1|C}}.", "Pente = K_A (attention au ×10^{−3} de l'axe) ; pour C' résous Cτ^{2} + K_Aτ − K_A = 0.", 'lin'],
  ["σ en fonction de C", "La droite « réaction totale » donne σ si τ = 1 : τ = {{σ_{mes}|σ_{totale}}}.", "Avec τ et C : K_A = {{Cτ^{2}|1 − τ}}.", 'lin'],
  ["Deux couples et distribution", "Identifie les courbes (a)–(d) et lis les deux pK_A.", "Mélange équimolaire : pH = {{pK_A1 + pK_A2|2}}.", 'pred'],
  ["Acide éthanoïque + ammoniac", "K = 10^{9,2−4,8} : réaction quasi totale, NH_{3} limitant.", "pH par le couple CH_{3}COOH/CH_{3}COO^{−} ; [NH_{3}] résiduel par le couple NH_{4}^{+}/NH_{3}.", 'prep'],
  ["Éthylamine (distribution)", "Lis pK_A sur le diagramme.", "Base : [HO^{−}] = 10^{pH−14}, τ = {{[HO^{−}]|C}} ; contrôle avec la lecture du graphe.", 'tau'],
  ["Vitamine C (type contrôle)", "C à partir de la masse ; K_A à partir du pH.", "Réaction avec HCO_{3}^{−} : K = 10^{6,4−4,1} ; résous pour τ puis pH.", 'mel']
 ],
 'travail-2': [
  ["Droites log([A^{−}]/[AH])", "Chaque droite coupe l'axe des pH en pK_A.", "K de la réaction entre les deux couples = 10^{pK_A2−pK_A1}.", 'lin'],
  ["Acide fort + acide faible", "[H_{3}O^{+}] est fixé par HCl.", "τ ≈ {{K_A|[H_{3}O^{+}]}} pour l'acide éthanoïque.", 'ph'],
  ["τ en fonction de C", "Lis τ sur la courbe aux concentrations demandées.", "Pour τ imposé : C = {{K_A(1 − τ)|τ^{2}}}.", 'lin'],
  ["Vert de bromocrésol", "Zone de virage pK_i ± 1.", "{{[In^{−}]|[HIn]}} = 10^{pH−pK_i} pour la teinte observée.", 'pred'],
  ["Mélange c_1 ≠ c_2", "Écris K = {{x^{2}|(c_1 − x)(c_2 − x)}}.", "(K − 1)x^{2} − K(c_1 + c_2)x + Kc_{1}c_{2} = 0 ; garde 0 < x < min(c_1, c_2).", 'mel'],
  ["Conductivité d'un mélange", "Réaction quasi totale : bilan des ions présents.", "σ = Σ λ_i[X_i] avec les concentrations en mol·m^{−3}.", 'prep'],
  ["Ammoniaque ménagère", "Remonte de la solution diluée à la solution commerciale par le facteur de dilution.", "Pourcentage massique = {{C_{0}·M|ρ}} ; indicateur : compare pH et zone de virage.", 'pred']
 ],
 'entrainement-1': [
  ["Acide ascorbique (linéarisation)", "[H_{3}O^{+}]^{2} = K_A(C − [H_{3}O^{+}]) : pente K_A.", "Après dilution ×10 : nouvelle C, résous Cτ^{2} + K_Aτ − K_A = 0.", 'lin'],
  ["Évolution inverse", "Q_{r,i} > K : avancement y dans le sens inverse.", "K = {{(a − y)(b − y)|(c_1 + y)(c_2 + y)}} : second degré.", 'mel'],
  ["pH = f(log C)", "Pente −1 : acide fort ; pente −{{1|2}} environ : acide faible.", "τ = {{10^{−pH}|C}} pour chaque point.", 'lin'],
  ["Conservateur E280", "C à partir du pH et de K_A : C = [H_{3}O^{+}] + {{[H_{3}O^{+}]^{2}|K_A}}.", "m = C·V·M ; τ = {{[H_{3}O^{+}]|C}}.", 'tau'],
  ["Démonstrations", "Pars toujours de K_A et du tableau d'avancement.", "Mélange équimolaire : K = {{τ^{2}|(1 − τ)^{2}}}.", 'mel'],
  ["Soude à deux températures", "pH = pK_e + log C.", "H_{3}O^{+} + HO^{−} : K = {{1|K_e}} totale ; bilan de l'excès.", 'ph']
 ],
 'entrainement-2': [
  ["Acide ascorbique dans l'organisme", "%AH = {{100|1 + 10^{pH−pK_A}}}.", "Ascorbate de sodium : base faible, K_b = {{K_e|K_A}}.", 'pred'],
  ["Réaction prépondérante", "Compare les constantes avec NH_{3} et avec CH_{3}COO^{−}.", "Bilan de la réaction totale, puis pH par le couple NH_{4}^{+}/NH_{3}.", 'prep'],
  ["Tableau conductimétrique", "Calcule {{C|σ}} et trace en fonction de σ.", "Ordonnée à l'origine {{1|Λ}}, pente {{1|Λ^{2}K_A}}.", 'lin'],
  ["Acide lactique du lait", "τ = {{1|1 + 10^{pK_A−pH}}}.", "Avec HCO_{3}^{−} : K = 10^{6,4−3,9} puis second degré.", 'mel'],
  ["Vrai-faux expert", "Justifie chaque item par un calcul court.", "Pense aux cas limites : dilution, température, acide fort présent."],
  ["Même pH, deux acides", "Acide fort : C_A = [H_{3}O^{+}] ; faible : C_B = [H_{3}O^{+}] + {{[H_{3}O^{+}]^{2}|K_A}}.", "Après dilution ×10, recalcule chaque pH ; quantité de HO^{−} = quantité totale d'acide.", 'ph']
 ]
};
SIMS['2bac/sm/acidobase'] = 'ab';

/* ===== 2ème Bac SM – Physique – Dipôle RC ===== */
FLASH['2bac/sm/rc'] = [
 {r:"Relations de base du condensateur (convention récepteur) ?", v:"i = {{dq|dt}} ; q = C·u_C ; donc i = C·{{du_C|dt}}. u_C et q sont continues."},
 {r:"Démontrer C_éq pour deux condensateurs en série ?", v:"Même charge q : u = {{q|C_1}} + {{q|C_2}} ⟹ {{1|C_éq}} = {{1|C_1}} + {{1|C_2}} ; et {{u_1|u_2}} = {{C_2|C_1}}."},
 {r:"Charge : équation en u_C et solution ?", v:"RC·{{du_C|dt}} + u_C = E ; u_C = E(1 − e^{−t/τ}) avec τ = RC."},
 {r:"Charge : équation en q et solution ?", v:"R·{{dq|dt}} + {{q|C}} = E ; q = CE(1 − e^{−t/τ})."},
 {r:"Charge : équation en i et solution ?", v:"RC·{{di|dt}} + i = 0 (on dérive l'équation en u_C) ; i = {{E|R}}·e^{−t/τ}."},
 {r:"Charge : équation en u_R et solution ?", v:"RC·{{du_R|dt}} + u_R = 0 ; u_R(0^{+}) = E ; u_R = E·e^{−t/τ}."},
 {r:"Décharge : les quatre équations ?", v:"Toutes de la forme RC·{{dy|dt}} + y = 0 : u_C = E·e^{−t/τ} ; q = CE·e^{−t/τ} ; i = −{{E|R}}·e^{−t/τ} ; u_R = −E·e^{−t/τ}."},
 {r:"Condensateur initialement chargé sous U_0, échelon E ?", v:"u_C = E + (U_0 − E)·e^{−t/τ} ; i(0^{+}) = {{E − U_0|R}} (négatif si U_0 > E)."},
 {r:"Linéarisation de la charge ?", v:"ln(E − u_C) = ln E − {{t|τ}} : droite de pente −{{1|τ}}, ordonnée à l'origine ln E."},
 {r:"Linéarisation de la décharge ?", v:"ln u_C = ln E − {{t|τ}} ; de même ln|i| = ln{{E|R}} − {{t|τ}}."},
 {r:"Droite {{du_C|dt}} = f(u_C) en charge et en décharge ?", v:"Charge : {{du_C|dt}} = {{E − u_C|τ}} (coupe l'axe en u_C = E). Décharge : {{du_C|dt}} = −{{u_C|τ}} (passe par l'origine)."},
 {r:"Droite u_C = f(i) pendant la charge ?", v:"u_C = E − R·i : pente −R, ordonnée à l'origine E."},
 {r:"Propriété de la tangente en un point quelconque (charge) ?", v:"La tangente en t_1 coupe l'asymptote u_C = E en t_1 + τ."},
 {r:"Durée de montée de 10 % à 90 % de E ?", v:"Δt = τ·ln9 ≈ 2,2τ."},
 {r:"Conducteur ohmique R' en parallèle sur C (charge par R) ?", v:"RC·{{du_C|dt}} + (1 + {{R|R'}})u_C = E ; U_∞ = {{R'E|R + R'}} ; τ' = {{RR'C|R + R'}}."},
 {r:"Charge par R_1, décharge par R_1 + R_2 ?", v:"τ_1 = R_{1}C ; τ_2 = (R_1 + R_2)C ; {{τ_2|τ_1}} = 1 + {{R_2|R_1}}."},
 {r:"Transfert de charge C_1 (U_0) → C_2 à travers R ?", v:"U_f = {{C_{1}U_0|C_1 + C_2}} ; τ = R·{{C_{1}C_2|C_1 + C_2}} ; fraction d'énergie perdue {{C_2|C_1 + C_2}}."},
 {r:"Bilan énergétique d'une charge complète ?", v:"W_g = E·Q_m = CE^{2} ; stockée ½CE^{2} ; dissipée ½CE^{2} : rendement 50 %, quelle que soit R."},
 {r:"Énergie pendant la décharge ?", v:"E_e = ½CE^{2}·e^{−2t/τ} : divisée par 2 à t = {{τ·ln2|2}}."},
 {r:"Mesurer C avec un générateur de courant ?", v:"u_C = {{I_0|C}}·t : pente k ⟹ C = {{I_0|k}}."}
];

ESSENTIEL['2bac/sm/rc'] = [
 "i = {{dq|dt}} ; q = C·u_C ; u_C et q continues ; i et u_R peuvent sauter.",
 "Charge : u_C et q vérifient RC·{{dy|dt}} + y = y_∞ ; i et u_R vérifient RC·{{dy|dt}} + y = 0.",
 "Décharge : les quatre équations sont RC·{{dy|dt}} + y = 0 ; i et u_R négatives.",
 "Cas général : u_C = E + (U_0 − E)·e^{−t/τ} ; τ = R_éq·C_éq.",
 "Droites : ln(E − u_C), ln u_C, ln|i| (pente −{{1|τ}}) ; {{du_C|dt}} = f(u_C) ; u_C = E − R·i.",
 "R' parallèle : U_∞ = {{R'E|R + R'}}, τ' = {{RR'C|R + R'}} ; charge : W_g = CE^{2}, rendement 50 %."
];

METHODES['2bac/sm/rc'] = [
 {id:'eqdiff', titre:"Établir une équation différentielle (u_C, q, i ou u_R)", quand:"« Établir l'équation vérifiée par … » en charge, en décharge ou dans un montage à deux branches.",
  etapes:["Schéma en convention récepteur : orienter i, flécher u_R et u_C.",
   "Loi des mailles (u_R + u_C = E ou 0) ; loi des nœuds s'il y a une branche en parallèle.",
   "Choisir la grandeur et exprimer les autres : u_R = R·i, i = {{dq|dt}} = C·{{du_C|dt}}, u_C = {{q|C}}.",
   "Pour i ou u_R : dériver l'équation en u_C, ou utiliser u_C = E − u_R.",
   "Mettre sous la forme τ·{{dy|dt}} + y = y_∞ pour lire τ et y_∞."],
  exemple:"Charge, grandeur u_R : u_C = E − u_R ⟹ u_R = RC·{{du_C|dt}} = −RC·{{du_R|dt}} ⟹ RC·{{du_R|dt}} + u_R = 0.",
  piege:"Oublier que u_R(0^{+}) = E en charge (et −E en décharge) ; oublier la loi des nœuds avec R' en parallèle.",
  ex:"Application 1 : Ex 4, 6 · Application 2 : Ex 2 · Travail 1 : Ex 2, 4, 9, 11 · Entraînement 1 : Ex 2, 3, 7"},
 {id:'init', titre:"Résoudre avec la condition initiale", quand:"La solution est à déterminer, ou le condensateur n'est pas déchargé au départ.",
  etapes:["Proposer y = A·e^{−t/τ} + B et remplacer dans l'équation.",
   "Identifier : τ = RC (ou τ') et B = y_∞.",
   "Condition initiale par continuité de u_C (ou q) : A = y(0^{+}) − y_∞.",
   "Écrire y(t) = y_∞ + (y(0^{+}) − y_∞)·e^{−t/τ} ; vérifier le signe de i(0^{+})."],
  exemple:"U_0 = 3 V, E = 12 V, τ = 0,10 s : u_C = 12 − 9·e^{−10t} ; u_C = 9 V à t = 0,10·ln3 ≈ 0,11 s.",
  piege:"Prendre u_C(0) = 0 alors que le condensateur est déjà chargé ; confondre la date t et t' après un basculement.",
  ex:"Application 2 : Ex 6 · Travail 1 : Ex 10 · Travail 2 : Ex 1, 2 · Entraînement 2 : Ex 3"},
 {id:'lin', titre:"Exploiter une courbe linéarisée", quand:"Le graphe donné est une droite : ln(E − u_C), ln u_C, ln|i|, {{du_C|dt}} = f(u_C), {{di|dt}} = f(i), {{dq|dt}} = f(q), u_C = f(i), τ = f(R).",
  etapes:["Partir de la solution (ou de l'équation) et l'écrire sous la forme Y = a·X + b avec les grandeurs des axes.",
   "Identifier a et b littéralement (souvent a = −{{1|τ}}).",
   "Lire la pente avec deux points éloignés de la droite, en unités SI (ms → s, mA → A).",
   "En déduire τ, E, R ou C, puis vérifier une valeur."],
  exemple:"ln(E − u_C) : ordonnée 2,08 ⟹ E = 8,0 V ; pente −200 s^{−1} ⟹ τ = 5,0 ms.",
  piege:"Lire la pente en ms^{−1} sans convertir ; oublier que {{du_C|dt}} = f(u_C) coupe l'axe en E pendant la charge.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 3, 4 · Travail 1 : Ex 3, 4, 5, 6, 7 · Travail 2 : Ex 5, 8 · Entraînement 1 : Ex 1, 4 · Entraînement 2 : Ex 2, 5, 7"},
 {id:'tau', titre:"Déterminer τ sur une courbe", quand:"Une courbe u_C(t), i(t), u_R(t), q(t) ou un oscillogramme est donné.",
  etapes:["63 % de la valeur finale (charge) ou 37 % de la valeur initiale (décharge, i, u_R).",
   "Tangente à l'origine (ou en un point t_1 : elle coupe l'asymptote en t_1 + τ).",
   "Intersection de u_C et u_R en charge : t = τ·ln2.",
   "Deux mesures en décharge : τ = {{t_2 − t_1|ln(u_1/u_2)}}."],
  exemple:"Oscillogramme : u_C = u_R à 0,69 ms ⟹ τ = {{0,69|ln2}} = 1,0 ms.",
  piege:"Prendre 63 % de E quand la courbe part de U_0 ≠ 0 : il faut 63 % de l'écart E − U_0.",
  ex:"Application 2 : Ex 2 · Travail 1 : Ex 2, 8 · Travail 2 : Ex 1, 3, 7 · Entraînement 1 : Ex 5, 6, 7 · Entraînement 2 : Ex 1, 3, 4, 9"},
 {id:'montage', titre:"Montages à deux condensateurs ou deux résistances", quand:"Le dipôle contient C_1 et C_2, R_1 et R_2, ou R' en parallèle sur C.",
  etapes:["Remplacer les associations : C_éq (série : même q ; parallèle : même u), R_éq.",
   "τ = R_éq·C_éq ; en série, u_1 et u_2 dans le rapport {{C_2|C_1}}.",
   "Charge par R_1 et décharge par R_1 + R_2 : deux constantes de temps.",
   "R' en parallèle : U_∞ = {{R'E|R + R'}} et τ' = {{RR'C|R + R'}} ; transfert C_1 → C_2 : conservation de la charge."],
  exemple:"C_1 = 3 µF, C_2 = 6 µF en série, R = 5 kΩ, E = 9 V : τ = 10 ms ; u_1 = 6 V ; u_2 = 3 V.",
  piege:"Additionner les capacités en série ; croire que u_C tend vers E avec R' en parallèle.",
  ex:"Application 1 : Ex 2 · Application 2 : Ex 5, 7 · Travail 1 : Ex 1, 6, 11 · Travail 2 : Ex 3, 7, 10 · Entraînement 1 : Ex 2, 3, 8 · Entraînement 2 : Ex 4, 6"},
 {id:'energie', titre:"Énergie et bilan énergétique", quand:"Énergie stockée, dissipée, fournie ; rendement ; durée de fonctionnement.",
  etapes:["E_e = ½·C·u_C^{2} = {{q^{2}|2C}}.",
   "Charge sous E : W_g = E·q ; charge complète : W_g = CE^{2}, E_e = ½CE^{2}, E_J = ½CE^{2}.",
   "Décharge : E_e(t) = E_{e0}·e^{−2t/τ} ; énergie dissipée = diminution de E_e.",
   "Transfert de charge : comparer l'énergie avant et après (conservation de q, pas de l'énergie)."],
  exemple:"C = 100 µF, E = 12 V : W_g = 14,4 mJ ; stockée 7,2 mJ ; dissipée 7,2 mJ.",
  piege:"Croire que l'énergie dissipée dépend de R ; écrire E_e = ½·C·u_C (sans le carré).",
  ex:"Application 1 : Ex 3, 7 · Travail 1 : Ex 5, 8 · Travail 2 : Ex 2, 9 · Entraînement 1 : Ex 1, 3, 5 · Entraînement 2 : Ex 1, 9"}
];

AIDES['2bac/sm/rc'] = {
 'application-1': [
  ["Vrai ou faux", "Pense à la continuité de u_C, au signe de i en décharge et à τ = R·C_éq.", "Énergie dissipée en charge : CE^{2} − ½CE^{2}."],
  ["Trois condensateurs", "Remplace d'abord C_1 et C_2 (parallèle) par C_12.", "En série, C_12 et C_3 portent la même charge : q = C_éq·U.", 'montage'],
  ["Générateur de courant", "q = I_0·t et q = C·u_C.", "Durée maximale : t = {{C·U_max|I_0}}.", 'energie'],
  ["Équation en q", "u_R = R·{{dq|dt}} et u_C = {{q|C}}.", "Remplace q = A + B·e^{−t/α} et identifie ; q(0) = 0 donne B.", 'init'],
  ["Exploiter ln(E − u_C)", "E − u_C = E·e^{−t/τ} puis prends le logarithme.", "Ordonnée à l'origine : ln E ; pente : −{{1|τ}} (en s^{−1}).", 'lin'],
  ["Décharge : u_R", "u_C = −u_R pendant la décharge.", "u_R(0^{+}) = −E car u_C(0^{+}) = E.", 'eqdiff'],
  ["Bilan énergétique", "W_g = E·Q_m avec Q_m = CE.", "E_e(τ) = ½C(0,63E)^{2}.", 'energie']
 ],
 'application-2': [
  ["QCM", "Pour chaque proposition, écris la relation utilisée.", "Énergie en décharge : e^{−2t/τ}, pas e^{−t/τ}."],
  ["Décharge suivie par i", "Dérive l'équation en u_C puis multiplie par C.", "|i(0^{+})| = {{E|R}} ; tangente à l'origine → τ.", 'tau'],
  ["Droite {{du_C|dt}} = f(u_C)", "Isole {{du_C|dt}} dans l'équation de charge.", "Intersection avec l'axe : u_C = E ; ordonnée à l'origine : {{E|τ}}.", 'lin'],
  ["Droite u_C = f(i)", "Loi d'additivité : u_C = E − R·i.", "Pour trouver la date : i = I_0·e^{−t/τ}.", 'lin'],
  ["Deux résistances", "Charge par R_1 ; décharge par R_1 + R_2.", "Juste après le basculement : u_C = E et i = −{{E|R_1 + R_2}}.", 'montage'],
  ["Condensateur déjà chargé", "Remplace la solution proposée dans RC·{{du_C|dt}} + u_C = E.", "i(0^{+}) = {{E − U_0|R}}.", 'init'],
  ["Deux condensateurs en série", "C_éq = {{C_{1}C_2|C_1 + C_2}} ; même charge finale.", "u_1 = {{q|C_1}} ; u_1(t) a la même forme que u_C(t).", 'montage']
 ],
 'travail-1': [
  ["Deux droites, deux associations", "La pente vaut {{I_0|C_éq}} : grande capacité → petite pente.", "C_1 + C_2 et C_1·C_2 sont connus : résous x^{2} − Sx + P = 0.", 'montage'],
  ["Oscillogramme u_C et u_R", "u_C est continue ; u_R saute à E.", "u_C = u_R ⟹ e^{−t/τ} = ½ ⟹ t = τ·ln2.", 'tau'],
  ["Exploitation logarithmique", "ln(E − u_C) = ln E − {{t|τ}}.", "90 % : 1 − e^{−t/τ} = 0,9 ⟹ t = τ·ln10.", 'lin'],
  ["Droite {{di|dt}} = f(i)", "Dérive l'équation de charge et utilise i = C·{{du_C|dt}}.", "Pente −{{1|τ}} ; i_max = {{E|R}}.", 'lin'],
  ["Décharge : ln u_C", "ln u_C = ln E − {{t|τ}}.", "E_e(τ) = E_{e0}·e^{−2}.", 'lin'],
  ["τ = f(R)", "La pente de τ = f(R) est C.", "Série : R_1 + R_2 ; parallèle : {{R_{1}R_2|R_1 + R_2}}.", 'montage'],
  ["Droite u_C = f(i)", "u_C = E − R·i.", "u_C = u_R = {{E|2}} à t = τ·ln2.", 'lin'],
  ["Énergie en décharge", "E_e = ½C(E·e^{−t/τ})^{2}.", "t_{1/2} = {{τ·ln2|2}} ; C = {{2E_{e0}|E^{2}}}.", 'energie'],
  ["Décharge : u_R", "u_C = −u_R et u_R = RC·{{du_C|dt}}.", "B = 0 ; A = u_R(0^{+}) = −E.", 'eqdiff'],
  ["Charge interrompue", "u_C(t_1) = E(1 − e^{−t_1/τ_1}) ; u_C est continue au basculement.", "Après : u_C = u_C(t_1)·e^{−t'/τ_2} ; i saute.", 'init'],
  ["Tension u_{R_2}", "u_{R_1} = {{R_1|R_2}}·u_{R_2} ; dérive la loi des mailles.", "τ = (R_1 + R_2)C ; u_{R_2}(0^{+}) = {{R_{2}E|R_1 + R_2}}.", 'eqdiff']
 ],
 'travail-2': [
  ["Condensateur déjà chargé", "Lis U_0 sur l'axe et E sur l'asymptote.", "La tangente à l'origine atteint E à t = τ.", 'init'],
  ["Décharge partielle", "u_C tend vers E = 4 V ; i(0^{+}) = {{E − U_0|R}}.", "Énergie : ΔE_e = W reçue par le générateur + E_J.", 'energie'],
  ["Deux condensateurs en série", "Même charge ⟹ {{u_1|u_2}} = {{C_2|C_1}}.", "C_éq = {{τ|R}} puis C_1 et C_2.", 'montage'],
  ["Capteur de niveau", "Décharge : t_{1/2} = RC·ln2.", "C (pF) = 100 + 20h (cm).", 'tau'],
  ["Droite {{dq|dt}} = f(q)", "R·{{dq|dt}} + {{q|C}} = 0.", "Pente −{{1|τ}} ; Q_0 = valeur de q où commence la droite.", 'lin'],
  ["Minuterie", "u_C = E·e^{−t/τ} = {{E|4}}.", "Δt = RC·ln4 ; calcule R puis teste les associations.", 'tau'],
  ["Charge rapide, décharge lente", "Lis τ_1 à 63 % et τ_2 à 37 % après le basculement.", "R_1 = {{τ_1|C}} ; R_1 + R_2 = {{τ_2|C}}.", 'montage'],
  ["Décharge : ln|i|", "ln|i| = ln{{E|R}} − {{t|τ}}.", "|i(0^{+})| = e^{ordonnée} ; R = {{E|i(0^{+})}}.", 'lin'],
  ["Charge partielle", "W_g = E·q(t) ; E_e = ½·q·u_C.", "ρ = {{E_e|W_g}} = {{1 − e^{−t/τ}|2}}.", 'energie'],
  ["Résistances en parallèle", "R_éq = {{R_{1}R_2|R_1 + R_2}}.", "À t = 0^{+}, chaque résistance est sous la tension E.", 'montage']
 ],
 'entrainement-1': [
  ["Le flash", "Durée de charge : {{CU|I_0}}.", "Énergie divisée par 20 : e^{−2t/τ} = {{1|20}} ; P = {{énergie|durée}}.", 'energie'],
  ["Résistance de fuite", "Loi des nœuds : i = C·{{du_C|dt}} + {{u_C|R'}}.", "U_∞ = {{R'E|R + R'}} ; τ' = {{RR'C|R + R'}} ; K ouvert : τ'' = R'C.", 'montage'],
  ["Transfert de charge", "q_1 + q_2 = C_{1}U_0 se conserve.", "τ = R·{{C_{1}C_2|C_1 + C_2}} ; compare ½C_{1}U_0^{2} et ½(C_1 + C_2)U_f^{2}.", 'montage'],
  ["Deux droites {{du_C|dt}} = f(u_C)", "Les deux droites coupent l'axe en E.", "Ordonnée à l'origine : {{E|τ}}.", 'lin'],
  ["Deux mesures", "Fais le rapport u_C(t_1)/u_C(t_2).", "τ = {{t_2 − t_1|ln(u_1/u_2)}} puis E = u_1·e^{t_1/τ}.", 'tau'],
  ["Démonstrations", "{{du_C|dt}} = {{E − u_C|τ}} en tout point.", "10 % → 90 % : t_b − t_a = τ·ln9.", 'tau'],
  ["u_C et u_{R_2}", "τ = (R_1 + R_2)C ; u_{R_2}(0^{+}) = {{R_{2}E|R_1 + R_2}}.", "u_C = u_{R_2} : pose x = e^{−t/τ}.", 'eqdiff'],
  ["q = f(u) et énergies", "La pente de q = f(u) est la capacité.", "Série : u_2 = 2u_1 si C_1 = 2C_2.", 'montage']
 ],
 'entrainement-2': [
  ["Supercondensateur", "u_C = 5·e^{−t/τ} ; lis τ à 37 %.", "Δt = τ·ln{{5|2}} ; fraction utilisée 1 − ({{2|5}})^{2}.", 'energie'],
  ["Droite {{dq|dt}} = f(q)", "{{dq|dt}} = −{{q|RC}} + {{E|R}}.", "Q_m : intersection avec l'axe ; i(0^{+}) : ordonnée à l'origine.", 'lin'],
  ["Échelon vers E < U_0", "u_C = E + (U_0 − E)·e^{−t/τ}.", "Tangente en t_1 → asymptote en t_1 + τ ; i(0^{+}) < 0.", 'init'],
  ["Retrouver C_1 et C_2", "U_f = {{C_{1}U_0|C_1 + C_2}}.", "{{C_{1}C_2|C_1 + C_2}} = {{τ|R}}.", 'montage'],
  ["Droite {{di|dt}} = f(i)", "i < 0 donc {{di|dt}} = −{{i|τ}} > 0.", "Pente −{{1|τ}} ; R = {{E|i(0^{+})}} en valeur absolue.", 'lin'],
  ["Temporisation", "u_C = {{2E|3}} ⟹ T = RC·ln3.", "Seul le produit RC compte : associe les résistances ou les condensateurs.", 'montage'],
  ["Graphe ln({{du_C|dt}})", "{{du_C|dt}} = {{E|τ}}·e^{−t/τ}.", "Pente −{{1|τ}} ; ordonnée ln{{E|τ}}.", 'lin'],
  ["Vrai-faux expert", "Utilise la tangente en un point, u_R + u_C = 0, τ = RC.", "Transfert entre condensateurs identiques : U_f = {{U_0|2}}."],
  ["Synthèse", "A : C = {{I_0|k}} ; B : asymptote et 63 %.", "C : R_éq = {{τ'|C}} ; les énergies dissipées sont dans le rapport inverse des résistances.", 'energie']
 ]
};
SIMS['2bac/sm/rc'] = 'rc';

/* ===== 2ème Bac PC – Physique – Dipôle RL ===== */
FLASH['2bac/pc/rl'] = [
 {r:"Tension aux bornes d'une bobine (convention récepteur) ?", v:"u_L = r·i + L·{{di|dt}} ; L en henrys (H), r en ohms."},
 {r:"Grandeur continue dans une bobine ?", v:"L'intensité i : elle ne peut pas subir de discontinuité. La tension u_L, elle, peut sauter."},
 {r:"Bobine parcourue par un courant constant I_0 ?", v:"{{di|dt}} = 0 ⟹ u_L = r·I_0 : elle se comporte comme un conducteur ohmique de résistance r."},
 {r:"Mesure de L avec un courant triangulaire ?", v:"r négligeable : u_L = L·{{di|dt}} en créneaux ⟹ L = {{u_L|di/dt}}, avec {{di|dt}} = {{Δi|Δt}} sur une demi-période."},
 {r:"Établissement : équation différentielle en i ?", v:"{{L|R + r}}·{{di|dt}} + i = {{E|R + r}}, soit τ·{{di|dt}} + i = I_0."},
 {r:"Établissement : solution i(t) ?", v:"i = I_0(1 − e^{−t/τ}) avec I_0 = {{E|R + r}} et τ = {{L|R + r}} ; i(0) = 0."},
 {r:"Établissement : équation et solution en u_R ?", v:"τ·{{du_R|dt}} + u_R = {{RE|R + r}} ; u_R = R·I_0(1 − e^{−t/τ})."},
 {r:"Établissement : équation et solution en u_L ?", v:"τ·{{du_L|dt}} + u_L = {{rE|R + r}} ; u_L = r·I_0 + R·I_0·e^{−t/τ}."},
 {r:"Valeurs de u_L à t = 0 et en régime permanent (établissement) ?", v:"u_L(0) = E (car i(0) = 0) ; u_L(∞) = r·I_0 (nulle si bobine idéale)."},
 {r:"Bobine idéale, établissement : u_L(t) ?", v:"u_L = E·e^{−t/τ} avec τ = {{L|R}} ; elle vérifie τ·{{du_L|dt}} + u_L = 0."},
 {r:"Rupture : équation et solution en i ?", v:"τ·{{di|dt}} + i = 0 ; i = I_0·e^{−t/τ} (i continue : i(0) = I_0)."},
 {r:"Rupture : u_R et u_L ?", v:"u_R = R·I_0·e^{−t/τ} ; u_L = −u_R = −R·I_0·e^{−t/τ} : toutes vérifient τ·{{dy|dt}} + y = 0."},
 {r:"Que vaut u_L juste avant et juste après la rupture ?", v:"Avant : r·I_0 > 0 ; après : −R·I_0 < 0. La bobine joue le rôle de générateur."},
 {r:"Constante de temps du dipôle RL ?", v:"τ = {{L|R + r}} (en s). Établissement : i(τ) = 0,63·I_0 ; rupture : i(τ) = 0,37·I_0."},
 {r:"Méthode de la tangente ?", v:"La tangente à l'origine coupe l'asymptote (ou l'axe des temps à la rupture) à t = τ."},
 {r:"Déterminer r à partir du régime permanent ?", v:"I_0 = {{E|R + r}} ⟹ r = {{E|I_0}} − R ; ou r = {{u_L(∞)|I_0}}."},
 {r:"Pente de la tangente à l'origine de i(t) à l'établissement ?", v:"À t = 0 : {{di|dt}} = {{E|L}} = {{I_0|τ}}."},
 {r:"Influence de L et de R ?", v:"L ↑ : τ ↑, I_0 inchangé. R ↑ : τ ↓ et I_0 ↓."},
 {r:"Énergie emmagasinée dans une bobine ?", v:"E_m = ½·L·i^{2} ; régime permanent : ½·L·I_0^{2}. Dissipée par effet Joule à la rupture."},
 {r:"Rôle d'une diode de roue libre ?", v:"Elle laisse le courant circuler à l'ouverture de K : pas de variation brutale de i, donc pas de surtension ni d'étincelle."}
];

ESSENTIEL['2bac/pc/rl'] = [
 "Bobine : u_L = r·i + L·{{di|dt}} ; i continue ; régime permanent : u_L = r·I_0.",
 "Établissement : τ·{{dy|dt}} + y = y_∞ pour y = i, u_R, u_L ; i = I_0(1 − e^{−t/τ}), I_0 = {{E|R + r}}.",
 "u_L passe de E (t = 0) à r·I_0 ; u_R passe de 0 à R·I_0.",
 "Rupture : τ·{{dy|dt}} + y = 0 ; i = I_0·e^{−t/τ}, u_R = R·I_0·e^{−t/τ}, u_L = −R·I_0·e^{−t/τ}.",
 "τ = {{L|R + r}} : 63 % (37 % à la rupture) ou tangente à l'origine ; L = τ(R + r).",
 "E_m = ½·L·i^{2} ; mesure de L au GBF : L = {{u_L|di/dt}}."
];

METHODES['2bac/pc/rl'] = [
 {id:'bobine', titre:"Utiliser la relation u_L = r·i + L·di/dt", quand:"Calculer une tension aux bornes d'une bobine, mesurer L avec un courant triangulaire, raisonner sur la continuité.",
  etapes:["Orienter i et flécher u_L en convention récepteur.",
   "Repérer si i est constante ({{di|dt}} = 0) ou variable, et si r est négligeable.",
   "Courant triangulaire : calculer {{di|dt}} = {{Δi|Δt}} sur une demi-période (i = {{u_R|R}}).",
   "Lire u_L (créneau) et calculer L = {{u_L|di/dt}}."],
  exemple:"i passe de 0 à 40 mA en 5 ms : {{di|dt}} = 8 A/s ; u_L = 0,4 V ⟹ L = 0,05 H.",
  piege:"Oublier de convertir les mA et les ms ; oublier le terme r·i quand la bobine n'est pas idéale.",
  ex:"Application 1 : Ex 2, 3 · Travail 1 : Ex 7 · Entraînement 2 : Ex 1"},
 {id:'eqdiff', titre:"Établir l'équation différentielle (i, u_R ou u_L)", quand:"« Établir l'équation vérifiée par … » pendant l'établissement ou la rupture.",
  etapes:["Schéma : flécher u_R et u_L en convention récepteur.",
   "Loi d'additivité : u_R + u_L = E (établissement) ou 0 (rupture).",
   "Remplacer u_R = R·i et u_L = r·i + L·{{di|dt}}.",
   "Pour u_R : i = {{u_R|R}} ; pour u_L : i = {{E − u_L|R}} (établissement) ou i = −{{u_L|R}} (rupture).",
   "Mettre sous la forme τ·{{dy|dt}} + y = constante, avec τ = {{L|R + r}}."],
  exemple:"Établissement, grandeur u_L : τ·{{du_L|dt}} + u_L = {{rE|R + r}}.",
  piege:"Oublier r dans τ ; écrire u_R + u_L = E pendant la rupture (c'est 0).",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 3, 4 · Travail 1 : Ex 1 à 6 · Travail 2 : Ex 1 à 5 · Entraînement 1 : Ex 1, 3, 4"},
 {id:'solution', titre:"Trouver la solution avec la condition initiale", quand:"Vérifier ou déterminer une solution de la forme A + B·e^{−t/τ}.",
  etapes:["Calculer la dérivée de la solution proposée.",
   "Remplacer dans l'équation et identifier τ et la constante A (valeur finale).",
   "Utiliser la continuité de i : i(0) = 0 (établissement) ou I_0 (rupture) pour trouver B.",
   "Écrire l'expression numérique (τ en s, i en A)."],
  exemple:"i = A + B·e^{−t/τ}, A = {{E|R + r}}, i(0) = 0 ⟹ B = −A ⟹ i = I_0(1 − e^{−t/τ}).",
  piege:"Utiliser la continuité de u_L (elle est discontinue) ; laisser τ en ms dans l'exposant.",
  ex:"Application 1 : Ex 5 · Travail 1 : Ex 1, 3 · Travail 2 : Ex 4 · Entraînement 2 : Ex 5, 7"},
 {id:'courbe', titre:"Exploiter une courbe : I_0, τ, r et L", quand:"Une courbe i(t), u_R(t), u_L(t) ou un oscillogramme est donné.",
  etapes:["Identifier la phase : établissement (croissante pour i, u_R) ou rupture.",
   "Lire l'asymptote ou la valeur initiale : I_0 (ou R·I_0, r·I_0, E).",
   "τ : 63 % (37 % pour une décroissance) de l'écart, ou tangente à l'origine.",
   "r = {{E|I_0}} − R, puis L = τ(R + r)."],
  exemple:"u_R → 5 V avec R = 50 Ω ⟹ I_0 = 0,1 A ; E = 6 V ⟹ r = 10 Ω ; τ = 3 ms ⟹ L = 0,18 H.",
  piege:"Lire 63 % de E au lieu de 63 % de la valeur finale ; oublier la sensibilité de l'oscilloscope.",
  ex:"Application 1 : Ex 6 · Application 2 : Ex 3, 5, 6 · Travail 1 : Ex 1 à 6, 8 · Travail 2 : Ex 1, 2, 3, 5 · Entraînement 1 : Ex 1, 2, 3, 4, 5 · Entraînement 2 : Ex 2, 3"},
 {id:'rupture', titre:"Étudier la rupture du courant", quand:"K basculé en position 2 ou ouverture avec diode de roue libre.",
  etapes:["Valeur initiale par continuité : i(0) = I_0 (valeur juste avant).",
   "Maille : u_R + u_L = 0 ⟹ τ·{{dy|dt}} + y = 0 pour i, u_R et u_L.",
   "Solutions : i = I_0·e^{−t/τ} ; u_R = R·I_0·e^{−t/τ} ; u_L = −R·I_0·e^{−t/τ}.",
   "Comparer u_L avant (r·I_0) et après (−R·I_0) ; durée : t = τ·ln{{I_0|i}}."],
  exemple:"I_0 = 0,15 A, R = 30 Ω : u_L(0^{+}) = −4,5 V ; à t = 2τ, i = 0,135·I_0 ≈ 20 mA.",
  piege:"Donner à u_L le même signe qu'avant la rupture ; oublier que la diode est bloquée en régime normal.",
  ex:"Application 2 : Ex 4, 5, 7 · Travail 1 : Ex 4, 5, 6 · Travail 2 : Ex 4, 5, 6 · Entraînement 2 : Ex 2, 3, 5"},
 {id:'energie', titre:"Calculer l'énergie magnétique", quand:"Énergie emmagasinée, dissipée, ou étincelle de rupture.",
  etapes:["E_m = ½·L·i^{2} avec i en A et L en H.",
   "Régime permanent : E_m = ½·L·I_0^{2} ; à t = τ (établissement) : 0,63^{2} ≈ 40 % du maximum.",
   "Rupture : toute l'énergie est dissipée par effet Joule ; la part de R vaut {{R|R + r}}.",
   "Rupture brutale : |u_L| ≈ L·{{Δi|Δt}} très grand ⟹ étincelle."],
  exemple:"L = 0,8 H, I_0 = 0,25 A : E_m = 25 mJ ; à t = τ : environ 10 mJ.",
  piege:"Écrire ½·L·i au lieu de ½·L·i^{2} ; croire que E_m(τ) = 63 % de E_max.",
  ex:"Application 1 : Ex 7 · Application 2 : Ex 7 · Travail 1 : Ex 1, 4 · Travail 2 : Ex 6, 7 · Entraînement 1 : Ex 1, 2, 5 · Entraînement 2 : Ex 2, 5"}
];

AIDES['2bac/pc/rl'] = {
 'application-1': [
  ["Vrai ou faux", "Pense à u_L = r·I_0 en régime permanent et à la continuité de i.", "τ = {{L|R + r}} augmente avec L.", 'bobine'],
  ["Tension aux bornes d'une bobine", "u_L = r·i + L·{{di|dt}}.", "Un {{di|dt}} négatif peut rendre u_L négative.", 'bobine'],
  ["Mesure d'une inductance", "{{di|dt}} = {{Δi|Δt}} sur chaque demi-période (convertis en A et s).", "L = {{u_L|di/dt}}.", 'bobine'],
  ["Constante de temps", "[L] = {{[U][T]|[I]}} et [R] = {{[U]|[I]}}.", "τ = {{L|R + r}} ; régime permanent vers 5τ.", 'courbe'],
  ["Équation de l'établissement", "u_R + u_L = E avec u_R = R·i.", "Identifie A et τ, puis i(0) = 0 donne B.", 'solution'],
  ["Courbe d'établissement", "Asymptote : I_0 ; R + r = {{E|I_0}}.", "63 % de I_0 ou tangente à l'origine pour τ.", 'courbe'],
  ["Énergie emmagasinée", "E_m = ½·L·i^{2}.", "À t = τ : i = 0,63·I_0.", 'energie']
 ],
 'application-2': [
  ["QCM", "Écris la relation utilisée pour chaque proposition.", "Énergie ∝ i^{2}."],
  ["Valeurs initiales et finales", "i(0) = 0 par continuité ⟹ u_L(0) = E.", "En régime permanent : I_0 = {{E|R + r}}, u_L = r·I_0.", 'eqdiff'],
  ["Courbe de u_R", "i = {{u_R|R}} dans l'équation de la maille.", "u_R(∞) = R·I_0 ⟹ I_0, puis r = {{E|I_0}} − R.", 'courbe'],
  ["Rupture du courant", "u_R + u_L = 0.", "u_L = −u_R = −R·I_0·e^{−t/τ}.", 'rupture'],
  ["Courbe de rupture", "37 % de I_0 pour τ.", "R + r = {{L|τ}}.", 'courbe'],
  ["Influence de l'inductance", "I_0 ne dépend pas de L.", "L = τ(R + r) pour chaque courbe.", 'courbe'],
  ["Étincelle de rupture", "|{{di|dt}}| = {{Δi|Δt}}.", "Diode de roue libre en parallèle.", 'energie']
 ],
 'travail-1': [
  ["Établissement : équation en i", "u_R + u_L = E.", "R + r = {{E|I_0}} ; L = τ(R + r) ; t_{1/2} = τ·ln2.", 'eqdiff'],
  ["Établissement : équation en u_R", "Remplace i par {{u_R|R}}.", "U = R·I_0 : lis l'asymptote en divisions × sensibilité.", 'courbe'],
  ["Établissement : équation en u_L", "i = {{E − u_L|R}} puis dérive.", "u_L(∞) = {{rE|R + r}} donne r.", 'eqdiff'],
  ["Rupture : équation en i", "Avant l'ouverture la diode est bloquée.", "Énergie dissipée = ½·L·I_0^{2}.", 'rupture'],
  ["Rupture : équation en u_R", "u_R + u_L = 0 avec i = {{u_R|R}}.", "La tangente à l'origine coupe l'axe des temps en τ.", 'rupture'],
  ["Rupture : équation en u_L", "i = −{{u_L|R}} pendant la rupture.", "u_L(0^{+}) = −R·I_0 ⟹ I_0 ; puis r = {{E|I_0}} − R.", 'rupture'],
  ["Mesure de L à l'oscilloscope", "u_L = {{L|R}}·{{du_R|dt}}.", "Lis la pente de u_R en V/s.", 'bobine'],
  ["Influence de la résistance", "I_0 = {{E|R}} et τ = {{L|R}}.", "Calcule I_0 pour chaque R et compare aux asymptotes.", 'courbe']
 ],
 'travail-2': [
  ["u_R et u_L sur le même graphe", "u_L(0) = E et u_R(0) = 0.", "Égalité u_R = u_L ⟹ e^{−t/τ} = 0,4.", 'courbe'],
  ["Tableau de mesures", "Trace soigneusement puis lis 63 % de I_0.", "À t = 0 : {{di|dt}} = {{E|L}}.", 'courbe'],
  ["Bobine idéale : équation en u_L", "r = 0 : u_L = L·{{di|dt}} et i = {{E − u_L|R}}.", "Compare les signes de u_L à l'établissement et à la rupture.", 'eqdiff'],
  ["Exploiter une expression", "i = I_0·e^{−t/τ} : identifie I_0 et {{1|τ}}.", "R + r = {{L|τ}} ; E = (R + r)·I_0.", 'solution'],
  ["u_R et u_L à la rupture", "u_R = −u_L.", "u_R(0) = R·I_0 ⟹ I_0, puis E = (R + r)·I_0.", 'rupture'],
  ["Relais électromagnétique", "I_0 = {{E|r}} et τ = {{L|r}}.", "Isole e^{−t/τ} puis prends le logarithme.", 'rupture'],
  ["Courbe de l'énergie", "E_max = ½·L·I_0^{2} ⟹ I_0.", "{{dE_m|dt}} = L·i·{{di|dt}} est nulle à t = 0.", 'energie'],
  ["Associer courbes et expressions", "Calcule I_0, R·I_0 et r·I_0.", "Compare valeurs initiales et finales de chaque courbe.", 'eqdiff']
 ],
 'entrainement-1': [
  ["Synthèse : établissement puis rupture", "Partie A : asymptote de u_R ⟹ I_0, puis r et L.", "Partie B : t = τ·ln10 ; part de R : {{R|R + r}}.", 'courbe'],
  ["Deux expériences", "Expérience 1 : régime permanent ⟹ r = {{E|I}}.", "Expérience 2 : lis E et u_R(∞) en divisions × 2 V.", 'courbe'],
  ["Courbe {{di|dt}} = f(i)", "Écris {{di|dt}} en fonction de i à partir de l'équation.", "Ordonnée à l'origine {{E|L}} ; zéro en I_0 ; pente −{{1|τ}}.", 'eqdiff'],
  ["Bobine idéale ou réelle", "u_L(0) = E dans les deux cas.", "u_L(∞) = 0 pour la bobine idéale, r·I_0 sinon.", 'courbe'],
  ["Détecteur de métaux", "I_0 ne dépend pas de L.", "t = τ·ln2 pour atteindre {{I_0|2}}.", 'energie'],
  ["QCM de synthèse", "Justifie par une relation.", "1 − e^{−2} ≈ 0,86."]
 ],
 'entrainement-2': [
  ["Mesurer L puis prévoir", "Partie A : u_L = {{L|R_1}}·{{du_R|dt}}.", "Partie B : I_0 = {{E|R + r}}, τ = {{L|R + r}}.", 'bobine'],
  ["Rupture avec diode : énergie", "u_R(0) = R·I_0.", "E_m = E_0·e^{−2t/τ} ; part de R : {{R|R + r}}.", 'energie'],
  ["Rupture : {{di|dt}} = f(i)", "{{di|dt}} = −{{i|τ}} : pente −{{1|τ}}.", "Le point de départ correspond à i = I_0.", 'rupture'],
  ["Choisir une résistance", "τ ≤ 2 ms ⟹ R + r ≥ 50 Ω.", "I_0 ≥ 80 mA ⟹ R + r ≤ 75 Ω.", 'courbe'],
  ["Rupture avant la fin", "Remarque que t_1 = τ.", "Pour t ≥ t_1 : i = i(t_1)·e^{−(t − t_1)/τ}.", 'rupture'],
  ["Vrai ou faux", "À t = 0 : {{di|dt}} = {{E|L}} ; E_m(τ) = 0,63^{2}·E_max.", "τ = {{L|R + r}}."],
  ["Expression de u_L", "u_L = r·I_0 + R·I_0·e^{−t/τ}.", "u_L(0) = E ; isole e^{−125t} pour la dernière question.", 'solution']
 ]
};
SIMS['2bac/pc/rl'] = 'rl';

FLASH['2bac/pc/rlc'] = [
 {r:"Oscillations libres d'un circuit RLC : définition ?", v:"Décharge oscillante d'un condensateur chargé dans une bobine, sans générateur dans le circuit."},
 {r:"Les régimes selon la résistance totale ?", v:"Nulle : périodique ; faible : pseudo-périodique ; R_c : critique ; grande : apériodique."},
 {r:"Pseudo-période T ?", v:"Durée entre deux maximums successifs (ou deux minimums successifs) de u_C."},
 {r:"Pourquoi les oscillations sont-elles amorties ?", v:"L'énergie est dissipée par effet Joule dans les résistances du circuit."},
 {r:"Conditions initiales après la charge sous E ?", v:"u_C(0) = E et i(0) = 0 (u_C et i sont continues)."},
 {r:"Équation différentielle du RLC série en u_C ?", v:"{{d^{2}u_C|dt^{2}}} + {{R + r|L}}·{{du_C|dt}} + {{1|LC}}·u_C = 0."},
 {r:"Équation différentielle du RLC série en q ?", v:"{{d^{2}q|dt^{2}}} + {{R + r|L}}·{{dq|dt}} + {{1|LC}}·q = 0."},
 {r:"Équation du circuit LC idéal ?", v:"{{d^{2}u_C|dt^{2}}} + {{1|LC}}·u_C = 0."},
 {r:"Solution pour un circuit LC idéal ?", v:"u_C = U_m·cos({{2π|T_0}}·t + φ). Chargé sous E avec i(0) = 0 : U_m = E et φ = 0."},
 {r:"Période propre T_0 ?", v:"T_0 = 2π√(LC), en secondes ; fréquence propre N_0 = {{1|T_0}}."},
 {r:"Montrer que √(LC) est un temps ?", v:"[L] = {{[U][T]|[I]}} et [C] = {{[I][T]|[U]}} ⟹ [L][C] = [T]^{2}."},
 {r:"Trouver L à partir de la pseudo-période ?", v:"Amortissement faible : T = T_0 ⟹ L = {{T^{2}|4π^{2}C}}."},
 {r:"Expression de i(t) dans un circuit LC ?", v:"i = {{dq|dt}} = −I_m·sin({{2π|T_0}}·t) avec I_m = {{2π|T_0}}·Q_m."},
 {r:"Que vaut i quand u_C est maximale ? Quand u_C = 0 ?", v:"u_C maximale : i = 0. Circuit LC et u_C = 0 : |i| est maximale."},
 {r:"Énergie totale du circuit ?", v:"E_T = ½·C·u_C^{2} + ½·L·i^{2}."},
 {r:"Énergie totale d'un circuit LC idéal ?", v:"Constante : E_T = ½·C·U_m^{2} = ½·L·I_m^{2}."},
 {r:"Période de E_e et de E_m dans un circuit LC ?", v:"{{T_0|2}} : elles dépendent de u_C^{2} et de i^{2}."},
 {r:"Variation de l'énergie totale d'un circuit RLC ?", v:"{{dE_T|dt}} = −(R + r)·i^{2} : l'énergie diminue."},
 {r:"Énergie dissipée entre deux maximums de u_C ?", v:"i = 0 à ces dates : E_J = ½·C·(U_1^{2} − U_2^{2})."},
 {r:"Condition d'entretien des oscillations ?", v:"Générateur en série avec u_G = k·i et k = R + r : oscillations sinusoïdales de période T_0."}
];

ESSENTIEL['2bac/pc/rlc'] = [
 "u_L + u_R + u_C = 0 ; i = C·{{du_C|dt}} ; à t = 0 : u_C = E et i = 0.",
 "RLC : {{d^{2}u_C|dt^{2}}} + {{R + r|L}}·{{du_C|dt}} + {{1|LC}}·u_C = 0.",
 "Régimes : périodique, pseudo-périodique, critique, apériodique.",
 "LC : u_C = U_m·cos({{2π|T_0}}·t + φ), T_0 = 2π√(LC), I_m = {{2π|T_0}}·Q_m.",
 "E_T = ½·C·u_C^{2} + ½·L·i^{2} : constante pour LC ; {{dE_T|dt}} = −(R + r)·i^{2} pour RLC.",
 "Entretien : u_G = k·i avec k = R + r."
];

METHODES['2bac/pc/rlc'] = [
 {id:'eqdiff', titre:"Établir l'équation différentielle (u_C ou q)", quand:"« Établir l'équation différentielle vérifiée par … ».",
  etapes:["Flécher i, puis u_C, u_R et u_L en convention récepteur.",
   "Loi d'additivité : u_L + u_R + u_C = 0 (ou = k·i avec un générateur d'entretien).",
   "Remplacer i = C·{{du_C|dt}} et u_L = r·i + L·{{di|dt}} ; pour q : u_C = {{q|C}} et i = {{dq|dt}}.",
   "Diviser par LC (ou par L pour q) et ordonner les termes."],
  exemple:"Avec u_G = k·i : {{d^{2}u_C|dt^{2}}} + {{R + r − k|L}}·{{du_C|dt}} + {{1|LC}}·u_C = 0.",
  piege:"Laisser E dans l'équation après le basculement ; oublier la résistance r de la bobine.",
  ex:"Application 1 : Ex 4, 6 · Application 2 : Ex 3 · Travail 1 : Ex 1, 2, 6 · Travail 2 : Ex 1, 2, 6, 8 · Entraînement 1 : Ex 1, 2, 3, 8 · Entraînement 2 : Ex 1 à 4, 7"},
 {id:'solution', titre:"Trouver T_0, U_m et φ", quand:"La solution sinusoïdale d'un circuit LC est donnée.",
  etapes:["Dériver deux fois : {{d^{2}u_C|dt^{2}}} = −({{2π|T_0}})^{2}·u_C.",
   "Remplacer dans l'équation : ({{2π|T_0}})^{2} = {{1|LC}} ⟹ T_0 = 2π√(LC).",
   "Lire U_m et T_0 sur la courbe.",
   "Utiliser la valeur à t = 0, puis le sens de variation, pour trouver φ."],
  exemple:"i(0) = 0 et i décroît : cos φ = 0 et sin φ > 0 ⟹ φ = {{π|2}}.",
  piege:"Donner φ avec la seule valeur à t = 0, sans regarder le sens de variation ; garder les ms dans {{2π|T_0}}.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 4 · Travail 1 : Ex 2 · Travail 2 : Ex 1, 3 · Entraînement 1 : Ex 3, 8 · Entraînement 2 : Ex 1, 2, 3"},
 {id:'courbe', titre:"Exploiter une courbe : régime, T, L ou C", quand:"Une courbe u_C(t), q(t) ou i(t) est donnée.",
  etapes:["Reconnaître le régime : amplitude constante, décroissante, ou pas d'oscillation.",
   "Mesurer plusieurs pseudo-périodes, puis diviser.",
   "Amortissement faible : T = T_0 = 2π√(LC).",
   "Calculer L = {{T^{2}|4π^{2}C}} ou C = {{T^{2}|4π^{2}L}} en unités SI."],
  exemple:"T = 4 ms et C = 2 µF : L = {{(4×10⁻³)²|40 × 2×10⁻⁶}} = 0,2 H.",
  piege:"Prendre {{T|2}} pour T ; oublier le carré ou la conversion des ms et des µF.",
  ex:"Application 1 : Ex 3, 5 · Application 2 : Ex 4 · Travail 1 : Ex 1, 2, 3, 7 · Travail 2 : Ex 1, 2, 3, 8 · Entraînement 1 : Ex 2, 3, 5, 6 · Entraînement 2 : Ex 1 à 4, 6"},
 {id:'energie', titre:"Exploiter l'énergie du circuit", quand:"Énergie totale, énergie dissipée, courbes de E_e, E_m ou E_T.",
  etapes:["E_T = ½·C·u_C^{2} + ½·L·i^{2}.",
   "Aux extremums de u_C, i = 0 : E_T = ½·C·u_C^{2}. Quand u_C = 0 : E_T = ½·L·i^{2}.",
   "Circuit LC : E_T constante ⟹ E_m = E_T − E_e.",
   "Circuit RLC : énergie dissipée E_J = E_T(t_1) − E_T(t_2)."],
  exemple:"C = 2 µF, maximums successifs 8 V et 6 V : E_J = 28 µJ.",
  piege:"Oublier ½·L·i^{2} à un instant quelconque ; confondre la période des énergies ({{T_0|2}}) avec T_0.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 5 · Travail 1 : Ex 1, 4, 5, 6 · Travail 2 : Ex 1, 2, 3, 6, 7, 8 · Entraînement 1 : Ex 1, 2, 4, 5, 6, 8 · Entraînement 2 : Ex 1 à 7"},
 {id:'entretien', titre:"Étudier l'entretien des oscillations", quand:"Un générateur délivre u_G = k·i.",
  etapes:["Écrire u_L + u_R + u_C = k·i.",
   "Terme d'amortissement : {{R + r − k|L}}·{{du_C|dt}}.",
   "Oscillations sinusoïdales : k = R + r ⟹ r = k − R.",
   "L'énergie est alors constante : E_T = ½·C·U_m^{2} = ½·L·I_m^{2}."],
  exemple:"R = 30 Ω et k = 42 Ω : r = 12 Ω.",
  piege:"Écrire k = R en oubliant r ; dire que le générateur supprime la résistance (il compense les pertes).",
  ex:"Application 1 : Ex 6 · Travail 1 : Ex 6 · Travail 2 : Ex 6, 8 · Entraînement 1 : Ex 2, 5, 6 · Entraînement 2 : Ex 1, 4, 7"}
];

AIDES['2bac/pc/rlc'] = {
 'application-1': [
  ["Vrai ou faux", "Écris la relation : T_0 = 2π√(LC), i = C·{{du_C|dt}}.", "Quand u_C est maximale, sa dérivée est nulle.", 'courbe'],
  ["Période propre", "T_0 = √(4π^{2}LC) avec 4π^{2} = 40.", "Période divisée par 2 ⟹ capacité divisée par 4.", 'courbe'],
  ["Reconnaître les régimes", "Regarde l'amplitude : constante, décroissante ou aucune oscillation.", "Plus la résistance est grande, plus l'amortissement est fort.", 'courbe'],
  ["Équation du circuit LC", "u_L + u_C = 0 et i = C·{{du_C|dt}}.", "Dérive deux fois la solution et remplace.", 'eqdiff'],
  ["Courbe amortie", "T : durée entre deux maximums.", "Aux maximums i = 0 : E_T = ½·C·u_C^{2}.", 'energie'],
  ["Entretien", "u_L + u_R + u_C = k·i.", "Le terme d'amortissement est nul si k = R + r.", 'entretien']
 ],
 'application-2': [
  ["QCM", "L'énergie dépend de u_C^{2}.", "Relis T_0 = 2π√(LC) et u_G = k·i.", 'courbe'],
  ["Analyse dimensionnelle", "Isole L et C dans les deux relations.", "Fais le produit [L][C].", 'solution'],
  ["Équation en q", "u_C = {{q|C}} et i = {{dq|dt}}.", "{{di|dt}} = {{d^{2}q|dt^{2}}} ; divise par L.", 'eqdiff'],
  ["Oscillations sinusoïdales", "Lis U_m à t = 0 et T_0 entre deux maximums.", "Q_m = C·U_m, puis I_m = {{2π|T_0}}·Q_m.", 'solution'],
  ["Courbe de l'énergie", "E_T est la valeur maximale de E_e.", "La période de E_e est {{T_0|2}}.", 'energie'],
  ["Choisir un condensateur", "C = {{1|4π^{2}L·N_0^{2}}}.", "Capacité × 4 ⟹ fréquence ÷ 2.", 'courbe']
 ],
 'travail-1': [
  ["Décharge dans une bobine réelle", "u_L = r·i + L·{{di|dt}} dans la loi d'additivité.", "E_J = ½·C·(u_C^{2}(0) − u_C^{2}(T)).", 'courbe'],
  ["Circuit LC en q", "Q_m et T_0 se lisent sur la courbe.", "i = {{dq|dt}} ; E_T = {{Q_m^{2}|2C}}.", 'solution'],
  ["Influence de la résistance", "La courbe sans oscillation correspond à la plus grande résistance.", "Compare ensuite l'amortissement des deux autres.", 'courbe'],
  ["Énergies d'un circuit LC", "À t = 0 : i = 0, donc E_m = 0.", "Partage égal : E_e = {{E_T|2}} aux intersections.", 'energie'],
  ["Bilan énergétique", "Deux maximums de E_e sont séparés de {{T|2}}.", "Dérive E_T et utilise u_C + r·i + L·{{di|dt}} = 0.", 'energie'],
  ["Entretien", "k = R + r.", "E_T = ½·L·I_m^{2} = ½·C·U_m^{2}.", 'entretien'],
  ["Mesurer une inductance", "T_0^{2} = 4π^{2}L·C : droite passant par l'origine.", "Convertis : ms^{2} = 10⁻⁶ s^{2}, µF = 10⁻⁶ F.", 'courbe'],
  ["Accorder un circuit LC", "N_0 diminue quand C augmente.", "Calcule T_0 pour les deux capacités extrêmes.", 'courbe']
 ],
 'travail-2': [
  ["u_C(t) et i(t)", "I_m = {{2π|T_0}}·C·U_m.", "u_C = 0 : toute l'énergie est dans la bobine.", 'solution'],
  ["Énergie à un instant quelconque", "Remplace i par {{u_R|R}}.", "Lis u_C et u_R à la même date.", 'energie'],
  ["Exploiter i(t)", "i(0) = 0 et i décroît ⟹ φ = {{π|2}}.", "E_e = E_T − ½·L·i^{2}.", 'solution'],
  ["Vrai ou faux", "T_0 ne dépend que de L et C.", "E_T est proportionnelle à U_0^{2}.", 'energie'],
  ["Capacité inconnue", "Fais le rapport T_2^{2} / T_1^{2}.", "En parallèle : C = C_1 + C_2.", 'courbe'],
  ["Réglage du générateur", "Plus k est proche de R_T, moins il y a d'amortissement.", "Puissance fournie : P = u_G·i = k·i^{2}.", 'entretien'],
  ["Courbe de l'énergie totale", "Tangente horizontale : {{dE_T|dt}} = 0.", "Aux paliers i = 0, donc E_T = ½·C·u_C^{2}.", 'energie'],
  ["Courant constant puis décharge", "q = I_0·t et u_C = {{q|C}}.", "La pente de la droite vaut {{I_0|C}}.", 'courbe']
 ],
 'entrainement-1': [
  ["National 2012 (normale)", "Partie 1 : A = 120 mA et tangente à l'origine pour τ.", "Partie 2 : à 2 ms et à 3 ms, une seule des deux énergies n'est pas nulle.", 'energie'],
  ["National 2013 (rattrapage)", "u_R finale = {{R·E|R + r}}.", "Entretien : k = R' + r.", 'entretien'],
  ["De la charge aux oscillations", "τ avec la tangente (Δ), puis C = {{τ|R}}.", "Partage égal : cos({{2π|T_0}}·t) = {{1|√2}}.", 'solution'],
  ["Une droite pour l'énergie", "E_m = E_T − ½·C·u_C^{2} : la pente vaut −{{C|2}}.", "E_m = 0 donne U_0^{2}.", 'energie'],
  ["Trois circuits", "Commence par la période, puis compare l'amortissement.", "Part dissipée = 1 − ({{u_C(T)|u_C(0)}})^{2}.", 'courbe'],
  ["Décroissance régulière", "U_n = a^{n}·U_0 avec a = {{2|3}}.", "Résous a^{2n} < 0,01 avec le logarithme.", 'energie'],
  ["QCM à justifier", "Écris la relation avant de choisir.", "|dE_T/dt| = (R + r)·i^{2}.", 'energie'],
  ["De l'énergie à l'équation", "E_T constante : sa dérivée est nulle.", "q = {{Q_m|2}} ⟹ cos = {{1|2}} ⟹ t = {{T_0|6}}.", 'energie']
 ],
 'entrainement-2': [
  ["National 2020 (normale)", "Régime permanent : u_L = r·I_0.", "k_0 = R + r ; à t_1 : E_el = E_t − ½·L·i^{2}.", 'entretien'],
  ["National 2022 (normale)", "u_C(0) = 12 V permet de choisir la courbe.", "À 9 ms, lis u_C et i avant de calculer E_t.", 'energie'],
  ["Détecteur de métaux", "Convertis : µs et nF.", "Compare L' à L pour trouver le métal.", 'solution'],
  ["Tangente à l'origine de i(t)", "À t = 0 : i = 0 et u_C = E.", "L·{{di|dt}} = −E donne L.", 'eqdiff'],
  ["Lire les énergies", "À t = 0, l'énergie de la bobine est nulle.", "Entre 0 et {{T|2}}, la polarité du condensateur s'inverse.", 'energie'],
  ["Capacité inconnue", "En parallèle : C + C'.", "Même bobine : I_m^{2} est proportionnel à l'énergie.", 'courbe'],
  ["Synthèse sans courbe", "E_T(T) = 0,64·E_T(0) et i(T) = 0.", "P_{max} = k_0·I_m^{2}.", 'entretien']
 ]
};
SIMS['2bac/pc/rlc'] = 'rlc';

/* ===== 2ème Bac PC – Physique – Modulation d'amplitude ===== */
FLASH['2bac/pc/modulation'] = [
 {r:"Où se propagent les ondes électromagnétiques ?", v:"Dans le vide et dans certains milieux matériels ; dans le vide c = 3×10^{8} m/s."},
 {r:"Relation entre longueur d'onde et fréquence ?", v:"λ = {{c|f}}."},
 {r:"Pourquoi moduler ? (3 raisons)", v:"Antenne trop grande en basse fréquence, brouillage entre stations, amortissement des signaux BF."},
 {r:"Signal modulant et porteuse ?", v:"Modulant : BF, contient l'information. Porteuse : HF, transporte l'information."},
 {r:"Définition de la modulation d'amplitude ?", v:"L'amplitude de la porteuse varie au rythme du signal modulant : c'est une fonction affine de s(t)."},
 {r:"Relation du multiplieur ?", v:"u_S = k·[s(t) + U_0]·p(t), k en V^{−1}."},
 {r:"Expression de la tension modulée ?", v:"u_S = A·[1 + m·cos(2πf_s·t)]·cos(2πF_p·t)."},
 {r:"Expressions de A et de m ?", v:"A = k·P_m·U_0 et m = {{S_m|U_0}}."},
 {r:"m à partir de la courbe ?", v:"m = {{U_max − U_min|U_max + U_min}}."},
 {r:"U_max et U_min en fonction de A et m ?", v:"U_max = A(1 + m) ; U_min = A(1 − m) pour m < 1."},
 {r:"Conditions d'une bonne modulation ?", v:"m < 1 (U_0 > S_m) et F_p ≫ f_s (au moins 10 fois)."},
 {r:"Qu'est-ce que la surmodulation ?", v:"m > 1 : l'enveloppe est déformée, l'information est perdue."},
 {r:"Figures en mode XY ?", v:"m < 1 : trapèze ; m = 1 : triangle ; m > 1 : deux triangles."},
 {r:"Lire f_s et F_p sur un oscillogramme ?", v:"f_s : période de l'enveloppe. F_p : nombre d'oscillations rapides dans T_s, F_p = n·f_s."},
 {r:"Spectre d'une tension modulée ?", v:"Trois raies : F_p − f_s, F_p, F_p + f_s ; amplitudes {{A·m|2}}, A, {{A·m|2}}."},
 {r:"Les trois parties d'un récepteur AM ?", v:"Sélection (circuit LC), détection d'enveloppe (diode + RC), élimination de la composante continue (filtre passe-haut)."},
 {r:"Condition pour capter une station ?", v:"f_0 = {{1|2π√(LC)}} = F_p."},
 {r:"Capacité du circuit d'accord ?", v:"C = {{1|4π^{2}L·F_p^{2}}}."},
 {r:"Condition d'une bonne détection d'enveloppe ?", v:"T_p ≪ RC < T_s."},
 {r:"RC trop petite ? RC trop grande ?", v:"Trop petite : fortes ondulations. Trop grande : la tension ne suit pas l'enveloppe."}
];
ESSENTIEL['2bac/pc/modulation'] = [
 "λ = {{c|f}} ; une porteuse HF transporte l'information BF.",
 "u_S = k·[s(t) + U_0]·p(t) = A·[1 + m·cos(2πf_s·t)]·cos(2πF_p·t).",
 "m = {{S_m|U_0}} = {{U_max − U_min|U_max + U_min}} ; A = k·P_m·U_0.",
 "Bonne modulation : m < 1 et F_p ≫ f_s.",
 "Spectre : F_p − f_s, F_p, F_p + f_s.",
 "Réception : F_p = {{1|2π√(LC)}}, puis T_p ≪ RC < T_s, puis filtre passe-haut."
];

METHODES['2bac/pc/modulation'] = [
 {id:'expression', titre:"Établir l'expression de la tension modulée", quand:"« Montrer que u_S = A·[1 + m·cos(2πf_s·t)]·cos(2πF_p·t) ».",
  etapes:["Écrire u_S = k·u_1·u_2.", "Remplacer s(t) + U_0 = U_0 + S_m·cos(2πf_s·t) et p(t) = P_m·cos(2πF_p·t).", "Mettre U_0 en facteur dans le crochet.", "Identifier A = k·P_m·U_0 et m = {{S_m|U_0}}."],
  exemple:"k = 0,2 V^{−1}, P_m = 5 V, U_0 = 5 V, S_m = 2 V : A = 5 V et m = 0,4.",
  piege:"Mettre S_m en facteur : on obtient alors {{1|m}} au lieu de m.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 2 · Travail 1 : Ex 1 · Travail 2 : Ex 5 · Entraînement 1 : Ex 1, 4, 8 · Entraînement 2 : Ex 5"},
 {id:'courbe', titre:"Exploiter l'oscillogramme : f_s, F_p et m", quand:"Une courbe u_S(t) est donnée.",
  etapes:["Repérer l'enveloppe et mesurer T_s entre deux maximums : f_s = {{1|T_s}}.", "Compter n oscillations rapides dans T_s : F_p = n·f_s.", "Lire U_max et U_min sur l'enveloppe supérieure.", "Calculer m = {{U_max − U_min|U_max + U_min}} et A = {{U_max + U_min|2}}."],
  exemple:"T_s = 1 ms, n = 20, U_max = 4,5 V, U_min = 1,5 V : f_s = 1 kHz, F_p = 20 kHz, m = 0,5.",
  piege:"Lire f_s sur les oscillations rapides ; utiliser cette formule de m quand il y a surmodulation.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 3 · Travail 1 : Ex 1, 7 · Travail 2 : Ex 1, 7 · Entraînement 1 : Ex 1, 2, 4 · Entraînement 2 : Ex 1, 2, 4, 8"},
 {id:'qualite', titre:"Juger la qualité de la modulation", quand:"« La modulation est-elle de bonne qualité ? ».",
  etapes:["Calculer m avec S_m et U_0, ou avec la courbe.", "Comparer m à 1.", "Calculer {{F_p|f_s}} et le comparer à 10.", "Conclure avec les deux conditions. En mode XY : trapèze si m < 1."],
  exemple:"S_m = 3 V et U_0 = 2 V : m = 1,5 > 1, surmodulation.",
  piege:"Oublier la deuxième condition F_p ≫ f_s.",
  ex:"Application 1 : Ex 1, 4 · Application 2 : Ex 3, 5 · Travail 1 : Ex 3, 7 · Travail 2 : Ex 3, 7 · Entraînement 1 : Ex 2, 4, 6, 8 · Entraînement 2 : Ex 4, 5, 8"},
 {id:'spectre', titre:"Établir et lire un spectre de fréquences", quand:"Le spectre est donné ou demandé.",
  etapes:["Développer u_S avec cos a·cos b = ½·[cos(a + b) + cos(a − b)].", "Placer les trois raies F_p − f_s, F_p et F_p + f_s.", "Amplitudes : A au centre, {{A·m|2}} de chaque côté.", "Si le spectre est donné : m = 2 × {{raie latérale|raie centrale}}."],
  exemple:"Raies 98, 100 et 102 kHz ; amplitudes 1, 4 et 1 V : f_s = 2 kHz et m = 0,5.",
  piege:"Oublier le facteur 2 dans le calcul de m.",
  ex:"Application 2 : Ex 4 · Travail 1 : Ex 8 · Travail 2 : Ex 2, 8 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 1, 4"},
 {id:'accord', titre:"Régler le circuit d'accord LC", quand:"« Calculer C pour capter la station ».",
  etapes:["Écrire la condition f_0 = F_p.", "Isoler C = {{1|4π^{2}L·F_p^{2}}} avec 4π^{2} = 40.", "Convertir L en H et F_p en Hz.", "Vérifier que C est dans l'intervalle de réglage."],
  exemple:"L = 1 mH et F_p = 200 kHz : C = 6,25×10^{−10} F = 625 pF.",
  piege:"Oublier le carré de F_p ou laisser la fréquence en kHz.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 6 · Travail 1 : Ex 5 · Travail 2 : Ex 4, 6, 8 · Entraînement 1 : Ex 3, 5, 7, 9 · Entraînement 2 : Ex 2, 3, 7, 9"},
 {id:'detection', titre:"Choisir R ou C du détecteur d'enveloppe", quand:"« La démodulation est-elle de bonne qualité ? » ou choix d'un composant.",
  etapes:["Calculer T_p = {{1|F_p}} et T_s = {{1|f_s}}.", "Calculer τ = RC avec la même unité.", "Vérifier T_p ≪ τ < T_s.", "Pour choisir C : {{T_p|R}} ≪ C < {{T_s|R}}."],
  exemple:"T_p = 5 µs, T_s = 400 µs, R = 20 kΩ : C = 8 nF donne τ = 160 µs, c'est bon.",
  piege:"Comparer τ aux fréquences au lieu des périodes.",
  ex:"Application 1 : Ex 6 · Travail 1 : Ex 2, 6 · Travail 2 : Ex 8 · Entraînement 1 : Ex 3, 5, 9 · Entraînement 2 : Ex 3, 6, 9"}
];

AIDES['2bac/pc/modulation'] = {
 'application-1': [
  ["Vrai ou faux", "Porteuse : HF ; signal modulant : BF.", "Calcule m = {{S_m|U_0}} pour la question 4.", 'qualite'],
  ["Longueur d'onde", "λ = {{c|f}} avec f en hertz.", "L'antenne mesure {{λ|2}}.", 'accord'],
  ["Multiplieur", "Compare avec cos(2πf·t) pour trouver les fréquences.", "Mets U_0 en facteur ; U_max = A(1 + m).", 'expression'],
  ["Tension modulée", "T_s se lit entre deux maximums de l'enveloppe.", "Compte les oscillations rapides entre 0 et 2 ms.", 'courbe'],
  ["Capter une station", "f_0 doit être égale à F_p.", "Capacité divisée par 4 ⟹ fréquence multipliée par 2.", 'accord'],
  ["Détecteur d'enveloppe", "τ = RC en secondes.", "Compare τ à T_p et à T_s.", 'detection']
 ],
 'application-2': [
  ["QCM", "Relis la relation du multiplieur.", "m = {{S_m|U_0}} doit être inférieur à 1.", 'expression'],
  ["Identifier une expression", "Compare terme à terme avec la forme générale.", "S_m = m·U_0.", 'expression'],
  ["Trois modulations", "Regarde si l'enveloppe s'annule.", "Compte les oscillations rapides pendant 1 ms.", 'courbe'],
  ["Spectre", "La raie centrale est à F_p.", "{{A·m|2}} = 1 V avec A = 4 V.", 'spectre'],
  ["Tension de décalage", "m < 1 ⟺ U_0 > S_m.", "U_0 = {{S_m|m}}.", 'qualite'],
  ["Récepteur AM", "Sélection, détection, filtre.", "C = {{1|4π^{2}L·F_p^{2}}}.", 'accord']
 ],
 'travail-1': [
  ["Modulante et modulée", "U_0 est la valeur moyenne de u_1.", "A = {{U_max + U_min|2}}, puis P_m = {{A|k·U_0}}.", 'courbe'],
  ["Points du récepteur", "En B, la tension est toujours positive.", "En E, la valeur moyenne est nulle.", 'detection'],
  ["Trapèze", "Les valeurs extrêmes de X sont U_0 − S_m et U_0 + S_m.", "Si U_0 = S_m, alors m = 1.", 'qualite'],
  ["Message sonore", "La fréquence ne change pas pendant la propagation.", "Δt = {{d|c}}.", 'accord'],
  ["Domaine de réception", "f_0 diminue quand C augmente.", "Inductance × 4 ⟹ fréquence ÷ 2.", 'accord'],
  ["Condensateur du détecteur", "Calcule les trois valeurs de τ = RC.", "Fortes ondulations : τ trop petite.", 'detection'],
  ["Surmodulation", "U_max = A(1 + m) reste vraie.", "U_0 = {{S_m|m}}.", 'qualite'],
  ["Construire un spectre", "Développe avec la formule donnée.", "Raies latérales : {{A·m|2}}.", 'spectre']
 ],
 'travail-2': [
  ["Oscillogramme", "Multiplie le nombre de divisions par la sensibilité.", "F_p = n·f_s avec n oscillations dans T_s.", 'courbe'],
  ["Du spectre à l'expression", "f_s est l'écart entre deux raies.", "Compare les domaines occupés par les deux stations.", 'spectre'],
  ["Trois réglages", "Calcule m puis {{F_p|f_s}}.", "Il faut les deux conditions.", 'qualite'],
  ["Mesurer L", "Pars de f = {{1|2π√(LC)}} et élève au carré.", "La pente vaut 4π^{2}L ; convertis les pF en F.", 'accord'],
  ["Fonction affine", "Amplitude = k·P_m·s + k·P_m·U_0.", "La pente est k·P_m ; l'ordonnée à l'origine est k·P_m·U_0.", 'expression'],
  ["Sélectionner une station", "Le maximum de U donne f_0.", "Compare U à 200 kHz et à 240 kHz.", 'accord'],
  ["Amplitude nulle", "À t = 0, l'amplitude vaut A(1 + m).", "cos x = −½ pour x = {{2π|3}} et {{4π|3}}.", 'courbe'],
  ["Récepteur complet", "C = {{1|4π^{2}L·F_p^{2}}}.", "{{T_p|C_1}} ≪ R_1 < {{T_s|C_1}}.", 'detection']
 ],
 'entrainement-1': [
  ["National 2015 N", "Développe k·u_1·u_2 et mets U_0 en facteur.", "8 divisions entre deux maximums de l'enveloppe.", 'courbe'],
  ["National 2021 N", "u_2 varie entre U_0 − S_m et U_0 + S_m.", "3 périodes de u_1 par division.", 'qualite'],
  ["National 2025 N", "f_p = {{1|2π√(LC_1)}}.", "Compare τ = R_0·C_0 à T_s.", 'detection'],
  ["Étude complète", "Lis U_max = 7 V et U_min = 3 V.", "P_m = {{A|k·U_0}}.", 'courbe'],
  ["Réception", "La composante continue disparaît après le filtre.", "m se calcule avec les extrêmes de la courbe (1).", 'detection'],
  ["Trapèze", "Y = k·P_m·X sur le côté supérieur.", "Si U_0 = S_m, la figure est un triangle.", 'qualite'],
  ["Deux stations", "f_s est l'écart entre la raie centrale et une raie latérale.", "Vérifie si les deux domaines se recouvrent.", 'spectre'],
  ["Tension de décalage", "m = {{3|U_0}}.", "Trapèze : m < 1 ; triangle : m = 1.", 'qualite'],
  ["Petit récepteur", "F_p = {{c|λ}}.", "En parallèle, les capacités s'ajoutent.", 'accord']
 ],
 'entrainement-2': [
  ["National 2023 N", "Compte les oscillations rapides dans 1 ms.", "A = {{U_max + U_min|2}}.", 'courbe'],
  ["National 2026 N", "u_AM est la tension encore modulée.", "La tension détectée est toujours positive.", 'accord'],
  ["National 2026 R", "u_3 est obtenue après le filtre passe-haut.", "Calcule RC pour les trois condensateurs.", 'detection'],
  ["Oscillogramme et spectre", "15 oscillations rapides dans T_s.", "Raies : F_p − f_s, F_p, F_p + f_s.", 'spectre'],
  ["Exploiter une droite", "m = S_m × {{1|U_0}} : la pente est S_m.", "La limite correspond à m = 1.", 'qualite'],
  ["Détecteur d'enveloppe", "La diode est bloquée quand u_d est supérieure à u_e.", "τ = {{t|ln(4/2,8)}}.", 'detection'],
  ["Bouton de réglage", "C·f_0^{2} = {{1|4π^{2}L}}.", "Fréquences × 3 ⟹ inductance ÷ 9.", 'accord'],
  ["Corriger une surmodulation", "A(m + 1) = 4 et A(m − 1) = 1.", "Additionne ou soustrais les deux relations.", 'qualite'],
  ["Synthèse", "La valeur moyenne de u_BM est la composante continue.", "Pour 10 kHz, T_s = 100 µs.", 'detection']
 ]
};
SIMS['2bac/pc/modulation'] = 'am';

/* ===== 2ème Bac SM – Physique – Dipôle RL ===== */
FLASH['2bac/sm/rl'] = [
 {r:"Tension aux bornes d'une bobine (convention récepteur) ?", v:"u_L = r·i + L·{{di|dt}} ; i est continue, u_L peut sauter."},
 {r:"Établissement : équation et solution en i ?", v:"τ·{{di|dt}} + i = I_0 ; i = I_0(1 − e^{−t/τ}), I_0 = {{E|R + r}}, τ = {{L|R + r}}."},
 {r:"Établissement : u_L(t) ?", v:"u_L = r·I_0 + R·I_0·e^{−t/τ} : de E à r·I_0."},
 {r:"Rupture (K en position 2) : i, u_R, u_L ?", v:"i = I_0·e^{−t/τ} ; u_R = R·I_0·e^{−t/τ} ; u_L = −u_R."},
 {r:"Droite {{di|dt}} = f(i) à l'établissement ?", v:"{{di|dt}} = {{E|L}} − {{i|τ}} : pente −{{1|τ}}, ordonnée {{E|L}}, zéro en I_0."},
 {r:"Linéariser l'établissement en i ?", v:"ln(I_0 − i) = ln I_0 − {{t|τ}} ; ou ln(1 − {{i|I_0}}) = −{{t|τ}}."},
 {r:"Linéariser l'établissement en u_L ?", v:"ln(u_L − r·I_0) = ln(R·I_0) − {{t|τ}}."},
 {r:"Linéariser la rupture ?", v:"ln i = ln I_0 − {{t|τ}} ; de même ln u_R."},
 {r:"Tangente à i(t) en une date t_1 quelconque ?", v:"Elle coupe l'asymptote I_0 à t_1 + τ, car {{di|dt}} = {{I_0 − i|τ}}."},
 {r:"Date où u_R = u_L (établissement) ?", v:"i = {{E|2R}} ⟹ t = τ·ln{{2R|R − r}} ; la tension commune vaut {{E|2}}."},
 {r:"u_L = f(i) à l'établissement ?", v:"u_L = E − R·i : droite de pente −R, de (0 ; E) à (I_0 ; r·I_0)."},
 {r:"Énergie magnétique pendant la rupture ?", v:"E_m = E_m0·e^{−2t/τ} : moitié à {{τ ln2|2}} ; tangente à l'origine en {{τ|2}}."},
 {r:"Énergie magnétique à l'établissement ?", v:"E_m = E_m∞(1 − e^{−t/τ})^{2} : 40 % à t = τ ; 25 % à τ·ln2 ; tangente horizontale en 0."},
 {r:"Bilan de puissance (établissement) ?", v:"E·i = (R + r)·i^{2} + {{d|dt}}(½·L·i^{2})."},
 {r:"Puissance magnétique maximale ?", v:"P_m = E·i − R_T·i^{2} maximale pour i = {{I_0|2}} : {{E^{2}|4R_T}}, à t = τ·ln2."},
 {r:"Diode en parallèle avec la bobine seule ?", v:"Rupture dans la maille bobine-diode : τ' = {{L|r}} ; u_R = 0 ; u_L = 0 (diode idéale)."},
 {r:"Surtension à l'ouverture ?", v:"Bobine fermée sur R' : u_L(0⁺) = −R'·I_0, très grande si R' est grande ⟹ étincelle."},
 {r:"Courant triangulaire et bobine (L, r) ?", v:"u_L = r·i + L·{{di|dt}} : créneaux inclinés ; le saut Δu_L = L·Δ({{di|dt}}) donne L."},
 {r:"Passage d'un régime permanent à un autre ?", v:"i = I_2 + (I_1 − I_2)·e^{−t/τ} : même τ, i(0) = I_1 par continuité."},
 {r:"E_m = f(i^{2}) ?", v:"Droite passant par l'origine de pente {{L|2}}."}
];

ESSENTIEL['2bac/sm/rl'] = [
 "u_L = r·i + L·{{di|dt}} ; i continue ; τ = {{L|R + r}} ; I_0 = {{E|R + r}}.",
 "Établissement : τ·{{dy|dt}} + y = y_∞ ; u_L = r·I_0 + R·I_0·e^{−t/τ} ; rupture : τ·{{dy|dt}} + y = 0, u_L = −R·i.",
 "Linéarisations : ln(I_0 − i), ln(u_L − r·I_0), ln i, ln u_R : droites de pente −{{1|τ}}.",
 "{{di|dt}} = {{I_0 − i|τ}} : droite {{di|dt}} = f(i) et tangente en t_1 qui atteint I_0 à t_1 + τ.",
 "E_m = ½·L·i^{2} ; rupture : E_m0·e^{−2t/τ} ; bilan : E·i = R_T·i^{2} + {{dE_m|dt}}.",
 "Diode sur la bobine seule : τ' = {{L|r}} ; sans protection : u_L(0⁺) = −R'·I_0 (surtension)."
];

METHODES['2bac/sm/rl'] = [
 {id:'bobine', titre:"Exploiter u_L = r·i + L·di/dt", quand:"Courant triangulaire ou en dents de scie, saut de tension, continuité de i.",
  etapes:["Flécher u_L en convention récepteur.",
   "Calculer {{di|dt}} sur chaque portion (i = {{u_R|R}} si on visualise u_R).",
   "Bobine idéale : u_L = L·{{di|dt}} ; sinon le terme r·i incline les paliers.",
   "Au changement de pente, seul L·{{di|dt}} saute : Δu_L = L·Δ({{di|dt}})."],
  exemple:"{{di|dt}} = ±20 A/s, saut de 4 V ⟹ L = {{4|40}} = 0,1 H.",
  piege:"Oublier r·i ; confondre amplitude de u_R et variation totale (2U_Rm).",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 7 · Entraînement 1 : Pb 2"},
 {id:'eqdiff', titre:"Établir l'équation différentielle et la résoudre", quand:"Établissement, rupture, passage d'un régime à un autre, grandeur i, u_R ou u_L.",
  etapes:["Loi d'additivité : u_R + u_L = E (ou 0, ou équation de la maille parcourue).",
   "Exprimer i en fonction de la grandeur demandée.",
   "Écrire τ·{{dy|dt}} + y = y_∞ et identifier τ et y_∞.",
   "Solution y = y_∞ + (y(0) − y_∞)·e^{−t/τ} ; y(0) se déduit de la continuité de i."],
  exemple:"Établissement en u_L : u_L(0) = E, u_L(∞) = r·I_0 ⟹ u_L = r·I_0 + R·I_0·e^{−t/τ}.",
  piege:"Utiliser la continuité de u_L ; oublier r dans τ ; mauvaise maille à la rupture.",
  ex:"Travail 1 : Ex 1 à 6 · Travail 2 : Ex 1, 3, 4 · Entraînement 2 : Pb 1, 6"},
 {id:'lineaire', titre:"Exploiter une linéarisation", quand:"Graphe de ln(…) en fonction de t, ou di/dt = f(i), u_L = f(i), E_m = f(i²).",
  etapes:["Partir de la solution et isoler l'exponentielle.",
   "Prendre le logarithme : ln y = ln y_0 − {{t|τ}}.",
   "Ordonnée à l'origine ⟹ y_0 ; pente ⟹ −{{1|τ}}.",
   "Pour {{di|dt}} = f(i) : ordonnée {{E|L}}, zéro I_0, pente −{{1|τ}}."],
  exemple:"ln(u_L − 2) : ordonnée 2,08 ⟹ R·I_0 = 8 V ; pente −250 s⁻¹ ⟹ τ = 4 ms.",
  piege:"Pente calculée avec t en ms ; ln d'une grandeur non adimensionnée sans préciser l'unité.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 3, 4, 5 · Travail 1 : Ex 3, 5, 8, 9 · Entraînement 1 : Pb 4"},
 {id:'courbe', titre:"Exploiter une courbe ou un oscillogramme", quand:"i(t), u_R(t), u_L(t), deux voies, tangente en un point.",
  etapes:["Identifier la phase et chaque voie (valeurs à t = 0 et finale).",
   "Lire I_0 (ou R·I_0, r·I_0) ⟹ r.",
   "τ : 63 % / 37 %, tangente à l'origine, ou tangente en t_1 qui atteint I_0 à t_1 + τ.",
   "L = τ(R + r) ; vérifier avec la pente {{E|L}} à l'origine."],
  exemple:"Tangente en t_1 = 4 ms atteignant I_0 à 10 ms ⟹ τ = 6 ms.",
  piege:"Lire τ sur u_L sans tenir compte de r·I_0 (63 % de la variation, pas de la valeur).",
  ex:"Application 1 : Ex 6 · Travail 1 : Ex 1, 2, 6 · Travail 2 : Ex 1, 5 · Entraînement 2 : Pb 4"},
 {id:'rupture', titre:"Étudier une rupture (diode, résistance de décharge)", quand:"Ouverture de K, position 2, diode en parallèle, surtension.",
  etapes:["Repérer la maille parcourue par le courant de la bobine après l'ouverture.",
   "Écrire la loi des mailles : τ = {{L|résistance de la maille}}.",
   "i(0⁺) = I_0 ; u_L(0⁺) = −(résistance extérieure)·I_0.",
   "Diode sur la bobine seule : τ' = {{L|r}}, u_L = 0."],
  exemple:"Bobine fermée sur R' = 2 kΩ, I_0 = 0,6 A ⟹ u_L(0⁺) = −1200 V.",
  piege:"Garder E dans l'équation ; oublier que le courant change de sens dans la branche extérieure.",
  ex:"Application 2 : Ex 2, 6 · Travail 1 : Ex 4 · Entraînement 1 : Pb 1, 3, 5 · Entraînement 2 : Pb 5"},
 {id:'energie', titre:"Énergie et bilan de puissance", quand:"E_m(t), énergie dissipée, puissances P_g, P_J, P_m.",
  etapes:["E_m = ½·L·i^{2} ; à la rupture, E_m0 se partage entre les résistances au prorata.",
   "Rupture : E_m = E_m0·e^{−2t/τ} ; établissement : E_m∞(1 − e^{−t/τ})^{2}.",
   "Bilan : multiplier la loi des mailles par i.",
   "P_m = E·i − R_T·i^{2} maximale pour i = {{I_0|2}}."],
  exemple:"E_m0 = 12 mJ, R = 20 Ω, r = 10 Ω ⟹ E_R = {{20|30}}×12 = 8 mJ.",
  piege:"Écrire E_m ∝ e^{−t/τ} (c'est e^{−2t/τ}) ; 63 % d'énergie à τ (c'est 40 %).",
  ex:"Application 1 : Ex 7 · Application 2 : Ex 7 · Travail 2 : Ex 7 · Entraînement 1 : Pb 1 · Entraînement 2 : Pb 3, 7"}
];

AIDES['2bac/sm/rl'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris la relation qui justifie chaque affirmation.", "i continue, u_L discontinue.", 'bobine'],
  ["Expression de i(t)", "Identifie I_0 et {{1|τ}} dans l'expression.", "E = R_T·I_0 ; à t = 0 : {{di|dt}} = {{E|L}}.", 'eqdiff'],
  ["Courant en dents de scie", "u_L = L·{{di|dt}} sur chaque portion.", "Attention au signe de la pente.", 'bobine'],
  ["Équation en u_R", "i = {{u_R|R}} dans la loi des mailles.", "Identifie α et A.", 'eqdiff'],
  ["Linéarisation ln(I_0 − i)", "Ordonnée : ln I_0 ; pente : −{{1|τ}}.", "Puis r et L.", 'lineaire'],
  ["Tangente en un point", "{{di|dt}} = {{I_0 − i|τ}}.", "La tangente atteint I_0 à t_1 + τ.", 'courbe'],
  ["Bilan de puissance", "Multiplie la loi des mailles par i.", "P_m maximale pour i = {{I_0|2}}.", 'energie']
 ],
 'application-2': [
  ["QCM", "Justifie chaque choix par une relation.", "E_m ∝ i^{2}.", 'eqdiff'],
  ["Rupture : trois grandeurs", "u_R + u_L = 0 ; i = I_0·e^{−t/τ}.", "Énergie dissipée dans R : prorata {{R|R + r}}.", 'rupture'],
  ["Linéarisation de la rupture", "ln i = ln I_0 − {{t|τ}}.", "E = (R + r)·I_0.", 'lineaire'],
  ["Rupture di/dt = f(i)", "{{di|dt}} = −{{i|τ}} : droite par l'origine.", "u_L(0⁺) = −R·I_0.", 'lineaire'],
  ["Droite u_L = f(i)", "u_L = E − R·i.", "Extrémité : (I_0 ; r·I_0).", 'lineaire'],
  ["Position de la diode", "Cherche la maille parcourue à l'ouverture.", "Diode sur la bobine seule : τ' = {{L|r}}.", 'rupture'],
  ["Énergie et u_R", "i = {{u_R|R}} donc E_m = {{L·u_R^{2}|2R^{2}}}.", "Lis u_R sur la courbe à la date demandée.", 'energie']
 ],
 'travail-1': [
  ["Établissement en i", "Remplace la solution dans l'équation.", "u_R = u_L ⟺ i = {{E|2R}}.", 'eqdiff'],
  ["Oscilloscope, u_R", "Y_1 donne E, Y_2 donne u_R.", "u_L = E − u_R.", 'courbe'],
  ["Équation en u_L", "i = {{E − u_L|R}}.", "ln(u_L − r·I_0) : ordonnée ln(R·I_0).", 'lineaire'],
  ["Rupture avec diode", "Maille R + bobine + diode.", "À t = 0⁺ : u_L = r·I_0 + L·{{di|dt}} = −R·I_0.", 'rupture'],
  ["Rupture en u_R", "ln u_R = ln u_R(0) − {{t|τ}}.", "I_0 = {{u_R(0)|R}}.", 'lineaire'],
  ["u_L sur un cycle", "Établissement : de E à r·I_0 ; rupture : saut à −R·I_0.", "Condition : {{T|2}} ≥ 5τ.", 'courbe'],
  ["Courant triangulaire", "Saut Δu_L = L·Δ({{di|dt}}).", "Pente du palier : r·{{di|dt}}.", 'bobine'],
  ["Deux droites di/dt = f(i)", "Ordonnée commune {{E|L}}.", "Zéro : I_0 ; R_T = {{E|I_0}}.", 'lineaire'],
  ["Tableau et linéarisation", "y = ln(1 − {{i|I_0}}) = −{{t|τ}}.", "E_m(τ) ≈ 40 % de E_m∞.", 'lineaire']
 ],
 'travail-2': [
  ["u_R et u_L ensemble", "À t = 0 : u_R = 0 et u_L = E.", "Au croisement : u = {{E|2}}.", 'courbe'],
  ["u_L = f(i)", "u_L = E − R·i.", "{{di|dt}} = {{I_0 − i|τ}}.", 'lineaire'],
  ["Bobine idéale, ln u_L", "u_L = E·e^{−t/τ}.", "u_R = 2u_L ⟺ u_L = {{E|3}}.", 'lineaire'],
  ["Expression à la rupture", "u_L = −R·i à la rupture.", "R + r = {{E|I_0}}.", 'rupture'],
  ["Rupture anticipée", "i(t_1) = I_0(1 − e^{−2}).", "u_L saute de E − R·i_1 à −R·i_1.", 'rupture'],
  ["Relais temporisé", "Résous I_0(1 − e^{−Δt/τ}) = i_s.", "Il faut I_0 > i_s.", 'eqdiff'],
  ["E_m pendant la rupture", "E_m = E_m0·e^{−2t/τ}.", "La tangente coupe l'axe à {{τ|2}}.", 'energie'],
  ["Comparer deux bobines", "Calcule I_0, τ, r et L pour chacune.", "E_m dépend de L et de I_0^{2}.", 'courbe'],
  ["Vrai ou faux", "τ = {{L|R + r}}, I_0 = {{E|R + r}}.", "E_m(τ) = 0,63^{2}·E_m∞.", 'eqdiff']
 ],
 'entrainement-1': [
  ["Bobine et bilan", "Tangente : pente {{RE|L}} pour u_R.", "Diode sur la bobine : τ' = {{L|r}}.", 'energie'],
  ["Inductance au GBF", "{{du_R|dt}} = {{4U_Rm|T}}.", "L = {{R·T·U_L|4U_Rm}}.", 'bobine'],
  ["Surtension", "Maille bobine + R'.", "u_L(0⁺) = −R'·I_0.", 'rupture'],
  ["Deux graphes non usuels", "E_m = {{L|2}}·i^{2}.", "ln({{di|dt}}) = ln{{E|L}} − {{t|τ}}.", 'lineaire'],
  ["Deux lampes", "Branche de la bobine : τ = {{L|R_ℓ + r}}.", "À l'ouverture, une seule maille de quatre dipôles.", 'rupture'],
  ["QCM justifié", "Justifie chaque choix par une relation.", "E_m ∝ e^{−2t/τ} à la rupture.", 'eqdiff']
 ],
 'entrainement-2': [
  ["Changement de régime", "i = I_2 + (I_1 − I_2)·e^{−t/τ}.", "τ : 63 % de la variation totale.", 'eqdiff'],
  ["Condensateur et bobine", "Chaque branche est soumise à E.", "{{di|dt}} = 0 pour trouver t_m.", 'eqdiff'],
  ["Puissances", "P_g = P_J + P_m.", "P_m maximale pour i = {{I_0|2}}.", 'energie'],
  ["Tangente en t_1", "{{di|dt}} = {{I_0 − i|τ}}.", "Tangente : I_0 atteint à t_1 + τ.", 'courbe'],
  ["Deux ruptures", "τ_a = {{L|R + r}} ; τ_b = {{L|r}}.", "Pente la plus forte : τ le plus petit.", 'rupture'],
  ["Équations données", "Forme τ·{{di|dt}} + i = I_0.", "E_m divisée par 100 : t = τ'·ln10.", 'eqdiff'],
  ["E_m à l'établissement", "E_m = E_m∞(1 − e^{−t/τ})^{2}.", "Tangente horizontale car i(0) = 0.", 'energie']
 ]
};
SIMS['2bac/sm/rl'] = 'rl';

FLASH['2bac/sm/rlc'] = [
 {r:"Oscillations libres d'un circuit RLC : définition ?", v:"Décharge d'un condensateur chargé dans une bobine, sans générateur dans le circuit."},
 {r:"Les régimes selon la résistance totale ?", v:"Nulle : périodique ; faible : pseudo-périodique ; R_c : critique ; plus grande : apériodique."},
 {r:"Équation différentielle en u_C ?", v:"{{d^{2}u_C|dt^{2}}} + {{R + r|L}}·{{du_C|dt}} + {{1|LC}}·u_C = 0."},
 {r:"Équation différentielle en i ou en u_R ?", v:"On dérive L·{{di|dt}} + (R + r)·i + u_C = 0 : mêmes coefficients que pour u_C."},
 {r:"Grandeurs continues à la fermeture du circuit ?", v:"u_C et i. Les tensions u_L et {{di|dt}} peuvent être discontinues."},
 {r:"Pente de i(t) à l'origine (charge sous E) ?", v:"i(0) = 0 et u_C(0) = E ⟹ ({{di|dt}})(0) = −{{E|L}}, quelle que soit la résistance."},
 {r:"Période propre T_0 ?", v:"T_0 = 2π√(LC) ; on la démontre en reportant la solution dans l'équation."},
 {r:"Comment trouver φ ?", v:"cos φ avec la valeur à t = 0, puis le signe de sin φ avec le sens de variation à t = 0."},
 {r:"u_C augmente à t = 0 : signe de sin φ ?", v:"{{du_C|dt}}(0) = −{{2π|T_0}}·U_m·sin φ > 0 ⟹ sin φ < 0."},
 {r:"Relation entre I_m, Q_m et U_m (LC idéal) ?", v:"I_m = {{2π|T_0}}·Q_m = U_m·√(C/L)."},
 {r:"Amplitude si u_C(0) = U_0 et i(0) = I_0 (LC idéal) ?", v:"C·U_m^{2} = C·U_0^{2} + L·I_0^{2}."},
 {r:"Énergie totale et sa dérivée (RLC) ?", v:"E_T = ½·C·u_C^{2} + ½·L·i^{2} ; {{dE_T|dt}} = −(R + r)·i^{2}."},
 {r:"Où sont les paliers de E_T(t) ?", v:"Aux instants où i = 0, donc aux extremums de u_C. Ils sont séparés de {{T|2}}."},
 {r:"E_m en fonction du temps (LC, i(0) = 0) ?", v:"E_m = {{E_T|2}}·[1 − cos({{4π|T_0}}·t)], de période {{T_0|2}}."},
 {r:"Première date où E_m = 3·E_e (i(0) = 0) ?", v:"E_m = {{3|4}}·E_T ⟹ sin({{2π|T_0}}·t) = {{√3|2}} ⟹ t = {{T_0|6}}."},
 {r:"Droite i^{2} en fonction de u_C^{2} (LC) ?", v:"i^{2} = I_m^{2} − {{C|L}}·u_C^{2} : pente −{{C|L}}, ordonnée à l'origine I_m^{2}."},
 {r:"Parabole E_m en fonction de u_C (LC) ?", v:"E_m = E_T − ½·C·u_C^{2} : sommet E_T, pente de la tangente −C·u_C."},
 {r:"Dimension de R_c ?", v:"[L] = [R][T] et [C] = {{[T]|[R]}} ⟹ √(L/C) est homogène à une résistance."},
 {r:"Bilan de puissance avec u_G = k·i ?", v:"{{dE_T|dt}} = (k − R − r)·i^{2} : constante si k = R + r, croissante si k > R + r."},
 {r:"Capacité inconnue avec C' en parallèle ?", v:"T_2^{2} / T_1^{2} = {{C + C'|C}} ⟹ C = {{T_1^{2}|T_2^{2} − T_1^{2}}}·C'."}
];

ESSENTIEL['2bac/sm/rlc'] = [
 "u_L + u_R + u_C = 0 ; u_C et i sont continues, u_L ne l'est pas forcément.",
 "RLC : {{d^{2}u_C|dt^{2}}} + {{R + r|L}}·{{du_C|dt}} + {{1|LC}}·u_C = 0 ; mêmes coefficients pour q, i et u_R.",
 "LC : u_C = U_m·cos({{2π|T_0}}·t + φ), T_0 = 2π√(LC), I_m = U_m·√(C/L) ; sin φ a le signe opposé à {{du_C|dt}}(0).",
 "Énergie : constante pour LC ; {{dE_T|dt}} = −(R + r)·i^{2} pour RLC, nulle quand i = 0.",
 "Courbe non usuelle : écrire la relation entre les deux grandeurs, puis identifier pente et ordonnée à l'origine.",
 "Entretien : u_G = k·i avec k = R + r ; {{dE_T|dt}} = (k − R − r)·i^{2}."
];

METHODES['2bac/sm/rlc'] = [
 {id:'eqdiff', titre:"Établir l'équation différentielle (u_C, q, i ou u_R)", quand:"« Établir l'équation différentielle vérifiée par … ».",
  etapes:["Flécher i, puis les tensions en convention récepteur.",
   "Loi d'additivité : u_L + u_R + u_C = 0 (ou = k·i avec un générateur d'entretien).",
   "En u_C ou q : i = C·{{du_C|dt}} = {{dq|dt}}. En i ou u_R : dériver la loi d'additivité et utiliser {{du_C|dt}} = {{i|C}}.",
   "Diviser pour que le coefficient de la dérivée seconde soit 1."],
  exemple:"{{d^{2}u_R|dt^{2}}} + {{R + r|L}}·{{du_R|dt}} + {{1|LC}}·u_R = 0.",
  piege:"Oublier r ; écrire i = {{u_L|L}} ; garder E après le basculement.",
  ex:"Application 1 : Ex 4, 5 · Application 2 : Ex 2 · Travail 1 : Ex 1, 2 · Travail 2 : Ex 4 · Entraînement 1 : Ex 1, 3, 5 · Entraînement 2 : Ex 1, 2, 3, 6"},
 {id:'phase', titre:"Trouver U_m, T_0 et φ, puis i(t)", quand:"La solution sinusoïdale est donnée avec des conditions initiales quelconques.",
  etapes:["Lire U_m et T_0 sur la courbe, ou calculer U_m par la conservation de l'énergie.",
   "cos φ = {{u_C(0)|U_m}} : deux valeurs possibles.",
   "Signe de {{du_C|dt}}(0) ou de i(0) ⟹ signe de sin φ ⟹ une seule valeur.",
   "Dériver : i = −I_m·sin({{2π|T_0}}·t + φ) avec I_m = {{2π|T_0}}·C·U_m."],
  exemple:"u_C(0) = 4 V, U_m = 8 V, u_C croissante : φ = −{{π|3}}.",
  piege:"Donner φ avec le cosinus seul ; confondre φ de u_C et φ de i.",
  ex:"Application 1 : Ex 2 · Application 2 : Ex 2 · Travail 1 : Ex 2, 7 · Travail 2 : Ex 2 · Entraînement 1 : Ex 5 · Entraînement 2 : Ex 4, 5"},
 {id:'graphe', titre:"Exploiter une courbe non usuelle", quand:"La courbe donnée n'est pas u_C(t) : i^{2} = f(u_C^{2}), E_m = f(u_C), ln, N_0^{2} = f({{1|C}}) …",
  etapes:["Écrire la relation littérale entre les deux grandeurs des axes.",
   "La mettre sous la forme y = a·x + b (ou reconnaître une parabole, une ellipse).",
   "Identifier la pente, l'ordonnée à l'origine et les extrémités.",
   "Convertir les unités des axes avant de calculer."],
  exemple:"N_0^{2} = {{1|4π^{2}L}}·{{1|C}} : la pente donne L.",
  piege:"Lire la pente en carreaux ; oublier les puissances de 10 écrites sur les axes.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 5, 6, 8 · Travail 2 : Ex 1 · Entraînement 1 : Ex 3, 4, 6 · Entraînement 2 : Ex 1, 2, 4, 7"},
 {id:'energie', titre:"Faire un bilan d'énergie", quand:"Énergie dissipée, répartition E_e / E_m, tangente à E_T(t).",
  etapes:["Écrire E_T = ½·C·u_C^{2} + ½·L·i^{2}.",
   "Choisir des instants où l'un des deux termes est nul, sinon garder les deux.",
   "Circuit LC : E_T constante. Circuit RLC : E_J = E_T(t_1) − E_T(t_2).",
   "Puissance dissipée à un instant : (R + r)·i^{2} = −{{dE_T|dt}} (tangente)."],
  exemple:"Maximums successifs dans un rapport 0,9 : énergie multipliée par 0,81, soit 19 % dissipés.",
  piege:"Négliger ½·L·i^{2} quand u_C n'est pas extrémale ; oublier le carré dans le rapport des énergies.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 3, 5 · Travail 1 : Ex 1, 3, 4, 6 · Travail 2 : Ex 1, 3, 4 · Entraînement 1 : Ex 2, 3, 4, 6, 7 · Entraînement 2 : Ex 1, 3, 7"},
 {id:'regime', titre:"Régimes, R_c et entretien", quand:"Résistance variable, régime critique admis, générateur u_G = k·i.",
  etapes:["Calculer la résistance totale R_T = R + r.",
   "Comparer R_T à la valeur R_c = 2√(L/C) donnée par l'énoncé.",
   "Valeur minimale de R sans oscillation : R = R_c − r.",
   "Entretien : k = R + r annule le terme d'amortissement."],
  exemple:"L = 0,1 H, C = 2,5 µF, r = 15 Ω : R_c = 400 Ω et R = 385 Ω.",
  piege:"Comparer R au lieu de R + r ; utiliser R_c sans que l'énoncé la donne ou la fasse justifier.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 4 · Travail 1 : Ex 3 · Travail 2 : Ex 6, 7 · Entraînement 1 : Ex 1, 3 · Entraînement 2 : Ex 1, 3, 6"}
];

AIDES['2bac/sm/rlc'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris chaque fois une relation : T_0, u_L + u_C = 0, {{dE_T|dt}}.", "i = 0 n'entraîne pas {{di|dt}} = 0.", 'energie'],
  ["Phase à l'origine", "cos φ = {{u_C(0)|U_m}}.", "u_C augmente à t = 0 : quel est le signe de sin φ ?", 'phase'],
  ["Énergie en fonction de i^{2}", "E_T est constante : E_e = E_T − E_m.", "La pente vaut −{{L|2}} ; attention au facteur 10⁻⁴.", 'graphe'],
  ["Équation en u_R", "Dérive la loi d'additivité et remplace i par {{u_R|R}}.", "À t = 0 : u_L = −u_C − u_R avec i = 0.", 'eqdiff'],
  ["Bilan de puissance", "u_G = k·i dans la loi d'additivité.", "Factorise i dans {{dE_T|dt}}.", 'regime']
 ],
 'application-2': [
  ["QCM justifié", "Deux condensateurs identiques en série : {{C|2}}.", "½·C·U_m^{2} = ½·L·I_m^{2}.", 'energie'],
  ["De l'intensité à la charge", "Quand i est maximale, u_L = 0, donc u_C = 0.", "Dérive la fonction q(t) proposée et compare avec i(t).", 'phase'],
  ["Pertes successives", "Aux maximums de u_C, i = 0.", "Compare les rapports {{9|12}} et {{6,75|9}}.", 'energie'],
  ["Résistance critique", "[L] = [R][T] et [C] = {{[T]|[R]}}.", "Compare R + r à R_c, pas R seule.", 'regime'],
  ["Période des énergies", "Remplace x par {{2π|T_0}}·t dans la formule donnée.", "{{E_m|E_e}} = tan^{2}({{2π|T_0}}·t).", 'energie']
 ],
 'travail-1': [
  ["Exploiter u_R(t)", "i = {{u_R|R}} : la pente de u_R donne {{di|dt}}.", "Au minimum de u_R, {{di|dt}} = 0.", 'eqdiff'],
  ["Rupture du courant", "Avant l'ouverture : u_L = 0, donc u_C = 0.", "L'énergie de départ est ½·L·I_m^{2}.", 'phase'],
  ["Trois régimes", "Compare chaque résistance à R_c.", "Pour la courbe (c), i n'est pas nulle à 1 ms.", 'regime'],
  ["Énergie magnétique", "La période de E_m est {{T_0|2}}.", "E_m = 3·E_e ⟹ E_m = {{3|4}}·E_T.", 'energie'],
  ["i^{2} et u_C^{2}", "Divise la conservation de l'énergie par {{L|2}}.", "La pente vaut −{{C|L}}.", 'graphe'],
  ["Décroissance des maximums", "ln U_n = ln U_0 − n·δ.", "E_n est proportionnelle à U_n^{2}.", 'graphe'],
  ["Charge et courant initiaux", "cos φ = {{q(0)|Q_m}} et q augmente à t = 0.", "i(0) = −I_m·sin φ.", 'phase'],
  ["Fréquence propre", "N_0^{2} = {{1|4π^{2}L}}·{{1|C}}.", "Série : {{C|2}} ; parallèle : 2C.", 'graphe']
 ],
 'travail-2': [
  ["Intensité en fonction de la tension", "cos^{2} + sin^{2} = 1.", "Au départ i = 0 et u_C = U_m ; ensuite i est négative.", 'graphe'],
  ["Conditions initiales", "½·C·U_m^{2} = ½·C·U_0^{2} + ½·L·I_0^{2}.", "i(0) > 0 ⟹ sin φ < 0.", 'phase'],
  ["Tangente à E_T(t)", "En M, u_C = 0 : toute l'énergie est magnétique.", "Pente de (Δ) = −r·i^{2}.", 'energie'],
  ["Deux décharges", "La courbe sans oscillation est celle du dipôle RC.", "Énergie divisée par 2 ⟹ tension divisée par √2.", 'energie'],
  ["Deux capacités", "Parallèle : somme ; série : {{C_1·C_2|C_1 + C_2}}.", "Somme et produit connus ⟹ équation du second degré.", 'graphe'],
  ["Régler k", "{{dE_T|dt}} = (k − R_T)·i^{2}.", "Énergie constante ⟹ k = R_T.", 'regime'],
  ["Défibrillateur", "R = 2√(L/C) ⟹ C = {{4L|R^{2}}}.", "Au maximum de |i|, sa dérivée est nulle.", 'regime'],
  ["Détecteur de métaux", "N est proportionnelle à {{1|√L}}.", "N a diminué, donc L a augmenté.", 'graphe']
 ],
 'entrainement-1': [
  ["National 2019 (rattrapage)", "Condensateurs en série : {{1|C_e}} = {{1|C_1}} + {{1|C_2}}.", "Entretien : k = R_2 + r.", 'eqdiff'],
  ["National 2023 (rattrapage)", "À t = 0, i = 0 donc u = E_0 ; en régime permanent u = r·i.", "Lis E_e et i à la même date pour calculer E_t.", 'energie'],
  ["Puissance dissipée", "P = (R + r)·i^{2} : droite passant par l'origine.", "P_{moy} = {{E_J|T}}.", 'graphe'],
  ["Parabole d'énergie", "E_m = E_T − ½·C·u_C^{2}.", "La pente de la tangente au point M est −C·u_C.", 'graphe'],
  ["Phase et courant initial", "u_C(0) = 5 V et u_C diminue.", "L·{{di|dt}} = −u_C à tout instant.", 'phase'],
  ["Linéarisation de l'énergie", "ln({{E_T|E_0}}) = −{{r|L}}·t.", "À un multiple de T_0, u_C est maximale et i = 0.", 'graphe'],
  ["Changer de condensateur", "La période de E_e est {{T_0|2}}.", "Capacité × 4 : énergie × 4, période × 2.", 'energie']
 ],
 'entrainement-2': [
  ["National 2020 (normale)", "i = {{E|R_0}} − {{q|R_0·C}}.", "A > 2√B donne la condition sur R + r.", 'regime'],
  ["National 2025 (normale)", "Condensateurs en série : même charge, C_1·u_{C1} = C_2·u_{C2}.", "ln(u_R) = ln E − {{t|τ}} est une droite.", 'graphe'],
  ["Du dipôle RL aux oscillations", "Régime permanent : I_0 = {{E|R + r}}.", "P = u_G·i = k·i^{2}.", 'regime'],
  ["Charge puis décharge", "{{du_C|dt}} = 0 quand u_C = E.", "La période de E_m est {{T_0|2}}.", 'graphe'],
  ["Changer de bobine", "De 0 à 2 ms : une demi-période du premier circuit.", "À t_1, i = 0 : l'énergie est toute dans le condensateur.", 'phase'],
  ["Deux inconnues", "Fais le rapport T_2^{2} / T_1^{2}.", "λ > ω_0 donne R + r > 2√(L/C).", 'eqdiff'],
  ["Dérivée seconde", "{{d^{2}u_C|dt^{2}}} = −{{1|LC}}·u_C.", "u_C reste entre −U_m et +U_m.", 'graphe']
 ]
};
SIMS['2bac/sm/rlc'] = 'rlc';

/* ===== 2ème Bac SM – Physique – Modulation d'amplitude ===== */
FLASH['2bac/sm/modulation'] = [
 {r:"Relation entre longueur d'onde et fréquence ? Taille d'une antenne ?", v:"λ = {{c|f}} ; antenne de l'ordre de {{λ|2}}."},
 {r:"Pourquoi moduler ? (3 raisons)", v:"Antenne trop grande en basse fréquence, brouillage entre stations, amortissement des signaux BF."},
 {r:"Dimension de k ?", v:"[k] = {{[U]|[U]^{2}}} = [U]^{−1} : k s'exprime en V^{−1}."},
 {r:"Amplitude en fonction de s(t) ?", v:"U_m = α·s + β avec α = k·P_m et β = k·P_m·U_0 : fonction affine."},
 {r:"Où la droite U_m = f(s) coupe-t-elle l'axe ?", v:"En s = −U_0."},
 {r:"Expression de la tension modulée ?", v:"u_S = A·[1 + m·cos(2πf_s·t)]·cos(2πF_p·t)."},
 {r:"Expressions de A et de m ?", v:"A = k·P_m·U_0 et m = {{S_m|U_0}}."},
 {r:"Rapport {{U_max|U_min}} en fonction de m ?", v:"{{1 + m|1 − m}} pour m < 1."},
 {r:"m et A à partir de la courbe ?", v:"m = {{U_max − U_min|U_max + U_min}} ; A = {{U_max + U_min|2}}."},
 {r:"U_max − U_min dépend-il de U_0 ?", v:"Non : U_max − U_min = 2k·P_m·S_m (pour m < 1)."},
 {r:"Conditions d'une bonne modulation ?", v:"m < 1 et F_p ≫ f_s (au moins 10 fois)."},
 {r:"Quand l'enveloppe s'annule-t-elle ?", v:"Quand cos(2πf_s·t) = −{{1|m}} : possible seulement si m ≥ 1."},
 {r:"Valeur au centre du creux si m > 1 ?", v:"A·(m − 1) ; la formule U_min = A(1 − m) n'est plus valable."},
 {r:"Côtés obliques en mode XY ?", v:"Y = ± k·P_m·(s + U_0) : ils se coupent en s = −U_0."},
 {r:"Amplitude des raies latérales ?", v:"{{A·m|2}} = {{k·P_m·S_m|2}} : indépendante de U_0."},
 {r:"Domaine de fréquences occupé par une station ?", v:"De F_p − f_max à F_p + f_max : largeur 2f_max."},
 {r:"Capacité du circuit d'accord ?", v:"C_e = {{1|4π^{2}L·F_p^{2}}}."},
 {r:"Condensateur à ajouter : série ou parallèle ?", v:"C_e > C : parallèle, C′ = C_e − C. C_e < C : série, C′ = {{C·C_e|C − C_e}}."},
 {r:"Encadrement de R dans le détecteur ?", v:"{{1|F_p·C}} ≪ R < {{1|f_s·C}}."},
 {r:"Quelle fréquence f_s prendre pour un son complexe ?", v:"La plus grande : elle donne la condition la plus sévère."}
];
ESSENTIEL['2bac/sm/modulation'] = [
 "u_S = k·[s(t) + U_0]·p(t) ; amplitude U_m = k·P_m·s + k·P_m·U_0 (fonction affine).",
 "A = k·P_m·U_0 ; m = {{S_m|U_0}} = {{U_max − U_min|U_max + U_min}}.",
 "Bonne modulation : m < 1 et F_p ≫ f_s ; si m > 1, l'enveloppe s'annule quand cos(2πf_s·t) = −{{1|m}}.",
 "Spectre : F_p − f_s, F_p, F_p + f_s ; amplitudes {{A·m|2}}, A, {{A·m|2}}.",
 "Accord : C_e = {{1|4π^{2}L·F_p^{2}}} ; en série f_0 augmente, en parallèle f_0 diminue.",
 "Détection : {{1|F_p·C}} ≪ R < {{1|f_s·C}}, puis filtre passe-haut."
];

METHODES['2bac/sm/modulation'] = [
 {id:'expression', titre:"Établir l'expression et exploiter la fonction affine", quand:"« Montrer que l'amplitude s'écrit α·s(t) + β » ou droite U_m = f(s).",
  etapes:["Écrire u_S = k·P_m·[s(t) + U_0]·cos(2πF_p·t).", "Identifier α = k·P_m et β = k·P_m·U_0.", "Lire la pente (α) et l'ordonnée à l'origine (β).", "En déduire U_0 = {{β|α}}, puis m = {{S_m|U_0}}."],
  exemple:"Pente 1,5 et ordonnée à l'origine 6 V : U_0 = 4 V.",
  piege:"Confondre β, qui est égal à A, avec U_0.",
  ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 4 · Travail 1 : Ex 1 · Travail 2 : Ex 5, 7 · Entraînement 1 : Ex 1, 2, 4 · Entraînement 2 : Ex 1, 2, 3, 4"},
 {id:'courbe', titre:"Exploiter un oscillogramme", quand:"Une courbe u_S(t) est donnée.",
  etapes:["Mesurer T_s entre deux maximums de l'enveloppe.", "Compter n oscillations rapides dans T_s : F_p = n·f_s.", "Lire U_max et U_min, puis calculer m et A.", "Si l'enveloppe s'annule deux fois par période, utiliser cos(2πf_s·t) = −{{1|m}}."],
  exemple:"Première annulation à t = {{T_s|3}} : m = 2.",
  piege:"Utiliser la formule de m avec U_min quand il y a surmodulation.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 6, 7 · Travail 2 : Ex 1 · Entraînement 1 : Ex 1, 4 · Entraînement 2 : Ex 1, 5"},
 {id:'xy', titre:"Exploiter la figure du mode XY", quand:"Trapèze, triangle ou deux triangles.",
  etapes:["Écrire les droites Y = ± k·P_m·(s + U_0).", "Lire S_m (demi-largeur) et les côtés verticaux.", "Prolonger les côtés obliques : ils se coupent en s = −U_0.", "Conclure : trapèze si m < 1, triangle si m = 1, deux triangles si m > 1."],
  exemple:"Côtés de 8 V et 2 V : m = {{8 − 2|8 + 2}} = 0,6.",
  piege:"Si la voie X reçoit s + U_0, les côtés se coupent à l'origine et non en −U_0.",
  ex:"Application 2 : Ex 3 · Travail 2 : Ex 3 · Entraînement 1 : Ex 2, 6 · Entraînement 2 : Ex 8"},
 {id:'spectre', titre:"Établir et lire un spectre", quand:"Le spectre est donné ou demandé.",
  etapes:["Développer avec cos a·cos b = ½·[cos(a + b) + cos(a − b)].", "Placer les raies F_p − f_s, F_p et F_p + f_s.", "Amplitudes : {{A·m|2}}, A, {{A·m|2}}.", "Comparer les domaines occupés pour savoir si deux stations se brouillent."],
  exemple:"Raies 1,2 V, 4 V, 1,2 V : m = {{2 × 1,2|4}} = 0,6.",
  piege:"Oublier le facteur 2 dans le calcul de m.",
  ex:"Application 2 : Ex 1, 2, 4 · Travail 1 : Ex 2, 7 · Travail 2 : Ex 4, 5 · Entraînement 1 : Ex 2, 7 · Entraînement 2 : Ex 2, 5"},
 {id:'accord', titre:"Régler le circuit d'accord", quand:"« Calculer la capacité à ajouter pour capter la station ».",
  etapes:["Calculer C_e = {{1|4π^{2}L·F_p^{2}}}.", "Comparer C_e à la capacité C disponible.", "C_e > C : parallèle, C′ = C_e − C.", "C_e < C : série, C′ = {{C·C_e|C − C_e}}."],
  exemple:"C = 150 pF et C_e = 118 pF : en série, C′ ≈ 556 pF.",
  piege:"Oublier le carré de F_p ou laisser les kHz.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 6 · Travail 1 : Ex 2, 4, 8 · Travail 2 : Ex 4, 8 · Entraînement 1 : Ex 3, 5, 9 · Entraînement 2 : Ex 1, 2, 3, 7, 9"},
 {id:'detection', titre:"Dimensionner le détecteur d'enveloppe", quand:"Encadrer ou choisir R ou C.",
  etapes:["Écrire T_p ≪ RC < T_s.", "Prendre la plus grande fréquence f_s à transmettre.", "Isoler l'inconnue : {{1|F_p·C}} ≪ R < {{1|f_s·C}}.", "Ondulation : la baisse relative ne dépasse pas 1 − e^{−T_p/τ}."],
  exemple:"C = 20 nF, F_p = 460 kHz, f_s = 1 kHz : 109 Ω ≪ R < 50 kΩ.",
  piege:"Comparer τ aux fréquences au lieu des périodes.",
  ex:"Application 1 : Ex 6 · Application 2 : Ex 6 · Travail 1 : Ex 5, 8 · Travail 2 : Ex 6, 8 · Entraînement 1 : Ex 3, 8, 9 · Entraînement 2 : Ex 1, 6, 9"}
];

AIDES['2bac/sm/modulation'] = {
 'application-1': [
  ["Vrai ou faux", "Écris A et m en fonction de U_0.", "U_max − U_min = A(1 + m) − A(1 − m).", 'courbe'],
  ["Sortie d'un multiplieur", "Mets 3 en facteur dans u_1.", "Compare avec cos(2πf·t) pour trouver les fréquences.", 'expression'],
  ["De la courbe aux réglages", "Compte les oscillations rapides dans 1 ms.", "U_0 = {{A|k·P_m}}.", 'courbe'],
  ["Démontrer une relation", "Fais le quotient de A(1 + m) par A(1 − m).", "Le rapport augmente avec m.", 'courbe'],
  ["Série ou parallèle ?", "Calcule d'abord C_e pour chaque station.", "Compare C_e à 100 pF.", 'accord'],
  ["Encadrer une capacité", "{{1|F_p·R}} ≪ C < {{1|f_s·R}}.", "Pour 10 kHz, la limite supérieure diminue.", 'detection']
 ],
 'application-2': [
  ["Choisir la réponse", "Lis A = 3 V et m = 0,4.", "Une raie latérale a pour amplitude {{A·m|2}}.", 'spectre'],
  ["Du spectre à l'expression", "f_s est l'écart entre deux raies.", "m = 2 × {{0,9|3}}.", 'spectre'],
  ["Mode XY", "s varie entre −S_m et S_m.", "La pente du côté supérieur vaut k·P_m.", 'xy'],
  ["Reconstituer un produit", "Utilise la formule cos(a + b) + cos(a − b).", "Une raie latérale vaut {{A·m|2}} = 0,7 V.", 'spectre'],
  ["Cahier des charges", "m ≤ 0,75 donne une condition sur U_0.", "λ = {{c|F_p}} ; largeur 2f_max.", 'expression'],
  ["Récepteur", "C = {{1|4π^{2}L·F_p^{2}}}.", "En série : {{1|C′}} = {{1|C_e}} − {{1|C}}.", 'accord']
 ],
 'travail-1': [
  ["Fonction affine", "L'amplitude est le facteur de cos(2πF_p·t).", "Pente : k·P_m ; ordonnée à l'origine : k·P_m·U_0.", 'expression'],
  ["Bande de fréquences", "Le spectre va de F_p − f_max à F_p + f_max.", "C est maximale pour la plus petite fréquence.", 'accord'],
  ["Décalage variable", "U_min s'annule quand U_0 = S_m.", "La pente de la droite (1) est k·P_m.", 'expression'],
  ["Mesurer L", "Élève f = {{1|2π√(LC)}} au carré.", "La pente vaut {{1|4π^{2}L}}.", 'accord'],
  ["Décharge", "ln(U·e^{−t/τ}) = ln U − {{t|τ}}.", "Compare τ à T_p = 20 µs.", 'detection'],
  ["Dates d'annulation", "Écris 1 + m·cos(2πf_s·t) = 0.", "t_1 = 0,3 ms = {{3T_s|8}} ; cos({{3π|4}}) = −{{√2|2}}.", 'courbe'],
  ["Oscillogramme et spectre", "Une période de l'enveloppe occupe 5 divisions.", "Raies latérales : {{A·m|2}}.", 'spectre'],
  ["Améliorer un détecteur", "Remplace {{1|C}} par 4π^{2}L·F_p^{2}.", "En parallèle, les capacités s'ajoutent.", 'detection']
 ],
 'travail-2': [
  ["Modifier S_m", "S_m = m·U_0 et P_m = {{A|k·U_0}}.", "A ne dépend pas de S_m.", 'courbe'],
  ["Propagation", "λ = {{c|f}} et Δt = {{d|c}}.", "Le retard dépend de d_2 − d_1.", 'accord'],
  ["Trapèze", "La voie X reçoit u_1 = s + U_0.", "Pour U_0 = 2 V, u_1 varie de −1 V à 5 V.", 'xy'],
  ["Deux émetteurs", "Traite chaque groupe de trois raies séparément.", "{{C_2|C_1}} = ({{F_1|F_2}})^{2}.", 'spectre'],
  ["Porteuse LC", "u_L + p = 0.", "F_p est la fréquence propre du circuit LC.", 'expression'],
  ["Musique", "La plus grande fréquence donne la plus petite T_s.", "Baisse relative : 1 − e^{−T_p/τ}.", 'detection'],
  ["Faire varier S_m", "Pour S_m = 0, U_max = U_min = A.", "U_min = 0 quand S_m = U_0.", 'expression'],
  ["Récepteur", "C_e est-elle plus grande ou plus petite que les capacités disponibles ?", "m se calcule avec les extrêmes de u_BM.", 'detection']
 ],
 'entrainement-1': [
  ["National 2016 R", "Additionne puis soustrais U_max et U_min.", "Compte 16 oscillations rapides dans T_s.", 'courbe'],
  ["National 2020 R", "N_1 = F − f_s et N_2 = F + f_s.", "S_m se lit sur l'axe horizontal.", 'xy'],
  ["National 2023 N", "Accord, détection, filtre, amplification.", "En série : C_1 = {{C·C_e|C − C_e}}.", 'accord'],
  ["Deux réglages", "Sur la courbe (b), l'enveloppe s'annule une fois : m = 1.", "U_max − U_min = 2k·P_m·S_m.", 'courbe'],
  ["Rechercher les stations", "Au pic, f_0 est égale à la fréquence de la porteuse.", "Le produit C·F^{2} est constant.", 'accord'],
  ["Prolonger les côtés", "Écris Y = ± k·P_m·(s + U_0).", "a = 2k·P_m(U_0 + S_m) et b = 2k·P_m(U_0 − S_m).", 'xy'],
  ["Effet du décalage", "{{A·m|2}} = {{k·P_m·S_m|2}}.", "Avec U_0 = 2,5 V, m dépasse 1.", 'spectre'],
  ["Détecteur mal réglé", "u_d est supérieure à la tension d'entrée : diode bloquée.", "τ = {{t|ln(U/u_d)}}.", 'detection'],
  ["Adapter un récepteur", "Pour augmenter f_0, il faut diminuer C_e.", "{{1|C_x}} = {{1|C_e}} − {{1|C}}.", 'accord']
 ],
 'entrainement-2': [
  ["National 2013 R", "T_s = 10·T_p d'après la figure 5.", "{{1|C}} = {{4π^{2}L|T_p^{2}}}.", 'detection'],
  ["National 2015 N", "Développe avec la formule rappelée.", "{{1|C_0}} = 4π^{2}L_0·F_P^{2} − {{1|C}}.", 'spectre'],
  ["National 2026 R", "Pente : α = 6K.", "U_0 = {{β|α}}.", 'expression'],
  ["Exploiter une droite", "{{1|m}} = {{U_0|S_m}} : la pente est {{1|S_m}}.", "Surmodulation : {{1|m}} < 1.", 'expression'],
  ["Oscillogramme et dates", "Une période de l'enveloppe occupe 4 divisions.", "Amplitude 3 V : cos(2πf_s·t) = −½.", 'courbe'],
  ["Limiter l'ondulation", "La diode est bloquée quand u_e < u_d.", "Écris 1 − e^{−T_p/τ} ≤ 0,05.", 'detection'],
  ["Capacité parasite", "En parallèle : C_e = C + C_p.", "La droite prolongée coupe l'axe en C = −C_p.", 'accord'],
  ["Deux triangles", "Le sommet commun est en s = −U_0.", "H = 2k·P_m(S_m + U_0) et h = 2k·P_m(S_m − U_0).", 'xy'],
  ["Synthèse", "Compare C_e à 400 pF.", "Prends 15 kHz pour encadrer C_1.", 'accord']
 ]
};
SIMS['2bac/sm/modulation'] = 'am';

FLASH['2bac/sm/rlc-force'] = [
 {r:"Rôle du GBF et du circuit RLC ?", v:"Le GBF est l'excitateur ; le circuit RLC est le résonateur."},
 {r:"Que signifie « oscillations forcées » ?", v:"Le circuit oscille à la fréquence N imposée par le GBF, et non à sa fréquence propre."},
 {r:"Valeurs efficaces et amplitudes ?", v:"I = {{I_m|√2}} et U = {{U_m|√2}}. Les appareils de mesure affichent les valeurs efficaces."},
 {r:"Définition de l'impédance ?", v:"Z = {{U|I}} = {{U_m|I_m}}, en ohms. Elle dépend de la fréquence."},
 {r:"Comment obtenir I_m avec l'oscilloscope ?", v:"On lit U_Rm sur la courbe de u_R : I_m = {{U_Rm|R}}."},
 {r:"Comment mesurer |φ| ?", v:"|φ| = {{2π|T}}·τ, où τ est le décalage horaire entre u et u_R."},
 {r:"Comment trouver le signe de φ ?", v:"u atteint son maximum avant u_R : φ > 0. Après u_R : φ < 0."},
 {r:"Fréquence de résonance ?", v:"N_0 = {{1|2π√(LC)}} : égale à la fréquence propre du circuit."},
 {r:"Que vaut Z à la résonance ?", v:"Z est minimale : Z_0 = R + r."},
 {r:"Que vaut I_0 ?", v:"I_0 = {{U|R + r}} : c'est l'intensité efficace maximale."},
 {r:"Trois signes de la résonance ?", v:"u et u_R en phase, I maximale, Z minimale."},
 {r:"Phase de u avant et après N_0 ?", v:"N < N_0 : φ < 0 (retard). N > N_0 : φ > 0 (avance)."},
 {r:"Définition de la bande passante à −3 dB ?", v:"Intervalle [N_1 ; N_2] des fréquences pour lesquelles I ≥ {{I_0|√2}}."},
 {r:"Facteur de qualité ?", v:"Q = {{N_0|N_2 − N_1}}, sans unité. Q grand : résonance aiguë."},
 {r:"Que valent Z et φ aux limites de la bande passante ?", v:"Z = √2·(R + r) et φ = ± {{π|4}}."},
 {r:"Puissance moyenne ?", v:"P = U·I·cos φ = (R + r)·I^{2}."},
 {r:"Facteur de puissance ?", v:"cos φ = {{R + r|Z}}. Il vaut 1 à la résonance."},
 {r:"Puissance aux limites de la bande passante ?", v:"P = {{P_0|2}}, avec P_0 = U·I_0."},
 {r:"Effet d'une résistance plus grande ?", v:"I_0 diminue, la bande passante s'élargit, Q diminue, N_0 ne change pas."},
 {r:"Comment obtenir la résonance sans changer N ?", v:"Calculer C_e = {{1|4π^{2}N^{2}L}} : parallèle si C_e > C, série si C_e < C."}
];

ESSENTIEL['2bac/sm/rlc-force'] = [
 "Le GBF impose sa fréquence N ; Z = {{U|I}} = {{U_m|I_m}} dépend de N.",
 "|φ| = {{2π|T}}·τ ; φ > 0 si u est en avance sur u_R.",
 "Résonance : N_0 = {{1|2π√(LC)}}, Z = R + r, I_0 = {{U|R + r}}, φ = 0.",
 "Bande passante : I ≥ {{I_0|√2}} ; ΔN = N_2 − N_1 ; Q = {{N_0|ΔN}}.",
 "P = U·I·cos φ = (R + r)·I^{2} ; cos φ = {{R + r|Z}}.",
 "Aux limites N_1 et N_2 : Z = √2·(R + r), φ = ± {{π|4}}, P = {{P_0|2}}."
];

METHODES['2bac/sm/rlc-force'] = [
 {id:'oscillo', titre:"Exploiter un oscillogramme", quand:"Les courbes u(t) et u_R(t) sont données.",
  etapes:["Identifier u_R : à sensibilité égale, c'est la plus petite amplitude.", "Lire T et τ : N = {{1|T}} et |φ| = {{2π|T}}·τ.", "Calculer I_m = {{U_Rm|R}}, puis Z = {{U_m|I_m}}.", "Donner le signe de φ : u en avance ou en retard ?"],
  exemple:"T = 8 div, τ = 1 div, u en avance : φ = +{{π|4}}.",
  piege:"Oublier que les deux voies peuvent avoir des sensibilités différentes.",
  ex:"Application 1 : Ex 2 · Application 2 : Ex 1, 2 · Travail 1 : Ex 1 · Travail 2 : Ex 5, 7 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 2, 4"},
 {id:'resonance', titre:"Exploiter la résonance d'intensité", quand:"« Déterminer N_0, r, L ou C ».",
  etapes:["Repérer N_0 au maximum de I (ou au minimum de Z).", "Calculer R + r = {{U|I_0}}, puis r.", "Écrire 4π^{2}N_0^{2}LC = 1.", "Isoler l'inconnue : L ou C."],
  exemple:"U = 4 V et I_0 = 80 mA : R + r = 50 Ω.",
  piege:"Oublier la résistance r de la bobine dans la résistance totale.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 3, 5 · Travail 1 : Ex 2, 3, 7 · Travail 2 : Ex 6, 8 · Entraînement 1 : Ex 1, 2, 4, 6 · Entraînement 2 : Ex 1, 3, 8"},
 {id:'bande', titre:"Déterminer la bande passante et Q", quand:"« Déterminer ΔN » ou « calculer le facteur de qualité ».",
  etapes:["Calculer {{I_0|√2}}.", "Tracer la droite horizontale à cette valeur : lire N_1 et N_2.", "ΔN = N_2 − N_1.", "Q = {{N_0|ΔN}}."],
  exemple:"N_0 = 250 Hz et ΔN = 40 Hz : Q ≈ 6,3.",
  piege:"Lire la largeur à la moitié de I_0. La moitié, c'est pour la puissance P.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 5 · Travail 1 : Ex 4, 6, 8 · Travail 2 : Ex 1, 2, 3 · Entraînement 1 : Ex 2, 4, 8 · Entraînement 2 : Ex 3, 5, 9"},
 {id:'puissance', titre:"Calculer une puissance et en déduire r", quand:"Wattmètre, facteur de puissance ou « en déduire r ».",
  etapes:["P = U·I·cos φ = {{U_m·I_m|2}}·cos φ.", "R + r = {{P|I^{2}}} = {{2P|I_m^{2}}}.", "Vérifier avec R + r = Z·cos φ.", "r = (R + r) − R."],
  exemple:"P = 1,5 W et I = 0,25 A : R + r = 24 Ω.",
  piege:"Écrire P = U_m·I_m·cos φ sans diviser par 2.",
  ex:"Application 1 : Ex 2, 3, 5 · Application 2 : Ex 1, 3 · Travail 1 : Ex 1, 4, 5 · Travail 2 : Ex 2, 5, 7 · Entraînement 1 : Ex 1, 3, 5, 6 · Entraînement 2 : Ex 2, 4, 6, 7"},
 {id:'capacite', titre:"Obtenir la résonance avec un condensateur ajouté", quand:"« Quelle capacité faut-il ajouter ? Comment la monter ? ».",
  etapes:["Calculer C_e = {{1|4π^{2}N^{2}L}}.", "Comparer C_e à la capacité C du circuit.", "C_e > C : parallèle, C′ = C_e − C.", "C_e < C : série, C′ = {{C·C_e|C − C_e}}."],
  exemple:"C = 10 µF et C_e = 5 µF : série, C′ = 10 µF.",
  piege:"Confondre les règles d'association en série et en parallèle.",
  ex:"Application 2 : Ex 4 · Travail 2 : Ex 4, 8 · Entraînement 1 : Ex 8, 9 · Entraînement 2 : Ex 2, 4, 6, 8"},
 {id:'graphe', titre:"Exploiter une courbe non usuelle", quand:"Droite {{1|I_0}} = f(R), N_0^{2} = f({{1|C}}), U = f(I), courbe Z(N), P(N) ou φ(N).",
  etapes:["Écrire la relation théorique entre les deux grandeurs.", "L'arranger pour faire apparaître la pente et l'ordonnée à l'origine.", "Lire deux points éloignés et calculer la pente avec son unité.", "Identifier, puis isoler l'inconnue."],
  exemple:"{{1|I_0}} = {{1|U}}·R + {{r|U}} : pente 0,2 V^{−1}, donc U = 5 V.",
  piege:"Oublier les puissances de 10 écrites sur les axes.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 2, 3, 4 · Travail 2 : Ex 1 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 1, 7, 8, 9"}
];

AIDES['2bac/sm/rlc-force'] = {
 'application-1': [
  ["Vrai ou faux", "Qui impose la fréquence : le GBF ou le circuit ?", "N_0 contient √C : multiplier C par 4 multiplie √C par 2.", "resonance"],
  ["Oscillogramme", "T occupe 8 divisions.", "I_m = {{U_Rm|R}} puis Z = {{U_m|I_m}}.", "oscillo"],
  ["Trois appareils", "cos φ = {{P|U·I}}.", "R + r = {{P|I^{2}}}.", "puissance"],
  ["Courbe de résonance", "R + r = {{U|I_0}}.", "Lis N_1 et N_2 à {{80|√2}} ≈ 57 mA.", "bande"],
  ["Moteur", "I = {{P|U·cos φ}}.", "Les pertes dans la ligne sont proportionnelles à I^{2}.", "puissance"]
 ],
 'application-2': [
  ["Choisir la réponse", "Dans u et i, le facteur devant √2 est la valeur efficace.", "cos({{π|3}}) = 0,5.", "oscillo"],
  ["Expressions numériques", "U_m = U√2 et I_m = I√2.", "φ = {{2π|T}} × {{T|12}}.", "oscillo"],
  ["Deux voltmètres", "À la résonance U = (R + r)·I_0.", "I_0 = {{U_R|R}}.", "puissance"],
  ["Changer la capacité", "C_e = {{1|4π^{2}N^{2}L}}.", "Compare C_e à 10 µF.", "capacite"],
  ["Courbe d'impédance", "Z est minimale à la résonance.", "Lis N_1 et N_2 à Z = 50√2 ≈ 71 Ω.", "graphe"]
 ],
 'travail-1': [
  ["Deux oscillogrammes", "À sensibilité égale, u_R a la plus petite amplitude.", "Sur (b), u et u_R sont en phase.", "oscillo"],
  ["Droite 1/I_0", "Pars de U = (R + r)·I_0.", "La pente vaut {{1|U}}.", "graphe"],
  ["Mesurer L", "Élève N_0 au carré.", "La pente vaut {{1|4π^{2}L}} ; attention aux puissances de 10.", "graphe"],
  ["Courbe de puissance", "P_0 = {{U^{2}|R + r}}.", "Les limites se lisent à {{P_0|2}} = 1,25 W.", "bande"],
  ["Tout avec cos φ", "Égalise U·I·cos φ et R_T·I^{2}.", "{{I|I_0}} = {{R_T|Z}}.", "puissance"],
  ["Protocole", "L'excitateur impose la fréquence.", "Cherche les deux fréquences où I ≈ 71 mA.", "bande"],
  ["Capteur d'humidité", "C est inversement proportionnelle à N_0^{2}.", "a = {{C(60) − C_0|60}}.", "resonance"],
  ["Circuit d'accord", "La plus grande capacité correspond à la plus petite fréquence.", "Q = {{N_0|ΔN}} avec ΔN = 10 kHz.", "bande"]
 ],
 'travail-2': [
  ["Courbe de phase", "À la résonance φ = 0.", "Z = {{R + r|cos φ}}.", "bande"],
  ["Trois mesures", "cos φ = {{P|U·I}}.", "Compare 0,424 A à {{0,60|√2}}.", "puissance"],
  ["Deux courbes", "I_0 = {{U|R + r}}.", "Change U : les deux limites bougent-elles ?", "bande"],
  ["Deux condensateurs", "Écris {{1|N^{2}}} = 4π^{2}L·C.", "En série, ce sont les inverses des capacités qui s'ajoutent.", "capacite"],
  ["Boîte noire", "Les deux voies n'ont pas la même sensibilité.", "R_0 + r = Z·cos φ.", "oscillo"],
  ["Du libre au forcé", "La résonance a lieu à la fréquence propre.", "E_J = P_0·T_0 et E_m = ½·L·I_m^{2}.", "resonance"],
  ["Corriger une copie", "Distingue valeurs efficaces et amplitudes.", "R + r = Z·cos φ, et non Z.", "oscillo"],
  ["Prévoir l'effet", "N_0 dépend de L et C seulement.", "Deux condensateurs identiques en série : {{C|2}}.", "capacite"]
 ],
 'entrainement-1': [
  ["National 2014 R", "À la résonance Z = R.", "P est proportionnelle à I^{2}.", "resonance"],
  ["National 2021 R", "La plus petite résistance donne le plus grand maximum.", "Lis N_1 et N_2 à {{I_0|√2}}.", "bande"],
  ["National 2022 N", "I_m = {{U_R2m|R_2}}.", "Δφ = φ_2 − φ_1 est la phase de i par rapport à u.", "oscillo"],
  ["De la courbe aux expressions", "En N_2, I = {{I_0|√2}}, donc I_m = I_0.", "φ = +{{π|4}} en N_2.", "bande"],
  ["Libre puis forcé", "T_0 = 2π√(LC).", "Compare 400 Hz à N_0 pour trouver le signe de φ.", "puissance"],
  ["Puissance reçue par R", "P_R = R·I_0^{2}.", "Écris P_R(4) = P_R(16), puis prends la racine carrée.", "puissance"],
  ["Trois droites", "La pente est l'impédance Z.", "Compare Z_2 à √2·Z_1.", "graphe"],
  ["Trois circuits", "R_T = {{U|I_0}}.", "Pour augmenter N_0, il faut diminuer C.", "bande"],
  ["Détecteur de métaux", "N_0′ = {{N_0|√1,04}}.", "Le générateur garde la fréquence 20,0 kHz.", "capacite"]
 ],
 'entrainement-2': [
  ["National 2017 R", "Lis N_0 et Z_0 au minimum de la courbe Z(N).", "U_m = Z_0·I_m0 et Z_0 = R_0 + r_0.", "graphe"],
  ["National 2024 N", "I_m = {{U_Rm|R}}.", "Compare C_e à C_0 = 10 µF.", "capacite"],
  ["National 2026 N", "Vérifie que I_eff = {{I_0|√2}}.", "N_2 = N_1 + {{N_0|Q}}.", "bande"],
  ["Oscillogramme", "T occupe 12 divisions.", "C_e = {{T^{2}|4π^{2}L}}.", "oscillo"],
  ["Deux bobines", "À N_0 égale, L·C est constant.", "Lis I à 450 Hz sur les deux courbes.", "bande"],
  ["Appareil", "R = {{P|I^{2}}}.", "Un facteur de puissance égal à 1 : résonance.", "puissance"],
  ["P et cos²φ", "I = {{U|Z}} et Z = {{R_T|cos φ}}.", "La pente vaut {{U^{2}|R_T}}.", "graphe"],
  ["Condensateur caché", "En parallèle C_e = C + C′.", "Pente : 4π^{2}L.", "graphe"],
  ["Synthèse", "ΔN = k·R + k·r : pente et ordonnée à l'origine.", "Q = {{N_0|ΔN}}.", "bande"]
 ]
};
SIMS['2bac/sm/rlc-force'] = 'rlcf';

FLASH['1bac/se/suivi'] = [
 {r:"Qu'est-ce que l'avancement x d'une réaction ?", v:"Une grandeur en mol qui mesure le degré d'évolution : x = 0 à l'état initial ; il compte les « tours » de l'équation."},
 {r:"Que donnent les coefficients stœchiométriques ?", v:"Les proportions dans lesquelles les réactifs sont consommés et les produits formés."},
 {r:"Quand dit-on qu'un réactif est limitant ?", v:"Quand il est entièrement consommé en premier : il impose la valeur maximale x_max."},
 {r:"Comment trouver x_max ?", v:"Pour chaque réactif, résous n₀ − coefficient·x = 0 ; x_max est la plus petite valeur."},
 {r:"Que vaut n(X) pour un réactif X de coefficient a à l'avancement x ?", v:"n(X) = n₀(X) − a·x."},
 {r:"Que vaut n(Y) pour un produit Y de coefficient b ?", v:"n(Y) = n₀(Y) + b·x, soit b·x si Y est absent au départ."},
 {r:"Définition d'un mélange stœchiométrique ?", v:"Les réactifs sont dans les proportions de l'équation : n₀(A)/a = n₀(B)/b ; ils disparaissent ensemble."},
 {r:"Que contient la première ligne du tableau d'avancement ?", v:"L'équation de la réaction équilibrée, avec les coefficients."},
 {r:"Que représentent les trois états du tableau ?", v:"État initial (x = 0), état intermédiaire (x) et état final (x = x_max)."},
 {r:"Quelle quantité de matière donne m grammes d'une espèce ?", v:"n = {{m|M}} avec M en g·mol⁻¹."},
 {r:"Quelle quantité de matière donne un volume V de solution de concentration C ?", v:"n = C·V (C en mol·L⁻¹, V en L)."},
 {r:"Quelle quantité de gaz occupe un volume V ?", v:"n = {{V|V_m}} avec V_m le volume molaire (par exemple 24 L·mol⁻¹)."},
 {r:"Loi des gaz parfaits ?", v:"P·V = n·R·T avec P en Pa, V en m³, T en K, R = 8,31 J·mol⁻¹·K⁻¹."},
 {r:"Comment passer des °C aux K ?", v:"T(K) = θ(°C) + 273."},
 {r:"Qu'est-ce qu'un ion spectateur ?", v:"Un ion présent mais qui ne participe pas à la réaction : il n'apparaît pas dans l'équation et sa quantité ne change pas."},
 {r:"Comment calculer la concentration finale d'un ion ?", v:"[X] = {{n_f(X)|V_total}} avec V_total le volume du mélange (somme des volumes mélangés)."},
 {r:"Que dit l'électroneutralité d'une solution ?", v:"Charges positives = charges négatives : Σ z·[ion] des cations = Σ |z|·[ion] des anions."},
 {r:"Que se conserve toujours au cours d'une transformation ?", v:"La masse totale, les éléments chimiques et la charge électrique."},
 {r:"La quantité de matière totale se conserve-t-elle ?", v:"Pas forcément : N₂ + 3 H₂ → 2 NH₃ passe de 4 mol à 2 mol."},
 {r:"Comment lire x_max sur un graphique n = f(x) ?", v:"C'est l'abscisse du point où la première courbe de réactif s'annule."}
];
ESSENTIEL['1bac/se/suivi'] = [
 "Tableau d'avancement : n(réactif) = n₀ − a·x ; n(produit) = n₀ + b·x.",
 "x_max : le plus petit des n₀/coefficient ; le réactif correspondant est limitant.",
 "Mélange stœchiométrique : n₀(A)/a = n₀(B)/b, les deux réactifs sont limitants à la fois.",
 "Conversions : n = {{m|M}} ; n = C·V ; n = {{V|V_m}} ; P·V = n·R·T.",
 "Concentration finale : [X] = {{n_f|V_total}} ; ion spectateur : sa quantité ne change pas.",
 "La masse se conserve ; la quantité totale de matière (en mol) peut changer."
];
METHODES['1bac/se/suivi'] = [
 {id:'tab', titre:"Dresser un tableau d'avancement", quand:"On donne l'équation et les quantités initiales des réactifs.",
  etapes:["Équilibrer l'équation et l'écrire dans la première ligne.", "Convertir les données en mol : n = {{m|M}}, n = C·V, n = {{V|V_m}}.", "Écrire l'état initial (x = 0), puis l'état intermédiaire : n₀ − a·x pour les réactifs, n₀ + b·x pour les produits.", "Écrire l'état final avec x = x_max."],
  exemple:"Zn + 2 H₃O⁺ → Zn²⁺ + H₂ avec 6,0 mmol de Zn et 10 mmol de H₃O⁺ : n(Zn) = 6,0 − x ; n(H₃O⁺) = 10 − 2x ; n(Zn²⁺) = n(H₂) = x.",
  piege:"Oublier le coefficient 2 devant H₃O⁺ dans « 10 − 2x ».", ex:"Application 1 : Ex 3 · Travail 1 : Ex 2 · Entraînement 2 : Ex 2"},
 {id:'xmax', titre:"Trouver x_max et le réactif limitant", quand:"Deux réactifs (ou plus) en quantités données.",
  etapes:["Pour chaque réactif, écrire n₀ − coefficient·x = 0.", "Calculer les valeurs de x ou de {{n₀|coefficient}}.", "x_max est la plus petite valeur ; le réactif correspondant est limitant.", "Si deux valeurs sont égales : mélange stœchiométrique."],
  exemple:"Zn (6,0 mmol, coeff. 1) et H₃O⁺ (10 mmol, coeff. 2) : 6,0 et 10/2 = 5,0 ⟹ x_max = 5,0 mmol, H₃O⁺ est limitant.",
  piege:"Comparer directement les n₀ sans diviser par les coefficients.", ex:"Application 1 : Ex 4, 5 · Application 2 : Ex 2, 3 · Travail 2 : Ex 3"},
 {id:'bilan', titre:"Faire le bilan de matière final", quand:"On demande une masse, un volume de gaz ou la composition finale.",
  etapes:["Calculer x_max.", "Remplacer x par x_max dans chaque ligne du tableau (réactif en excès : n₀ − a·x_max).", "Convertir : m = n·M ; V = n·V_m ; C = {{n|V}}.", "Vérifier la conservation de la masse si possible."],
  exemple:"x_max = 0,10 mol avec Fe + S → FeS : m(FeS) = 0,10 × 88 = 8,8 g ; il reste 0,025 mol de S soit 0,80 g.",
  piege:"Appliquer le coefficient du produit : n(CO₂) = 3·x_max pour un coefficient 3.", ex:"Application 1 : Ex 5, 8, 10 · Travail 1 : Ex 4, 10 · Entraînement 1 : Ex 4"},
 {id:'graph', titre:"Exploiter un graphique n = f(x)", quand:"Courbes des quantités de matière en fonction de l'avancement.",
  etapes:["Réactifs : courbes décroissantes ; produits : courbes croissantes (à partir de 0 si absents).", "Le coefficient est la valeur absolue de la pente : a = |Δn| / Δx.", "x_max : abscisse où la première courbe de réactif atteint 0.", "Lire les valeurs finales en x = x_max."],
  exemple:"Une droite passe de 12 mol à 0 pour x = 4 mol : coefficient = 12/4 = 3.",
  piege:"Confondre l'ordonnée à l'origine (n₀) et la pente (coefficient).", ex:"Application 1 : Ex 6 · Travail 1 : Ex 3 · Entraînement 2 : Ex 1"},
 {id:'ions', titre:"Concentrations finales et électroneutralité", quand:"Mélange de deux solutions ioniques avec réaction.",
  etapes:["Calculer n₀ de chaque ion avec n = C·V (attention : CaCl₂ donne 2 Cl⁻ par Ca²⁺).", "Faire le tableau avec les ions qui réagissent ; les ions spectateurs gardent leur quantité.", "Diviser par le volume total : [X] = {{n_f|V_1 + V_2}}.", "Vérifier : Σ des charges positives = Σ des charges négatives."],
  exemple:"V_total = 60 mL ; [Na⁺] = 0,083 ; [SO₄²⁻] = 0,033 ; [HO⁻] = 0,017 mol·L⁻¹ : 0,083 = 2 × 0,033 + 0,017.",
  piege:"Diviser par un seul des volumes au lieu du volume total.", ex:"Travail 1 : Ex 6, 11 · Travail 2 : Ex 6, 10 · Entraînement 2 : Ex 2, 6"},
 {id:'gaz', titre:"Gaz : volume molaire et P·V = n·R·T", quand:"Un réactif ou un produit est un gaz.",
  etapes:["Conversion simple : n = {{V|V_m}} (V_m donné, par exemple 24 L·mol⁻¹).", "Autre condition : P·V = n·R·T avec P en Pa, V en m³, T en K.", "Deux gaz dans les mêmes conditions : les volumes sont proportionnels aux quantités.", "Pour la pression finale : {{P_f|P_i}} = {{n_f|n_i}} à V et T constants."],
  exemple:"0,16 mol dans 5,0 L à 300 K : P = {{0,16 × 8,31 × 300|5,0×10^{−3}}} = 8,0×10⁴ Pa.",
  piege:"Oublier de convertir L en m³ (1 L = 10^{−3} m³) ou °C en K.", ex:"Application 1 : Ex 5, 8 · Application 2 : Ex 6 · Travail 2 : Ex 5"}
];
AIDES['1bac/se/suivi'] = {
 'application-1': [
  ["Vrai ou faux", "Ion spectateur : absent de l'équation. Réactif limitant : compare n₀/coefficient.", "x s'exprime en mol ; le limitant est entièrement consommé.", 'xmax'],
  ["Équilibrer", "Compte les atomes de chaque élément de chaque côté, en commençant par les éléments les moins fréquents.", "Pour les ions, équilibre aussi la charge totale.", 'tab'],
  ["Zn et H₃O⁺", "n(Zn) = 6,0 − x ; n(H₃O⁺) = 10 − 2x.", "Calcule 6,0 et 10/2 ; V(H₂) = n·V_m.", 'tab'],
  ["Mélange stœchiométrique ?", "Calcule n₀(A)/1 et n₀(B)/2 pour chaque mélange.", "Égales : stœchiométrique ; sinon la plus petite désigne le limitant.", 'xmax'],
  ["Combustion du carbone", "n = {{m|M}} pour C ; n = {{V|V_m}} pour O₂ ; coefficients tous égaux à 1.", "Masse restante : (n₀ − x_max)·M.", 'bilan'],
  ["Exploiter le graphique", "Pente des droites = coefficients ; une courbe croissante est le produit.", "x_max : la première courbe qui touche l'axe.", 'graph'],
  ["Précipité", "n = C·V pour chaque ion ; Cu²⁺ + 2 HO⁻ → Cu(OH)₂.", "Égalité de n₀(Cu²⁺) et n₀(HO⁻)/2 : mélange stœchiométrique. m = n·M.", 'bilan'],
  ["Propane et gaz", "Mêmes conditions : n = {{V|V_m}}.", "n(CO₂) = 3x_max ; n(H₂O) = 4x_max ; O₂ restant = n₀ − 5x_max.", 'gaz'],
  ["Concentrations finales", "Cl⁻ est spectateur : sa quantité ne change pas.", "[X] = {{n_f|V}} avec V = 100 mL = 0,100 L.", 'ions'],
  ["Fer et soufre", "Calcule n(Fe) et n(S) ; coefficients 1 et 1.", "Compare masse avant et après : elles sont égales.", 'bilan']
 ],
 'application-2': [
  ["QCM", "Quantité de produit : b·x ; x_max : la plus petite valeur.", "Volume total du mélange pour les concentrations.", 'xmax'],
  ["Tableau pour Al", "n(Al) = 10 − 2x ; n(H₃O⁺) = 24 − 6x ; n(Al³⁺) = 2x ; n(H₂) = 3x.", "Compare {{10|2}} et {{24|6}}.", 'tab'],
  ["Fer et Cu²⁺", "n(Fe) = {{m|M}} ; n(Cu²⁺) = C·V.", "Coefficients égaux à 1 : compare directement. [Fe²⁺] = {{n|V}}.", 'ions'],
  ["Remonter à la quantité initiale", "n(H₂) = {{V|V_m}} = x_max.", "Mg limitant : n₀(Mg) = x_max ; m = n·M.", 'bilan'],
  ["Quel volume d'acide ?", "Stœchiométrie : {{n₀(H₃O⁺)|2}} = n₀(Zn).", "V = {{n|C}}.", 'xmax'],
  ["Synthèse de l'ammoniac", "Compare {{0,10|1}} et {{0,24|3}}.", "P = {{nRT|V}} avec V en m³.", 'gaz'],
  ["Aluminium et cuivre(II)", "Tableau : n(Al) = 20 − 2x ; n(Cu²⁺) = 45 − 3x.", "Concentrations : divise par 100 mL.", 'ions'],
  ["Détartrage", "n(CaCO₃) = {{m|M}} ; n(H₃O⁺) = C·V.", "Compare n(CaCO₃) et {{n(H₃O⁺)|2}}.", 'bilan'],
  ["Exploiter des mesures", "Calcule {{V|m}} pour chaque colonne : constant ?", "V = n·V_m = {{m|M}}·V_m ; la pente est {{V_m|M}}.", 'gaz'],
  ["Vrai ou faux justifié", "x_max = plus petite valeur.", "Coefficients égaux : n(Zn²⁺) = n(Cu) ; la masse se conserve.", 'xmax']
 ],
 'travail-1': [
  ["Vrai ou faux", "Les coefficients fixent les proportions ; compare n₀/coefficient.", "La masse se conserve, pas forcément n_total.", 'xmax'],
  ["Zn et Ag⁺", "n(Zn) = {{m|M}} ; n(Ag⁺) = C·V ; Zn + 2 Ag⁺.", "Compare 20 et {{30|2}}. [NO₃⁻] ne change pas.", 'tab'],
  ["Coefficients inconnus", "n(A) = n₀(A) − a·x ; utilise l'état final.", "x_max : la courbe qui touche 0 en premier.", 'graph'],
  ["Combustion de l'éthanol", "V(O₂) = 20 % de V(air).", "Air minimal = {{V(O₂) nécessaire|0,20}}.", 'gaz'],
  ["Acide ajouté progressivement", "Le palier correspond à la consommation totale de CaCO₃.", "Pente = {{C·V_m|2}} ; compare avec la valeur du palier.", 'graph'],
  ["Cu(OH)₂ et électroneutralité", "Volume total : 60 mL.", "Cu²⁺ limitant ; vérifie [Na⁺] = 2[SO₄²⁻] + [HO⁻].", 'ions'],
  ["Dépôt de cuivre", "n(Cu) = {{m|M}} ; zinc en excès : Cu²⁺ limitant.", "n₀(Cu²⁺) = x_max ; C = {{n|V}}.", 'bilan'],
  ["Précipitation de Fe(OH)₃", "Avant le palier : HO⁻ limitant ; après : Fe³⁺ limitant.", "Au point stœchiométrique : n(HO⁻) = 3·x_max.", 'graph'],
  ["Retrouver l'équation", "Variation = n_final − n_initial.", "Coefficients : plus petits entiers dans le rapport des variations.", 'tab'],
  ["Flash du photographe", "2 Mg + O₂ : compare {{50|2}} et 20.", "Masse avant : Mg + O₂ ; après : MgO + Mg restant.", 'tab'],
  ["Sulfate de baryum", "Ba²⁺ + SO₄²⁻ : coefficients 1 et 1.", "Cl⁻ vient de BaCl₂ : 2 Cl⁻ par Ba²⁺.", 'ions'],
  ["Antiacide", "n(CaCO₃) = {{m|M}} ; n(H₃O⁺) = C·V.", "Reste de CaCO₃ : (n₀ − x_max)·M.", 'bilan']
 ],
 'travail-2': [
  ["Questions flash", "n = {{m|M}}, n = C·V, n = {{V|V_m}}.", "x_max : plus petite valeur de n₀/coefficient.", 'xmax'],
  ["Gaz de briquet", "2 C₄H₁₀ + 13 O₂ : compare {{0,10|2}} et {{1,0|13}}.", "Air = {{V(O₂)|0,20}}.", 'bilan'],
  ["Condition littérale", "Les deux réactifs s'annulent pour la même valeur de x.", "n₀(O₂) = {{3|4}}·n₀(Al) pour 4 Al + 3 O₂.", 'xmax'],
  ["Mg en quantité croissante", "Partie croissante : Mg limitant ; palier : acide limitant.", "k = {{V_m|M}} ; n₀(H₃O⁺) = 2x_max.", 'graph'],
  ["Récipient fermé", "n_total = somme des gaz ; P = {{nRT|V}}.", "À V et T constants : {{P_f|P_i}} = {{n_f|n_i}}.", 'gaz'],
  ["Chlorure d'argent", "CaCl₂ donne 2 Cl⁻ par Ca²⁺.", "Vérifie 2[Ca²⁺] = [Cl⁻] + [NO₃⁻].", 'ions'],
  ["Diagramme en barres", "L'ion Cu²⁺ à 0 : réactif limitant ; x_max = n(produit).", "n₀(Zn) = n_f(Zn) + x_max.", 'graph'],
  ["Formule de l'hydrocarbure", "n(CO₂) = x·n ; n(H₂O) = {{y|2}}·n.", "Vérifie avec M = 12x + y.", 'bilan'],
  ["Une seule espèce", "Tableau : n(H₂O₂) = n₀ − 2x ; x_max = {{n₀|2}}.", "V(O₂) = x_max·V_m.", 'tab'],
  ["Acide et base", "H₃O⁺ + HO⁻ : coefficients 1 et 1.", "Neutralité : [Na⁺] = [Cl⁻] + [HO⁻].", 'ions'],
  ["Trois expériences", "Compare n₀(Zn) et {{n₀(H₃O⁺)|2}} dans chaque cas.", "Stœchiométrique si les deux valeurs sont égales.", 'xmax'],
  ["Mg et sulfate de cuivre", "n₀(Mg) = {{m|M}} ; n₀(Cu²⁺) = C·V.", "Concentration minimale : n₀(Mg) = C·V.", 'bilan']
 ],
 'entrainement-1': [
  ["Variation de masse d'une lame", "Zn consommé : x·M(Zn) ; Cu déposé : x·M(Cu).", "x = {{Δm|M(Cu) − M(Zn)}}.", 'bilan'],
  ["Détartrage", "n(CaCO₃) = {{m|M}} ; n(H₃O⁺) = C·V.", "V_min : n(H₃O⁺) = 2·n(CaCO₃).", 'bilan'],
  ["n_f(C) = f(n₀(A))", "Pente 1 : A limitant ; palier : B limitant.", "Palier = {{n₀(B)|2}}.", 'graph'],
  ["La thermite", "2 Al + Fe₂O₃ : compare {{0,20|2}} et 0,15.", "Vérifie : 29,4 g avant et après.", 'bilan'],
  ["Coussin gonflable", "2 NaN₃ → 2 Na + 3 N₂ : n(N₂) = {{3|2}}·n(NaN₃).", "Pour 60 L : n(N₂) = {{60|24}}.", 'tab'],
  ["Combustion fermée", "n_total avant et après ; coefficients 1 + 2 = 1 + 2.", "P = {{nRT|V}} avec V en m³.", 'gaz'],
  ["FeCl₃ et soude", "FeCl₃ donne 3 Cl⁻ par Fe³⁺.", "HO⁻ en excès : n_f = n₀ − 3x_max.", 'ions'],
  ["Composition d'un laiton", "Seul le zinc réagit : n(Zn) = n(H₂).", "% Zn = {{m(Zn)|m(alliage)}} × 100.", 'bilan'],
  ["Synthèse de HCl", "Mêmes conditions : les volumes sont proportionnels aux quantités.", "1 + 1 = 2 mol de gaz de chaque côté.", 'gaz'],
  ["Tableau littéral", "n(A) = 0,10 − x ; n(B) = 0,24 − 3x.", "Égalité : résous 0,10 − x = 0,24 − 3x.", 'tab'],
  ["Fermentation", "Un seul réactif : x_max = n₀(glucose).", "n(éthanol) = 2x_max.", 'tab'],
  ["Al et HCl", "2 Al + 6 H₃O⁺ : compare {{30|2}} et {{60|6}}.", "Échelle : 1 cm pour 10 mmol.", 'tab'],
  ["Vrai ou faux justifié", "Calcule x_max dans chaque situation.", "Double n₀(B) : A peut devenir limitant.", 'xmax']
 ],
 'entrainement-2': [
  ["Quatre courbes", "Pente = coefficient ; décroissante = réactif.", "Intersection : n(A) = n(B).", 'graph'],
  ["Iodure de plomb(II)", "Pb²⁺ + 2 I⁻ : compare 1,0 et {{3,0|2}}.", "K⁺ et NO₃⁻ sont spectateurs.", 'ions'],
  ["Réduction de CuO", "CuO + H₂ : compare 0,100 et 0,050.", "Δm du solide = −x_max·M(O).", 'bilan'],
  ["Décomposition thermique", "m(CO₂) = m₀ − m_f.", "n(CO₂) = x ; CaCO₃ restant = n₀ − x.", 'bilan'],
  ["Quel est ce métal ?", "n(H₂) = {{V|V_m}} = n(M).", "M = {{m|n}} puis compare aux valeurs données.", 'bilan'],
  ["Concentration inconnue", "Cu²⁺ en excès : HO⁻ limitant.", "n₀(Cu²⁺) = n_f + x_max ; C = {{n₀|V₁}}.", 'ions'],
  ["Masse stœchiométrique", "{{n₀(Zn)|1}} = {{n₀(H₃O⁺)|2}}.", "m_s = {{C·V·M|2}} ; compare m et m_s.", 'xmax'],
  ["Deux transformations", "Cu → CuO : coefficients égaux.", "Ensuite CuO + 2 H₃O⁺ : compare 20 et {{50|2}}.", 'bilan'],
  ["Eau de chaux", "n(HO⁻) = 2·n(Ca²⁺).", "Trois réactifs : x_max = plus petite des trois valeurs.", 'tab'],
  ["Contraction de volume", "2 CO + O₂ → 2 CO₂ : 3 mol → 2 mol de gaz.", "V = n·V_m.", 'gaz'],
  ["Fil de cuivre et Ag⁺", "Δm = x(2M(Ag) − M(Cu)).", "[Cu²⁺] = {{x|V}}.", 'bilan'],
  ["Construire le graphique", "n(N₂) = 4 − x ; n(H₂) = 9 − 3x ; n(NH₃) = 2x.", "Égalité N₂ = NH₃ : 4 − x = 2x.", 'graph'],
  ["Combustion de l'octane", "n = {{m|M}} ; n(CO₂) = 8·n(C₈H₁₈).", "O₂ : {{25|2}} fois n(C₈H₁₈) ; air = {{V(O₂)|0,20}}.", 'gaz']
 ]
};
SIMS['1bac/se/suivi'] = 'suivi';

FLASH['1bac/se/ec'] = [
 {r:"Définition de l'énergie cinétique d'un solide en translation ?", v:"Ec = ½·m·v² (en J, m en kg, v en m·s⁻¹) : toujours positive."},
 {r:"Énergie cinétique d'un solide en rotation autour d'un axe fixe ?", v:"Ec = ½·J_Δ·ω² avec J_Δ moment d'inertie (kg·m²) et ω en rad·s⁻¹."},
 {r:"Que devient Ec si la vitesse est multipliée par 2 ?", v:"Elle est multipliée par 4, car Ec est proportionnelle à v²."},
 {r:"Travail d'une force constante sur un déplacement rectiligne ?", v:"W = F·d·cos α, où α est l'angle entre la force et le déplacement."},
 {r:"Quand un travail est-il moteur, résistant ou nul ?", v:"Moteur si 0 ≤ α < 90° ; résistant si 90° < α ≤ 180° ; nul si α = 90°."},
 {r:"Travail du poids entre A et B ?", v:"W(P) = m·g·(z_A − z_B) : positif à la descente, négatif à la montée, indépendant du chemin."},
 {r:"Travail d'une force de frottement constante f ?", v:"W = −f·d (f s'oppose au mouvement : α = 180°)."},
 {r:"Pourquoi le travail de la réaction normale est-il nul ?", v:"Elle est perpendiculaire à la trajectoire : cos 90° = 0 (sans frottement, ou composante normale)."},
 {r:"Énoncer le théorème de l'énergie cinétique.", v:"Entre deux positions, ΔEc = Ec(B) − Ec(A) = ΣW(forces extérieures)."},
 {r:"Quel est le travail d'un couple de moment constant M ?", v:"W = M·Δθ, avec Δθ l'angle de rotation en rad."},
 {r:"Comment convertir des tr·min⁻¹ en rad·s⁻¹ ?", v:"ω = 2π·N / 60."},
 {r:"Comment convertir des km·h⁻¹ en m·s⁻¹ ?", v:"On divise par 3,6."},
 {r:"Expression de la puissance moyenne ?", v:"P = W / Δt (en watt) ; puissance instantanée P = F·v."},
 {r:"Comment retrouver la distance de freinage ?", v:"TEC : 0 − ½mv² = −f·d donc d = m·v² / (2f) ; elle est proportionnelle à v²."},
 {r:"Vitesse d'un solide lâché de la hauteur h sur une piste lisse ?", v:"v = √(2gh) ; elle ne dépend ni de la masse ni de la forme de la piste."},
 {r:"Que signifie une variation d'énergie cinétique nulle ?", v:"La somme des travaux est nulle : la vitesse (en norme) est constante."},
 {r:"Pente de la courbe Ec = f(x) ?", v:"Elle donne la valeur de la force résultante le long du déplacement."},
 {r:"Que faire pour une piste en plusieurs tronçons ?", v:"Appliquer le TEC sur chaque tronçon, ou globalement entre le départ et l'arrivée en sommant tous les travaux."},
 {r:"Relation entre le fil déroulé et la rotation d'un tambour ?", v:"h = r·Δθ (le fil ne glisse pas) et v = r·ω."},
 {r:"Dans quelles unités sont W, Ec et P ?", v:"W et Ec en joule (J = N·m) ; P en watt (W = J·s⁻¹)."}
];
ESSENTIEL['1bac/se/ec'] = [
 "Ec = ½·m·v² (translation) ; Ec = ½·J_Δ·ω² (rotation).",
 "Travail d'une force constante : W = F·d·cos α ; poids : W = m·g·(z_A − z_B) ; frottement : W = −f·d ; couple : W = M·Δθ.",
 "Théorème de l'énergie cinétique : ΔEc = ΣW(forces) entre deux positions.",
 "La réaction normale d'un support sans frottement ne travaille pas (cos 90° = 0).",
 "Puissance : P = {{W|Δt}} ; instantanée P = F·v.",
 "Conversions : v(m·s⁻¹) = {{v(km·h⁻¹)|3,6}} ; ω = {{2π·N|60}} (N en tr·min⁻¹)."
];
METHODES['1bac/se/ec'] = [
 {id:"ec", titre:"Calculer une énergie cinétique ou une vitesse", quand:"On donne m et v, ou Ec et m.",
  etapes:["Convertir : km·h⁻¹ vers m·s⁻¹ (÷ 3,6), g vers kg.", "Translation : Ec = ½·m·v² ; rotation : Ec = ½·J_Δ·ω².", "Pour retrouver v : v = √({{2Ec|m}}).", "Vérifier l'ordre de grandeur et l'unité (J)."],
  exemple:"m = 1 200 kg, v = 30 m·s⁻¹ : Ec = ½ × 1 200 × 30² = 5,4×10⁵ J.",
  piege:"Oublier le carré de la vitesse ou le facteur ½.", ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 2 · Entraînement 1 : Ex 7"},
 {id:"wf", titre:"Calculer le travail d'une force", quand:"Une force constante, un déplacement rectiligne.",
  etapes:["Faire un schéma et repérer l'angle α entre la force et le déplacement.", "Appliquer W = F·d·cos α (poids : m·g·h avec signe selon montée/descente).", "Frottement : W = −f·d ; réaction normale : W = 0.", "Conclure : travail moteur (+), résistant (−) ou nul."],
  exemple:"F = 60 N, α = 30°, d = 8 m : W = 60 × 8 × cos 30° = 416 J.",
  piege:"Confondre l'angle de la force avec l'angle du plan incliné.", ex:"Application 1 : Ex 4 · Application 2 : Ex 3, 7 · Travail 1 : Ex 1, 2"},
 {id:"tec", titre:"Appliquer le théorème de l'énergie cinétique", quand:"Trouver une vitesse, une distance ou une force inconnue.",
  etapes:["Choisir le système et les deux positions A et B.", "Faire l'inventaire des forces et calculer le travail de chacune.", "Écrire ½·m·v_B² − ½·m·v_A² = ΣW.", "Résoudre l'équation en l'inconnue et vérifier le signe et l'unité."],
  exemple:"Chariot de 20 kg tiré par 60 N sur 8 m avec f = 10 N : ½ × 20 × v² = (60 − 10) × 8, donc v = 6,3 m·s⁻¹.",
  piege:"Oublier le travail d'une force (frottement ou poids) dans la somme.", ex:"Application 1 : Ex 5, 6 · Travail 1 : Ex 2, 3 · Entraînement 1 : Ex 2, 3"},
 {id:"piste", titre:"Piste composée de plusieurs tronçons", quand:"Plan incliné, palier, arc de cercle enchaînés.",
  etapes:["Découper la piste en tronçons homogènes (une même force résistante).", "Appliquer le TEC tronçon par tronçon pour trouver les vitesses intermédiaires.", "Sur un arc lisse : W(poids) = m·g·h avec h la dénivellation.", "Pour un arrêt, poser v = 0 et résoudre pour la distance."],
  exemple:"Arc de rayon R lisse puis palier rugueux : v_B = √(2gR), puis BC = ½·m·v_B²/f.",
  piege:"Utiliser la longueur de l'arc au lieu de la hauteur dans W(P).", ex:"Application 2 : Ex 6 · Travail 1 : Ex 3, 5 · Travail 2 : Ex 2, 3 · Entraînement 2 : Ex 4, 8"},
 {id:"graph", titre:"Exploiter une courbe Ec = f(x)", quand:"Courbe ou tableau de mesures Ec, x, v² ou h.",
  etapes:["Vérifier l'alignement des points ; tracer la droite moyenne.", "Calculer la pente : elle vaut la force résultante (F − f, ou m·g − f...).", "Retrouver m avec Ec = ½·m·v² ou une force inconnue par différence.", "Linéariser si nécessaire : tracer Ec = f(v²) ou v² = f(d)."],
  exemple:"Pente = 3,0 J·m⁻¹ avec F = 5,0 N : f = 5,0 − 3,0 = 2,0 N.",
  piege:"Prendre deux points trop proches pour calculer la pente.", ex:"Application 2 : Ex 5 · Travail 1 : Ex 6 · Travail 2 : Ex 5, 8 · Entraînement 1 : Ex 4, 7 · Entraînement 2 : Ex 3"},
 {id:"rot", titre:"Rotation autour d'un axe fixe", quand:"Volant, meule, treuil, poulie.",
  etapes:["Convertir en rad·s⁻¹ : ω = {{2π·N|60}}.", "Énergie cinétique de rotation : ½·J_Δ·ω².", "Travail d'un couple de moment constant : W = M·Δθ (Δθ en rad).", "Lien avec la translation d'un fil sans glissement : h = r·Δθ et v = r·ω."],
  exemple:"Meule J = 0,80 kg·m² à 157 rad·s⁻¹ freinée par M = −6 N·m : Δθ = Ec/|M| = 1,6×10³ rad.",
  piege:"Oublier de convertir les tours en radians (1 tour = 2π rad).", ex:"Application 1 : Ex 7 · Application 2 : Ex 2 · Travail 1 : Ex 4 · Travail 2 : Ex 4 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 1"}
];
AIDES['1bac/se/ec'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Ec = ½mv² ≥ 0 ; Ec est proportionnelle à v².", "Réaction normale ⟂ déplacement ; frottement s'oppose au déplacement.", 'wf'],
  ["Calculer une énergie cinétique", "Convertis les vitesses en m·s⁻¹ (÷ 3,6).", "Ec = ½mv².", 'ec'],
  ["Retrouver v ou m", "v = √({{2Ec|m}}) ; m = {{2Ec|v²}}.", "Vérifie l'ordre de grandeur.", 'ec'],
  ["Travail de chaque force", "P et R_N : travail nul sur sol horizontal.", "W(F) = F·d·cos α ; W(f) = −f·d.", 'wf'],
  ["Chariot sur plan horizontal", "Écris ½mv² − 0 = ΣW.", "Somme : travail de F moins celui de f.", 'tec'],
  ["Distance de freinage", "0 − ½mv² = −f·d.", "d est proportionnelle à v² et inversement à f.", 'tec'],
  ["Rotation de la Terre", "ω = {{2π|T}}.", "v = ω·R ; Ec = ½J_Δω².", 'rot']
 ],
 'application-2': [
  ["Choisir la bonne réponse", "Applique les formules de cours une par une.", "Vérifie les unités.", 'ec'],
  ["Volant d'un moteur", "ω = {{2π·N|60}} ; Ec = ½J_Δω².", "Si ω double, Ec est multipliée par 4.", 'rot'],
  ["Luge sur une pente", "W(P) = m·g·AB·sin α.", "Sans frottement : ½mv_B² = W(P) ; avec frottement : retranche f·AB.", 'tec'],
  ["Balle lancée verticalement", "Seul le poids travaille : −m·g·h.", "Avec frottement : −(m·g + f)·h.", 'tec'],
  ["Exploiter Ec = f(x)", "Pente = F − f.", "Déduis f puis v = √({{2Ec|m}}).", 'graph'],
  ["Bille sur quart de cercle", "La réaction ne travaille pas.", "W(P) = m·g·R ; puis TEC sur BC avec f.", 'piste'],
  ["Traîneau tiré par une corde", "W(T) = T·d·cos α.", "Ajoute l'énergie initiale ½mv₀².", 'tec']
 ],
 'travail-1': [
  ["Questions flash", "W = F·d·cos α ; α = 0° moteur, 180° résistant.", "W(P) = −m·g·h à la montée.", 'wf'],
  ["Caisse sur plan incliné", "W(P) = −m·g·AB·sin α (montée).", "Après rupture du câble : poids et frottement freinent.", 'tec'],
  ["Piste horizontale puis plan incliné", "Tronçon AB : TEC avec F − f.", "BC : ½mv_B² = (m·g·sin α + f)·BC.", 'piste'],
  ["Frein de meule", "Ec₀ = ½J_Δω₀² ; W = M·Δθ.", "n = Δθ / 2π.", 'rot'],
  ["Montagnes russes", "La réaction ne travaille pas : W(P) seul.", "v = √(2g·Δh) entre deux altitudes.", 'piste'],
  ["Voiture sur trois zones", "La pente de Ec(x) est la force résultante.", "Zone constante : mouvement rectiligne uniforme.", 'graph'],
  ["Remonte-pente", "Vitesse constante : ΔEc = 0.", "P = T·v.", 'tec'],
  ["Parachutiste", "W(f) = ΔEc − W(P).", "f moyenne = |W(f)| / h.", 'tec'],
  ["Cycliste en descente", "h = pente × distance.", "W(f) = ΔEc − W(P) ; P = W/Δt.", 'tec']
 ],
 'travail-2': [
  ["Vrai ou faux", "Réaction ⟂ déplacement ; énergie proportionnelle à m et v².", "Poids : W = m·g·(z_A − z_B).", 'wf'],
  ["Piste en trois tronçons", "Applique le TEC tronçon par tronçon.", "Sur CD : (m·g·sin α₂ + f)·CD = Ec_C.", 'piste'],
  ["Arc, palier, plan incliné", "v_B = √(2gR) ; palier : retire f·BC.", "Énergie totale à dissiper : m·g·R = f·ℓ.", 'piste'],
  ["Treuil", "Vitesse constante : ΔEc = 0.", "h = r·Δθ ; M = m·g·r.", 'rot'],
  ["Chariot : courbe", "Ec = (F − f)·d ; pente = F − f.", "f = F − pente.", 'graph'],
  ["Camion en pente", "Vitesse constante : F = m·g·sin α + f.", "P = F·v.", 'tec'],
  ["Mouton et pieu", "TEC entre le lâcher et l'arrêt : hauteur totale h + d.", "F = m·g·(h + d)/d.", 'tec'],
  ["Freinage d'un wagon", "TEC : v² = v₀² − (2f/m)·d.", "Pente de v² = f(d) = −2f/m.", 'graph']
 ],
 'entrainement-1': [
  ["Choisir la bonne réponse", "Ec ∝ v² ; W = M·Δθ ; W = P·t.", "Le frottement travaille négativement.", 'wf'],
  ["Luge tirée", "W(T) = T·d·cos α.", "Angle 0° : meilleur travail.", 'wf'],
  ["Rampe puis sol", "W(f) = ½mv_B² − W(P).", "BC : ½mv_B² = f·BC.", 'piste'],
  ["ω² = f(Δθ)", "TEC : ω² = ω₀² − (2|M|/J)·Δθ.", "Pente = −2|M|/J_Δ.", 'rot'],
  ["Arc rugueux", "Sans frottement : v = √(2gR).", "W(f) = ½mv_B² − m·g·R.", 'tec'],
  ["Accélération d'une voiture", "Ec = ½mv² avec v en m·s⁻¹.", "P = W/Δt.", 'ec'],
  ["Retrouver m par linéarisation", "Trace Ec en fonction de v².", "Pente = ½m.", 'graph'],
  ["Synthèse : arc, palier, montée", "Tronçon par tronçon.", "Dissipation par passage : f·BC.", 'piste']
 ],
 'entrainement-2': [
  ["Machine d'Atwood", "v = ω·r ; énergie : ½(m₁+m₂)v² + ½J_Δω².", "Travail moteur : (m₂ − m₁)·g·h.", 'rot'],
  ["Deux solides reliés", "Même vitesse pour les deux (fil inextensible).", "TEC sur le système entier.", 'tec'],
  ["Chute dans l'air", "Pente de Ec(h) = m·g − f.", "f = m·g − pente.", 'graph'],
  ["Demi-cylindre", "h = R(1 − cos θ).", "v² = 2gR(1 − cos θ).", 'piste'],
  ["Aller-retour sur plan incliné", "Montée : (m·g·sin α + f)·d.", "Retour : (m·g·sin α − f)·d.", 'tec'],
  ["Voiture et caravane", "TEC sur l'ensemble puis sur la caravane.", "P = F·d/t.", 'tec'],
  ["Démonstrations guidées", "Écris le TEC et simplifie la masse.", "Remplace h par L·sin α.", 'tec'],
  ["Synthèse : élan puis montée", "Tronçon horizontal : (F − f)·AB.", "Pente : (m·g·sin α + f)·d.", 'piste']
 ]
};
SIMS['1bac/se/ec'] = 'ec';

FLASH['1bac/se/epp'] = [
 {r:"Travail du poids entre A et B (axe Oz vers le haut) ?", v:"W(P) = m·g·(z_A − z_B) : il ne dépend que des altitudes de départ et d'arrivée."},
 {r:"Le travail du poids est-il moteur ou résistant quand le corps monte ?", v:"Résistant : z_B > z_A donc W(P) < 0."},
 {r:"Expression de l'énergie potentielle de pesanteur ?", v:"E_pp = m·g·z + C ; la constante C dépend de l'état de référence."},
 {r:"Qu'appelle-t-on état de référence ?", v:"La position choisie où E_pp = 0. Si on la place en z = 0 : E_pp = m·g·z."},
 {r:"Signe de E_pp d'un corps situé sous l'état de référence ?", v:"Négatif (z < 0)."},
 {r:"Relation entre ΔE_pp et le travail du poids ?", v:"ΔE_pp = −W(P) ; cette variation ne dépend pas de la référence."},
 {r:"Pente de la droite E_pp = f(z) (référence en z = 0) ?", v:"m·g : on en déduit m = {{pente|g}}."},
 {r:"Définition de l'énergie mécanique ?", v:"E_m = E_c + E_pp = {{1|2}}·m·v^{2} + m·g·z + C"},
 {r:"Condition de conservation de l'énergie mécanique ?", v:"Seul le poids travaille : chute libre, glissement sans frottement, pendule simple."},
 {r:"Pourquoi la réaction d'un plan lisse ne travaille-t-elle pas ?", v:"Elle est perpendiculaire au déplacement : W(R) = 0 (de même pour la tension du fil d'un pendule)."},
 {r:"Vitesse après une chute de hauteur h, départ au repos, sans frottement ?", v:"v = √(2·g·h) : indépendante de la masse."},
 {r:"Vitesse d'arrivée si on part avec v_0 d'une hauteur h (sans frottement) ?", v:"v = √(v_0^{2} + 2·g·h), quelle que soit la direction de v_0."},
 {r:"Hauteur maximale d'un corps lancé verticalement vers le haut avec v_0 ?", v:"h_max = {{v_0^{2}|2·g}}"},
 {r:"Élévation d'un pendule de longueur ℓ écarté de θ_0 ?", v:"h = ℓ·(1 − cos θ_0) ; v_bas = √(2·g·ℓ·(1 − cos θ_0))."},
 {r:"Que devient E_m en présence de frottements ?", v:"Elle diminue : ΔE_m = W(f) < 0 ; si f est constante sur la longueur L : W(f) = −f·L."},
 {r:"Où passe l'énergie mécanique perdue ?", v:"Elle devient énergie thermique (chaleur Q = |ΔE_m|) : le support et l'air s'échauffent."},
 {r:"Bilan énergétique complet avec frottements ?", v:"E_m(A) = E_m(B) + Q : l'énergie totale se conserve."},
 {r:"Que fait E_m quand une force motrice (câble, moteur) travaille ?", v:"Elle augmente : ΔE_m = W(force motrice) (ex. ascenseur qui monte à vitesse constante)."},
 {r:"Courbe v^{2} = f(h) pour une chute sans frottement ?", v:"Droite passant par l'origine, de pente 2·g."},
 {r:"Au sommet d'un lancer vertical, que vaut E_c ? et E_m ?", v:"E_c = 0 et E_m = E_pp(max) : E_m n'est pas nulle."}
];
ESSENTIEL['1bac/se/epp'] = [
 "W(P) = m·g·(z_A − z_B) (axe Oz vers le haut) : moteur en descente, résistant en montée, indépendant du chemin.",
 "E_pp = m·g·z + C : sa valeur dépend de la référence, pas sa variation : ΔE_pp = −W(P).",
 "E_m = E_c + E_pp ; une seule référence pour tout le calcul.",
 "Seul le poids travaille → E_m se conserve → v = √(v_0^{2} + 2·g·h) ; h_max = {{v_0^{2}|2·g}} ; pendule : h = ℓ·(1 − cos θ_0).",
 "Frottements : ΔE_m = W(f) = −f·L < 0 ; chaleur Q = |ΔE_m| = f·L.",
 "Méthode : forces → lesquelles travaillent → référence → E_m(A), E_m(B) → conservation ou ΔE_m = W(f)."
];
METHODES['1bac/se/epp'] = [
 {id:'wpoids', titre:"Calculer le travail du poids", quand:"Un corps change d'altitude, quel que soit le chemin.",
  etapes:["Orienter l'axe Oz vers le haut.", "Repérer z_A (départ) et z_B (arrivée).", "W(P) = m·g·(z_A − z_B).", "Conclure : W > 0 moteur (descente), W < 0 résistant (montée)."],
  exemple:"m = 70 kg monte de 650 m : W(P) = 70×10×(−650) = −4,6×10^{5} J (résistant).",
  piege:"La forme du chemin ne compte pas : seule la dénivellation intervient.", ex:"Application 1 : Ex 3 · Travail 1 : Ex 9 · Entraînement 2 : Ex 11, 18"},
 {id:'epp', titre:"Énergie potentielle et choix de la référence", quand:"On demande E_pp en une position, ou de comparer deux références.",
  etapes:["Choisir l'état de référence (E_pp = 0) et l'écrire.", "Mesurer z depuis cette référence (z < 0 en dessous).", "E_pp = m·g·z.", "Pour une variation : ΔE_pp = m·g·(z_f − z_i), la même pour toutes les références."],
  exemple:"m = 0,60 kg à 2,0 m du sol : référence au sol E_pp = 12 J ; référence à 0,80 m : E_pp = 0,60×10×1,2 = 7,2 J.",
  piege:"Ne jamais mélanger deux références dans un même calcul.", ex:"Application 1 : Ex 2 · Application 2 : Ex 2 · Travail 2 : Ex 1"},
 {id:'conserv', titre:"Trouver une vitesse ou une hauteur par conservation", quand:"Seul le poids travaille (pas de frottement ; réaction ou tension perpendiculaires).",
  etapes:["Faire le bilan des forces et justifier que seul le poids travaille.", "Choisir la référence (souvent le point le plus bas).", "Écrire E_m(A) = E_m(B) : {{1|2}}·m·v_A^{2} + m·g·z_A = {{1|2}}·m·v_B^{2} + m·g·z_B.", "Simplifier par m et isoler l'inconnue."],
  exemple:"Balle lâchée de 5,0 m : m·g·h = {{1|2}}·m·v^{2} → v = √(2×10×5,0) = 10 m·s^{−1}.",
  piege:"Ni la masse ni l'inclinaison n'interviennent : seule la dénivellation compte.", ex:"Application 1 : Ex 4, 5, 6 · Application 2 : Ex 3, 4, 10 · Travail 1 : Ex 3, 9 · Travail 2 : Ex 3, 10, 14 · Entraînement 2 : Ex 15, 21"},
 {id:'pendule', titre:"Le pendule simple", quand:"Une bille au bout d'un fil est écartée d'un angle θ de la verticale.",
  etapes:["Élévation par rapport au point le plus bas : h = ℓ·(1 − cos θ).", "La tension est perpendiculaire à la vitesse : W(T) = 0.", "Conservation : v_B = √(v_0^{2} + 2·g·h).", "Angle atteint : h' = {{v_B^{2}|2·g}} puis cos θ' = 1 − {{h'|ℓ}}."],
  exemple:"ℓ = 0,90 m et θ_0 = 60° : h = 0,45 m → v_B = √(2×10×0,45) = 3,0 m·s^{−1}.",
  piege:"h = ℓ·(1 − cos θ) et non ℓ·cos θ ; avec un clou, le rayon change mais pas la hauteur atteinte.", ex:"Application 1 : Ex 9 · Travail 1 : Ex 4 · Travail 2 : Ex 4 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 2, 24"},
 {id:'frott', titre:"Frottements et chaleur : Q, f ou distance d'arrêt", quand:"La vitesse mesurée est plus petite que celle prévue sans frottement.",
  etapes:["Calculer E_m au départ et à l'arrivée (même référence).", "ΔE_m = E_m(arrivée) − E_m(départ) < 0 ; chaleur Q = |ΔE_m|.", "Q = f·L (f constante, L longueur parcourue).", "Isoler f, L ou la vitesse ; bilan : E_m(A) = E_m(B) + Q."],
  exemple:"Skieur de 80 kg : E_m passe de 36 000 J à 16 000 J sur 200 m → Q = 20 000 J et f = 100 N.",
  piege:"L est la distance parcourue sur la piste, pas la dénivellation ; W(f) est toujours négatif.", ex:"Application 1 : Ex 8, 10 · Application 2 : Ex 6, 9 · Travail 1 : Ex 5, 6, 7, 14 · Travail 2 : Ex 6, 8, 11, 15 · Entraînement 1 : Ex 1, 5, 7, 12, 14, 15 · Entraînement 2 : Ex 1, 5, 9, 12, 14"},
 {id:'graphe', titre:"Exploiter un graphe ou un tableau de mesures", quand:"On donne E_pp(z), E_c(z), E_m(x), v^{2}(h) ou une chronophotographie.",
  etapes:["Identifier les courbes : E_pp suit l'altitude, E_c la vitesse, E_m = E_c + E_pp.", "E_m horizontale → conservation ; E_m décroissante → frottements.", "Pente de E_pp(z) = m·g ; pente de E_m(x) = −f ; v^{2}(h) : pente 2·g.", "Chronophotographie : v_i = {{M_{i−1}M_{i+1}|2·τ}} puis E_c, E_pp et E_m à chaque date."],
  exemple:"E_pp = f(z) a pour pente 15 J·m^{−1} : m = {{15|10}} = 1,5 kg.",
  piege:"Lire les unités des axes (J ou kJ, cm ou m) avant de calculer une pente.", ex:"Application 1 : Ex 7 · Application 2 : Ex 5, 7 · Travail 1 : Ex 1, 2, 8 · Travail 2 : Ex 2, 5, 13 · Entraînement 1 : Ex 2, 4, 9, 18 · Entraînement 2 : Ex 3, 4, 8, 17"},
 {id:'bilan', titre:"Forces motrices, puissance et rendement", quand:"Un câble, un moteur, une pompe ou une personne fournit de l'énergie (souvent à vitesse constante).",
  etapes:["Vitesse constante → ΔE_c = 0, donc W(force motrice) = −W(P) − W(f).", "ΔE_m = W(force motrice) + W(f).", "Puissance moyenne : P = {{W|Δt}}.", "Rendement : r = {{énergie utile|énergie reçue}}."],
  exemple:"Personne de 60 kg qui monte 9,0 m en 12 s : W = 5 400 J et P = 450 W.",
  piege:"À vitesse constante, E_m n'est pas constante : E_pp augmente.", ex:"Application 2 : Ex 8 · Travail 1 : Ex 11 · Travail 2 : Ex 7, 16 · Entraînement 1 : Ex 11, 16, 17 · Entraînement 2 : Ex 6, 19, 20, 23"}
];
AIDES['1bac/se/epp'] = {
 'application-1': [
  ["Vrai ou faux justifié", "W(P) = m·g·(z_A − z_B) ; E_pp = m·g·z + C.", "La variation ΔE_pp ne dépend pas de la référence ; frottements → E_m diminue.", 'epp'],
  ["Choisir l'état de référence", "E_pp = m·g·z avec z mesuré depuis la référence.", "Référence à la table : z = 2,0 − 0,80 = 1,2 m.", 'epp'],
  ["Randonnée en montagne", "W(P) = m·g·(z_A − z_B).", "Le chemin n'intervient pas : seules les altitudes comptent.", 'wpoids'],
  ["Chute libre d'une balle", "Au départ : E_m = m·g·h.", "E_m se conserve : v = √(2·g·h).", 'conserv'],
  ["Lancer vertical", "Au sommet v = 0.", "h_max = {{v_0^{2}|2·g}}.", 'conserv'],
  ["Plan incliné lisse", "h = AB·sin α.", "W(R) = 0 : conservation, v = √(2·g·h).", 'conserv'],
  ["Exploiter un graphe", "La pente de E_pp(z) vaut m·g.", "Lis deux points éloignés sur la droite.", 'graphe'],
  ["Palet qui glisse", "Horizontal : ΔE_pp = 0, donc ΔE_m = ΔE_c.", "Q = |ΔE_m| = f·d.", 'frott'],
  ["Pendule simple", "h = ℓ·(1 − cos θ_0).", "W(T) = 0 : v_B = √(2·g·h).", 'pendule'],
  ["Toboggan aquatique", "Compare E_m(A) et E_m(C).", "Q = E_m(A) − E_m(C).", 'frott']
 ],
 'application-2': [
  ["QCM", "Relis les formules de E_pp, E_c et E_m.", "Pense au signe du travail du poids.", 'epp'],
  ["Tableau à compléter", "z < 0 sous la référence : E_pp < 0.", "ΔE_pp = m·g·(z_f − z_i).", 'epp'],
  ["Ballon de basket", "E_m = {{1|2}}·m·v_0^{2} + m·g·z_0.", "La direction de v_0 n'intervient pas.", 'conserv'],
  ["Au plongeoir", "Référence : la surface de l'eau.", "v = √(v_0^{2} + 2·g·h).", 'conserv'],
  ["Diagramme énergétique", "Identifie E_pp (croît avec z) et E_c (décroît).", "E_m = E_c + E_pp est la valeur commune en z = 0.", 'graphe'],
  ["Skieur sur une piste", "h = dénivellation ; L = longueur de la piste.", "f = {{Q|L}}.", 'frott'],
  ["Étude expérimentale", "Compare E_c mesurée et m·g·d·sin α.", "Égalité → conservation de E_m.", 'graphe'],
  ["Ascenseur", "Vitesse constante : ΔE_c = 0.", "W(câble) = −W(P) ; E_m augmente.", 'bilan'],
  ["Bille dans une gouttière", "Sans frottement elle remonterait à h_0.", "Q = m·g·(h_0 − h_1).", 'frott'],
  ["Pot de fleurs", "Chute libre : v = √(2·g·h).", "E_c au sol = E_pp au départ.", 'conserv']
 ],
 'travail-1': [
  ["Chronophotographie d'une chute", "v_i = {{M_{i−1}M_{i+1}|2·τ}}.", "Calcule E_c, E_pp et E_m à chaque date.", 'graphe'],
  ["Exploiter la courbe v² = f(z)", "v^{2} = v_0^{2} − 2·g·z.", "Ordonnée à l'origine v_0^{2}, pente −2·g.", 'graphe'],
  ["Piste à trois tronçons", "Traite chaque tronçon séparément.", "Lisse : conservation ; rugueux : ΔE_m = −f·L.", 'conserv'],
  ["Pendule lancé", "E_m = {{1|2}}·m·v_0^{2} + m·g·h_0.", "h = ℓ·(1 − cos θ).", 'pendule'],
  ["Montagnes russes", "D'abord sans frottement : conservation.", "Puis Q = E_m(théorique) − E_m(réelle).", 'frott'],
  ["Voiture en roue libre", "h = d·sin α.", "{{1|2}}·m·v_0^{2} = m·g·d·sin α + f·d.", 'frott'],
  ["Saut à ski", "Référence : le point le plus bas.", "Q = E_m(A) − E_m(C).", 'frott'],
  ["Diagramme avec frottement", "Pente de E_pp(x) = m·g·sin α.", "Pente de E_m(x) = −f.", 'graphe'],
  ["Trois chemins", "Le travail du poids ne dépend pas du chemin.", "Même h → même vitesse sans frottement.", 'conserv'],
  ["Deux solides reliés", "Système {S_1 + S_2} : seul le poids de S_2 travaille.", "Les deux solides ont la même vitesse.", 'conserv'],
  ["Énergie d'une chute d'eau", "m = ρ·V ; E = m·g·h.", "P = {{E|Δt}} ; applique le rendement.", 'bilan'],
  ["Vrai ou faux expert", "Cherche un contre-exemple.", "Pense à la référence et aux forces qui travaillent.", 'epp'],
  ["Démonstration guidée", "TEC : ΔE_c = W(P) + W(f).", "W(P) = −ΔE_pp donc ΔE_m = W(f).", 'frott'],
  ["Balle qui rebondit", "E_m au sommet = m·g·h.", "Énergie perdue au rebond = m·g·(h_0 − h_1).", 'frott']
 ],
 'travail-2': [
  ["Référence et énergie mécanique", "E_m dépend de la référence.", "ΔE_m n'en dépend pas.", 'epp'],
  ["Deux graphes, deux masses", "Pente = m·g pour chaque droite.", "Compare les pentes.", 'graphe'],
  ["Ballon frappé", "La direction de v_0 n'intervient pas dans E_m.", "Au sommet, v ≠ 0 si le tir est oblique.", 'conserv'],
  ["Le pendule et ses positions", "h = ℓ·(1 − cos θ) pour chaque angle.", "E_c = E_m − E_pp.", 'pendule'],
  ["Mesurer g au laboratoire", "Trace v^{2} en fonction de h.", "Pente = 2·g.", 'graphe'],
  ["Piste de ski", "Conservation jusqu'en D.", "Partie rugueuse : f·d = E_c(D).", 'frott'],
  ["Montée d'un escalier", "Vitesse constante : W(muscles) = m·g·h.", "P = {{W|Δt}}.", 'bilan'],
  ["Saut en parachute", "Vitesse constante : E_c constante.", "Toute l'E_pp perdue devient chaleur.", 'frott'],
  ["Saut à la perche", "E_c de la course → E_pp au sommet.", "h_max = z_0 + {{v^{2}|2·g}}.", 'conserv'],
  ["Bille qui quitte une table", "Seul le poids travaille pendant le vol.", "v = √(v_0^{2} + 2·g·h).", 'conserv'],
  ["Montée sur un plan incliné", "Sans frottement : d = {{v_A^{2}|2·g·sin α}}.", "Avec f : {{1|2}}·m·v_A^{2} = (m·g·sin α + f)·d.", 'frott'],
  ["Synthèse : piste ABCD", "Quart de cercle lisse : h = R.", "Partie rugueuse : ΔE_m = −f·L.", 'frott'],
  ["Étude expérimentale avec frottement", "Trace E_c en fonction de x.", "Pente = −f.", 'graphe'],
  ["Sur la Terre et sur la Lune", "h_max = {{v_0^{2}|2·g}}.", "g plus petit → h_max plus grande.", 'conserv'],
  ["Objet qui s'enfonce dans le sable", "Référence : le fond du trou.", "m·g·(h + d) = F·d.", 'frott'],
  ["Le lanceur de manège", "Le lanceur fournit W(F) = F·d.", "Ensuite, conservation sur la montée.", 'bilan'],
  ["QCM de synthèse", "Justifie chaque réponse par une relation.", "Attention aux pièges de signe.", 'epp']
 ],
 'entrainement-1': [
  ["Parcours sur quatre pistes", "Découpe en tronçons et repère les parties rugueuses.", "Lisse : conservation ; rugueux : ΔE_m = −f·L.", 'frott'],
  ["Graphe d'énergie d'un skieur", "Pente de E_pp(x) = −m·g·sin α.", "Écart entre E_m(0) et E_m(x) = Q.", 'graphe'],
  ["Pendule et clou", "La hauteur atteinte ne dépend pas du rayon.", "cos θ' = 1 − {{h|ℓ'}}.", 'pendule'],
  ["Chronophotographie sur plan incliné", "v_i = {{M_{i−1}M_{i+1}|2·τ}}.", "Compare ΔE_c et −ΔE_pp.", 'graphe'],
  ["Circuit et freinage", "Conservation jusqu'au début du freinage.", "f = {{E_c|d}}.", 'frott'],
  ["Ballon lancé d'un toit", "Référence : le sol.", "h_max = h + {{v_0^{2}|2·g}}.", 'conserv'],
  ["Bille dans une cuvette", "Chaque aller perd une fraction de E_m.", "Q = m·g·(h_0 − h_n).", 'frott'],
  ["Deux solides sur un plan incliné", "Système {S_1 + S_2} : même vitesse.", "W(P_2) − W(P_1 sur la pente) = ΔE_c.", 'conserv'],
  ["Exploiter la courbe v² = f(d)", "Sans frottement : pente 2·g·sin α.", "Avec f : pente 2·(g·sin α − {{f|m}}).", 'graphe'],
  ["Synthèse : piste et tremplin", "Q = E_m(A) − E_m(B).", "Vol : seul le poids travaille.", 'frott'],
  ["Pompe et château d'eau", "m = ρ·V ; W = m·g·h.", "P = {{W|Δt}} ; rendement.", 'bilan'],
  ["Toboggan de piscine", "v_B sans frottement = √(2·g·h).", "Q = E_m(A) − E_m(B).", 'frott'],
  ["Table, plan et vol", "Table : −f·AB ; vol : conservation.", "Travaille tronçon par tronçon.", 'frott'],
  ["Lancer vertical avec frottement de l'air", "Montée : {{1|2}}·m·v_0^{2} = (m·g + f)·h.", "Descente : (m·g − f)·h = {{1|2}}·m·v^{2}.", 'frott'],
  ["Rampe de skate", "Fond plat rugueux : perte f·L à chaque passage.", "Compte le nombre de passages.", 'frott'],
  ["Treuil et plan incliné", "Vitesse constante : W(treuil) = m·g·h + f·L.", "P = F·v.", 'bilan'],
  ["Descente en VTT", "Énergie fournie par le téléphérique : m·g·h.", "Q = m·g·h − {{1|2}}·m·v^{2}.", 'bilan'],
  ["Repérer la partie rugueuse", "Calcule E_m en chaque point.", "E_m baisse → tronçon rugueux.", 'graphe'],
  ["Le plongeon", "Référence : l'eau.", "v = √(v_0^{2} + 2·g·h).", 'conserv'],
  ["Vrai ou faux approfondi", "Pense à la référence et aux forces qui travaillent.", "Cherche un contre-exemple.", 'epp'],
  ["Goutte de pluie", "Comparer v réelle et √(2·g·h).", "Vitesse constante : toute l'E_pp perdue devient chaleur.", 'frott']
 ],
 'entrainement-2': [
  ["Piste de luge", "Quart de cercle lisse : h = R.", "Partie rugueuse : f·L.", 'frott'],
  ["La balançoire", "h = ℓ·(1 − cos θ).", "Énergie fournie par la poussée = ΔE_m.", 'pendule'],
  ["Chronophotographie d'un lancer vertical", "v_n = {{z_{n+1} − z_{n−1}|2·τ}}.", "Vérifie que E_m reste constante.", 'graphe'],
  ["Profil énergétique d'une piste", "E_c = E_m − E_pp(x).", "Le chariot ne passe que là où E_pp < E_m.", 'graphe'],
  ["Voie de détresse", "Convertis 90 km·h^{−1} = 25 m·s^{−1}.", "{{1|2}}·m·v^{2} = (m·g·sin α + f)·d.", 'frott'],
  ["Le téléski", "Vitesse constante : ΔE_c = 0.", "W(câble) = m·g·h + f·L ; P = {{W|Δt}}.", 'bilan'],
  ["Seau et treuil", "v = ω·r.", "E_c totale = {{1|2}}·m·v^{2} + {{1|2}}·J_Δ·ω^{2}.", 'conserv'],
  ["Descente en bobsleigh", "Calcule E_m en chaque point.", "Q entre deux points = baisse de E_m.", 'graphe'],
  ["Deux lancers sur un plan rugueux", "Montée : (m·g·sin α + f)·d.", "Redescente : (m·g·sin α − f)·d.", 'frott'],
  ["Montagnes russes à boucle", "Conservation entre A et le haut de la boucle.", "Haut de la boucle : z = 2·r.", 'conserv'],
  ["Démonstration : chemin en escalier", "Déplacement horizontal : W(P) = 0.", "Somme des marches verticales = z_A − z_B.", 'wpoids'],
  ["Deux toboggans", "Même h : même vitesse sans frottement.", "Avec f : la perte f·L dépend de la longueur.", 'frott'],
  ["QCM approfondi", "Justifie par une relation.", "Attention aux pièges de signe et d'unité.", 'epp'],
  ["Trace de freinage", "{{1|2}}·m·v^{2} = f·d.", "v = √({{2·f·d|m}}).", 'frott'],
  ["Pierre lancée d'une falaise", "La direction de v_0 n'intervient pas.", "v = √(v_0^{2} + 2·g·h).", 'conserv'],
  ["Synthèse : bille sur un rail", "Découpe le rail en tronçons.", "Lisse : conservation ; rugueux : −f·L.", 'frott'],
  ["Glissière : étude expérimentale", "Trace v^{2} en fonction de h.", "Pente < 2·g → frottements.", 'graphe'],
  ["Ascension du Toubkal", "W(P) = m·g·(z_A − z_B).", "Énergie musculaire = m·g·Δz ÷ rendement.", 'wpoids'],
  ["Ascenseur à contrepoids", "Le contrepoids descend quand la cabine monte.", "Le moteur ne fournit que la différence.", 'bilan'],
  ["Tour de chute libre", "Montée : W(moteur) = m·g·h.", "Chute : v = √(2·g·h) ; freinage : f·d.", 'bilan'],
  ["Vitesse et hauteur de chute", "h = {{v^{2}|2·g}}.", "Vitesse doublée → hauteur ×4.", 'conserv'],
  ["Patineur sur une rampe", "Compare E_m(A) et E_m(B).", "Q = E_m(A) − E_m(B).", 'frott'],
  ["Seau tiré d'un puits", "Vitesse constante : W(F) = −W(P).", "Choisis une référence et garde-la.", 'bilan'],
  ["Comparer deux pendules", "v_B = √(2·g·ℓ·(1 − cos θ_0)).", "La masse n'intervient pas, la longueur oui.", 'pendule']
 ]
};
SIMS['1bac/se/epp'] = 'epp';

FLASH['2bac/pc/dosage'] = [
 {r:"Qu'est-ce qu'un dosage (titrage) direct ?", v:"Déterminer la concentration d'une solution (titrée) en la faisant réagir avec une solution de concentration connue (titrante) par une réaction rapide, unique et totale."},
 {r:"Trois conditions de la réaction de dosage ?", v:"Rapide, unique (une seule réaction entre titré et titrant) et totale (K ≥ 10^{4})."},
 {r:"Définir l'équivalence.", v:"Les réactifs sont dans les proportions stœchiométriques : n(titré)_{initial} = n(titrant)_{versé} (selon l'équation de dosage)."},
 {r:"Relation à l'équivalence pour un acide AH dosé par HO^{−} ?", v:"C_A·V_A = C_B·V_{BE}, soit C_A = {{C_B·V_{BE}|V_A}}."},
 {r:"K de la réaction acide faible + HO^{−} ?", v:"K = {{K_A|K_e}} = 10^{14−pK_A} (≥ 10^{4} : totale)."},
 {r:"K de la réaction base faible + H_{3}O^{+} ?", v:"K = {{1|K_A}} = 10^{pK_A}."},
 {r:"K de la réaction acide fort + base forte ?", v:"K = {{1|K_e}} = 10^{14}."},
 {r:"Quelle courbe permet de repérer l'équivalence ?", v:"pH = f(V) : saut de pH (tangentes parallèles) ; dpH/dV = f(V) : maximum pour V = V_E."},
 {r:"Décrire la méthode des tangentes parallèles.", v:"Deux tangentes parallèles à la courbe de part et d'autre du saut ; la parallèle équidistante coupe la courbe en E."},
 {r:"Que vaut le pH à la demi-équivalence (acide faible) ?", v:"V = {{V_E|2}} : [AH] = [A^{−}] donc pH = pK_A."},
 {r:"Que vaut le pH_E pour un acide faible dosé par une base forte ?", v:"pH_E > 7 : le mélange contient la base faible A^{−}."},
 {r:"Que vaut le pH_E pour une base faible dosée par un acide fort ?", v:"pH_E < 7 : le mélange contient l'acide faible conjugué."},
 {r:"Que vaut le pH_E pour fort / fort ?", v:"pH_E = 7 à 25 °C : Na^{+} et Cl^{−} sont des ions spectateurs."},
 {r:"Quel indicateur choisir ?", v:"Celui dont la zone de virage contient pH_E."},
 {r:"Que contient le mélange avant l'équivalence (acide faible + HO^{−}) ?", v:"AH restant, A^{−} formé : le réactif limitant est HO^{−} ; pH = pK_A + log{{[A^{−}]|[AH]}}."},
 {r:"Et après l'équivalence ?", v:"HO^{−} en excès : [HO^{−}] = {{n_{versé} − n_0|V_{total}}}, pH = 14 + log[HO^{−}]."},
 {r:"Comment diluer F fois une solution ?", v:"Prélever V_0 = {{V_f|F}} à la pipette jaugée, verser dans une fiole jaugée de V_f, compléter à l'eau distillée jusqu'au trait de jauge."},
 {r:"Pourquoi ajoute-t-on de l'eau dans le bécher avant le dosage ?", v:"Pour immerger la sonde : la quantité n = C·V à doser ne change pas, donc V_E non plus."},
 {r:"Calculer le pH avant E : composition à V_B < V_{BE} ?", v:"x_f = C_B·V_B ; n(AH) = n_0 − x_f ; n(A^{−}) = x_f ; puis pH = pK_A + log{{n(A^{−})|n(AH)}}."},
 {r:"Pourquoi deux dosages d'acides de même C ont-ils le même V_E ?", v:"V_E = {{C_A·V_A|C_B}} ne dépend que de C_A, V_A, C_B : pas de la force de l'acide ; la force influence pH_0, pK_A et pH_E."}
];
ESSENTIEL['2bac/pc/dosage'] = [
 "Dosage : réaction rapide, unique et totale ; équivalence : n(titré)_{initial} = n(titrant)_{versé}, soit C_A·V_A = C_B·V_{BE}.",
 "K = {{K_A|K_e}} (acide faible + HO^{−}) ; K = 10^{pK_A} (base faible + H_{3}O^{+}) ; K = 10^{14} (fort/fort).",
 "V_E : tangentes parallèles ou maximum de {{dpH|dV}} ; demi-équivalence : V = {{V_E|2}} et pH = pK_A.",
 "pH_E > 7 (acide faible), pH_E < 7 (base faible), pH_E = 7 (fort/fort).",
 "Indicateur adéquat : sa zone de virage contient pH_E.",
 "Avant E : HO^{−} (ou H_{3}O^{+}) limitant ; après E : excès du titrant ; pH = pK_A + log{{[A^{−}]|[AH]}} avant E."
];
METHODES['2bac/pc/dosage'] = [
 {id:'dil', titre:"Préparer une solution diluée", quand:"On dilue une solution commerciale avant de la doser (F fois).",
  etapes:["F = {{V_f|V_0}} = {{C_0|C_f}}.","Calculer V_0 = {{V_f|F}} à prélever.","Prélever avec une pipette jaugée, verser dans une fiole jaugée de V_f, compléter jusqu'au trait de jauge, homogénéiser.","Après le dosage : C_0 = F·C_f."],
  exemple:"Dilution 10 fois pour 100,0 mL : V_0 = 10,0 mL ; C_S = 8,3×10^{−2} mol·L^{−1} ⟹ C_0 = 0,83 mol·L^{−1}.",
  piege:"Oublier le facteur de dilution en calculant C_0 ; utiliser une éprouvette au lieu de la pipette jaugée.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 1 · Entraînement 1 : Ex 3"},
 {id:'eq', titre:"Déterminer l'équivalence et la concentration", quand:"On dispose de la courbe pH = f(V) et/ou de dpH/dV.",
  etapes:["Repérer V_E : maximum de la dérivée ou tangentes parallèles.","Lire pH_E (ordonnée du point E).","C_A·V_A = C_B·V_{BE} ⟹ C_A = {{C_B·V_{BE}|V_A}}.","Revenir à la solution mère avec le facteur de dilution."],
  exemple:"Acide éthanoïque : V_A = 10 mL, C_B = 1,5×10^{−2} mol·L^{−1}, V_{BE} = 10,0 mL ⟹ C_A = 1,5×10^{−2} mol·L^{−1}.",
  piege:"Lire V_E sur l'axe des pH, ou prendre V_E au pH = 7 alors que pH_E ≠ 7.",
  ex:"Application 1 : Ex 2, 3 · Travail 1 : Ex 2, 3 · Travail 2 : Ex 1 · Entraînement 1 : Ex 1, 5"},
 {id:'kdos', titre:"Calculer K et conclure que le dosage est total", quand:"On demande la constante d'équilibre de la réaction de dosage.",
  etapes:["Écrire l'équation de dosage.","Exprimer K avec les concentrations à l'équilibre.","Multiplier par {{[H_{3}O^{+}]|[H_{3}O^{+}]}} (ou {{[HO^{−}]|[HO^{−}]}}) pour faire apparaître K_A et K_e.","Comparer à 10^{4}."],
  exemple:"CH_{3}COOH + HO^{−} : K = {{K_A|K_e}} = 10^{14−4,8} = 1,6×10^{9} ≥ 10^{4} : totale.",
  piege:"Prendre K = K_A, ou écrire K = {{K_e|K_A}}.",
  ex:"Application 2 : Ex 3 · Travail 1 : Ex 3 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 4"},
 {id:'comp', titre:"Composition du mélange et pH pendant le dosage", quand:"On demande les quantités de matière ou le pH pour un volume V_B donné.",
  etapes:["n_0 = C_A·V_A et n(HO^{−})_{versé} = C_B·V_B.","Tableau d'avancement : réactif limitant, x_f = x_{max}.","Avant E : n(AH) = n_0 − x_f ; n(A^{−}) = x_f ; pH = pK_A + log{{n(A^{−})|n(AH)}}.","Après E : [HO^{−}] = {{n_{versé} − n_0|V_A + V_B}} ; pH = 14 + log[HO^{−}]."],
  exemple:"20,0 mL de CH_{3}COOH à 0,050 et V_B = 12,0 mL de soude à 0,050 : n(AH) = 0,40 mmol ; n(A^{−}) = 0,60 mmol ; pH = 4,8 + log 1,5 = 5,0.",
  piege:"Oublier le volume total pour les concentrations ; utiliser la formule du pH après l'équivalence avant l'équivalence.",
  ex:"Travail 1 : Ex 5 · Travail 2 : Ex 3, 4 · Entraînement 1 : Ex 3"},
 {id:'ind', titre:"Choisir un indicateur coloré", quand:"On demande l'indicateur adéquat pour repérer l'équivalence.",
  etapes:["Déterminer (ou lire) pH_E.","Comparer pH_E aux zones de virage du tableau.","Choisir celle qui contient pH_E ; justifier par la nature du mélange à l'équivalence."],
  exemple:"Ammoniac + HCl : pH_E ≈ 5,3 < 7 (NH_{4}^{+} acide faible) ⟹ rouge de méthyle (4,2 – 6,2).",
  piege:"Choisir le B.B.T par réflexe ; ne pas justifier pH_E ≷ 7.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 2, 3 · Entraînement 2 : Ex 1"},
 {id:'pka', titre:"Déterminer le pK_A et identifier l'acide", quand:"On demande le pK_A à partir de la courbe, puis la nature de l'acide.",
  etapes:["Repérer V_E et calculer {{V_E|2}}.","Lire le pH au point d'abscisse {{V_E|2}} : pH = pK_A.","Comparer le pK_A aux valeurs d'un tableau de couples.","Déduire la concentration massique : C_m = C_A·M."],
  exemple:"pH(5,0 mL) = 4,2 avec V_E = 10,0 mL ⟹ pK_A = 4,2 : acide benzoïque (M = 122 g·mol^{−1}).",
  piege:"Lire le pH à V_E ; oublier que le pK_A est lu à la demi-équivalence.",
  ex:"Travail 1 : Ex 4, 6 · Travail 2 : Ex 5 · Entraînement 2 : Ex 2, 3"},
 {id:'tav', titre:"Utiliser le tableau d'avancement d'un dosage", quand:"On demande le rapport des concentrations ou la composition à un volume donné.",
  etapes:["Équation de dosage en en-tête.","Lignes : état initial (0), en cours (x), final (x_f).","Réaction totale : x_f = x_{max} (réactif limitant).","Déduire le rapport {{[A^{−}]|[AH]}} = {{n(A^{−})|n(AH)}} (même volume)."],
  exemple:"Triméthylamine à V_A = 10 mL : n(base) = 0,80 mmol ; n(H_{3}O^{+}) = 0,40 mmol ⟹ rapport = 1 ⟹ pK_A = pH_Q = 9,9.",
  piege:"Ne pas simplifier le volume dans le rapport ; confondre x_f et x_{max} quand la réaction est limitée.",
  ex:"Application 2 : Ex 2 · Travail 2 : Ex 4 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 4, 5"}
];
AIDES['2bac/pc/dosage'] = {
 'application-1': [
  ["Vrai ou faux", "Relis : équivalence, pH_E d'un acide faible, K = {{K_A|K_e}}, demi-équivalence, verrerie de dilution.", "pH_E > 7 pour un acide faible ; pH = pK_A à la demi-équivalence.", 'ind'],
  ["Examen national 2015 (rattrapage)", "L'équivalence est au maximum de la courbe dérivée : lis V_{bE}.", "C_a = {{C_b·V_{bE}|v_a}} ; la demi-équivalence donne pH = pK_A.", 'eq'],
  ["Dosage d'un vinaigre", "Dilution : V_0 = {{V_f|F}} ; C_S = {{C_B·V_{BE}|V_A}}.", "C_0 = F·C_S ; m = C_0·M·V ; indicateur : zone contenant pH_E.", 'dil']
 ],
 'application-2': [
  ["QCM", "Applique une relation à la fois : V_E, pH à la demi-équivalence, K, dilution.", "Élimine les propositions incohérentes avec les unités.", 'eq'],
  ["Examen national 2023 (rattrapage)", "À l'équivalence : C_B·V_B = C_A·V_{AE} ; le rapport vaut 1 au point Q.", "Tableau : n(base) = 0,80 mmol ; n(H_{3}O^{+}) = 0,40 mmol ⟹ rapport = 1 ⟹ pK_A = pH.", 'tav'],
  ["Constante de réaction et indicateur", "K = {{K_A|K_e}} ; K = {{1|K_A}} ; K = {{1|K_e}}.", "pH_E ≷ 7 selon le mélange à l'équivalence ; indicateur : zone contenant pH_E.", 'kdos']
 ],
 'travail-1': [
  ["Protocole expérimental", "Étalonnage du pH-mètre, pipette jaugée, burette de 25 mL.", "V_{BE} = {{C_A·V_A|C_B}} ; dilution : V_0 = {{V_f|F}}.", 'dil'],
  ["Produit nettoyant à l'ammoniac", "Lis V_{AE} puis pH_E ; K = {{1|K_A}}.", "C_S = {{C_A·V_{AE}|V_B}} ; C_0 = 10·C_S ; demi-équivalence : pH = pK_A.", 'eq'],
  ["Examen national 2016 (normale)", "K = {{K_A|K_e}} pour montrer que la réaction est totale.", "Indicateur : zone de virage contenant pH_E ; après V_{BE} la base A^{−} prédomine.", 'ind'],
  ["Mesures de pH", "Calcule {{ΔpH|ΔV}} sur chaque intervalle.", "Le maximum du rapport donne V_{BE} ; pH(V_{BE}/2) = pK_A.", 'pka'],
  ["Composition du mélange", "n_0 = C_A·V_A ; n(HO^{−}) = C_B·V_B ; réactif limitant.", "pH = pK_A + log{{n(A^{−})|n(AH)}} avant E ; HO^{−} en excès après E.", 'comp'],
  ["Comparer deux acides", "Acide fort : pH_0 = −log C ; acides faibles : pH_0 plus élevé.", "pH(V_{BE}/2) = pK_A ; plus pK_A petit = acide plus fort.", 'pka']
 ],
 'travail-2': [
  ["Contrôle d'un médicament", "n(AH) dans la fiole = C_A·V_f ; m = n·M.", "Écart relatif = {{|m_{exp} − m_{ind}||m_{ind}|}} ; pH = pK_A pour V_B = {{V_{BE}|2}}.", 'eq'],
  ["Examen national 2018 (normale)", "C_A = {{C_B·V_{BE}|V_A}} ; V_B = V_{BE} ⟹ lis pH_E.", "{{[A^{−}]|[AH]}} = 10^{pH − pK_A}.", 'ind'],
  ["Acide fort et base forte", "pH_0 = −log C_A ; pH_E = 7 (ions spectateurs).", "Tableau : H_{3}O^{+} en excès avant E ; [H_{3}O^{+}] = {{n_{restant}|V_{total}}}.", 'comp'],
  ["Base faible : méthylamine", "K = 10^{pK_A} ; V_{AE} = {{C_B·V_B|C_A}}.", "pH = pK_A + log{{n(base)|n(acide)}} ; pH_E < 7.", 'tav'],
  ["Identifier un acide", "Lis V_{BE} puis le pH à {{V_{BE}|2}} : c'est le pK_A.", "Compare au tableau ; C_m = C_A·M.", 'pka']
 ],
 'entrainement-1': [
  ["Examen national 2021 (rattrapage)", "Éléments du montage : pH-mètre, burette, bécher, solution titrante.", "V_{bE} au maximum de C_2 ; C_a = {{C_b·V_{bE}|V_a}}.", 'eq'],
  ["Examen national 2022 (normale)", "Dilution 10 fois : C_0 = 10·C_a ; m = C_0·M·V.", "Avant E : n(HO^{−}) = 0,25 mmol ; %AH = {{n(AH)|n_0}}×100.", 'tav'],
  ["Un déboucheur liquide", "Dilution 100 fois : V_0 = {{V_f|100}} ; C_0 = 100·C_S.", "[HO^{−}] = {{n_{restant}|V_{total}}} ; pH = 14 + log[HO^{−}] ; pH_E = 7.", 'dil'],
  ["Constante à partir des concentrations", "[H_{3}O^{+}] = 10^{−pH} ; [HO^{−}] = {{K_e|[H_{3}O^{+}]}}.", "K = {{[A^{−}]|[AH][HO^{−}]}} à comparer à {{K_A|K_e}}.", 'kdos'],
  ["Vitamine C", "V_E : maximum de la dérivée ; C_A = {{C_B·V_{BE}|V_A}}.", "n = C_A·V_f ; m = n·M ; indicateur : zone contenant pH_E.", 'eq']
 ],
 'entrainement-2': [
  ["Examen national 2020 (normale)", "NH_{3} + H_{3}O^{+} ; C_b·V_b = C_a·V_{aE}.", "C_0 = 100·C_b ; indicateur : rouge de méthyle si pH_E < 7.", 'ind'],
  ["Tangentes parallèles", "Deux tangentes parallèles de part et d'autre du saut ; parallèle équidistante.", "C_A = {{C_B·V_{BE}|V_A}} ; pK_A à {{V_{BE}|2}} ; tableau pour le rapport à V_B = 15 mL.", 'eq'],
  ["Comparer deux bases", "Plus pK_A grand = base plus forte = pH_0 plus élevé.", "pH(V_{AE}/2) = pK_A ; rouge de méthyle pour les deux ?", 'pka'],
  ["Du pH initial à pK_A", "τ = {{[H_{3}O^{+}]|C}} ; K_A = {{[H_{3}O^{+}]^{2}|C − [H_{3}O^{+}]}}.", "K(dosage) = {{K_A|K_e}} ; demi-équivalence : pH = pK_A.", 'kdos'],
  ["Pourcentages des formes", "{{[A^{−}]|[AH]}} = 10^{pH − pK_A}.", "%AH = {{100|1 + 10^{pH − pK_A}}} ; compare avec le tableau d'avancement.", 'tav']
 ]
};
SIMS['2bac/pc/dosage'] = 'dosage';
FLASH['2bac/sm/dosage'] = [
 {r:"Condition pour qu'une réaction serve au dosage ?", v:"Rapide, unique et totale : K ≥ 10^{4}."},
 {r:"K de la réaction AH + HO^{−} ?", v:"K = {{K_A|K_e}} = 10^{14−pK_A} ; dosage possible si pK_A ≤ 10."},
 {r:"K de la réaction B + H_{3}O^{+} ?", v:"K = {{1|K_A}} = 10^{pK_A} ; dosage possible si pK_A ≥ 4."},
 {r:"Relation à l'équivalence pour un dosage acide/base 1 : 1 ?", v:"C_A·V_A = C_B·V_{BE}."},
 {r:"Deux méthodes pour trouver V_E sur la courbe ?", v:"Tangentes parallèles (la parallèle équidistante coupe la courbe en E) ; maximum de {{dpH|dV}}."},
 {r:"pH à la demi-équivalence ?", v:"V_B = {{V_{BE}|2}} : [AH] = [A^{−}] donc pH = pK_A."},
 {r:"Relation pH–V_B avant l'équivalence ?", v:"pH = pK_A + log{{V_B|V_{BE} − V_B}}."},
 {r:"Expression de V_B en fonction du pH ?", v:"V_B = {{V_{BE}·10^{pH−pK_A}|1 + 10^{pH−pK_A}}}."},
 {r:"Relation linéaire entre V_B et le pH (forme à connaître) ?", v:"V_B·10^{−pH} = K_A(V_{BE} − V_B) ; droite de V_B·10^{−pH} en fonction de V_B."},
 {r:"Linéarisation de [H_{3}O^{+}] en fonction de {{1|V_B}} ?", v:"[H_{3}O^{+}] = K_A·V_{BE}·{{1|V_B}} − K_A : a = K_A V_{BE}, b = −K_A."},
 {r:"Où la droite [H_{3}O^{+}] = f({{1|V_B}}) coupe-t-elle l'axe des abscisses ?", v:"En {{1|V_{BE}}} (car [H_{3}O^{+}] = 0 pour V_B = V_{BE})."},
 {r:"Identifier un acide C_{n}H_{2n+1}COOH ?", v:"M = 14n + 46 ; n = {{M − 46|14}} avec M = {{m|n(AH)}} = {{m|C_A V}}."},
 {r:"pH_E pour acide faible/base forte, base faible/acide fort, fort/fort ?", v:"pH_E > 7 ; pH_E < 7 ; pH_E = 7 à 25 °C."},
 {r:"Comment choisir l'indicateur coloré ?", v:"Sa zone de virage contient pH_E (et se situe dans le saut de pH)."},
 {r:"Dilution : relation entre C_0, C_S et le facteur F ?", v:"C_0 = F·C_S avec F = {{V_f|V_0}}."},
 {r:"Pourcentage massique d'une solution commerciale ?", v:"p = {{C_0·M|d·ρ_{eau}}} (en fraction), à partir de C_0 = {{m_{pur}|M·V}}."},
 {r:"Pourquoi le saut de pH diminue-t-il quand les solutions sont diluées ?", v:"Le même volume en excès apporte moins d'ions : le saut perd 1 unité de pH à chaque dilution par 10."},
 {r:"Taux d'avancement final d'un acide faible dans l'eau ?", v:"τ = {{[H_{3}O^{+}]_f|C_A}} ; K_A = {{C_A τ^{2}|1 − τ}} ; τ < 1 : réaction limitée."},
 {r:"Qu'est-ce que le taux d'avancement final à l'équivalence ?", v:"Pour un dosage limité (K peu élevé) : K = {{τ|C(1 − τ)^{2}}} ; plus K est petit, plus τ s'éloigne de 1."},
 {r:"Comment déterminer K_A avec deux points avant E ?", v:"K_A = {{V_1·10^{−pH_1} − V_2·10^{−pH_2}|V_2 − V_1}}, valable si [H_{3}O^{+}] ≪ [A^{−}]."}
];
ESSENTIEL['2bac/sm/dosage'] = [
 "Dosage : réaction rapide, unique, totale (K ≥ 10^{4}) ; K = {{K_A|K_e}} (AH + HO^{−}), K = {{1|K_A}} (B + H_{3}O^{+}).",
 "V_E : tangentes parallèles ou maximum de {{dpH|dV}} ; C_A·V_A = C_B·V_{BE} ; pH_E > 7, < 7 ou = 7 selon le couple ; indicateur : zone de virage contenant pH_E.",
 "Avant E : pH = pK_A + log{{V_B|V_{BE} − V_B}} ; demi-équivalence : pH = pK_A.",
 "Linéarisations : V_B·10^{−pH} = K_A(V_{BE} − V_B) ; [H_{3}O^{+}] = K_A V_{BE}·{{1|V_B}} − K_A.",
 "Identification : M = {{m|C_A V}} ; M(C_{n}H_{2n+1}COOH) = 14n + 46 ; dilution C_0 = F·C_S ; p = {{C_0 M|d ρ_{eau}}}.",
 "τ = {{[H_{3}O^{+}]_f|C}} ; K_A = {{C τ^{2}|1 − τ}} ; plus la solution est diluée, plus le saut de pH est court."
];
METHODES['2bac/sm/dosage'] = [
 {id:'dil', titre:"Dilution, concentration et pourcentage massique", quand:"On dose une solution commerciale diluée et on vérifie l'étiquette.",
  etapes:["F = {{V_f|V_0}} = {{C_0|C_S}} ; verrerie : pipette jaugée + fiole jaugée.","C_S = {{C_B·V_{BE}|V_A}} puis C_0 = F·C_S.","C_m = C_0·M ; p = {{C_m|d·ρ_{eau}}}.","Comparer à l'étiquette (écart relatif)."],
  exemple:"HCOOH : V_{BE} = 20 mL, V_A = 50 mL, C_B = 0,1 ⟹ C_S = 4,0×10^{−2} ; V_0 = 2,0 mL pour 1 L ⟹ C_0 = 20 mol·L^{−1} ; p = {{20×46|1150}} = 80 %.",
  piege:"Oublier le facteur de dilution ; diviser par ρ_{eau} au lieu de d·ρ_{eau}.",
  ex:"Travail 1 : Ex 1 · Travail 2 : Ex 1, 2 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 1, 3"},
 {id:'eq', titre:"Équivalence par les tangentes ou la dérivée", quand:"On dispose de pH = f(V) et/ou de la courbe dérivée.",
  etapes:["Tangentes parallèles ; parallèle équidistante ⟹ point E.","Ou maximum de {{dpH|dV}} ; calcul numérique {{ΔpH|ΔV}} au milieu des intervalles.","Lire V_{E} et pH_E.","C_A·V_A = C_B·V_{BE}."],
  exemple:"Mesures de 14,0 à 18,0 mL : maximum de {{ΔpH|ΔV}} entre 15,8 et 16,2 ⟹ V_{BE} = 16,0 mL.",
  piege:"Placer {{ΔpH|ΔV}} aux bornes de l'intervalle au lieu du milieu ; lire V_E sur l'axe des pH.",
  ex:"Application 1 : Ex 2 · Entraînement 1 : Ex 1, 3, 4, 5 · Entraînement 2 : Ex 1, 4"},
 {id:'kdos', titre:"Constante K, dosabilité et taux d'avancement", quand:"On demande si un dosage est possible ou le taux d'avancement final.",
  etapes:["Écrire l'équation de dosage ; K = {{K_A|K_e}} ou {{1|K_A}}.","Comparer K à 10^{4}.","Tableau d'avancement à l'équivalence : [A] = C(1 − τ), [produit] = Cτ.","Résoudre τ = K·C(1 − τ)^{2}."],
  exemple:"NH_{4}^{+} + HO^{−} : K = 10^{4,8} = 6,3×10^{4} ; C = 2,5×10^{−2} ⟹ τ = 0,975.",
  piege:"Prendre K = K_A ; oublier que C est la concentration après mélange.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 4, 5 · Entraînement 1 : Ex 2, 6 · Entraînement 2 : Ex 4"},
 {id:'rel', titre:"Établir pH = f(V_B) ou V_B·10^{−pH} = f(V_B)", quand:"Démonstration demandée avant l'équivalence.",
  etapes:["Équation de dosage et tableau d'avancement.","Réaction totale : HO^{−} limitant ; n(A^{−}) = C_B V_B ; n(AH) = C_B(V_{BE} − V_B).","[A^{−}]/[AH] = {{V_B|V_{BE} − V_B}} (même volume).","K_A = {{[A^{−}][H_{3}O^{+}]|[AH]}} ⟹ la relation demandée."],
  exemple:"V_B·10^{−pH} = K_A(V_{BE} − V_B) ; pour V_B = {{V_{BE}|2}} : 10^{−pH} = K_A.",
  piege:"Oublier de justifier [H_{3}O^{+}] ≪ [A^{−}] ; simplifier le volume total sans l'expliquer.",
  ex:"Application 2 : Ex 2 · Travail 1 : Ex 3 · Entraînement 1 : Ex 5 · Entraînement 2 : Ex 5, 6"},
 {id:'lin', titre:"Exploiter une droite (linéarisation)", quand:"Le graphe est [H_{3}O^{+}] = f({{1|V_B}}) ou y = V_B·10^{−pH} = f(V_B).",
  etapes:["Écrire la relation théorique sous la forme y = a x + b.","Identifier a et b à la pente et à l'ordonnée à l'origine.","Lire l'abscisse du point d'ordonnée nulle : {{1|V_{BE}}} (ou V_{BE}).","Déduire K_A (= −b ou −pente), puis C_A."],
  exemple:"[H_{3}O^{+}] = f({{1|V_B}}) : b = −1,78×10^{−4} ⟹ K_A = 1,78×10^{−4} ; la droite coupe l'axe en 50 L^{−1} ⟹ V_{BE} = 20 mL.",
  piege:"Confondre pente et ordonnée à l'origine ; oublier les unités du graphe (10^{−4} mol·L^{−1}, L^{−1}).",
  ex:"Application 2 : Ex 3 · Travail 1 : Ex 3 · Travail 2 : Ex 4 · Entraînement 2 : Ex 3"},
 {id:'acid', titre:"Identifier un acide carboxylique", quand:"On dose une masse m d'acide pur C_{n}H_{2n+1}COOH.",
  etapes:["V_{BE} ⟹ C_A = {{C_B·V_{BE}|V_A}}.","n(AH) = C_A·V ⟹ M = {{m|n}}.","M = 14n + 46 ⟹ n = {{M − 46|14}}.","Vérifier avec pK_A (lu à la demi-équivalence)."],
  exemple:"m = 1,5 g dans 500 mL ; C_A = 3,4×10^{−2} ⟹ M = 88 g·mol^{−1} ⟹ n = 3 : acide butanoïque.",
  piege:"Oublier de multiplier par le volume V de la solution préparée (500 mL, pas V_A).",
  ex:"Travail 1 : Ex 2 · Travail 2 : Ex 3 · Entraînement 2 : Ex 5"},
 {id:'ind', titre:"Indicateur, saut de pH et précision", quand:"On demande l'indicateur adéquat ou l'influence de la concentration.",
  etapes:["Lire pH_E (acide faible : > 7 ; base faible : < 7 ; fort/fort : 7).","Choisir la zone de virage contenant pH_E.","Pour les solutions diluées, le saut est court : un indicateur éloigné de pH_E donne une grande erreur.","Erreur : n_{exc} = [ion en excès]·V_{total} ; ΔV = {{n_{exc}|C}}."],
  exemple:"Fort/fort à 10^{−3} mol·L^{−1} : saut de 6,3 à 7,7 ; seul le B.B.T convient.",
  piege:"Choisir le B.B.T par réflexe quand pH_E ≠ 7.",
  ex:"Travail 1 : Ex 5 · Travail 2 : Ex 5 · Entraînement 1 : Ex 2, 3, 4 · Entraînement 2 : Ex 2, 4"}
];
AIDES['2bac/sm/dosage'] = {
 'application-1': [
  ["Vrai ou faux", "Relis : équivalence, pH_E, K = {{K_A|K_e}}, demi-équivalence, tangentes.", "pH_E > 7 pour un acide faible ; pH = pK_A à la demi-équivalence.", 'ind'],
  ["Acide propanoïque", "Trace les tangentes parallèles : V_{BE} ; puis C_A = {{C_B·V_{BE}|V_A}}.", "pH_E dans la zone de virage de l'indicateur.", 'eq'],
  ["Ammoniac dosé par HCl", "K = {{1|K_A}} ; V_{AE} = {{C_B·V_B|C_A}}.", "pH = pK_A + log{{V_{AE} − V_A|V_A}} avant E.", 'kdos']
 ],
 'application-2': [
  ["QCM", "Une relation à la fois ; élimine les réponses incohérentes avec les unités.", "V_B·10^{−pH} = K_A(V_{BE} − V_B).", 'rel'],
  ["Acide benzoïque : V_B(pH)", "Tableau d'avancement ; HO^{−} limitant.", "{{V_B|V_{BE} − V_B}} = 10^{pH − pK_A}.", 'rel'],
  ["Acide méthanoïque : droite pH = f(x)", "x = log{{V_B|V_{BE} − V_B}} ; pH = pK_A + x.", "L'ordonnée à l'origine est pK_A.", 'lin']
 ],
 'travail-1': [
  ["Vinaigre", "F = 20 ; V_0 = {{V_f|F}} ; C_S puis C_0 = F·C_S.", "p = {{C_m|d ρ_{eau}}} ; écart relatif avec l'étiquette.", 'dil'],
  ["Comprimé de vitamine C", "C_A = {{C_B·V_{BE}|V_A}} ; n = C_A V ; m = n M.", "pK_A au point V_{BE}/2.", 'eq'],
  ["Acide propanoïque : y = V_B·10^{−pH}", "y = K_A V_{BE} − K_A V_B ; droite de pente −K_A.", "Abscisse du point d'ordonnée nulle : V_{BE}.", 'lin'],
  ["Méthylamine dosée par HCl", "K = {{1|K_A}} ; C_B = {{C_A V_{AE}|V_B}}.", "pH = pK_A + log{{V_{AE} − V_A|V_A}}.", 'kdos'],
  ["Fort/fort", "Saut de pH pour ±0,02 mL ; indicateur dans le saut.", "n_{exc} = C·ΔV ; [ion] = {{n_{exc}|V_{total}}}.", 'ind']
 ],
 'travail-2': [
  ["Détartrant à l'acide chlorhydrique", "F = 100 ; C_0 = 100·C_S ; p massique.", "p = {{C_m|d ρ_{eau}}}.", 'dil'],
  ["Acide benzoïque dans une boisson", "V_{BE} ⟹ C_A ; C_m = C_A M.", "Compare à la concentration annoncée.", 'dil'],
  ["Acide pentanoïque", "M = {{m|C_A V}} ; M = 14n + 46.", "n = {{M − 46|14}} (entier).", 'acid'],
  ["Droite [H_{3}O^{+}] = f({{1|V_B}})", "a = K_A V_{BE} ; b = −K_A.", "Ordonnée nulle en {{1|V_{BE}}}.", 'lin'],
  ["Acide fort ou acide faible ?", "pH_0 = −log C pour l'acide fort ; plus élevé pour l'acide faible.", "τ = {{[H_{3}O^{+}]|C}} ; K_A = {{C τ^{2}|1 − τ}}.", 'kdos']
 ],
 'entrainement-1': [
  ["Examen national 2011 (normale)", "Tangentes parallèles ; V_{bE} ; pH_E ; acide faible ⟹ pH_E > 7.", "K_A = {{[H_{3}O^{+}]^{2}|C − [H_{3}O^{+}]}} avec pH_0.", 'eq'],
  ["Produit à l'ammoniac", "Dilution F = 20 ; C_S = {{C_A V_{AE}|V_B}} ; p massique.", "pH_E < 7 : rouge de méthyle.", 'dil'],
  ["Examen national 2013 (rattrapage)", "c = {{c_b V_{bE}|V}} ; pH_E ≈ 8,4.", "Phénolphtaléine : zone contenant pH_E.", 'ind'],
  ["Dérivée numérique", "{{ΔpH|ΔV}} au milieu des intervalles.", "Maximum ⟹ V_{BE} ; pK_A à V_{BE}/2.", 'eq'],
  ["Examen national 2015 (normale)", "Maximum de la dérivée : V_{BE} ; m = C_A V M.", "V_B·10^{−pH} = K_A(V_{BE} − V_B) ; V_B = 5 mL.", 'rel'],
  ["Dosabilité", "K = 10^{14−pK_A} (acide) ; K ≥ 10^{4}.", "τ = K C(1 − τ)^{2} ; résoudre.", 'kdos']
 ],
 'entrainement-2': [
  ["Examen national 2017 (normale)", "C = {{C_B V_{BE}|V_A}} ; C_0 = {{C V_S|V_0}} ; p.", "n(HCOO^{−}) ≫ n(HCOOH) à V_B = 16 mL ; pH = pK_A + log{{n(A^{−})|n(AH)}}.", 'dil'],
  ["Saut de pH et dilution", "n_{exc} = C ΔV ; pH = −log[H_{3}O^{+}] ou 14 + log[HO^{−}].", "ΔV = {{n_{exc}|C}}.", 'ind'],
  ["Examen national 2023 (rattrapage)", "[H_{3}O^{+}] = K_A V_{BE}·{{1|V_B}} − K_A.", "Ordonnée nulle en {{1|V_{BE}}} ; b = −K_A.", 'lin'],
  ["Éthylamine dosée par HCl", "K = 10^{pK_A} ; C_B = {{C_A V_{AE}|V_B}}.", "pH = pK_A + log{{V_{AE} − V_A|V_A}} ; B.B.T.", 'eq'],
  ["Examen national 2024 (normale)", "V_B = {{V_{BE} 10^{pH−pK_A}|1 + 10^{pH−pK_A}}}.", "M = {{m|C_A V}} ; 14n + 46 = M.", 'acid'],
  ["Méthode des deux points", "V_B·10^{−pH} = K_A(V_{BE} − V_B) en deux points.", "K_A = {{V_1 10^{−pH_1} − V_2 10^{−pH_2}|V_2 − V_1}}.", 'rel']
 ]
};
SIMS['2bac/sm/dosage'] = 'dosage';

FLASH['2bac/sm/radioactivite'] = [
 {r:"Composition de {{A||Z}}X ?", v:"Z protons, N = A − Z neutrons, A nucléons."},
 {r:"Équation d'une désintégration α ?", v:"{{A||Z}}X → {{A−4||Z−2}}Y + {{4||2}}He (noyau lourd)."},
 {r:"Équation d'une désintégration β⁻ ?", v:"{{A||Z}}X → {{A||Z+1}}Y + {{0||−1}}e : un neutron devient un proton (excès de neutrons)."},
 {r:"Équation d'une désintégration β⁺ ?", v:"{{A||Z}}X → {{A||Z−1}}Y + {{0||+1}}e : un proton devient un neutron (excès de protons)."},
 {r:"Que représente l'émission γ ?", v:"La désexcitation du noyau fils {{A||Z}}Y* → {{A||Z}}Y + γ : A et Z ne changent pas."},
 {r:"Lois de conservation de Soddy ?", v:"Conservation du nombre de nucléons A et de la charge (nombre Z)."},
 {r:"De {{A||Z}}X à {{A'||Z'}}Y : x désintégrations α et y désintégrations β⁻ ?", v:"A − A' = 4x ; Z − Z' = 2x − y."},
 {r:"Loi de décroissance radioactive ?", v:"{{dN|dt}} = −λ·N ⟹ N = N_0·e^{−λt}."},
 {r:"Constante de temps et demi-vie ?", v:"τ = {{1|λ}} ; t_{1/2} = {{ln2|λ}} = 0,69·τ."},
 {r:"Nombre de noyaux après n demi-vies ?", v:"N = {{N_0|2^{n}}} ; après un temps τ : N = 0,37·N_0."},
 {r:"Définition de l'activité ?", v:"a = −{{dN|dt}} = λ·N = a_0·e^{−λt} ; en becquerel (Bq = s^{−1})."},
 {r:"Activité d'une masse m de nucléide ?", v:"a = λ·{{m·N_A|M}} : convertir t_{1/2} en secondes d'abord."},
 {r:"Tangente à N(t) à l'origine ?", v:"Elle coupe l'axe des temps en t = τ ; N = {{N_0|2}} à t = t_{1/2}."},
 {r:"Linéariser l'activité ?", v:"ln a = ln a_0 − λ·t : droite de pente −λ ; t_{1/2} = {{ln2|λ}}."},
 {r:"Datation par le carbone 14 ?", v:"t = {{1|λ}}·ln{{a_0|a}} (ou avec N) ; limite environ 50 000 ans."},
 {r:"Datation uranium–plomb ?", v:"{{N_{Pb}|N_{U}}} = e^{λt} − 1 ⟹ t = {{1|λ}}·ln(1 + {{N_{Pb}|N_{U}}})."},
 {r:"Durée de comptage très courte (Δt ≪ τ) ?", v:"ΔN ≈ a·Δt ; sinon intégrer : ΔN = N_0(e^{−λt_1} − e^{−λt_2})."},
 {r:"Choisir un traceur médical ?", v:"Demi-vie courte (99mTc : 6,0 h), rayonnement γ peu ionisant, élimination rapide."},
 {r:"Protection contre les rayonnements ?", v:"α : une feuille de papier ; β : aluminium (mm) ; γ : plomb (cm) ; distance, écran et durée d'exposition."},
 {r:"Source à courte demi-vie, même nombre de noyaux : activité ?", v:"Plus grande : a = λ·N et λ est plus grand quand t_{1/2} est petit."}
];

ESSENTIEL['2bac/sm/radioactivite'] = [
 "α : {{A||Z}}X → {{A−4||Z−2}}Y + {{4||2}}He ; β⁻ : Z + 1 ; β⁺ : Z − 1 ; γ : désexcitation ; conservation de A et Z.",
 "Filiation : A − A' = 4x ; Z − Z' = 2x − y (x désintégrations α, y désintégrations β⁻).",
 "N = N_0·e^{−λt} ; τ = {{1|λ}} ; t_{1/2} = {{ln2|λ}} ; N(n·t_{1/2}) = {{N_0|2^{n}}}.",
 "a = λ·N = a_0·e^{−λt} (Bq) ; masse : a = λ·{{m·N_A|M}} ; ΔN ≈ a·Δt si Δt ≪ τ.",
 "Graphes : tangente à N(t) à l'origine coupe l'axe en τ ; ln a = ln a_0 − λ·t, pente −λ.",
 "Datation : t = {{1|λ}}·ln{{a_0|a}} (14C) ; t = {{1|λ}}·ln(1 + {{N_{Pb}|N_{U}}}) (U–Pb) ; t_{1/2} adapté à l'âge cherché."
];

METHODES['2bac/sm/radioactivite'] = [
 {id:'eqnuc', titre:"Écrire une équation de désintégration", quand:"On donne le noyau père et le type de rayonnement ou le noyau fils.",
  etapes:["Repérer le type : noyau lourd ⟹ α ; excès de neutrons ⟹ β⁻ ; excès de protons ⟹ β⁺.","Écrire l'équation avec la particule émise : {{4||2}}He, {{0||−1}}e ou {{0||+1}}e.","Appliquer la conservation de A puis de Z.","Identifier le noyau fils avec le tableau périodique."],
  exemple:"{{210||84}}Po → {{206||82}}Pb + {{4||2}}He : 210 = 206 + 4 et 84 = 82 + 2.",
  piege:"Oublier la particule émise ; inverser les signes de Z pour β⁻ et β⁺.",
  ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 2 · Travail 1 : Ex 1 · Entraînement 2 : Pb 5"},
 {id:'soddy', titre:"Famille radioactive : nombre de désintégrations", quand:"On passe d'un noyau père à un noyau stable en plusieurs étapes.",
  etapes:["x = {{A − A'|4}} (désintégrations α).","y = 2x − (Z − Z') (désintégrations β⁻).","Vérifier que x et y sont des entiers positifs.","Lire la chaîne dans le diagramme (N, Z) : α = 2 cases vers la gauche et vers le bas, β⁻ = une diagonale."],
  exemple:"{{238||92}}U → {{206||82}}Pb : x = {{32|4}} = 8 ; y = 16 − 10 = 6.",
  piege:"Utiliser Z − Z' au lieu de 2x − y ; ne pas vérifier que x est entier.",
  ex:"Application 2 : Ex 2 · Travail 1 : Ex 1 · Entraînement 1 : Pb 7 · Entraînement 2 : Pb 5"},
 {id:'decay', titre:"Utiliser N = N_0·e^{−λt}", quand:"On demande un nombre de noyaux, une durée, une demi-vie ou une fraction restante.",
  etapes:["Convertir t_{1/2} en secondes ; λ = {{ln2|t_{1/2}}}.","Si t = n·t_{1/2} avec n entier : N = {{N_0|2^{n}}} directement.","Sinon : N = N_0·e^{−λt} ; pour une durée : t = {{1|λ}}·ln{{N_0|N}}.","Fraction désintégrée : 1 − {{N|N_0}}."],
  exemple:"t_{1/2} = 8 j ; il reste 25 % ⟹ n = 2 ⟹ t = 16 j.",
  piege:"Mélanger secondes et jours ; confondre τ et t_{1/2} (t_{1/2} = 0,69·τ).",
  ex:"Application 1 : Ex 4, 5, 8 · Application 2 : Ex 3, 5 · Entraînement 1 : Pb 4, 5, 9 · Entraînement 2 : Pb 6"},
 {id:'graph', titre:"Exploiter N(t), a(t) et ln a = f(t)", quand:"On fournit une courbe, un tableau de mesures ou une droite.",
  etapes:["Écrire la relation sous la forme Y = α·X + β.","ln a = ln a_0 − λ·t : pente −λ, ordonnée à l'origine ln a_0.","Tangente à N(t) à l'origine : abscisse du point d'intersection avec l'axe des temps = τ.","N = {{N_0|2}} (ou a = {{a_0|2}}) à t = t_{1/2} : lecture directe."],
  exemple:"Pente −0,26 j^{−1} ⟹ λ = 0,26 j^{−1} ⟹ t_{1/2} = {{0,693|0,26}} = 2,7 j.",
  piege:"Oublier l'unité de a dans ln a ; prendre la pente avec un seul point au lieu de deux points éloignés.",
  ex:"Application 1 : Ex 7 · Application 2 : Ex 3, 8 · Travail 1 : Ex 3 · Travail 2 : Ex 4 · Entraînement 2 : Pb 2"},
 {id:'dating', titre:"Datation radioactive", quand:"On estime l'âge d'un échantillon (carbone 14, uranium–plomb, plomb 210, tritium).",
  etapes:["Choisir le nucléide dont t_{1/2} est de l'ordre de l'âge cherché.","Écrire le rapport mesuré (a/a_0, N/N_0 ou N_{Pb}/N_{U}).","Exprimer t = {{1|λ}}·ln(...) en utilisant la loi de décroissance.","Convertir en années et commenter l'incertitude."],
  exemple:"{{a|a_0}} = 0,60 ⟹ t = 8 267 × ln{{1|0,60}} ≈ 4,2×10^{3} ans.",
  piege:"Appliquer le rapport inversé ; dépasser la limite d'utilisation du nucléide.",
  ex:"Application 2 : Ex 6 · Travail 2 : Ex 1, 6 · Entraînement 1 : Pb 2, 3, 6 · Entraînement 2 : Pb 3"},
 {id:'count', titre:"Activité d'une source et comptage", quand:"On donne une masse, un détecteur, une durée courte ou un rendement.",
  etapes:["N = {{m·N_A|M}} ; a = λ·N en Bq.","Détecteur : comptage = ε·a·Δt − bruit de fond.","Δt ≪ τ : ΔN ≈ a·Δt ; sinon ΔN = N(t_1) − N(t_2).","Comparer deux sources : a = λ·N (même N ⟹ plus petit t_{1/2}, plus grande activité)."],
  exemple:"1 g de {{226||88}}Ra : a ≈ 3,7×10^{10} Bq.",
  piege:"Écrire a = N·e^{−λt} (oubli de λ) ; oublier le rendement du détecteur.",
  ex:"Application 1 : Ex 6 · Application 2 : Ex 4, 7 · Travail 1 : Ex 4, 5, 6 · Entraînement 1 : Pb 1, 8 · Entraînement 2 : Pb 1, 4, 7"}
];

AIDES['2bac/sm/radioactivite'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris la relation du cours qui justifie chaque affirmation.", "a = λ·N ; N(t_{1/2}) = {{N_0|2}}.", 'decay'],
  ["Équations de désintégration", "Conserve A puis Z.", "β⁻ : Z + 1 ; β⁺ : Z − 1 ; α : {{4||2}}He.", 'eqnuc'],
  ["Diagramme (N, Z)", "α : −2 en N et −2 en Z ; β⁻ : N − 1, Z + 1.", "Vallée de stabilité : noyaux stables au centre.", 'eqnuc'],
  ["Demi-vie de l'iridium 192", "t_{1/2} = {{ln2|λ}} ; fraction restante = {{1|2^{n}}}.", "Vérifier avec N = N_0·e^{−λt}.", 'decay'],
  ["Démonstration", "Partir de {{dN|dt}} = −λ·N et séparer les variables.", "t_{1/2} : N = {{N_0|2}} ⟹ e^{−λt_{1/2}} = {{1|2}}.", 'decay'],
  ["Activité d'un gramme de radium", "N = {{m·N_A|M}} ; λ en s^{−1}.", "a = λ·N doit donner l'ordre de 10^{10} Bq.", 'count'],
  ["Courbe N(t)", "Lire t_{1/2} à N = {{N_0|2}} ; tangente à l'origine : τ.", "Comparer avec τ = {{t_{1/2}|0,69}}.", 'graph'],
  ["L'or 198 en médecine", "a = a_0·e^{−λt} ; pourcentage restant.", "Durée pour a = {{a_0|10}} : t = {{ln10|λ}}.", 'decay']
 ],
 'application-2': [
  ["QCM justifié", "Justifie chaque choix par une relation du cours.", "Attention à l'unité du temps dans λ.", 'decay'],
  ["Famille de l'uranium 235", "x = {{A − A'|4}} puis y = 2x − (Z − Z').", "Vérifie que x et y sont entiers.", 'soddy'],
  ["Strontium 90 : ln a = f(t)", "Droite de pente −λ.", "t_{1/2} = {{ln2|λ}} ; compare avec la valeur tabulée.", 'graph'],
  ["Radioactivité du corps humain", "N = {{m·N_A|M}} puis a = λ·N.", "Ordre de grandeur : quelques kBq.", 'count'],
  ["Technétium 99m", "t_{1/2} courte : a diminue vite.", "Fraction restante après n·t_{1/2} : {{1|2^{n}}}.", 'decay'],
  ["Datation par le carbone 14", "t = {{1|λ}}·ln{{a_0|a}}.", "Convertir t_{1/2} = 5 730 ans en λ.", 'dating'],
  ["Durée de comptage courte", "Δt ≪ τ : ΔN ≈ a·Δt.", "Sinon ΔN = N(t_1) − N(t_2).", 'count'],
  ["Suivi d'une source de fer 59", "Tracer ln a = f(t) ; pente = −λ.", "Détermine t_{1/2} puis prévois a(t).", 'graph']
 ],
 'travail-1': [
  ["Famille du thorium 232", "Compter les cases du diagramme (N, Z).", "Vérifier x et y avec Soddy.", 'soddy'],
  ["Montre à tritium", "Père : N_p = N_0·e^{−λt} ; fils : N_f = N_0 − N_p.", "Rapport {{N_f|N_p}} = e^{λt} − 1.", 'decay'],
  ["Gammagraphie", "Tangente à a(t) en t_1 : pente −λ·a(t_1).", "Le nombre de désintégrations nécessaires fixe le temps de pose : Δt ≈ {{ΔN|a}}.", 'graph'],
  ["Activité massique du polonium 210", "a_m = λ·{{N_A|M}} (activité par gramme).", "t_{1/2} en secondes.", 'count'],
  ["Radiothérapie interne : yttrium 90", "N = {{a|λ}} ; masse = N·{{M|N_A}}.", "β⁻ : Z + 1, fils zirconium 90.", 'count'],
  ["Deux sources, même activité", "a = λ·N : N_1·λ_1 = N_2·λ_2.", "Rapport des nombres de noyaux = {{t_{1/2,1}|t_{1/2,2}}}.", 'count'],
  ["Raisonner sans calculer", "Utilise {{N_0|2^{n}}} et a = λ·N.", "Compare les durées en demi-vies.", 'decay']
 ],
 'travail-2': [
  ["Datation uranium–plomb", "Droite : ln(1 + {{N_{Pb}|N_{U}}}) = λ·t.", "Pente = λ ; âge = {{ln(1 + R)|λ}}.", 'dating'],
  ["Césium 134 et 137", "Deux exponentielles : a = a_{134}e^{−λ_{134}t} + a_{137}e^{−λ_{137}t}.", "Chaque nucléide a sa propre demi-vie : traite-les séparément.", 'decay'],
  ["Détecteur de fumée à américium", "N = {{m·N_A|M}} ; a = λ·N.", "Compare l'ordre de grandeur de a à la valeur donnée.", 'count'],
  ["Mesurer une demi-vie avec un compteur", "Corriger le bruit de fond.", "ln(a − a_{bruit}) = f(t) : droite.", 'graph'],
  ["Vrai ou faux justifié", "Relation du cours pour chaque affirmation.", "τ ≠ t_{1/2}.", 'decay'],
  ["Rapport ¹⁴C/¹²C", "N(¹⁴C) = N_0·e^{−λt} ; N(¹²C) constant.", "Rapport {{R|R_0}} = e^{−λt}.", 'dating'],
  ["Déchets de plutonium 239", "Durée pour a = {{a_0|1000}} : t = {{ln1000|λ}}.", "En demi-vies : 10 environ.", 'decay']
 ],
 'entrainement-1': [
  ["Analyse par activation : deux radioéléments", "a = a_1e^{−λ_1t} + a_2e^{−λ_2t}.", "Pour t grand, seul le plus long subsiste : droite ln a = f(t).", 'graph'],
  ["Charbon et carbone 14", "Comptage : n = ε·a·Δt − bruit.", "Puis t = {{1|λ}}·ln{{a_0|a}}.", 'dating'],
  ["Uranium naturel et Oklo", "Rapport {{N_{235}|N_{238}}} : chaque isotope suit sa loi N = N_0·e^{−λt}.", "Remonter dans le temps : t devient négatif dans l'exponentielle.", 'dating'],
  ["Radon 222 dans une cave", "Production constante et décroissance : régime permanent.", "a = λ·N ; convertir en Bq·m^{−3}.", 'count'],
  ["Cobalt 60 en radiothérapie", "a(t) = a_0e^{−λt} ; durée d'irradiation ∝ {{1|a}}.", "Changer de source quand a baisse trop.", 'decay'],
  ["Un grand cru authentique ? Tritium", "Comparer a mesuré et a attendu pour l'année annoncée.", "t = {{1|λ}}·ln{{a_0|a}}.", 'dating'],
  ["Démonstrations : demi-vies et conservation", "Écrire la définition de t_{1/2} ; N(n·t_{1/2}) = {{N_0|2^{n}}}.", "Soddy : A − A' = 4x, Z − Z' = 2x − y.", 'soddy'],
  ["Krypton 85 : ampoule scellée", "N = {{m·N_A|M}} ; a = λ·N.", "Fraction décomposée après t : 1 − e^{−λt}.", 'count'],
  ["Constante de temps : démonstration", "Tangente à N(t) en t = 0 : pente −λ·N_0.", "Coupe l'axe des temps en τ = {{1|λ}}.", 'graph'],
  ["QCM de synthèse justifié", "Écrire la relation puis comparer aux propositions.", "Vérifier les unités.", 'decay']
 ],
 'entrainement-2': [
  ["Tomographie par émission de positons", "β⁺ : ¹⁸F → ¹⁸O + {{0||+1}}e.", "a décroît : l'activité injectée doit tenir compte du temps de transport.", 'decay'],
  ["Histogramme de comptage : baryum 137", "Aires des classes : nombre de comptages.", "a moyenne ; ΔN ≈ a·Δt.", 'count'],
  ["Datation par le plomb 210", "Choisir t_{1/2} = 22,3 ans.", "t = {{1|λ}}·ln{{a_0|a}}.", 'dating'],
  ["Iode 131 : période effective", "λ_{eff} = λ_{phys} + λ_{bio}.", "t_{eff} = {{ln2|λ_{eff}}}.", 'decay'],
  ["Famille dans le diagramme (N, Z)", "Chaque flèche : α ou β⁻.", "Compter x et y.", 'soddy'],
  ["Démonstrations loi de décroissance", "Intégrer {{dN|dt}} = −λ·N.", "τ = {{1|λ}} ; t_{1/2} = τ·ln2.", 'decay'],
  ["Césium 137 : étalonnage et sol", "a_{surf} = {{a|S}} (Bq·m^{−2}).", "Pourcentage restant après n ans.", 'count'],
  ["Vrai ou faux argumenté", "Relation puis conclusion.", "Attention à τ ≠ t_{1/2}.", 'decay']
 ]
};

FLASH['2bac/sm/noyaux'] = [
 {r:"Relation d'équivalence masse-énergie ?", v:"E = m·c² ; ΔE = Δm·c² ; c = 3,00×10^{8} m·s^{−1}."},
 {r:"Valeurs de conversion utiles ?", v:"1 u = 931,494 MeV·c^{−2} = 1,66054×10^{−27} kg ; 1 MeV = 1,6022×10^{−13} J."},
 {r:"Défaut de masse d'un noyau {{A||Z}}X ?", v:"Δm = Z·m_p + (A − Z)·m_n − m(noyau) > 0."},
 {r:"Énergie de liaison ?", v:"E_ℓ = Δm·c² : énergie minimale pour dissocier le noyau au repos en nucléons isolés au repos."},
 {r:"Énergie de liaison par nucléon ?", v:"{{E_ℓ|A}} en MeV/nucléon : plus elle est grande, plus le noyau est stable."},
 {r:"Où est le minimum de la courbe d'Aston ?", v:"Vers {{56||26}}Fe : −{{E_ℓ|A}} = −8,79 MeV/nucléon ; noyaux les plus stables."},
 {r:"Quels noyaux fusionnent ou fissionnent ?", v:"Fusion : A < 20 ; fission : A > 190 ; on passe à des noyaux plus liés."},
 {r:"Bilan énergétique d'une réaction nucléaire ?", v:"ΔE = [Σm(produits) − Σm(réactifs)]·c² ; libérée si ΔE < 0 : énergie libérée = |ΔE|."},
 {r:"Bilan avec les énergies de liaison ?", v:"|ΔE| = ΣE_ℓ(produits) − ΣE_ℓ(réactifs)."},
 {r:"Désintégration α : énergie libérée ?", v:"E = [m({{A||Z}}X) − m({{A−4||Z−2}}Y) − m({{4||2}}He)]·c² (masses des noyaux)."},
 {r:"Fission de l'uranium 235 ?", v:"{{1||0}}n + {{235||92}}U → {{94||38}}Sr + {{140||54}}Xe + 2 {{1||0}}n ; environ 185 MeV ; réaction en chaîne."},
 {r:"Fusion D + T ?", v:"{{2||1}}H + {{3||1}}H → {{4||2}}He + {{1||0}}n : |ΔE| = 17,6 MeV."},
 {r:"Fusion dans le Soleil ?", v:"4 {{1||1}}H → {{4||2}}He + 2 {{0||+1}}e : environ 24,7 MeV par noyau d'hélium formé."},
 {r:"Énergie libérée par une masse m ?", v:"E = {{m|M}}·N_A·|ΔE| : convertir |ΔE| en joules avant de multiplier."},
 {r:"Rendement d'une centrale ?", v:"r = {{W|E_{nuc}}} ; puissance électrique P = {{W|Δt}}."},
 {r:"Pourquoi fusion et fission libèrent-elles de l'énergie ?", v:"Les produits sont plus liés ({{E_ℓ|A}} plus grande) : leur masse totale est plus petite que celle des réactifs."},
 {r:"Diagramme énergétique : que représente un écart de niveaux ?", v:"En masse : Δm ; en énergie : Δm·c². Le niveau le plus bas est le plus stable."},
 {r:"Comparer la stabilité de deux noyaux ?", v:"Avec {{E_ℓ|A}}, non avec E_ℓ : un noyau plus gros a une énergie de liaison totale plus grande."},
 {r:"Combustible enrichi ?", v:"m({{235||92}}U) = p·m (p : pourcentage massique) ; N = {{m_{235}|M}}·N_A."}
];

ESSENTIEL['2bac/sm/noyaux'] = [
 "E = m·c² ; 1 u = 931,494 MeV·c^{−2} ; 1 MeV = 1,6022×10^{−13} J.",
 "Δm = Z·m_p + (A − Z)·m_n − m(noyau) ; E_ℓ = Δm·c² ; stabilité : {{E_ℓ|A}} la plus grande.",
 "Courbe d'Aston : −{{E_ℓ|A}} = f(A), minimum vers {{56||26}}Fe ; fusion (A < 20) et fission (A > 190).",
 "ΔE = [Σm(prod) − Σm(réact)]·c² ; libérée : |ΔE| = ΣE_ℓ(prod) − ΣE_ℓ(réact).",
 "Fission {{235||92}}U ≈ 185 MeV ; fusion D + T : 17,6 MeV ; Soleil : 24,7 MeV pour 4 protons.",
 "E_{tot} = {{m|M}}·N_A·|ΔE| ; r = {{W|E_{nuc}}} ; P = {{W|Δt}} ; convertir MeV en J."
];

METHODES['2bac/sm/noyaux'] = [
 {id:'dm', titre:"Défaut de masse et énergie de liaison", quand:"On donne les masses d'un noyau, du proton et du neutron.",
  etapes:["Écrire Δm = Z·m_p + (A − Z)·m_n − m(noyau).","E_ℓ = Δm·c² = Δm × 931,494 MeV (Δm en u).","Calculer {{E_ℓ|A}} pour comparer la stabilité.","Convertir en joules si on demande E_ℓ en J."],
  exemple:"{{4||2}}He : Δm = 0,03037 u ⟹ E_ℓ = 28,3 MeV ; {{E_ℓ|A}} = 7,07 MeV/nucléon.",
  piege:"Utiliser la masse de l'atome au lieu du noyau ; comparer E_ℓ et non {{E_ℓ|A}}.",
  ex:"Application 1 : Ex 2, 3, 4 · Application 2 : Ex 3, 9 · Travail 1 : Ex 1 · Entraînement 1 : Ex 5"},
 {id:'aston', titre:"Lire la courbe d'Aston", quand:"On fournit −E_ℓ/A en fonction de A.",
  etapes:["Repérer le minimum ({{56||26}}Fe) : noyaux les plus stables.","Fusion : A petit vers A = 56 ; fission : A grand vers A = 56.","Lire {{E_ℓ|A}} pour chaque noyau, multiplier par A.","|ΔE| = ΣE_ℓ(produits) − ΣE_ℓ(réactifs)."],
  exemple:"{{235||92}}U : 7,59 ; fragments : 8,5 ⟹ |ΔE| ≈ 235 × (8,5 − 7,59) ≈ 210 MeV.",
  piege:"Lire l'axe des ordonnées sans tenir compte du signe (−E_ℓ/A) ; oublier de multiplier par A.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 2 · Entraînement 1 : Ex 8"},
 {id:'bilan', titre:"Bilan énergétique d'une réaction", quand:"Fission, fusion, désintégration : on demande l'énergie libérée.",
  etapes:["Écrire l'équation (conservation de A et Z).","Δm = Σm(produits) − Σm(réactifs) (négatif si libération).","ΔE = Δm·c² ; |ΔE| = |Δm| × 931,494 MeV.","Interpréter : énergie libérée ou à fournir."],
  exemple:"D + T : Δm = −0,01889 u ⟹ |ΔE| = 17,6 MeV.",
  piege:"Inverser produits et réactifs ; compter les neutrons libérés.",
  ex:"Application 1 : Ex 5, 6, 7 · Application 2 : Ex 4, 8 · Travail 1 : Ex 8, 10 · Travail 2 : Ex 10, 11 · Entraînement 1 : Ex 1, 3, 4, 7"},
 {id:'diag', titre:"Exploiter un diagramme énergétique", quand:"On fournit des niveaux de masse ou d'énergie.",
  etapes:["Le niveau le plus haut : nucléons isolés ou réactifs.","Écart entre deux niveaux = Δm (ou Δm·c²).","Lire |ΔE| = (m_1 − m_2)·c² entre état initial et final.","Le niveau le plus bas est le plus stable."],
  exemple:"Écart de 0,0189 u ⟹ |ΔE| = 17,6 MeV.",
  piege:"Confondre l'état initial et final ; oublier la conversion u ⟶ MeV.",
  ex:"Application 1 : Ex 2 · Application 2 : Ex 6 · Entraînement 2 : Ex 5"},
 {id:'cent', titre:"Énergie d'une masse, centrale nucléaire", quand:"On passe d'une réaction à une masse de combustible, une puissance ou un rendement.",
  etapes:["N = {{m|M}}·N_A noyaux consommés.","E = N·|ΔE| ; convertir MeV en J : × 1,6022×10^{−13}.","r = {{W|E_{nuc}}} ; P = {{W|Δt}}.","Masse consommée : m = {{E·M|N_A·|ΔE|}}."],
  exemple:"1 kg de {{235||92}}U : E ≈ 7,6×10^{13} J.",
  piege:"Oublier de convertir MeV en J ; mélanger puissance thermique et électrique.",
  ex:"Application 1 : Ex 7, 9 · Application 2 : Ex 7 · Travail 1 : Ex 3, 5, 7 · Travail 2 : Ex 3, 4, 6, 9 · Entraînement 1 : Ex 2, 6, 9 · Entraînement 2 : Ex 7, 8"},
 {id:'radio', titre:"Énergie d'une désintégration et conservation", quand:"On demande l'énergie libérée par α, β⁺ ou β⁻ et l'énergie de la particule émise.",
  etapes:["Écrire l'équation avec les noyaux et la particule.","Δm = m(fils) + m(particule) − m(père).","|ΔE| = |Δm|·c².","Cette énergie se répartit en énergie cinétique du fils et de la particule."],
  exemple:"{{222||86}}Rn (α) : |ΔE| ≈ 5,6 MeV.",
  piege:"Utiliser les masses atomiques sans corriger les électrons pour β⁺.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 4 · Travail 1 : Ex 8 · Entraînement 2 : Ex 1, 3, 4"}
];

AIDES['2bac/sm/noyaux'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris la définition ou la formule correspondante.", "E_ℓ est toujours positive.", 'dm'],
  ["Équivalence masse-énergie", "E = m·c² ; 1 u = 931,494 MeV·c^{−2}.", "Convertir les unités avec soin.", 'dm'],
  ["Le carbone 12", "Δm = 6m_p + 6m_n − m({{12||6}}C).", "{{E_ℓ|A}} = {{E_ℓ|12}}.", 'dm'],
  ["Stabilité comparée", "Calcule {{E_ℓ|A}} pour chaque noyau.", "Le plus grand rapport est le plus stable.", 'dm'],
  ["Désintégration α du radon 222", "Équation puis Δm = m(Po) + m(He) − m(Rn).", "|ΔE| = |Δm|·c².", 'bilan'],
  ["Fusion D–D", "Conservation de A et Z pour les produits.", "Δm = Σm(prod) − Σm(réact).", 'bilan'],
  ["Fission et centrale", "Écrire l'équation puis |ΔE| en MeV.", "N = {{m|M}}·N_A ; E = N·|ΔE|.", 'cent'],
  ["Le Soleil perd de la masse", "P = {{ΔE|Δt}} et Δm = {{ΔE|c^{2}}}.", "Rapporter à la masse solaire.", 'cent'],
  ["Énergie d'un gramme de matière", "E = m·c² en joules.", "Comparer à l'énergie d'un combustible.", 'cent']
 ],
 'application-2': [
  ["QCM justifié", "Justifie chaque réponse par une relation.", "Signe de ΔE et définition de E_ℓ.", 'bilan'],
  ["Démonstration", "Partir de Δm = Σm(prod) − Σm(réact).", "Exprimer à l'aide des énergies de liaison.", 'dm'],
  ["Le phosphore 32", "β⁻ : Z + 1 ; Δm avec masses nucléaires.", "|ΔE| = Δm·931,494.", 'radio'],
  ["Radioactivité β⁺ du fluor 18", "Équation avec {{0||+1}}e.", "Attention aux masses : noyaux et non atomes.", 'radio'],
  ["Courbe d'Aston", "Lire {{E_ℓ|A}} pour chaque noyau et multiplier par A.", "Fission ou fusion : −{{E_ℓ|A}} diminue.", 'aston'],
  ["Conversions d'énergie", "1 MeV = 1,6022×10^{−13} J.", "kWh : 1 kWh = 3,6×10^{6} J.", 'cent'],
  ["Bilan de puissance d'une centrale", "P_{th} = {{P_{él}|r}}.", "E = P·Δt puis nombre de noyaux.", 'cent'],
  ["Fusion dans le Soleil", "Équation : 4 {{1||1}}H → {{4||2}}He + 2 {{0||+1}}e.", "|ΔE| en MeV puis par kilogramme.", 'bilan'],
  ["Le lithium 7", "Δm = 3m_p + 4m_n − m({{7||3}}Li).", "E_ℓ et {{E_ℓ|A}}.", 'dm']
 ],
 'travail-1': [
  ["Isotopes de l'oxygène", "Énergie de séparation d'un neutron : S_n = [m({{A−1||8}}O) + m_n − m({{A||8}}O)]·c².", "Comparer pour les trois isotopes.", 'dm'],
  ["Estimer l'énergie de fission", "Lire {{E_ℓ|A}} sur la courbe, multiplier par A.", "|ΔE| = ΣE_ℓ(frag) − E_ℓ(U).", 'aston'],
  ["Générateur au plutonium 238", "a = λ·N ; puissance = a × énergie par désintégration.", "t_{1/2} = 87,7 ans.", 'cent'],
  ["Fusion ou fission", "Énergie par nucléon : comparer |ΔE| ÷ nombre de nucléons.", "Énergie par kilogramme de combustible.", 'cent'],
  ["De la fission au réseau électrique", "Chaîne : thermique → mécanique → électrique ; chaque rendement.", "r_{total} = r_1·r_2·r_3.", 'cent'],
  ["Plutonium 239 dans un réacteur", "Capture n puis β⁻ ; équations successives.", "Conservation de A et Z.", 'bilan'],
  ["Comparaison des sources d'énergie", "Énergie massique en J·kg^{−1}.", "Rapport entre deux combustibles.", 'cent'],
  ["Désintégration α et énergies de liaison", "|ΔE| = E_ℓ(Y) + E_ℓ(He) − E_ℓ(X).", "Comparer avec le calcul par les masses.", 'radio'],
  ["Questions flash", "Une relation par question.", "Signe de Δm et de ΔE.", 'bilan'],
  ["Triple-α", "3 {{4||2}}He → {{12||6}}C : Δm puis |ΔE|.", "E libérée par kg.", 'bilan'],
  ["Énergie solaire reçue par la Terre", "E = P·Δt puis Δm = {{E|c^{2}}}.", "Surface éclairée de la Terre.", 'cent']
 ],
 'travail-2': [
  ["Du kilogramme au MeV", "Conversions : 1 u, 1 MeV, 1 J.", "Chaque conversion en une ligne.", 'dm'],
  ["Isobares A = 14", "Comparer les masses nucléaires.", "Le noyau le plus lourd se désintègre vers le plus léger.", 'radio'],
  ["Fusion D–Li", "Équation puis |ΔE| par réaction.", "Énergie d'un litre d'eau de mer.", 'bilan'],
  ["Consommation électrique d'un pays", "E = P·Δt ; nombre de noyaux.", "Masse de combustible.", 'cent'],
  ["Détecteur à américium 241", "Équation α ; énergie de la particule.", "Ordre de grandeur de la puissance.", 'radio'],
  ["Refroidir une centrale", "P_{perdue} = P_{th} − P_{él}.", "Débit d'eau : P = {{m·c·Δθ|Δt}}.", 'cent'],
  ["Chimique ou nucléaire", "Comparer Δm de chaque réaction.", "Rapport des énergies par nucléon.", 'bilan'],
  ["QCM justifié", "Justifie chaque réponse.", "Unités et signes.", 'bilan'],
  ["Pastille de combustible", "N = {{m|M}}·N_A ; enrichissement p.", "E = N·|ΔE|.", 'cent'],
  ["Branches de la fusion D + D", "Deux équations ; |ΔE| pour chacune.", "Comparer.", 'bilan'],
  ["Fusion de deux noyaux identiques", "Écrire l'équation avec A et Z conservés.", "Δm négatif.", 'bilan'],
  ["Questions flash", "Une relation par question.", "Signe de ΔE.", 'bilan'],
  ["Le tritium radioactif", "β⁻ : ³H → ³He + e ; énergie.", "t_{1/2} = 12,3 ans.", 'radio'],
  ["Classer les transformations", "Ordre croissant de |ΔE| par nucléon.", "Chimique < fission < fusion (par kg).", 'bilan']
 ],
 'entrainement-1': [
  ["Examen national 2011 : carbone 14", "Équation de désintégration puis énergie.", "Datation : t = {{1|λ}}·ln{{a_0|a}}.", 'radio'],
  ["Examen national 2013 : énergie nucléaire", "Bilan énergétique et centrale.", "Convertir MeV en J.", 'cent'],
  ["Examen national 2015 : transformations nucléaires", "Équation, Δm puis |ΔE|.", "Fusion ou fission.", 'bilan'],
  ["Examen national 2021 : fission de l'U 235", "Équation puis |ΔE|.", "Énergie par noyau puis par masse.", 'bilan'],
  ["Énergie et énergie de liaison", "|ΔE| = ΣE_ℓ(prod) − ΣE_ℓ(réact).", "Comparer aux masses.", 'dm'],
  ["Puissance et énergie d'un réseau", "P = {{W|Δt}} ; rendement.", "Nombre de noyaux.", 'cent'],
  ["Première transmutation artificielle", "α + {{14||7}}N → ... ; conservation.", "Énergie de la réaction.", 'bilan'],
  ["Construire la courbe d'Aston", "Calcule {{E_ℓ|A}} pour chaque noyau.", "Place les points et trace.", 'aston'],
  ["Réacteur de fusion expérimental", "D + T : |ΔE| et puissance.", "Masse de combustible par an.", 'cent'],
  ["Questions flash", "Une relation par question.", "Signes et unités.", 'bilan']
 ],
 'entrainement-2': [
  ["Examen national 2020 : polonium", "Équation α ; activité.", "a = λ·N.", 'radio'],
  ["Examen national 2023 : Rb–Sr", "Équation β⁻ ; datation.", "t = {{1|λ}}·ln(1 + {{N_{Sr}|N_{Rb}}}).", 'radio'],
  ["Examen national 2024 : polonium (partie 2)", "Énergie de la désintégration α.", "Puissance = a × E.", 'radio'],
  ["Examen national 2026 : potassium", "Équations β⁻ et capture.", "Énergie libérée.", 'radio'],
  ["Diagramme énergétique D–T", "Niveaux de masse : écart = Δm.", "|ΔE| = Δm·c².", 'diag'],
  ["U 235 et neutrons lents", "Énergie de seuil et courbe.", "Lire la courbe d'Aston.", 'aston'],
  ["Puissance d'une source de polonium", "P = a·E_α.", "Convertir en J.", 'cent'],
  ["Sous-marin nucléaire", "P_{él} = r·P_{th} ; masse consommée.", "Durée de mission.", 'cent'],
  ["Questions de synthèse", "Relation puis conclusion.", "Unités.", 'bilan'],
  ["Détection des neutrons", "Équation de la réaction avec le détecteur.", "Énergie libérée.", 'bilan']
 ]
};

FLASH['2bac/sm/equilibre'] = [
 {r:"Taux d'avancement final ?", v:"τ = {{x_f|x_{max}}} (entre 0 et 1) ; τ < 1 : transformation non totale, τ = 1 : totale."},
 {r:"Qu'est-ce qu'un équilibre dynamique ?", v:"Les réactions directe et inverse se poursuivent à la même vitesse : la composition reste constante à l'échelle macroscopique."},
 {r:"Quotient de réaction pour aA + bB ⇌ cC + dD ?", v:"Q_r = {{[C]^{c}·[D]^{d}|[A]^{a}·[B]^{b}}} ; ni solvant ni solide."},
 {r:"Définition de la constante d'équilibre ?", v:"K = Q_{r,éq} : même valeur pour tout état d'équilibre à T donnée."},
 {r:"De quoi dépend K ?", v:"Uniquement de l'équation de la réaction et de la température."},
 {r:"Sens d'évolution spontanée ?", v:"Q_{r,i} < K : sens direct ; Q_{r,i} > K : sens inverse ; Q_{r,i} = K : équilibre."},
 {r:"Réaction inverse et coefficients multipliés par n ?", v:"Inverse : {{1|K}} ; équation × n : K^{n} ; somme de deux équations : K_1·K_2."},
 {r:"Acide faible AH dans l'eau : K ?", v:"K = {{[A^{−}][H_3O^{+}]|[AH]}} = {{C·τ^{2}|1 − τ}} = {{x_f^{2}|V(CV − x_f)}} = {{10^{−2pH}|C − 10^{−pH}}}."},
 {r:"Réactifs en proportions égales, A + B ⇌ C + D ?", v:"τ = {{√K|1 + √K}} (sans produits au départ)."},
 {r:"Excès d'un réactif ?", v:"Augmente τ (par rapport au réactif limitant) sans changer K."},
 {r:"Effet de la dilution sur un acide faible ?", v:"τ augmente quand C diminue : {{τ^{2}|1 − τ}} = {{K|C}}."},
 {r:"Équation générale du second degré ?", v:"(K − 1)x^{2} − [K(c_1 + c_2) + c_3 + c_4]x + Kc_1c_2 − c_3c_4 = 0."},
 {r:"Conductivité d'une solution ?", v:"σ = Σλ_i[X_i] ; x_f = {{σ_f − σ_0|Δλ}} (Δλ = Σλ produits − Σλ réactifs, si seuls ions)."},
 {r:"Mesure du pH et τ ?", v:"[H_3O^{+}] = 10^{−pH} ; τ = {{[H_3O^{+}]|C}} pour un monoacide faible."},
 {r:"K en fonction de x_{max} et τ ?", v:"x_f = x_{max}τ et x_{max} = CV ⟹ K = {{x_{max}·τ^{2}|V(1 − τ)}}."},
 {r:"Réaction quasi totale ?", v:"K ≥ 10^{4} environ : τ proche de 1."},
 {r:"Évolution de Q_r au cours du temps ?", v:"Q_r tend vers K en restant du même côté de K ; à l'équilibre Q_r = K."},
 {r:"Effet d'un catalyseur ?", v:"Accélère la transformation, ne modifie ni K ni l'état d'équilibre."},
 {r:"État final et état initial inverse ?", v:"Un même équilibre peut être atteint dans les deux sens à partir de compositions initiales différentes."},
 {r:"Étapes pour calculer un état d'équilibre ?", v:"Tableau d'avancement ⟹ K = Q_{r,éq} ⟹ équation en x ⟹ racine < x_{max} ⟹ composition ⟹ vérifier Q_{r,éq} = K."}
];

ESSENTIEL['2bac/sm/equilibre'] = [
 "τ = {{x_f|x_{max}}} ; Q_r = {{[C]^{c}[D]^{d}|[A]^{a}[B]^{b}}} (sans solvant ni solide) ; K = Q_{r,éq}.",
 "K ne dépend que de l'équation et de T : inverse {{1|K}} ; × n : K^{n} ; somme : K_1·K_2.",
 "Q_{r,i} < K : sens direct ; Q_{r,i} > K : sens inverse ; équilibre : Q_r = K.",
 "Acide faible : K = {{C·τ^{2}|1 − τ}} = {{10^{−2pH}|C − 10^{−pH}}} = {{x_{max}τ^{2}|V(1 − τ)}} ; dilution : τ augmente ; K inchangé.",
 "A + B ⇌ C + D, proportions égales : τ = {{√K|1 + √K}} ; équation générale en x du 2ᵉ degré.",
 "Mesures : [H_3O^{+}] = 10^{−pH} ; σ = Σλ_i[X_i] ⟹ x_f = {{Δσ|Δλ}} ; vérifier Q_{r,éq} = K."
];

METHODES['2bac/sm/equilibre'] = [
 {id:'qr', titre:"Écrire Q_r et K, prévoir le sens d'évolution", quand:"On donne une équation et des concentrations initiales.",
  etapes:["Écrire Q_r avec les espèces dissoutes (pas de solvant ni de solide).","Calculer Q_{r,i} avec les concentrations initiales.","Comparer à K : Q_{r,i} < K ⟹ sens direct, > K ⟹ sens inverse.","Les exposants sont les coefficients stœchiométriques."],
  exemple:"Q_{r,i} = 4 < K = 40 ⟹ le système évolue dans le sens direct.",
  piege:"Mettre l'eau ou un solide dans Q_r ; inverser produits et réactifs.",
  ex:"Application 1 : Ex 2, 4, 5 · Application 2 : Ex 5 · Travail 1 : Ex 2, 7 · Travail 2 : Ex 6, 7 · Entraînement 1 : Ex 3, 9"},
 {id:'combi', titre:"Combiner des constantes", quand:"On inverse, on multiplie ou on additionne des équations.",
  etapes:["Inverse : K' = {{1|K}} ; équation × n : K' = K^{n}.","Somme de deux équations : K = K_1·K_2.","Classer : K ≥ 10^{4} ⟹ quasi totale."],
  exemple:"K_1 = 130 et K_2 = 3,2 : la somme des équations a K_3 = K_1K_2 = 4,2×10².",
  piege:"Oublier que × 2 donne K² ; additionner les constantes au lieu de les multiplier.",
  ex:"Application 1 : Ex 5 · Travail 1 : Ex 2, 9 · Travail 2 : Ex 5, 6 · Entraînement 1 : Ex 3, 6 · Entraînement 2 : Ex 7"},
 {id:'xf', titre:"Calculer l'état d'équilibre", quand:"On connaît K et l'état initial, on cherche x_f, τ et la composition.",
  etapes:["Tableau d'avancement (évolution dans le sens prévu).","K = Q_{r,éq} avec les expressions en x.","Résoudre l'équation du 2ᵉ degré ; garder la racine 0 < x_f < x_{max}.","Vérifier Q_{r,éq} = K."],
  exemple:"A + B ⇌ C + D, K = 4, 0,10 mol·L^{−1} de A et de B : τ = {{2|3}} = 67 %.",
  piege:"Garder la racine supérieure à x_{max} ; oublier un produit déjà présent.",
  ex:"Application 1 : Ex 6 · Application 2 : Ex 5, 6, 7 · Travail 1 : Ex 3, 8 · Travail 2 : Ex 2, 6 · Entraînement 1 : Ex 2, 3, 5, 9 · Entraînement 2 : Ex 4, 5"},
 {id:'acide', titre:"Acide ou base faible : τ, K, dilution", quand:"On donne un pH, une concentration, ou on dilue.",
  etapes:["[H_3O^{+}] = 10^{−pH} ; [A^{−}] = [H_3O^{+}] ; [AH] = C − [H_3O^{+}].","τ = {{[H_3O^{+}]|C}} ; K = {{C·τ^{2}|1 − τ}}.","K se lit aussi : {{10^{−2pH}|C − 10^{−pH}}} ou {{x_{max}τ^{2}|V(1 − τ)}}.","Dilution : C diminue, τ augmente, K inchangé."],
  exemple:"C = 1,0×10^{−2}, pH = 3,4 ⟹ τ = 4,0 % ; K = 1,7×10^{−5}.",
  piege:"Confondre [AH] et C ; oublier de diviser x par V.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 2, 3 · Travail 1 : Ex 4, 5 · Travail 2 : Ex 4, 8 · Entraînement 1 : Ex 1, 7, 8 · Entraînement 2 : Ex 1, 3, 6"},
 {id:'demo', titre:"Démontrer une expression de K", quand:"L'énoncé demande : « montrer que K = … en fonction de … ».",
  etapes:["Écrire K = Q_{r,éq} avec les concentrations à l'équilibre.","Exprimer chaque concentration : [H_3O^{+}] = 10^{−pH} ou {{x_f|V}} ou Cτ.","Remplacer [AH] = C − [H_3O^{+}] (ou C(1 − τ)).","Simplifier ; vérifier l'homogénéité et une valeur numérique."],
  exemple:"[A^{−}] = [H_3O^{+}] = 10^{−pH} ⟹ K = {{10^{−2pH}|C − 10^{−pH}}}.",
  piege:"Oublier V quand on passe des quantités de matière aux concentrations ; K n'a pas d'unité.",
  ex:"Application 2 : Ex 2, 3 · Travail 1 : Ex 6, 9, 10 · Travail 2 : Ex 8, 9 · Entraînement 1 : Ex 1, 6, 8 · Entraînement 2 : Ex 1, 3, 4, 8"},
 {id:'conduc', titre:"Suivi conductimétrique d'un équilibre", quand:"On donne σ avant et après réaction et les conductivités molaires ioniques.",
  etapes:["σ = Σλ_i[X_i] avec [X_i] en mol·m^{−3}.","Identifier les ions spectateurs (inchangés).","σ = σ_0 + Δλ·x ; Δλ = Σλ(produits) − Σλ(réactifs).","x_f = {{σ_f − σ_0|Δλ}} ; τ = {{x_f|x_{max}}}."],
  exemple:"Ag⁺ + Fe²⁺ ⇌ Ag + Fe³⁺ : Δλ = λ_{Fe³⁺} − λ_{Ag⁺} − λ_{Fe²⁺}.",
  piege:"Oublier de convertir mol·L^{−1} en mol·m^{−3}.",
  ex:"Application 2 : Ex 4 · Travail 1 : Ex 6 · Travail 2 : Ex 3 · Entraînement 1 : Ex 1, 9 · Entraînement 2 : Ex 6"},
 {id:'lin', titre:"Linéarisations et graphes", quand:"On fournit τ = f(C), Q_r = f(x), pH = f(pC) ou 1/τ = f(Cτ).",
  etapes:["Partir de K = {{C·τ^{2}|1 − τ}} ; isoler les grandeurs du graphe.","{{1|τ}} = 1 + {{C·τ|K}} : droite, pente {{1|K}}.","[H_3O^{+}]^{2} = K·(C − [H_3O^{+}]) : droite par l'origine, pente K.","pH ≈ {{1|2}}(pC − log K) si τ ≪ 1 : pente 1/2."],
  exemple:"Pente de 1/τ = f(Cτ) : 5,75×10^{4} L·mol^{−1} ⟹ K = 1,74×10^{−5}.",
  piege:"Confondre les axes ; oublier l'unité de C.",
  ex:"Application 1 : Ex 7 · Travail 1 : Ex 5 · Travail 2 : Ex 4, 7 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 3"}
];

AIDES['2bac/sm/equilibre'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relation du cours pour chaque affirmation.", "K ne dépend que de T et de l'équation.", 'qr'],
  ["Écrire des quotients de réaction", "Écrire Q_r avec les exposants = coefficients.", "Pas de solvant ni de solide.", 'qr'],
  ["Acide méthanoïque dans l'eau", "[H_3O^{+}] = 10^{−pH} ; τ = {{[H_3O^{+}]|C}}.", "K = {{C·τ^{2}|1 − τ}}.", 'acide'],
  ["Calculer une constante d'équilibre", "Concentrations à l'équilibre dans Q_{r,éq}.", "K = Q_{r,éq}.", 'qr'],
  ["Constante et écriture de l'équation", "Inverse : {{1|K}} ; × n : K^{n}.", "Somme : K_1·K_2.", 'combi'],
  ["Réactifs en proportions égales", "τ = {{√K|1 + √K}}.", "Puis la composition finale.", 'xf'],
  ["Exploiter x(t)", "Lire x_f sur le palier ; x_{max} par le réactif limitant.", "τ = {{x_f|x_{max}}}.", 'xf']
 ],
 'application-2': [
  ["QCM justifié", "Écris la relation correspondante.", "Attention aux exposants dans Q_r.", 'qr'],
  ["Exprimer K avec x_f, C et V", "[X] = {{n|V}} ; x_{max} = CV.", "K = {{x_f^{2}|V(CV − x_f)}} = {{x_{max}τ^{2}|V(1 − τ)}}.", 'demo'],
  ["Dilution d'une solution d'acide benzoïque", "K ne change pas avec C.", "Compare τ avant et après.", 'acide'],
  ["Mesure de la conductivité", "σ = Σλ_i[X_i] ; [X_i] en mol·m^{−3}.", "x_f = {{Δσ|Δλ}}.", 'conduc'],
  ["Deux états initiaux, un même équilibre", "Calculer Q_{r,i} dans chaque cas.", "Même K, même Q_{r,éq}.", 'xf'],
  ["Tableau d'avancement en quantités de matière", "Ajouter le volume : [X] = {{n|V}}.", "K = Q_{r,éq}.", 'xf'],
  ["Mélange avec des produits au départ", "Q_{r,i} donne le sens.", "Équation générale du second degré.", 'xf']
 ],
 'travail-1': [
  ["QCM justifié", "Justifie chaque choix par une relation.", "τ dépend de l'état initial.", 'qr'],
  ["Constantes et combinaison", "Inverse : {{1|K}} ; somme : K_1K_2.", "Une équation × n : K^{n}.", 'combi'],
  ["Réactifs en proportions quelconques", "Q_r avec c_1 ≠ c_2.", "Équation du second degré, racine < x_{max}.", 'xf'],
  ["Acide propanoïque et dilution", "τ augmente avec la dilution.", "K = {{C·τ^{2}|1 − τ}}.", 'acide'],
  ["Linéarisation et détermination de K", "Exprimer τ²/(1 − τ) en fonction de {{1|C}}.", "Pente = K.", 'lin'],
  ["Conductivité d'acide méthanoïque", "σ = (λ_{H₃O⁺} + λ_{HCOO⁻})[H_3O^{+}].", "Puis τ et K.", 'conduc'],
  ["Évolution de Q_r", "Q_r tend vers K.", "Tangente ou limite en x_f.", 'qr'],
  ["Quel excès pour τ = 0,95 ?", "Exprimer r en fonction de τ et K.", "Vérifier Q_{r,éq} = K.", 'xf'],
  ["Une réaction quasi totale", "{{τ|1 − τ}} = √K.", "1 − τ = {{1|1 + √K}} ; composition résiduelle.", 'demo'],
  ["Une isomérisation", "K = {{τ|1 − τ}} : c_0 se simplifie.", "τ = {{K|1 + K}} ; inverse : {{1|1 + K}}.", 'demo']
 ],
 'travail-2': [
  ["Vrai ou faux justifié", "Relation puis conclusion.", "Catalyseur : K inchangé.", 'qr'],
  ["Mélange avec produit au départ", "Équation en x : coefficients à calculer.", "Rejeter la racine > x_{max}.", 'xf'],
  ["Suivi conductimétrique", "Identifier les ions spectateurs.", "σ = σ_0 + Δλ·x.", 'conduc'],
  ["Linéarisation [H₃O⁺]² = f(C − [H₃O⁺])", "Droite par l'origine, pente K.", "Calculer y et z pour chaque solution.", 'lin'],
  ["K et température", "K = {{x_f|(a − x_f)^{2}}}.", "Comparer τ à deux températures.", 'combi'],
  ["Réaction dans le sens inverse", "Q_{r,i} > K : sens inverse.", "Avancement algébrique ou y_f > 0.", 'xf'],
  ["Lire Q_r(x)", "Intersection avec la droite Q_r = K.", "Asymptote : réactif épuisé.", 'lin'],
  ["Trois écritures de K", "Exprimer [A^{−}] de trois façons : pH, x_f, τ.", "K = {{10^{−2pH}|C − 10^{−pH}}} = {{x_f^{2}|V(CV − x_f)}}.", 'demo'],
  ["Le volume intervient-il dans K ?", "[X] = {{n|V}} dans Q_r.", "Compte les espèces dissoutes de chaque côté.", 'demo']
 ],
 'entrainement-1': [
  ["Acide éthanoïque : droite d'Ostwald", "{{1|τ}} = 1 + {{C·τ|K}}.", "Pente {{1|K}}, ordonnée 1.", 'lin'],
  ["Le triiodure : déplacer l'équilibre", "Q_r juste après l'ajout.", "Q_r < K : sens direct.", 'qr'],
  ["Quatre mélanges, un seul équilibre", "Q_{r,i} pour chaque mélange.", "Équation du second degré pour M3.", 'xf'],
  ["Le thiocyanate de fer et la température", "K diminue quand T augmente.", "K·c_0 = {{τ|(1 − τ)^{2}}}.", 'xf'],
  ["Dilution au moment du mélange", "Concentrations divisées par 2.", "Q_r augmente quand on dilue.", 'xf'],
  ["Quand K est très grand", "{{τ|1 − τ}} = √K.", "1 − τ = {{1|1 + √K}} ; vérifier Q_{r,éq} = K.", 'demo'],
  ["Dilution et τ", "f(τ) = {{τ^{2}|1 − τ}} croissante.", "τ ≈ √({{K|C}}) si τ ≪ 1.", 'acide'],
  ["Démonstrations autour de K et du pH", "[A^{−}] = [H_3O^{+}] = 10^{−pH}.", "K = {{10^{−2pH}|C − 10^{−pH}}} ⟹ C = 10^{−pH} + {{10^{−2pH}|K}}.", 'demo'],
  ["L'acide benzoïque, de l'eau à l'ion éthanoate", "τ' = {{5K|C}}(√(1 + {{2C|5K}}) − 1) vient de Cτ'² + Kτ' − K = 0.", "σV = Σλ_i n_i ⟹ x_f ; K' = {{x_f^{2}|(n_0 − x_f)^{2}}}.", 'conduc']
 ],
 'entrainement-2': [
  ["Dilution et sens d'évolution", "Concentrations ÷ n juste après dilution.", "Q_r' = K/n pour AH ; n·K pour A + B ⇌ C.", 'qr'],
  ["Une réaction et son inverse", "K' = {{1|K}} ; τ' = 1 − τ pour proportions égales.", "Même état d'équilibre.", 'xf'],
  ["pH et dilution d'un acide faible", "pH ≈ {{1|2}}(pC − log K).", "Ordonnée à l'origine = −{{log K|2}}.", 'lin'],
  ["HF et ion éthanoate", "(K − 1)x^{2} − K(a + b)x + Kab = 0.", "Quantités × 2 : x_f × 2, τ inchangé.", 'xf'],
  ["Perturber un équilibre", "Q_r juste après l'ajout.", "Repartir de l'état initial.", 'xf'],
  ["L'acide benzoïque, conservateur alimentaire", "Pente de τ²/(1 − τ) = f(1/C) : K.", "α = {{C_1·K·10^{pH_2}|10^{−pH_2} + K}} ; τ = {{σV − …|n_0Δλ}}.", 'demo'],
  ["Vrai ou faux avec démonstration", "Écrire Q_r avec les concentrations.", "K' = K^{2} pour une équation doublée.", 'combi'],
  ["Unicité de l'état d'équilibre", "Numérateur croissant, dénominateur décroissant.", "Q_r va de 0 à +∞ : une seule solution.", 'qr']
 ]
};
SIMS['2bac/sm/radioactivite'] = 'dec';

// 2ème Bac PC – Décroissance radioactive
FLASH['2bac/pc/radioactivite'] = [
 {r:"Composition du noyau {{A||Z}}X ?", v:"Z protons, N = A − Z neutrons, A nucléons."},
 {r:"Que sont des isotopes ?", v:"Des noyaux qui ont le même Z et des nombres de neutrons différents, comme {{12||6}}C et {{14||6}}C."},
 {r:"Que montre la vallée de stabilité ?", v:"La zone des noyaux stables dans le diagramme (N, Z)."},
 {r:"Qu'est-ce que la radioactivité ?", v:"La transformation spontanée d'un noyau instable en un autre noyau, avec émission d'une particule."},
 {r:"Lois de Soddy ?", v:"Conservation du nombre de nucléons A et du nombre de charge Z."},
 {r:"Équation d'une désintégration α ?", v:"{{A||Z}}X → {{A−4||Z−2}}Y + {{4||2}}He ; noyaux lourds."},
 {r:"Équation d'une désintégration β⁻ ?", v:"{{A||Z}}X → {{A||Z+1}}Y + {{0||−1}}e ; excès de neutrons."},
 {r:"Équation d'une désintégration β⁺ ?", v:"{{A||Z}}X → {{A||Z−1}}Y + {{0||+1}}e ; excès de protons."},
 {r:"D'où vient le rayonnement γ ?", v:"De la désexcitation du noyau fils ; A et Z ne changent pas."},
 {r:"Qu'est-ce qu'une famille radioactive ?", v:"L'ensemble des noyaux obtenus par désintégrations successives jusqu'à un noyau stable."},
 {r:"Équation différentielle de la décroissance ?", v:"{{dN|dt}} + λ·N = 0."},
 {r:"Loi de décroissance radioactive ?", v:"N(t) = N_0·e^{−λt}."},
 {r:"Constante de temps ?", v:"τ = {{1|λ}} ; à t = τ il reste 37 % des noyaux."},
 {r:"Définition de la demi-vie ?", v:"La durée au bout de laquelle la moitié des noyaux initiaux se sont désintégrés : t_{1/2} = {{ln2|λ}}."},
 {r:"Noyaux restants après n demi-vies ?", v:"N = {{N_0|2^{n}}}."},
 {r:"Définition de l'activité ?", v:"Le nombre de désintégrations par seconde, en becquerel : a = λ·N = a_0·e^{−λt}."},
 {r:"Nombre de noyaux dans une masse m ?", v:"N = {{m|M}}·N_A."},
 {r:"Comment trouver λ avec ln(a) = f(t) ?", v:"ln(a) = ln(a_0) − λ·t : la pente de la droite vaut −λ."},
 {r:"Âge d'un échantillon ?", v:"t = {{t_{1/2}|ln2}}·ln({{a_0|a}})."},
 {r:"Comment choisir un radioélément pour dater ?", v:"Sa demi-vie doit être du même ordre de grandeur que l'âge cherché."}
];
ESSENTIEL['2bac/pc/radioactivite'] = [
 "{{A||Z}}X : Z protons, A − Z neutrons ; isotopes : même Z.",
 "Conservation de A et de Z ; α : {{4||2}}He ; β⁻ : {{0||−1}}e ; β⁺ : {{0||+1}}e ; γ : désexcitation.",
 "{{dN|dt}} + λ·N = 0 ; N = N_0·e^{−λt}.",
 "τ = {{1|λ}} ; t_{1/2} = {{ln2|λ}} ; après n demi-vies : N = {{N_0|2^{n}}}.",
 "a = λ·N = a_0·e^{−λt} en becquerels, avec λ en s⁻¹ ; ln(a) = ln(a_0) − λ·t.",
 "Datation : t = {{t_{1/2}|ln2}}·ln({{a_0|a}}) ; roches : {{N_{fils}|N_{père}}} = e^{λt} − 1."
];
METHODES['2bac/pc/radioactivite'] = [
 {id:'eqnuc', titre:"Écrire une équation de désintégration", quand:"On donne le noyau père et le noyau fils, ou le type de radioactivité.",
  etapes:["Écrire l'équation avec une particule inconnue de nombres A et Z.", "Appliquer la conservation de A, puis celle de Z.", "Reconnaître la particule : {{4||2}}He, {{0||−1}}e ou {{0||+1}}e.", "Conclure sur le type de radioactivité."],
  exemple:"{{60||27}}Co → {{60||28}}Ni + {{0||−1}}e : 60 = 60 + 0 et 27 = 28 − 1.",
  piege:"Pour β⁻, Z augmente de 1 ; il ne diminue pas.",
  ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 1, 2"},
 {id:'famille', titre:"Compter les désintégrations α et β⁻", quand:"Un noyau se transforme en un noyau stable par étapes successives.",
  etapes:["Écrire l'équation bilan avec x particules α et y particules β⁻.", "Conservation de A : trouver x.", "Conservation de Z : trouver y.", "Vérifier que x et y sont des entiers positifs."],
  exemple:"{{238||92}}U → {{222||86}}Rn : 238 = 222 + 4x donne x = 4 ; 92 = 86 + 8 − y donne y = 2.",
  piege:"Oublier le signe − de la charge de l'électron.",
  ex:"Travail 2 : Ex 2 · Entraînement 1 : Ex 5, 7"},
 {id:'loi', titre:"Utiliser la loi N = N_0·e^{−λt}", quand:"On demande un nombre de noyaux, un pourcentage ou une durée.",
  etapes:["Calculer λ = {{ln2|t_{1/2}}}.", "Si t = n·t_{1/2}, écrire directement N = {{N_0|2^{n}}}.", "Sinon, utiliser l'exponentielle.", "Pour une durée : isoler e^{λt}, puis prendre le logarithme."],
  exemple:"t_{1/2} = 28 jours, t = 84 jours : n = 3 et N = {{N_0|8}}.",
  piege:"Confondre noyaux restants N et noyaux désintégrés N_0 − N.",
  ex:"Application 1 : Ex 4 · Travail 1 : Ex 2, 6 · Entraînement 2 : Ex 1, 5"},
 {id:'graphe', titre:"Exploiter une courbe de décroissance", quand:"On donne N(t), a(t), ln(N) ou ln(a).",
  etapes:["Courbe N(t) ou a(t) : lire t_{1/2} à la moitié de la valeur initiale.", "Tangente à t = 0 : elle coupe l'axe des temps à τ.", "Droite ln(a) ou ln(N) : la pente vaut −λ.", "Calculer t_{1/2} = {{ln2|λ}} et vérifier l'unité."],
  exemple:"ln(a) passe de 18 à 16,1 en 200 h : λ = {{1,9|200}} = 9,5×10⁻³ h⁻¹ et t_{1/2} = 73 h.",
  piege:"Lire τ à la place de t_{1/2}.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 5 · Travail 1 : Ex 1, 4"},
 {id:'activite', titre:"Calculer une activité ou un nombre de noyaux", quand:"On relie a, N et la masse de l'échantillon.",
  etapes:["Convertir t_{1/2} en secondes.", "Calculer λ en s⁻¹.", "Utiliser a = λ·N ; pour une masse, N = {{m|M}}·N_A.", "Pour une autre date : a = a_0·e^{−λt}."],
  exemple:"a_0 = 6,4×10⁵ Bq et λ = 1,6×10⁻⁶ s⁻¹ : N_0 = 4,0×10¹¹ noyaux.",
  piege:"Garder λ en jour⁻¹ dans le calcul de l'activité.",
  ex:"Application 1 : Ex 6 · Travail 2 : Ex 4, 7 · Entraînement 1 : Ex 2"},
 {id:'dater', titre:"Dater un échantillon", quand:"On compare l'activité actuelle à l'activité initiale, ou le noyau fils au noyau père.",
  etapes:["Repérer a_0 (échantillon récent) et a (échantillon ancien).", "Écrire a = a_0·e^{−λt}.", "En déduire t = {{t_{1/2}|ln2}}·ln({{a_0|a}}).", "Pour une roche : N_{père} = N_0·e^{−λt} et N_{fils} = N_0 − N_{père}."],
  exemple:"{{a|a_0}} = 0,35 et t_{1/2} = 5730 ans : t ≈ 8,7×10³ ans.",
  piege:"Inverser a et a_0 : l'âge serait négatif.",
  ex:"Travail 1 : Ex 3 · Travail 2 : Ex 6 · Entraînement 1 : Ex 6, 7, 10"}
];
AIDES['2bac/pc/radioactivite'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris la définition ou la relation qui justifie ta réponse.", "N = {{N_0|2^{n}}} ; t_{1/2} = {{ln2|λ}}.", "loi"],
  ["Composition des noyaux", "N = A − Z.", "Isotopes : même nombre de protons.", "eqnuc"],
  ["Compléter des équations", "Conserve A, puis Z.", "Même noyau mais excité : il émet un rayonnement γ.", "eqnuc"],
  ["Le chrome 51", "Compare 84 jours à la demi-vie.", "84 = 3 × 28.", "loi"],
  ["Lire une courbe de décroissance", "Cherche N = {{N_0|2}} sur l'axe vertical.", "(Δ) coupe l'axe des temps à τ.", "graphe"],
  ["Activité du xénon 133", "N_0 = {{a_0|λ}} avec λ en s⁻¹.", "Question 4 : prends le logarithme de {{a_0|a}}.", "activite"],
  ["National 2018 – rattrapage", "Applique les lois de Soddy.", "28,70 ans = 2 demi-vies.", "loi"]
 ],
 'application-2': [
  ["QCM justifié", "Écris la relation avant de choisir.", "16 = 2^{4}.", "loi"],
  ["Extrait du diagramme (N, Z)", "Lis N et Z, puis A = N + Z.", "À droite des noyaux stables : excès de neutrons.", "eqnuc"],
  ["Démontrer les relations du cours", "Dérive N_0·e^{−λt}.", "Pour t_{1/2} : N = {{N_0|2}}.", "loi"],
  ["Une injection de fluor 18", "Calcule la durée en minutes.", "3 h 40 min = 220 min.", "activite"],
  ["Exploiter la droite ln(a) = f(t)", "ln(a) = ln(a_0) − λ·t.", "Prends deux points éloignés pour la pente.", "graphe"],
  ["National 2015 – normale", "α : A − 4 et Z − 2.", "λ = {{37,94 − 37,65|3}}.", "graphe"]
 ],
 'travail-1': [
  ["Une source de cobalt 60", "Lis t_{1/2} à la moitié de a_0.", "N_0 = {{a_0|λ}}, puis m = {{N_0|N_A}}·M.", "graphe"],
  ["National 2008 – normale", "n_1 = n_0·e^{−λt_1} avec n_0 = C_0·V_0.", "La concentration est la même dans le prélèvement et dans le sang.", "loi"],
  ["L'âge d'un charbon préhistorique", "Compare l'activité mesurée à l'activité initiale.", "t = {{t_{1/2}|ln2}}·ln({{a_0|a}}).", "dater"],
  ["Exploiter un tableau de mesures", "Calcule ln(a) pour chaque date.", "La pente de la droite vaut −λ.", "graphe"],
  ["National 2021 – rattrapage", "Prends le logarithme de N = N_0·e^{−λt}.", "28,58 jours = 2 demi-vies ; λ en s⁻¹ pour l'activité.", "graphe"],
  ["Compter les noyaux formés", "Noyaux formés = noyaux désintégrés.", "La pente à t = 0 vaut λ·N_0.", "loi"],
  ["Comparer deux échantillons", "Cherche la moitié de chaque valeur initiale.", "N_0 = {{a_0·t_{1/2}|ln2}}, avec t_{1/2} en secondes.", "graphe"]
 ],
 'travail-2': [
  ["Le carbone 11 en imagerie", "Compare le nombre de neutrons à celui de {{12||6}}C.", "Équation de (Δ) : y = a_0 − {{a_0|τ}}·t.", "graphe"],
  ["National 2010 – normale", "Conserve A pour trouver le nombre de α.", "N_0 = {{a_0|λ}}, puis la masse.", "famille"],
  ["Quel radioélément pour dater ?", "57 300 ans = 10 demi-vies.", "La demi-vie doit être voisine de l'âge.", "dater"],
  ["Le lutétium 177", "N_0 = {{m_0|M}}·N_A.", "Activité divisée par 100 : e^{λt} = 100.", "activite"],
  ["National 2024 – rattrapage", "Lis A et Z sur les axes du diagramme.", "Noyaux restants : N_0 − N_1.", "eqnuc"],
  ["L'âge d'une roche lunaire", "N(Sr) = N_0 − N(Rb).", "e^{λt} = 1 + {{N(Sr)|N(Rb)}}.", "dater"],
  ["Des grains d'iode 125", "N_0 = {{a_0|λ}}.", "95 % désintégrés : il reste 5 %.", "activite"],
  ["Raisonner sans calculatrice", "a_0 = {{ln2|t_{1/2}}}·N_0.", "960 ÷ 30 = 32 = 2^{5}.", "loi"]
 ],
 'entrainement-1': [
  ["National 2022 – normale", "Conserve A et Z, puis cherche l'élément dans le tableau.", "95 % désintégrés : e^{−λt} = 0,05.", "graphe"],
  ["Organiser une scintigraphie", "75 MBq est la moitié de a_0.", "Lundi 8 h → mercredi 8 h : 48 h.", "activite"],
  ["National 2015 – rattrapage", "A diminue de 4 et Z de 2.", "{{a|a_0}} = {{1|2^{3}}}.", "loi"],
  ["National 2024 – normale", "N_0 = {{a_0·t_{1/2}|ln2}}.", "Deux ans représentent presque 10 demi-vies.", "activite"],
  ["Du radon 222 au plomb 206", "α : N − 2 et Z − 2 ; β⁻ : N − 1 et Z + 1.", "15,5 min = 5 demi-vies.", "famille"],
  ["National 2009 – normale", "L'eau de surface donne l'activité initiale.", "t = {{t_{1/2}|ln2}}·ln({{a_1|a_2}}).", "dater"],
  ["National 2012 – normale", "N_{Pb} = N_0 − N_{U}.", "Remplace N par {{m|M}}·N_A.", "dater"],
  ["Mesurer la demi-vie de l'iode 128", "a = λ·N : dérive cette relation.", "50 min = 2 demi-vies.", "graphe"],
  ["Une banane est-elle radioactive ?", "Calcule d'abord le nombre total de noyaux de potassium.", "Multiplie ensuite par {{117|10^{6}}}.", "activite"],
  ["Authentifier une vieille bouteille", "De 1960 à 2026 : 66 ans.", "Calcule l'âge avec ln({{0,95|0,24}}).", "dater"]
 ],
 'entrainement-2': [
  ["National 2021 – normale", "Conserve A et Z avec {{4||2}}He.", "30 % désintégrés : il reste 70 %.", "graphe"],
  ["Deux chantiers sur un même site", "115 est la moitié de 230.", "Encadrement : une activité plus grande donne un âge plus petit.", "dater"],
  ["National 2016 – normale", "Calcule λ avec {{a_1|a_0}} = 0,8.", "Puis a_2 = a_0·e^{−λt_2}.", "loi"],
  ["National 2026 – normale", "Lis la date où l'activité est divisée par 2.", "e^{λt_d} = {{a_0|10^{8}}}.", "graphe"],
  ["Contrôler l'épaisseur d'une feuille", "Pense au pouvoir de pénétration des particules α.", "Perte de 20 % : e^{−λt} = 0,8.", "loi"],
  ["National 2025 – normale", "a_1 = {{a_0|4}} et a_2 = {{a_0|8}}.", "N_d = {{a_1 − a_2|λ}}.", "loi"],
  ["Oxygène 15 ou fluor 18 ?", "La courbe presque horizontale a la plus grande demi-vie.", "Égalité : 8·e^{−λ_1t} = 4·e^{−λ_2t}.", "graphe"],
  ["National 2013 – rattrapage", "N_0 = {{a_0|λ}} avec λ en s⁻¹.", "8000 ÷ 2000 = 4 = 2^{2}.", "activite"],
  ["Identifier un radioélément", "Cherche entre quelles dates a est divisée par 2.", "λ = {{1|30}}·ln({{a(0)|a(30 h)}}).", "loi"],
  ["National 2020 – rattrapage", "N(Th) = N_0 − N(U).", "r = {{N(Th)|N(U)}} ; divise par e^{−λt}.", "dater"]
 ]
};
SIMS['2bac/pc/radioactivite'] = 'dec';
// 2ème Bac PC – Noyaux, masse et énergie
FLASH['2bac/pc/noyaux'] = [
 {r:"Relation d'Einstein ?", v:"E = m·c² ; m en kg, E en J."},
 {r:"Que vaut 1 u en MeV/c² ?", v:"931,5 MeV/c²."},
 {r:"Que vaut 1 MeV en joules ?", v:"1,6×10⁻¹³ J."},
 {r:"Qu'est-ce que le défaut de masse ?", v:"La masse des nucléons isolés moins la masse du noyau ; il est toujours positif."},
 {r:"Expression de Δm pour {{A||Z}}X ?", v:"Δm = Z·m_p + (A − Z)·m_n − m(X)."},
 {r:"Définition de l'énergie de liaison ?", v:"L'énergie à fournir au noyau au repos pour le séparer en nucléons isolés et au repos."},
 {r:"Expression de E_ℓ ?", v:"E_ℓ = Δm·c²."},
 {r:"Énergie de liaison par nucléon ?", v:"{{E_ℓ|A}}, en MeV/nucléon."},
 {r:"Comment comparer la stabilité de deux noyaux ?", v:"Le plus stable a la plus grande valeur de {{E_ℓ|A}}."},
 {r:"Que représente la courbe d'Aston ?", v:"−{{E_ℓ|A}} en fonction de A."},
 {r:"Où sont les noyaux les plus stables ?", v:"Au minimum de la courbe d'Aston, près du fer 56."},
 {r:"Qu'est-ce que la fission ?", v:"Sous l'impact d'un neutron, un noyau lourd se partage en deux noyaux plus légers."},
 {r:"Qu'est-ce que la fusion ?", v:"Deux noyaux légers s'unissent pour former un noyau plus lourd."},
 {r:"Pourquoi une réaction en chaîne ?", v:"Les neutrons émis par une fission peuvent provoquer d'autres fissions."},
 {r:"Pourquoi chauffer pour la fusion ?", v:"Les noyaux positifs se repoussent : il faut environ 10⁸ K pour les rapprocher."},
 {r:"ΔE avec les masses ?", v:"ΔE = [m(produits) − m(réactifs)]·c²."},
 {r:"ΔE avec les énergies de liaison ?", v:"ΔE = E_ℓ(réactifs) − E_ℓ(produits)."},
 {r:"Que signifie ΔE < 0 ?", v:"La réaction libère l'énergie |ΔE| ; la masse du système diminue."},
 {r:"Énergie de liaison d'un proton ou d'un neutron seul ?", v:"Elle est nulle."},
 {r:"Énergie libérée par une masse m ?", v:"E = {{m|M}}·N_A·|ΔE|."}
];
ESSENTIEL['2bac/pc/noyaux'] = [
 "E = m·c² ; ΔE = Δm·c² ; 1 u = 931,5 MeV/c² ; 1 MeV = 1,6×10⁻¹³ J.",
 "Δm = Z·m_p + (A − Z)·m_n − m(noyau) ; E_ℓ = Δm·c².",
 "Stabilité : comparer {{E_ℓ|A}} ; les noyaux les plus stables sont au minimum de la courbe d'Aston.",
 "Fission : un noyau lourd se partage ; fusion : deux noyaux légers s'unissent ; les deux libèrent de l'énergie.",
 "ΔE = [m(produits) − m(réactifs)]·c² = E_ℓ(réactifs) − E_ℓ(produits) ; énergie libérée : |ΔE|.",
 "Pour une masse m : E = {{m|M}}·N_A·|ΔE|."
];
METHODES['2bac/pc/noyaux'] = [
 {id:'liaison', titre:"Calculer une énergie de liaison", quand:"On donne la masse du noyau, du proton et du neutron.",
  etapes:["Compter Z protons et A − Z neutrons.", "Calculer Δm = Z·m_p + (A − Z)·m_n − m(noyau) en u.", "Multiplier par 931,5 : E_ℓ est en MeV.", "Diviser par A si on demande la valeur par nucléon."],
  exemple:"{{7||3}}Li : Δm = 0,04212 u, E_ℓ = 39,2 MeV et {{E_ℓ|A}} = 5,6 MeV/nucléon.",
  piege:"Arrondir les masses : le défaut de masse devient faux.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 1, 2 · Entraînement 2 : Ex 5, 7"},
 {id:'stable', titre:"Comparer la stabilité de deux noyaux", quand:"On donne E_ℓ, {{E_ℓ|A}} ou la courbe d'Aston.",
  etapes:["Calculer {{E_ℓ|A}} pour chaque noyau.", "Comparer les deux valeurs.", "Conclure : la plus grande valeur donne le noyau le plus stable."],
  exemple:"{{56||26}}Fe : 8,8 ; {{235||92}}U : 7,6 MeV/nucléon. Le fer 56 est le plus stable.",
  piege:"Comparer E_ℓ sans diviser par A.",
  ex:"Application 1 : Ex 4, 6 · Travail 2 : Ex 3 · Entraînement 1 : Ex 3, 9"},
 {id:'masses', titre:"Calculer l'énergie libérée avec les masses", quand:"On donne les masses des noyaux et des particules.",
  etapes:["Écrire l'équation et vérifier A et Z.", "Calculer Δm = m(produits) − m(réactifs) en u.", "Calculer ΔE = Δm × 931,5 en MeV.", "Conclure : si ΔE < 0, l'énergie libérée est |ΔE|."],
  exemple:"{{226||88}}Ra → {{222||86}}Rn + {{4||2}}He : Δm = −5,22×10⁻³ u et |ΔE| = 4,86 MeV.",
  piege:"Oublier l'électron, le positon ou les neutrons émis.",
  ex:"Application 2 : Ex 3, 6 · Travail 1 : Ex 4, 6 · Entraînement 1 : Ex 5, 6, 8"},
 {id:'energies', titre:"Calculer l'énergie libérée avec les énergies de liaison", quand:"On donne E_ℓ ou {{E_ℓ|A}} des noyaux.",
  etapes:["Si on donne {{E_ℓ|A}}, multiplier par A.", "Additionner les énergies de liaison des produits, puis des réactifs.", "Calculer |ΔE| = E_ℓ(produits) − E_ℓ(réactifs).", "Pour un neutron ou un proton seul, prendre 0."],
  exemple:"Deutérium + tritium : |ΔE| = 28,29 − 2,23 − 8,48 = 17,6 MeV.",
  piege:"Oublier de multiplier la valeur par nucléon par A.",
  ex:"Application 2 : Ex 4 · Entraînement 1 : Ex 1, 3 · Entraînement 2 : Ex 1, 8"},
 {id:'diagramme', titre:"Exploiter un diagramme énergétique", quand:"On donne les niveaux : nucléons isolés, réactifs et produits.",
  etapes:["Repérer le niveau le plus haut : les nucléons isolés.", "E_ℓ est l'écart entre ce niveau et celui du noyau.", "|ΔE| est l'écart entre le niveau des réactifs et celui des produits.", "Une flèche vers le bas signifie que l'énergie est libérée."],
  exemple:"Fission de {{235||92}}U : 219 836 − 219 651 = 185 MeV.",
  piege:"Prendre le niveau des nucléons isolés pour calculer |ΔE|.",
  ex:"Application 2 : Ex 2 · Travail 1 : Ex 5 · Travail 2 : Ex 5 · Entraînement 2 : Ex 3"},
 {id:'combustible', titre:"Passer d'un noyau à une masse de combustible", quand:"On demande l'énergie d'une masse m, une puissance ou une consommation.",
  etapes:["Calculer N = {{m|M}}·N_A.", "Convertir |ΔE| en joules : multiplier par 1,6×10⁻¹³.", "Calculer E = N·|ΔE|.", "Avec une puissance : E = P·Δt ; avec un rendement r : E_{utile} = r·E."],
  exemple:"1 g d'uranium 235, 185 MeV par noyau : N = 2,56×10²¹ et E = 7,6×10¹⁰ J.",
  piege:"Garder l'énergie en MeV dans E = P·Δt.",
  ex:"Application 2 : Ex 5 · Travail 2 : Ex 2, 6 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 2, 6"}
];
AIDES['2bac/pc/noyaux'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris la définition du défaut de masse.", "La stabilité dépend de {{E_ℓ|A}}.", "stable"],
  ["Masse et énergie", "1 mg = 10⁻⁶ kg.", "Divise par 1,6×10⁻¹³, puis par 931,5.", "masses"],
  ["Le noyau de lithium 7", "3 protons et 4 neutrons.", "E_ℓ = Δm × 931,5.", "liaison"],
  ["Classer des noyaux selon leur stabilité", "Divise E_ℓ par A.", "Le plus stable a la plus grande valeur.", "stable"],
  ["Fission ou fusion ?", "Conserve A, puis Z.", "Regarde si le noyau de départ est lourd ou léger.", "masses"],
  ["Lire la courbe d'Aston", "Un petit carreau vaut 0,25 MeV/nucléon.", "E_ℓ = A × valeur lue.", "stable"],
  ["National 2018 – rattrapage", "Conserve A et Z pour trouver X.", "E_{lib} = [m(Pu) − m(Am) − m(X)]·c².", "masses"]
 ],
 'application-2': [
  ["QCM justifié", "Écris la relation avant de choisir.", "1 u correspond à 931,5 MeV.", "stable"],
  ["Un diagramme énergétique", "L'écart entre les deux niveaux est E_ℓ.", "Δm = {{E_ℓ|931,5}} en u.", "diagramme"],
  ["La désintégration du radium 226", "Δm = m(produits) − m(réactifs).", "Multiplie les MeV par 1,6×10⁻¹³.", "masses"],
  ["Deux méthodes pour un même résultat", "Il y a deux noyaux de deutérium.", "L'énergie de liaison du neutron est nulle.", "energies"],
  ["Un gramme d'uranium 235", "N = {{m|M}}·N_A.", "E = N·|ΔE| avec |ΔE| en joules.", "combustible"],
  ["National 2011 – normale", "A ne change pas et Z augmente de 1.", "N'oublie pas la masse de l'électron.", "masses"]
 ],
 'travail-1': [
  ["Le fer 56 et l'uranium 235", "Calcule Δm pour chaque noyau.", "Compare {{E_ℓ|A}}, pas E_ℓ.", "liaison"],
  ["National 2010 – normale", "N = A − Z.", "α : A diminue de 4 ; β⁻ : Z augmente de 1.", "liaison"],
  ["L'américium 241 d'un détecteur de fumée", "37 kBq : 37 000 désintégrations par seconde.", "N = {{a|λ}} avec λ en s⁻¹.", "masses"],
  ["National 2016 – rattrapage", "Conserve A et Z pour trouver X.", "h·ν est l'écart entre les deux niveaux.", "masses"],
  ["La fission sur un diagramme énergétique", "E_ℓ(U) : écart entre le niveau du haut et celui de U + n.", "|ΔE| = E_ℓ(Sr) + E_ℓ(Xe) − E_ℓ(U).", "diagramme"],
  ["La fusion, une énergie d'avenir", "Calcule la quantité de matière de chaque noyau.", "E = N_A·|ΔE| pour 5 g de mélange.", "combustible"],
  ["Le fluor 18", "λ = {{ln2|t_{1/2}}} en s⁻¹, puis N_0 = {{a_0|λ}}.", "Activité divisée par 100 : e^{λt} = 100.", "masses"]
 ],
 'travail-2': [
  ["National 2016 – normale", "Conserve A, puis Z.", "λ = {{h·c|E_{lib}}} avec E_{lib} en joules.", "masses"],
  ["Une journée dans une centrale nucléaire", "W = P·Δt.", "E = {{W|0,33}}, puis divise E par l'énergie d'une fission en joules.", "combustible"],
  ["National 2017 – rattrapage", "A ne change pas : la particule est légère.", "Calcule {{E_ℓ|A}} et compare à 8,64.", "stable"],
  ["La réaction en chaîne", "Compte 2 des 3 neutrons du côté des produits.", "À chaque étape, le nombre de fissions double.", "masses"],
  ["Lire un diagramme : le carbone 14", "Le niveau le plus haut est celui des nucléons isolés.", "Les niveaux sont arrondis à 0,1 MeV.", "diagramme"],
  ["L'énergie du Soleil", "En 1 s, l'énergie rayonnée est 3,85×10²⁶ J.", "Δm = {{E|c²}}.", "combustible"],
  ["Trouver la masse d'un noyau", "|Δm| = {{1,17|931,5}} en u.", "m(Ba) = m(Cs) − m(e) − |Δm|.", "masses"],
  ["Raisonner sans calculatrice", "18,63 = 2 × 9,315.", "2 g = 2×10⁻³ kg.", "energies"]
 ],
 'entrainement-1': [
  ["National 2023 – normale", "90 % désintégrés : il reste 10 %.", "E_{lib} = E_ℓ(He) − E_ℓ(deutérium) − E_ℓ(tritium).", "energies"],
  ["La pile d'une sonde spatiale", "La puissance est proportionnelle à l'activité.", "P(t_{1/2}) = {{P_0|2}} = 60 W.", "combustible"],
  ["National 2019 – normale", "E_ℓ = A × énergie par nucléon.", "4 = 2² : deux demi-vies.", "energies"],
  ["Soigner avec le bore 10", "Conserve A et Z.", "Divise 0,030 J par l'énergie d'une réaction en joules.", "masses"],
  ["National 2014 – rattrapage", "N_K + N_{Ar} = N_0.", "Les masses molaires sont égales : {{N_{Ar}|N_K}} = {{m_{Ar}|m_K}}.", "masses"],
  ["Fabriquer du tritium", "Additionne les deux équations.", "Le tritium et le neutron se simplifient.", "masses"],
  ["National 2024 – rattrapage", "Lis A et Z sur les axes du diagramme.", "Garde toutes les décimales des masses.", "masses"],
  ["Quelle désintégration est possible ?", "Écris les trois équations avec A et Z.", "Il faut Δm < 0.", "masses"],
  ["National 2012 – normale", "A donne y, puis Z donne x.", "{{E_ℓ|A}} de l'uranium se compare à 7,87.", "stable"]
 ],
 'entrainement-2': [
  ["National 2026 – rattrapage", "236 = 95 + 138 + x.", "|ΔE| = E_ℓ(Zr) + E_ℓ(Te) − E_ℓ(U) pour un noyau.", "energies"],
  ["Fission ou fusion : comparer deux combustibles", "La pente est une énergie par gramme.", "5 g de mélange correspondent à N_A réactions.", "combustible"],
  ["National 2020 – normale", "E_{lib} est l'écart entre les deux niveaux du bas.", "E_ℓ : écart entre le niveau du haut et celui du polonium.", "diagramme"],
  ["Les étapes de la fusion dans le Soleil", "L'étape (3) utilise deux noyaux {{3||2}}He.", "Bilan : 2 × (1) + 2 × (2) + (3).", "masses"],
  ["National 2022 – rattrapage", "6 protons et 8 neutrons.", "t = {{t_{1/2}|ln2}}·ln({{a_0|a}}).", "liaison"],
  ["Un sous-marin nucléaire", "150 MW : 150×10⁶ J par seconde.", "Masse : m = {{N|N_A}}·M.", "combustible"],
  ["National 2020 – rattrapage", "N = A − Z.", "A diminue de 4 et Z de 2.", "liaison"],
  ["Estimer une énergie avec la courbe d'Aston", "E_ℓ = A × valeur lue.", "Compare le noyau lourd et les deux noyaux formés.", "energies"],
  ["National 2025 – normale", "Une ligne perpendiculaire à l'axe des Z : même Z.", "N_d = {{a_1 − a_2|λ}}.", "masses"]
 ]
};
SIMS['2bac/pc/noyaux'] = 'nuc';
// 2ème Bac PC – Ondes mécaniques progressives
FLASH['2bac/pc/ondes-meca'] = [
 {r:"Qu'est-ce qu'une onde mécanique ?", v:"La propagation d'une perturbation dans un milieu matériel élastique, sans transport de matière."},
 {r:"Que transporte une onde ?", v:"De l'énergie, pas de matière."},
 {r:"Onde transversale ?", v:"La perturbation est perpendiculaire à la direction de propagation."},
 {r:"Onde longitudinale ?", v:"La perturbation est parallèle à la direction de propagation."},
 {r:"Deux exemples d'ondes transversales ?", v:"L'onde le long d'une corde et l'onde à la surface de l'eau."},
 {r:"Deux exemples d'ondes longitudinales ?", v:"Le son dans l'air et la compression d'un ressort."},
 {r:"Pourquoi n'y a-t-il pas de son dans le vide ?", v:"Le son est une onde mécanique : il lui faut un milieu matériel."},
 {r:"Qu'est-ce que le front d'onde ?", v:"La partie de l'ébranlement la plus éloignée de la source."},
 {r:"Définition de la célérité ?", v:"v = {{d|Δt}}, en m/s."},
 {r:"De quoi dépend la célérité ?", v:"De la nature et de l'état du milieu : tension, masse, température…"},
 {r:"Retard temporel de M ?", v:"τ = {{SM|v}}."},
 {r:"Relation entre y_M et y_S ?", v:"y_M(t) = y_S(t − τ), sans amortissement."},
 {r:"Comment tracer y_M(t) ?", v:"On décale la courbe y_S(t) de τ vers la droite."},
 {r:"Position du front à l'instant t ?", v:"x_f = v·t si la source commence à t = 0."},
 {r:"Longueur d'un ébranlement ?", v:"L = v·θ, où θ est la durée du mouvement de la source."},
 {r:"Que se passe-t-il au croisement de deux ondes ?", v:"Les élongations s'ajoutent ; après, chaque onde continue sans être modifiée."},
 {r:"Distance d'un obstacle avec l'écho ?", v:"D = {{v·Δt|2}}."},
 {r:"Célérité du son dans l'air ?", v:"Environ 340 m/s."},
 {r:"Retard entre deux ondes de célérités v_1 > v_2 ?", v:"Δt = d·({{1|v_2}} − {{1|v_1}})."},
 {r:"Dimension d'une célérité ?", v:"L·T⁻¹ : une longueur divisée par un temps."}
];
ESSENTIEL['2bac/pc/ondes-meca'] = [
 "Une onde mécanique transporte de l'énergie, sans transport de matière ; elle a besoin d'un milieu matériel.",
 "Transversale : perturbation perpendiculaire à la propagation (corde, eau). Longitudinale : parallèle (ressort, son).",
 "Célérité : v = {{d|Δt}} ; elle dépend du milieu.",
 "Retard : τ = {{SM|v}} et y_M(t) = y_S(t − τ).",
 "Photo de la corde à l'instant t : front à x_f = v·t et longueur L = v·θ ; la forme est inversée par rapport à y_S(t).",
 "Écho : D = {{v·Δt|2}} ; au croisement, les élongations s'ajoutent."
];
METHODES['2bac/pc/ondes-meca'] = [
 {id:'celerite', titre:"Calculer une célérité", quand:"On donne deux photos, un tableau, une courbe ou un oscillogramme.",
  etapes:["Repérer la distance d parcourue par le front.", "Lire la durée Δt : divisions × sensibilité, ou t_2 − t_1.", "Convertir d en mètres et Δt en secondes.", "Calculer v = {{d|Δt}}."],
  exemple:"d = 0,68 m et Δt = 2,0 ms : v = {{0,68|0,002}} = 340 m/s.",
  piege:"Garder les millisecondes ou les centimètres dans le calcul.",
  ex:"Application 1 : Ex 4, 6 · Application 2 : Ex 6 · Travail 1 : Ex 2 · Travail 2 : Ex 2, 4"},
 {id:'retard', titre:"Utiliser le retard temporel", quand:"On demande τ, y_M(t) ou l'instant où l'onde arrive en M.",
  etapes:["Calculer τ = {{SM|v}}.", "Écrire y_M(t) = y_S(t − τ).", "Pour tracer y_M(t), décaler y_S(t) de τ vers la droite.", "Pour deux points M et N : τ = {{MN|v}}."],
  exemple:"SM = 1,2 m et v = 2,0 m/s : τ = 0,6 s et y_M(0,7) = y_S(0,1).",
  piege:"Écrire t + τ : M est en retard, donc c'est t − τ.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 2 · Entraînement 1 : Ex 2, 5 · Entraînement 2 : Ex 5"},
 {id:'photo', titre:"Représenter l'aspect de la corde à un instant t", quand:"On donne y_S(t) et la célérité.",
  etapes:["Calculer la position du front : x_f = v·t.", "Pour chaque point important de y_S (instant t'), calculer x = v·(t − t').", "Placer ces points et les relier.", "Vérifier la longueur : L = v·θ."],
  exemple:"v = 10 m/s, t = 0,20 s, maximum à t' = 0,02 s : front à 2,0 m et maximum à 1,8 m.",
  piege:"Recopier y_S(t) : la forme de la corde est inversée.",
  ex:"Travail 1 : Ex 1 · Travail 2 : Ex 3 · Entraînement 1 : Ex 5"},
 {id:'echo', titre:"Exploiter un écho", quand:"Le signal se réfléchit : falaise, sonar, échographie, défaut.",
  etapes:["Repérer l'aller et le retour : 2D = v·Δt.", "Lire la durée Δt entre l'émission et l'écho.", "Calculer D = {{v·Δt|2}}.", "Pour une épaisseur : utiliser la durée entre les deux échos."],
  exemple:"Sonar : v = 1500 m/s et Δt = 0,30 s donnent D = 225 m.",
  piege:"Oublier de diviser par 2.",
  ex:"Application 2 : Ex 4 · Travail 1 : Ex 5, 7 · Entraînement 1 : Ex 1, 3, 8 · Entraînement 2 : Ex 1, 10"},
 {id:'deux', titre:"Comparer deux trajets ou deux célérités", quand:"Deux ondes arrivent avec un décalage : séisme, rail, pétrole, fuite.",
  etapes:["Écrire la durée de chaque trajet : t_1 = {{d_1|v_1}} et t_2 = {{d_2|v_2}}.", "Écrire le décalage : Δt = t_2 − t_1.", "Factoriser par la distance si elle est commune.", "Isoler la grandeur demandée, puis calculer."],
  exemple:"Ondes P (6 km/s) et S (3,6 km/s), Δt = 20 s : d = 180 km.",
  piege:"Soustraire les célérités au lieu des durées.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 4, 6 · Travail 2 : Ex 1 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 2, 8"},
 {id:'dimensions', titre:"Utiliser une relation donnée", quand:"On donne v = √({{F|μ}}), v = √(g·h) ou v = √(k·T).",
  etapes:["Vérifier les dimensions : [v] = L·T⁻¹.", "Élever au carré : v² = {{F|μ}}, v² = g·h…", "Si on donne une droite, relier sa pente à la constante cherchée.", "Calculer avec les unités du système international."],
  exemple:"v² = {{F|μ}} : pente 100 donne μ = 0,010 kg/m.",
  piege:"Oublier la racine carrée ou garder μ en g/m.",
  ex:"Travail 1 : Ex 3 · Entraînement 1 : Ex 4, 7 · Entraînement 2 : Ex 4, 9, 10, 11"}
];
AIDES['2bac/pc/ondes-meca'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Pense à la feuille posée sur l'eau.", "Compare la direction du mouvement et celle de l'onde.", "retard"],
  ["Transversale ou longitudinale ?", "Observe le déplacement d'un point de la corde, puis d'une spire.", "Compare-le à la flèche de propagation.", "celerite"],
  ["À quelle distance est l'orage ?", "D = v·Δt : ici, un seul trajet.", "Vitesse : distance parcourue en 5 minutes.", "celerite"],
  ["Deux photos d'une corde", "Le front est le point le plus avancé.", "θ = {{L|v}}.", "celerite"],
  ["Le retard d'un point", "τ = {{SM|v}}.", "Pour N et M, utilise la distance MN.", "retard"],
  ["National 2022 – normale", "Compte les divisions entre les débuts de (a) et de (b).", "v = {{L|Δt}} avec L en mètres.", "celerite"]
 ],
 'application-2': [
  ["QCM justifié", "τ = {{d|v}}.", "Pense à la rigidité du milieu.", "retard"],
  ["Du mouvement de S au mouvement de M", "Lis les instants du début et de la fin.", "Décale la courbe de τ vers la droite.", "retard"],
  ["Deux ébranlements se croisent", "Chaque front parcourt la moitié de la distance qui les sépare.", "Au croisement, les élongations s'ajoutent.", "photo"],
  ["Le cri et son écho", "Le son fait un aller et un retour.", "Largeur de la vallée : somme des deux distances.", "echo"],
  ["Un coup de marteau, deux sons", "Le son est plus rapide dans le rail.", "d = Δt divisé par ({{1|v_{air}}} − {{1|v_r}}).", "deux"],
  ["National 2015 – rattrapage", "De la photo 8 à la photo 12, il y a 4 intervalles.", "Compare le déplacement à la longueur de la règle.", "celerite"]
 ],
 'travail-1': [
  ["De la source à la corde", "x_f = v·t.", "x = v·(t − t') pour le maximum et la fin.", "photo"],
  ["National 2021 – rattrapage", "La courbe est une droite qui passe par l'origine.", "Attention aux unités : cm et ms.", "celerite"],
  ["La tension de la corde", "v² = {{F|μ}} : la pente est {{1|μ}}.", "v est proportionnelle à √F.", "dimensions"],
  ["Un séisme enregistré", "Δt = {{d|v_S}} − {{d|v_P}}.", "Le séisme a lieu avant l'arrivée des ondes P.", "deux"],
  ["Dessiner le fond de la mer", "2h = v·Δt.", "Au sommet, Δt est minimale.", "echo"],
  ["National 2024 – rattrapage", "Compte les divisions entre les deux débuts.", "Les distances sont ℓ et d − ℓ.", "deux"],
  ["La chasse de la chauve-souris", "Divise par 2 : aller et retour.", "Vitesse : variation de distance divisée par 100 ms.", "echo"]
 ],
 'travail-2': [
  ["National 2018 – normale", "L'onde dans le pétrole arrive en premier.", "{{1|V_p}} = {{1|V_{air}}} − {{τ|L}}.", "deux"],
  ["Une compression dans un ressort", "Lis la position du centre de la compression.", "v = {{x_2 − x_1|t_2 − t_1}}.", "celerite"],
  ["Deux signaux successifs", "L'ébranlement le plus loin est parti le premier.", "Instant du départ : t − {{x|v}}.", "photo"],
  ["Mesurer la célérité du son", "d = v·Δt : la pente est v.", "Convertis les millisecondes.", "celerite"],
  ["National 2020 – normale", "Une onde transporte de l'énergie, pas de matière.", "M est en retard : t − τ.", "retard"],
  ["Un caillou dans le lac", "Le rayon du cercle est r = v·t.", "Les deux fronts ont la même célérité.", "retard"],
  ["Raisonner sans calculatrice", "Le son parcourt environ {{1|3}} km en 1 s.", "{{9|0,01}} = 900.", "dimensions"],
  ["Corriger la copie d'un élève", "Pense à l'aller et au retour.", "Vérifie les unités de chaque calcul.", "echo"]
 ],
 'entrainement-1': [
  ["National 2011 – rattrapage", "Une grande division vaut 0,2 ms.", "Dans le pétrole, le signal parcourt 2L pendant t_2 − t_1.", "echo"],
  ["Deux cordes attachées", "Additionne les durées sur les deux cordes.", "L = v·θ avec la célérité de chaque corde.", "retard"],
  ["Le radar de recul", "Lis la date de l'écho sur le graphe.", "L'écho doit revenir après 1 ms et avant 30 ms.", "echo"],
  ["National 2024 – normale", "Le front passe de r_1 à r_2 en 1,5 s.", "h = {{v²|g}}.", "dimensions"],
  ["Du mouvement de M à l'aspect de la corde", "S est en avance sur M.", "Pour P, regarde le point situé juste à sa gauche.", "photo"],
  ["Localiser l'épicentre d'un séisme", "{{1|3,6}} − {{1|6}} = {{1|9}}.", "Trace trois cercles : un carreau vaut 36 km.", "deux"],
  ["La température et le son", "La pente de v² = f(T) est k.", "Convertis la température en kelvins.", "dimensions"],
  ["Chercher un défaut dans une pièce", "Divise par 2 : aller et retour.", "Le défaut arrête les ultrasons.", "echo"]
 ],
 'entrainement-2': [
  ["National 2020 – rattrapage", "Le premier signal parcourt 2·d_1.", "2·d_2 = v·(t_2 − t_1).", "echo"],
  ["Mesurer la célérité du son avec deux téléphones", "A reçoit le clap 2 à θ + {{D|v}}.", "Soustrais les deux durées : θ disparaît.", "deux"],
  ["La « ola » dans un stade", "v = {{0,80|0,040}}.", "L = v·θ avec θ = 1,2 s.", "celerite"],
  ["L'alerte au tsunami", "Calcule v pour chaque profondeur.", "Additionne les durées des deux parties.", "dimensions"],
  ["National 2022 – rattrapage", "τ est l'instant où M commence à bouger.", "v = {{L|τ}} avec L en mètres.", "retard"],
  ["La profondeur du puits", "Chute : t_1 = √({{2h|g}}).", "Ajoute la durée du trajet du son.", "deux"],
  ["Une corde rectiligne… mais pas au repos", "Chaque front parcourt 2 m.", "Les élongations opposées s'annulent, mais pas les vitesses.", "photo"],
  ["Trouver une fuite d'eau", "Le bruit arrive d'abord au capteur le plus proche.", "Les distances sont x et L − x.", "deux"],
  ["L'aller et le retour d'un front d'onde", "La pente du graphe est la célérité.", "Retour sur la corde (1) : 4 m à 8 m/s.", "dimensions"],
  ["Surveiller le câble d'un téléphérique", "L'ébranlement parcourt 2L.", "F = μ·v².", "echo"],
  ["Trouver une loi avec les dimensions", "[F] = M·L·T⁻² et [μ] = M·L⁻¹.", "Diamètre doublé : section multipliée par 4.", "dimensions"]
 ]
};
SIMS['2bac/pc/ondes-meca'] = 'onde';
// 2ème Bac PC – Évolution spontanée d'un système chimique
SIMS['2bac/pc/evolution'] = 'evo';
FLASH['2bac/pc/evolution'] = [
 {r:"Quotient de réaction de aA + bB ⇌ cC + dD ?", v:"Qr = {{[C]ᶜ[D]ᵈ|[A]ᵃ[B]ᵇ}}"},
 {r:"Que met-on pour un solide ou le solvant dans Qr ?", v:"1 : on ne les écrit pas."},
 {r:"Unité de Qr ?", v:"Aucune. Les concentrations sont en mol/L."},
 {r:"Qr,i ?", v:"La valeur de Qr à l'état initial, juste après le mélange."},
 {r:"Constante d'équilibre ?", v:"K = Qr à l'équilibre."},
 {r:"De quoi dépend K ?", v:"Seulement de la température, pour une réaction donnée."},
 {r:"K d'une réaction acide-base ?", v:"K = {{K_A1|K_A2}} = 10 puissance (pK_A2 − pK_A1), avec 1 : acide réactif."},
 {r:"K de la réaction inverse ?", v:"{{1|K}}"},
 {r:"Évolution spontanée ?", v:"Elle se fait toute seule, sans apport d'énergie."},
 {r:"Énoncé du critère ?", v:"Qr se rapproche toujours de K."},
 {r:"Qr,i < K ?", v:"Sens direct : Qr augmente."},
 {r:"Qr,i > K ?", v:"Sens inverse : Qr diminue."},
 {r:"Qr,i = K ?", v:"Équilibre : pas d'évolution."},
 {r:"Pas de produit au départ ?", v:"Qr,i = 0 : sens direct."},
 {r:"Effet d'un ajout ou d'une dilution ?", v:"Qr change, K ne change pas."},
 {r:"Zinc dans une solution de Cu²⁺ ?", v:"Dépôt rouge de cuivre, la solution se décolore."},
 {r:"Cuivre dans une solution de Ag⁺ ?", v:"Dépôt gris d'argent, la solution devient bleue."},
 {r:"Première étape avec plusieurs solutions mélangées ?", v:"Calculer les concentrations dans le volume total."},
 {r:"K très grande (plus de 10⁴) ?", v:"La transformation est pratiquement totale (réactifs en quantités égales)."},
 {r:"Condition pour que le sens prévu soit possible ?", v:"Tous les réactifs de ce sens doivent être présents, même les solides."}
];
ESSENTIEL['2bac/pc/evolution'] = [
 "Qr = {{produits|réactifs}}, avec les coefficients en exposants ; ni solide, ni solvant.",
 "K = Qr à l'équilibre ; elle dépend seulement de la température.",
 "Acide et base : K = {{K_A1|K_A2}} = 10 puissance (pK_A2 − pK_A1).",
 "Qr,i < K : sens direct. Qr,i > K : sens inverse. Qr,i = K : équilibre.",
 "Dans tous les cas, Qr se rapproche de K.",
 "Un ajout ou une dilution change Qr, jamais K."
];
METHODES['2bac/pc/evolution'] = [
 {id:'qr', titre:"Écrire et calculer Qr", quand:"On donne l'équation et les concentrations ou les volumes.",
  etapes:["Calculer chaque concentration dans le volume total.", "Mettre les produits en haut, les réactifs en bas, avec les exposants.", "Ne pas écrire les solides ni le solvant.", "Faire le calcul, sans unité."],
  exemple:"[Zn²⁺] = 0,050 et [Cu²⁺] = 0,10 mol/L : Qr = {{0,050|0,10}} = 0,50.",
  piege:"Utiliser les concentrations des flacons au lieu de celles du mélange.",
  ex:"Application 1 : Ex 2, 4 ; Travail 1 : Ex 1 ; Entraînement 1 : Ex 4"},
 {id:'ka', titre:"Calculer K avec les pK_A", quand:"La réaction se fait entre un acide et une base.",
  etapes:["Trouver l'acide réactif et la base réactif.", "K = {{K_A(acide réactif)|K_A(acide formé)}}.", "K = 10 puissance (pK_A2 − pK_A1)."],
  exemple:"HCOOH + CH₃COO⁻ : K = 10 puissance (4,8 − 3,8) = 10.",
  piege:"Inverser les deux pK_A.",
  ex:"Application 2 : Ex 3 ; Travail 2 : Ex 1 ; Entraînement 1 : Ex 1, 6, 11"},
 {id:'sens', titre:"Prévoir le sens d'évolution", quand:"On demande le sens d'évolution spontanée.",
  etapes:["Calculer Qr,i.", "Comparer avec K.", "Qr,i < K : sens direct. Qr,i > K : sens inverse. Qr,i = K : équilibre.", "Nommer les espèces formées."],
  exemple:"Qr,i = 1 et K = 4,5·10⁵ : sens direct.",
  piege:"Oublier de citer la valeur de K dans la justification.",
  ex:"Application 1 : Ex 3, 5 ; Application 2 : Ex 4, 5 ; Travail 1 : Ex 2, 6, 8"},
 {id:'eq', titre:"Trouver la composition à l'équilibre", quand:"On connaît K et l'état initial.",
  etapes:["Trouver le sens avec Qr,i.", "Dresser le tableau d'avancement.", "Écrire K en fonction de x_éq.", "Résoudre ; garder la solution où aucune quantité n'est négative."],
  exemple:"({{x|10 − x}})² = 10 : {{x|10 − x}} = 3,16 et x = 7,6 mmol.",
  piege:"Garder une solution impossible de l'équation du second degré.",
  ex:"Travail 1 : Ex 3, 4 ; Travail 2 : Ex 8 ; Entraînement 1 : Ex 2, 7"},
 {id:'pert', titre:"Étudier un ajout ou une dilution", quand:"On modifie un système à l'équilibre.",
  etapes:["Calculer les concentrations juste après la modification.", "Calculer le nouveau Qr.", "Comparer avec K, qui n'a pas changé.", "Conclure sur le sens."],
  exemple:"Un produit est ajouté : Qr > K, sens inverse.",
  piege:"Changer la valeur de K.",
  ex:"Travail 2 : Ex 2, 3, 5 ; Entraînement 2 : Ex 9, 10"},
 {id:'graf', titre:"Lire un graphe de Qr", quand:"On donne Qr(t) ou Qr(x).",
  etapes:["Qr,i est la valeur au départ.", "K est la limite de Qr(t).", "Sur Qr(x), chercher l'abscisse du point d'ordonnée K."],
  exemple:"Trois courbes tendent vers 4,0 : K = 4,0.",
  piege:"Lire K au début de la courbe.",
  ex:"Application 2 : Ex 2 ; Travail 1 : Ex 3 ; Entraînement 1 : Ex 5 ; Entraînement 2 : Ex 4, 7"}
];
AIDES['2bac/pc/evolution'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relis la définition de Qr et le critère.", "Qr tend vers K.", "sens"],
  ["Écrire un quotient de réaction", "Produits en haut, réactifs en bas.", "Un coefficient 2 devient un exposant 2.", "qr"],
  ["Prévoir le sens d'évolution", "Le volume total est 4V.", "Les quatre concentrations sont égales.", "qr"],
  ["Une lame de zinc dans une solution bleue", "Zn et Cu sont solides.", "Compare 0,50 et 10³⁷.", "qr"],
  ["National 2019 – rattrapage", "Les deux concentrations sont égales.", "Compare Qr,i avec 4,5·10⁵.", "sens"]
 ],
 'application-2': [
  ["QCM justifié", "L'équilibre correspond à Qr = K.", "Sans produit, le numérateur est nul.", "sens"],
  ["Lire l'évolution du quotient de réaction", "Les trois courbes ont la même limite.", "Qr,i se lit à t = 0.", "graf"],
  ["Calculer K avec les constantes d'acidité", "L'acide réactif est C₆H₅COOH.", "K = 10 puissance (4,8 − 4,2).", "ka"],
  ["Trois mélanges à étudier", "Les volumes se simplifient.", "Compare chaque Qr,i avec 4,0.", "qr"],
  ["National 2018 – rattrapage", "Qr,i = {{[Zn²⁺]|[Cu²⁺]}}.", "K est très grande.", "sens"]
 ],
 'travail-1': [
  ["Des volumes différents", "n = C·V pour chaque espèce.", "Pour la dernière question : Qr,i = K.", "qr"],
  ["National 2017 – normale", "Les coefficients 2 et 3 deviennent des exposants.", "Qr,i = {{1|0,65}}.", "sens"],
  ["Le quotient de réaction en fonction de l'avancement", "n(HCOO⁻) = x et n(HCOOH) = 10 − x.", "Prends la racine carrée des deux côtés.", "eq"],
  ["Le fer et les ions cadmium", "Le fer et le cadmium sont solides.", "Travaille en mmol.", "eq"],
  ["Retrouver K avec des diagrammes", "K se calcule avec un état final.", "Un dénominateur nul : Qr est infiniment grand.", "sens"],
  ["L'argent, le fer et un piège", "Ag est solide.", "Un réactif absent bloque la réaction.", "sens"],
  ["Changer l'écriture de l'équation", "L'équation (2) est l'inverse de l'équation (1).", "K₂ = {{1|K₁}}.", "sens"],
  ["National 2011 – rattrapage", "Les deux concentrations sont égales.", "Compare avec 10¹⁸.", "sens"]
 ],
 'travail-2': [
  ["National 2020 – rattrapage", "Écris K puis multiplie par [H₃O⁺] en haut et en bas.", "pH = pK_A + log {{[base]|[acide]}}.", "ka"],
  ["Une solution qui change de couleur", "[FeSCN²⁺] = K·[Fe³⁺]·[SCN⁻].", "Après dilution, deux concentrations en bas et une en haut.", "pert"],
  ["L'acide éthanoïque et l'eau", "À l'équilibre, [H₃O⁺]² = K_A × 0,10.", "Ajouter CH₃COO⁻ augmente Qr.", "pert"],
  ["Le cuivre et les ions argent", "Une courbe qui descend : un réactif.", "Il faut 2 ions Ag⁺ pour 1 atome Cu.", "eq"],
  ["Lire l'équilibre, puis le déplacer", "Lis les quatre concentrations à 35 min.", "Cherche la courbe qui fait un saut.", "pert"],
  ["Quels métaux réagissent ?", "Calcule Qr avec 10⁻⁶ et 0,10 mol/L.", "Écris {{[Zn²⁺]|[Cu²⁺]}} comme un produit de rapports.", "sens"],
  ["National 2014 – rattrapage", "Le nickel est la borne positive : Ni²⁺ est réduit.", "Qr,i = {{[Cd²⁺]|[Ni²⁺]}}.", "sens"],
  ["L'étain et le plomb", "{{10 + x|10 − x}} = 2,3.", "x_max = 10 mmol.", "eq"]
 ],
 'entrainement-1': [
  ["National 2012 – normale", "K = 10 puissance (9,2 − 4,8).", "Remplace x_f par τ·n₁.", "ka"],
  ["Le même mélange, l'autre sens", "Compare Qr,i = 100 avec 20.", "La réaction réelle est l'inverse : K' = {{1|20}}.", "eq"],
  ["Un mélange qui résiste à l'acide", "K = {{1|K_A}}.", "Après la réaction, calcule les deux quantités puis le rapport.", "eq"],
  ["La copie d'un élève", "N'oublie pas la dilution.", "[Cu²⁺]_f = {{[Zn²⁺]_f|K}}.", "qr"],
  ["Deux mélanges, une seule constante", "K est l'ordonnée au point x = 2,0 sur la courbe (1).", "Pour (2), cherche le point d'ordonnée K.", "graf"],
  ["Le vinaigre et le bicarbonate", "K = 10 puissance (6,4 − 4,8).", "CO₂ est un produit : s'il part, Qr diminue.", "ka"],
  ["Préparer un mélange qui n'évolue pas", "Le volume total se simplifie.", "Vérifie la valeur proposée en calculant Qr.", "eq"],
  ["Dépolluer une eau", "[Fe²⁺]_f = [Cd²⁺]_i − [Cd²⁺]_f.", "Un solide ajouté ne change pas Qr.", "eq"],
  ["L'eau de la piscine", "pH = pK_A : les deux formes sont égales.", "{{[ClO⁻]|[HClO]}} = {{K_A|[H₃O⁺]}}.", "pert"],
  ["Une lame de zinc et deux ions", "K₃ = {{K₁|K₂}}.", "Ag⁺ réagit en premier : compte les moles.", "eq"],
  ["National 2023 – normale", "L'acide réactif est CH₃COOH.", "Additionne les deux relations pH = pK_A + log….", "ka"]
 ],
 'entrainement-2': [
  ["National 2012 – normale", "Calcule Qr,i.", "Compare avec 5·10³⁶.", "sens"],
  ["Graver une plaque de cuivre", "2 Fe³⁺ pour 1 Cu.", "m = ρ·S·e, avec e en cm.", "qr"],
  ["Une constante qui n'est ni grande ni petite", "Chaque volume double : les concentrations sont divisées par 2.", "y doit être plus petit que 0,10.", "eq"],
  ["Retrouver les quatre mélanges", "Calcule Qr,i, puis lis les départs des courbes.", "Encadre avec un essai simple.", "graf"],
  ["Un médicament dans l'estomac et dans l'intestin", "C = {{m|M·V}}.", "{{[RCOO⁻]|[RCOOH]}} = {{K_A|[H₃O⁺]}}.", "pert"],
  ["Classer trois acides", "Sens direct avec Qr,i = 1 : K > 1.", "Pour la dernière question, prends la racine carrée.", "ka"],
  ["Quand une transformation est-elle totale ?", "x_f = τ·n₀.", "τ = 0,99 : calcule ({{0,99|0,01}})².", "graf"],
  ["Déterminer K avec un pH-mètre", "Utilise le couple de l'acide éthanoïque pour exploiter le pH.", "D'après l'équation : [A⁻] = [CH₃COOH].", "ka"],
  ["Le pH du sang pendant l'effort", "pH = 6,1 + log {{[HCO₃⁻]|[CO₂,H₂O]}}.", "HCO₃⁻ perd 3,0 et CO₂ gagne 3,0 mmol/L.", "pert"],
  ["Un quotient qui saute", "À t = 20 min, Qr double.", "La somme des deux concentrations est connue.", "pert"],
  ["Trouver l'état initial", "K = {{[Sn²⁺]|[Pb²⁺]}}.", "1 mol de Sn²⁺ formé pour 1 mol de Pb²⁺ consommé.", "eq"]
 ]
};
// 2ème Bac PC – Transformations spontanées dans les piles et production d'énergie
SIMS['2bac/pc/piles'] = 'pil';
FLASH['2bac/pc/piles'] = [
 {r:"Qu'est-ce qu'une pile ?", v:"Un générateur qui transforme de l'énergie chimique en énergie électrique."},
 {r:"Qu'est-ce qu'une demi-pile ?", v:"Un métal plongé dans une solution qui contient ses ions."},
 {r:"Anode ?", v:"Électrode où se fait l'oxydation ; pôle − de la pile."},
 {r:"Cathode ?", v:"Électrode où se fait la réduction ; pôle + de la pile."},
 {r:"Sens des électrons dans les fils ?", v:"Du pôle − vers le pôle +."},
 {r:"Sens du courant dans le circuit extérieur ?", v:"Du pôle + vers le pôle −."},
 {r:"Rôles du pont salin ?", v:"Fermer le circuit et garder les solutions neutres."},
 {r:"Où vont les anions du pont salin ?", v:"Vers l'anode."},
 {r:"Schéma conventionnel de la pile zinc-cuivre ?", v:"⊖ Zn / Zn²⁺ // Cu²⁺ / Cu ⊕"},
 {r:"Force électromotrice ?", v:"Tension entre le pôle + et le pôle − quand la pile ne débite pas."},
 {r:"Quantité d'électricité ?", v:"Q = I·Δt, avec Δt en secondes."},
 {r:"Faraday ?", v:"ℱ = N_A·e = 9,65·10⁴ C/mol"},
 {r:"Quantité d'électrons échangés ?", v:"n(e⁻) = {{I·Δt|ℱ}}"},
 {r:"n(Zn) et n(e⁻) ?", v:"n(Zn) = {{n(e⁻)|2}}"},
 {r:"n(Ag) et n(e⁻) ?", v:"n(Ag) = n(e⁻)"},
 {r:"1 A·h en coulombs ?", v:"3600 C"},
 {r:"Pile qui débite ?", v:"Système hors équilibre : Qr se rapproche de K."},
 {r:"Pile usée ?", v:"Qr = K et I = 0."},
 {r:"Durée de vie si la réaction est totale ?", v:"Δt_max = {{n(e⁻)_max·ℱ|I}}, calculée avec le réactif limitant."},
 {r:"Quel métal perd de la masse ?", v:"Celui de l'anode, le pôle −."}
];
ESSENTIEL['2bac/pc/piles'] = [
 "Une pile transforme de l'énergie chimique en énergie électrique, grâce à une réaction spontanée.",
 "Anode : oxydation, pôle −. Cathode : réduction, pôle +.",
 "Dehors, le courant va de + vers − et les électrons de − vers +.",
 "Le pont salin ferme le circuit et garde les solutions neutres.",
 "Q = I·Δt = n(e⁻)·ℱ, avec Δt en secondes.",
 "Pile usée : Qr = K et I = 0."
];
METHODES['2bac/pc/piles'] = [
 {id:'pole', titre:"Trouver les pôles d'une pile", quand:"On demande l'anode, la cathode ou le schéma conventionnel.",
  etapes:["Chercher un indice : ampèremètre, voltmètre, masse, Qr,i et K.", "Le métal oxydé est l'anode : pôle −.", "L'autre électrode est la cathode : pôle +.", "Écrire le schéma avec le pôle − à gauche."],
  exemple:"La masse du zinc diminue : ⊖ Zn / Zn²⁺ // Cu²⁺ / Cu ⊕.",
  piege:"Dire que l'anode est le pôle + d'une pile.",
  ex:"Application 2 : Ex 2, 3 ; Travail 1 : Ex 4, 6 ; Entraînement 2 : Ex 3, 9"},
 {id:'eq', titre:"Écrire l'équation bilan", quand:"On connaît les deux couples et les pôles.",
  etapes:["Anode : M → Mⁿ⁺ + n e⁻.", "Cathode : Mⁿ⁺ + n e⁻ → M.", "Multiplier pour avoir le même nombre d'électrons.", "Additionner : les électrons disparaissent."],
  exemple:"Al → Al³⁺ + 3e⁻ (×2) et Cu²⁺ + 2e⁻ → Cu (×3) : 2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu.",
  piege:"Oublier de multiplier les demi-équations.",
  ex:"Application 1 : Ex 3 ; Travail 2 : Ex 4, 7 ; Entraînement 1 : Ex 4"},
 {id:'bilan', titre:"Calculer une masse ou une concentration", quand:"On donne I et Δt.",
  etapes:["Q = I·Δt, avec Δt en secondes.", "n(e⁻) = {{Q|ℱ}}.", "Diviser par le nombre d'électrons de la demi-équation.", "m = n·M, ou ΔC = {{n|V}}."],
  exemple:"0,10 A pendant 2,0 h : Q = 720 C, n(e⁻) = 7,5·10⁻³ mol, n(Zn) = 3,7·10⁻³ mol.",
  piege:"Laisser la durée en heures.",
  ex:"Application 1 : Ex 4, 5 ; Travail 1 : Ex 1, 3 ; Entraînement 2 : Ex 1, 2"},
 {id:'duree', titre:"Calculer la durée de vie", quand:"On demande Δt_max ou la capacité.",
  etapes:["Calculer les quantités initiales du métal et des ions réactifs.", "Trouver le réactif limitant.", "Calculer n(e⁻)_max.", "Δt_max = {{n(e⁻)_max·ℱ|I}}."],
  exemple:"n(Cu²⁺) = 2,0·10⁻³ mol et I = 75 mA : Δt_max = 5,15·10³ s.",
  piege:"Oublier de chercher le réactif limitant.",
  ex:"Application 2 : Ex 4 ; Travail 1 : Ex 2 ; Travail 2 : Ex 1, 3, 5 ; Entraînement 1 : Ex 9, 10"},
 {id:'crit', titre:"Utiliser Qr et K", quand:"On donne K et les concentrations.",
  etapes:["Calculer Qr,i sans les solides.", "Comparer avec K pour trouver le sens.", "Le métal consommé dans ce sens est l'anode.", "Pile usée : écrire Qr = K."],
  exemple:"Qr,i = 1 et K = 10¹⁸ : sens direct.",
  piege:"Écrire que Qr = 0 quand la pile est usée.",
  ex:"Travail 1 : Ex 8 ; Entraînement 1 : Ex 1, 2, 11 ; Entraînement 2 : Ex 10"},
 {id:'usuel', titre:"Étudier une pile du commerce", quand:"Le texte donne les demi-équations.",
  etapes:["Repérer la demi-équation qui libère des électrons : anode.", "Écrire le bilan.", "Calculer la quantité d'électrons avec les coefficients.", "Convertir : 1 mA·h = 3,6 C."],
  exemple:"Pile à hydrogène : 1 mol de H₂ donne 2 mol d'électrons.",
  piege:"Se tromper de nombre d'électrons : 4 pour O₂, 6 pour CH₃OH.",
  ex:"Travail 2 : Ex 3, 5 ; Entraînement 1 : Ex 5, 6, 7 ; Entraînement 2 : Ex 5, 6"}
];
AIDES['2bac/pc/piles'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Anode : oxydation.", "Les électrons restent dans les métaux.", "pole"],
  ["Légender une pile", "Le zinc est le pôle négatif.", "Le pôle − s'écrit à gauche.", "pole"],
  ["Anode ou cathode ?", "Compte les charges des deux côtés.", "Le métal qui perd des électrons est oxydé.", "eq"],
  ["De l'intensité à la masse", "Mets la durée en secondes.", "n(Cu) = {{n(e⁻)|2}}.", "bilan"],
  ["National 2018 – rattrapage", "Les deux concentrations sont égales.", "Δt = 5 × 3600 s.", "bilan"]
 ],
 'application-2': [
  ["QCM justifié", "Pense à la définition d'une pile.", "Pile usée : équilibre.", "crit"],
  ["Trouver les pôles avec un ampèremètre", "Le courant entre par la borne A de l'ampèremètre.", "Ag⁺ gagne un électron, Fe en perd deux.", "pole"],
  ["Lire un schéma conventionnel", "Le pôle − est à gauche.", "Dans Qr, on n'écrit pas les métaux.", "pole"],
  ["La durée de vie d'une pile", "Compare n(Cu²⁺) et n(Zn).", "Q_max = 2·x_max·ℱ.", "duree"],
  ["National 2019 – rattrapage", "Qr,i = {{[Cd²⁺]|[Ni²⁺]}}.", "Ni²⁺ est réduit : le nickel se dépose.", "bilan"]
 ],
 'travail-1': [
  ["La pile zinc-argent", "Le coefficient 2 devient un exposant.", "n(Ag) = n(e⁻), mais n(Zn) = {{n(e⁻)|2}}.", "bilan"],
  ["National 2011 – rattrapage", "Qr,i = 1.", "n(e⁻) = 2·[Ni²⁺]_i·V.", "duree"],
  ["Suivre une concentration", "Lis [Cu²⁺] à 0 h et à 10 h.", "ΔC = 0,30 mol/L dans 50 mL.", "bilan"],
  ["National 2020 – normale", "La masse de chrome diminue.", "Cr perd 3 électrons.", "pole"],
  ["Avec ou sans pont salin", "Compare les deux bilans.", "Sans pont salin, le circuit est ouvert.", "eq"],
  ["Classer quatre métaux", "Le métal du pôle − est oxydé.", "Range d'abord le zinc, puis le fer.", "pole"],
  ["Le travail du pont salin", "Il se forme des ions positifs à l'anode.", "Un ion Zn²⁺ demande deux ions NO₃⁻.", "bilan"],
  ["Une pile qui s'arrête trop tôt", "Travaille en mmol.", "{{1,0 + x|10 − x}} = 6,0.", "crit"]
 ],
 'travail-2': [
  ["National 2012 – normale", "Qr,i = 1.", "n(e⁻) = 2·[Cu²⁺]_i·V.", "duree"],
  ["Deux droites pour deux métaux", "Une masse qui diminue : oxydation.", "M = {{Δm·ℱ|Q}} pour un électron.", "bilan"],
  ["La pile bouton d'une montre", "Ag₂O reçoit 2 électrons.", "1 mA·h = 3,6 C.", "duree"],
  ["National 2020 – rattrapage", "Regarde le sens de I sur la figure.", "Le bilan échange 6 électrons.", "eq"],
  ["La pile saline", "Un MnO₂ reçoit 1 électron, un Zn en donne 2.", "Le réactif limitant fixe la durée.", "duree"],
  ["Une électrode qui ne réagit pas", "Écris Qr avec Fe³⁺ au carré en bas.", "Fe³⁺ est limitant.", "crit"],
  ["Corriger une copie", "L'anode est le pôle −.", "n(e⁻) = {{Q|ℱ}}, et Al perd 3 électrons.", "eq"]
 ],
 'entrainement-1': [
  ["National 2017 – normale", "Les exposants sont 2 et 3.", "Calcule d'abord la quantité de Cu²⁺ réduite.", "crit"],
  ["Lire l'usure d'une pile", "K est la valeur finale de Qr.", "x est proportionnel au temps.", "crit"],
  ["La pile au citron", "2H⁺ + 2e⁻ → H₂.", "Une journée dure 86400 s.", "bilan"],
  ["National 2021 – rattrapage", "Le pôle ⊖ est à gauche.", "Une mole de Ni donne 2 moles d'électrons.", "duree"],
  ["La voiture à hydrogène", "H₂ donne 2 électrons.", "Chaque cellule est traversée par le même courant.", "usuel"],
  ["La batterie de voiture", "PbO₂ reçoit les électrons.", "Il faut 4 ions H⁺ pour 2 électrons.", "usuel"],
  ["National 2010 – normale", "Équilibre d'abord H, puis les charges.", "V = {{m|ρ}}.", "usuel"],
  ["Quel métal pour une pile légère ?", "1 g contient {{1|M}} mol.", "1 A·h = 3600 C.", "bilan"],
  ["Une pile dans le corps humain", "Li donne 1 électron, I₂ en reçoit 2.", "Compare les électrons possibles.", "duree"],
  ["Améliorer l'autonomie", "Compare n(Zn) et n(Cu²⁺).", "Seul le réactif limitant change la durée.", "duree"],
  ["Les pôles peuvent s'inverser", "Compare chaque Qr,i avec 20.", "Sens inverse : y mmol de Cd²⁺ se forment.", "crit"]
 ],
 'entrainement-2': [
  ["National 2014 – rattrapage", "Le nickel est la borne +.", "n(Ni²⁺) réduit = {{I·Δt|2ℱ}}.", "bilan"],
  ["Identifier un métal inconnu", "n(X) = {{n(e⁻)|z}}.", "Calcule {{M|z}} pour chaque métal.", "bilan"],
  ["National 2024 – rattrapage", "Le courant entre par la borne A de l'ampèremètre.", "La borne COM est du côté du pôle −.", "pole"],
  ["Une journée de téléphone", "Calcule l'aire de chaque rectangle.", "Convertis les heures en secondes et les mA en A.", "bilan"],
  ["Une pile qui respire", "Multiplie la deuxième demi-équation par 2.", "Il faut 1 O₂ pour 2 Zn.", "usuel"],
  ["La batterie d'un téléphone", "LiC₆ libère des électrons.", "Un ion Li⁺ pour un électron.", "usuel"],
  ["Deux piles, un même circuit", "Le courant est le même dans les deux piles.", "Le cuivre est cathode dans (1) et anode dans (2).", "bilan"],
  ["Concevoir une pile", "10 jours = 864000 s.", "n(Cu²⁺) = {{Q|2ℱ}}.", "duree"],
  ["L'enquête des trois béchers", "Les électrons partent de l'anode.", "B reçoit les électrons dans les deux premières piles.", "pole"],
  ["Réveiller une pile usée", "K = Qr à l'équilibre.", "Calcule Qr juste après l'ajout.", "crit"]
 ]
};
// 2ème Bac PC – Transformations forcées – Électrolyse
SIMS['2bac/pc/forcees'] = 'frc';
FLASH['2bac/pc/forcees'] = [
 {r:"Transformation forcée ?", v:"Un générateur impose le sens inverse du sens spontané."},
 {r:"Électrolyse ?", v:"Transformation forcée produite par un courant dans une solution ionique ou un composé fondu."},
 {r:"Que fait Qr pendant une électrolyse ?", v:"Il s'éloigne de K."},
 {r:"Anode d'un électrolyseur ?", v:"Oxydation ; reliée au pôle + du générateur."},
 {r:"Cathode d'un électrolyseur ?", v:"Réduction ; reliée au pôle − du générateur."},
 {r:"Où vont les cations ?", v:"Vers la cathode."},
 {r:"Où vont les anions ?", v:"Vers l'anode."},
 {r:"Conversion d'énergie ?", v:"Énergie électrique → énergie chimique."},
 {r:"Oxydation de l'eau ?", v:"2H₂O → O₂ + 4H⁺ + 4e⁻"},
 {r:"Réduction de l'eau ?", v:"2H₂O + 2e⁻ → H₂ + 2HO⁻"},
 {r:"Oxydation des ions chlorure ?", v:"2Cl⁻ → Cl₂ + 2e⁻"},
 {r:"Bilan de l'électrolyse de l'eau ?", v:"2H₂O → 2H₂ + O₂"},
 {r:"Quantité d'électrons ?", v:"n(e⁻) = {{I·Δt|ℱ}}"},
 {r:"Masse de cuivre déposée ?", v:"m = {{I·Δt·M(Cu)|2ℱ}}"},
 {r:"Volume de dioxygène formé ?", v:"V = {{I·Δt·V_m|4ℱ}}"},
 {r:"Anode soluble ?", v:"Le métal de l'anode est oxydé ; la concentration de ses ions reste constante."},
 {r:"Où placer l'objet à argenter ?", v:"À la cathode, pôle −."},
 {r:"Épaisseur d'un dépôt ?", v:"e = {{m|ρ·S}}"},
 {r:"Accumulateur ?", v:"Pile pendant la décharge, électrolyseur pendant la charge."},
 {r:"Rendement ?", v:"r = {{m obtenue|m calculée}}"}
];
ESSENTIEL['2bac/pc/forcees'] = [
 "L'électrolyse est une transformation forcée : Qr s'éloigne de K.",
 "Anode : oxydation, pôle +. Cathode : réduction, pôle −.",
 "Les cations vont vers la cathode et les anions vers l'anode.",
 "L'eau peut réagir : on utilise les observations pour écrire les équations.",
 "n(e⁻) = {{I·Δt|ℱ}}, puis on utilise la demi-équation.",
 "L'objet à couvrir est la cathode ; un accumulateur en charge est un électrolyseur."
];
METHODES['2bac/pc/forcees'] = [
 {id:'elec', titre:"Trouver l'anode et la cathode", quand:"On donne un schéma ou des observations.",
  etapes:["Regarder les pôles du générateur : + à l'anode, − à la cathode.", "Sinon, utiliser les produits : un métal déposé montre la cathode.", "Un dégagement de Cl₂ ou de O₂ montre l'anode.", "Justifier avec les mots oxydation et réduction."],
  exemple:"Du zinc se dépose sur A : A est la cathode, reliée au pôle −.",
  piege:"Garder les signes de la pile : ici, l'anode est le pôle +.",
  ex:"Application 1 : Ex 2, 3 ; Travail 1 : Ex 2, 5 ; Entraînement 2 : Ex 5, 6"},
 {id:'eq', titre:"Écrire les équations", quand:"On connaît la solution et les observations.",
  etapes:["Lister les espèces : ions, eau, électrodes.", "Anode : écrire l'oxydation du produit observé.", "Cathode : écrire la réduction.", "Égaliser les électrons et additionner."],
  exemple:"NaCl : 2Cl⁻ + 2H₂O → Cl₂ + H₂ + 2HO⁻.",
  piege:"Écrire la réduction de Na⁺ dans l'eau.",
  ex:"Application 2 : Ex 3 ; Travail 1 : Ex 1, 4 ; Entraînement 1 : Ex 7"},
 {id:'masse', titre:"Calculer une masse ou un volume", quand:"On donne I et Δt.",
  etapes:["Q = I·Δt, avec Δt en secondes.", "n(e⁻) = {{Q|ℱ}}.", "Diviser par le nombre d'électrons pour un atome ou une molécule.", "m = n·M ou V = n·V_m."],
  exemple:"2,0 A pendant 30 min : n(e⁻) = 3,73·10⁻² mol, m(Cu) = 1,18 g.",
  piege:"Oublier les 4 électrons de O₂.",
  ex:"Application 1 : Ex 4, 5 ; Application 2 : Ex 4, 5 ; Travail 2 : Ex 4, 7"},
 {id:'duree', titre:"Calculer une durée ou une intensité", quand:"On donne la masse ou le volume.",
  etapes:["Calculer n = {{m|M}} ou n = {{V|V_m}}.", "Trouver n(e⁻) avec la demi-équation.", "Δt = {{n(e⁻)·ℱ|I}} ou I = {{n(e⁻)·ℱ|Δt}}.", "Convertir la durée si on la demande en minutes."],
  exemple:"1,6 g de zinc avec 0,5 A : Δt = 9,44·10³ s, environ 157 min.",
  piege:"Oublier de multiplier n par le nombre d'électrons.",
  ex:"Travail 1 : Ex 1, 3 ; Travail 2 : Ex 1, 5 ; Entraînement 1 : Ex 3, 8"},
 {id:'depot', titre:"Étudier un dépôt sur un objet", quand:"On donne une surface et une épaisseur.",
  etapes:["L'objet est la cathode.", "Masse : m = ρ·S·e, avec S en cm² et e en cm.", "Calculer n, puis n(e⁻).", "Conclure : durée ou intensité."],
  exemple:"60 cm², 20 µm d'argent : m = 1,26 g.",
  piege:"Oublier de convertir : 1 µm = 10⁻⁴ cm.",
  ex:"Travail 2 : Ex 2 ; Entraînement 1 : Ex 6, 9 ; Entraînement 2 : Ex 2, 7"},
 {id:'crit', titre:"Montrer qu'une transformation est forcée", quand:"On donne K et les concentrations.",
  etapes:["Calculer Qr avant et après.", "Comparer avec K : trouver le sens spontané.", "Regarder le sens réel de l'évolution.", "Sens contraire : transformation forcée."],
  exemple:"Qr passe de 50 à 2,6 avec K = 1,2·10²⁵ : Qr s'éloigne de K.",
  piege:"Dire que le critère d'évolution est faux.",
  ex:"Application 2 : Ex 2 ; Travail 1 : Ex 6 ; Entraînement 1 : Ex 11"}
];
AIDES['2bac/pc/forcees'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Le générateur impose le sens.", "Anode = oxydation, toujours.", "elec"],
  ["Légender un électrolyseur", "Le dépôt de cuivre vient d'une réduction.", "Les électrons vont vers la cathode.", "elec"],
  ["Pile ou électrolyseur ?", "Seuls les signes changent.", "La cathode reste le lieu de la réduction.", "elec"],
  ["Un dépôt de cuivre", "30 min = 1800 s.", "n(Cu) = {{n(e⁻)|2}}.", "masse"],
  ["National 2016 – rattrapage", "Mg²⁺ reçoit 2 électrons.", "n(Cl₂) = n(Mg).", "masse"]
 ],
 'application-2': [
  ["QCM justifié", "Un métal se dépose toujours à la cathode.", "n(e⁻) est proportionnelle à Δt.", "masse"],
  ["Spontané ou forcé ?", "[Br⁻] est au carré.", "Un dépôt de cuivre : sens inverse.", "crit"],
  ["Les sels fondus", "Le cation est réduit, l'anion est oxydé.", "O²⁻ perd 2 électrons : il en faut 2 pour O₂.", "eq"],
  ["Des bulles de dihydrogène", "20 min = 1200 s.", "2 électrons pour H₂, 4 pour O₂.", "masse"],
  ["National 2016 – normale", "Le plomb se dépose : réduction.", "n(O₂) = {{n(e⁻)|4}}.", "masse"]
 ],
 'travail-1': [
  ["L'électrolyse de l'eau", "Il se forme deux fois plus de H₂ que de O₂.", "n(e⁻) = 2·n(H₂).", "duree"],
  ["National 2015 – normale", "Regarde la borne + sur la figure.", "L'eau est réduite : il se forme HO⁻.", "eq"],
  ["Purifier le cuivre", "L'anode est en cuivre : elle est oxydée.", "n(e⁻) = 2·n(Cu).", "duree"],
  ["National 2013 – rattrapage", "Le nickel se dépose, le dichlore se dégage.", "1 h = 3600 s.", "masse"],
  ["National 2017 – rattrapage", "Argenter : réduire Ag⁺.", "Ag⁺ + e⁻ → Ag : n(Ag) = n(e⁻).", "elec"],
  ["Le générateur s'arrête", "Le générateur fait diminuer Qr.", "Sans générateur, compare Qr avec K.", "crit"]
 ],
 'travail-2': [
  ["National 2019 – normale", "Le diiode vient de l'oxydation de I⁻.", "Δt = {{2·n(Zn)·F|I}}.", "duree"],
  ["Argenter une cuillère", "1 µm = 10⁻⁴ cm.", "m = ρ·S·e, puis n(Ag) = n(e⁻).", "depot"],
  ["National 2012 – rattrapage", "Le dibrome se forme à l'anode.", "Cu²⁺ reçoit 2 électrons.", "elec"],
  ["Anode en graphite ou anode en cuivre ?", "Anode en cuivre : elle libère Cu²⁺.", "ΔC = {{n(Cu)|V}}.", "masse"],
  ["National 2018 – normale", "n(Pb) = {{m|M}}.", "n(Br₂) = n(Pb).", "duree"],
  ["Fabriquer l'aluminium", "Al³⁺ reçoit 3 électrons, C en donne 4.", "E = U·I·Δt.", "masse"],
  ["Deux électrolyseurs en série", "En série, le courant est le même.", "n(e⁻) = n(Ag).", "masse"],
  ["Un rendement plus petit que 100 %", "Calcule d'abord la masse pour 100 %.", "Les électrons qui restent forment H₂.", "masse"]
 ],
 'entrainement-1': [
  ["National 2011 – normale", "Ag⁺ + e⁻ → Ag.", "45 min = 2700 s.", "masse"],
  ["Un chlorure inconnu", "n(Cl₂) = {{V|24}}.", "M = {{m|n}}.", "masse"],
  ["National 2022 – rattrapage", "Le courant arrive à l'anode.", "Il faut 3 électrons pour un atome d'or.", "duree"],
  ["Recharger une batterie de voiture", "PbSO₄ + 2e⁻ → Pb + SO₄²⁻.", "45 A·h = 45 × 3600 C.", "duree"],
  ["Deux métaux, l'un après l'autre", "La pente change quand tout l'argent est déposé.", "La pente vaut {{I·M|z·ℱ}}.", "masse"],
  ["National 2026 – rattrapage", "Le pôle − envoie des électrons sur la lame.", "V = s·e et m = ρ·V.", "depot"],
  ["De l'eau salée à l'eau de Javel", "n(HO⁻) = n(e⁻).", "pH = 14 + log[HO⁻].", "eq"],
  ["L'hydrogène vert", "En série, chaque cellule produit {{1|100}} du total.", "n(e⁻) = 2·n(H₂).", "duree"],
  ["Choisir le bon générateur", "2,0 A pour 100 cm² : calcule pour 150 cm².", "25 µm = 25·10⁻⁴ cm.", "depot"],
  ["Une tonne de zinc", "Divise Q par 0,90.", "E = U·Q, puis divise par 3,6·10⁶.", "duree"],
  ["Suivre Qr : décharge, puis charge", "Charge : Qr s'éloigne de K.", "Écris Qr = {{0,10 + y|0,20 − y}}.", "crit"]
 ],
 'entrainement-2': [
  ["National 2009 – rattrapage", "À l'anode : 2Cl⁻ → Cl₂ + 2e⁻.", "n(e⁻) = 2x.", "eq"],
  ["Un courant qui change", "Calcule l'aire de chaque rectangle.", "Convertis les minutes en secondes.", "depot"],
  ["National 2013 – normale", "Cl⁻ est oxydé, Sn²⁺ est réduit.", "80 min = 4800 s.", "masse"],
  ["Mesurer le nombre d'Avogadro", "n(e⁻) = 2·n(Cu).", "ℱ = N_A·e.", "duree"],
  ["On inverse les bornes", "La lame qui perd de la masse est l'anode.", "Les deux pentes ont la même valeur absolue.", "elec"],
  ["National 2023 – rattrapage", "L'électrode (B) est reliée au pôle +.", "n(Zn) = {{n(e⁻)|2}}.", "elec"],
  ["Chromer un pare-chocs", "0,50 µm = 0,50·10⁻⁴ cm.", "Q totale = {{Q utile|0,20}}.", "depot"],
  ["Stocker l'énergie du soleil", "E = U·I·Δt.", "Une molécule H₂ redonne 2 électrons.", "masse"],
  ["National 2022 – normale", "Le chrome se dépose par réduction.", "Il faut 3 électrons pour un atome de chrome.", "masse"],
  ["Nettoyer l'eau d'une usine", "1,0 m³ = 1000 L.", "Rendement 50 % : la durée double.", "duree"],
  ["Charger un téléphone", "Le lithium entre dans le graphite avec un électron.", "4,0 A·h = 4,0 × 3600 C.", "duree"]
 ]
};
// 2ème Bac PC – Transformations chimiques s'effectuant dans les deux sens
SIMS['2bac/pc/deux-sens'] = 'deu';
FLASH['2bac/pc/deux-sens'] = [
 {r:"Acide de Brönsted ?", v:"Une espèce capable de céder un ion H⁺."},
 {r:"Base de Brönsted ?", v:"Une espèce capable de capter un ion H⁺."},
 {r:"Les deux couples de l'eau ?", v:"H₃O⁺/H₂O et H₂O/HO⁻."},
 {r:"Ampholyte ?", v:"Une espèce qui est l'acide d'un couple et la base d'un autre couple."},
 {r:"Définition du pH ?", v:"pH = −log[H₃O⁺]."},
 {r:"[H₃O⁺] à partir du pH ?", v:"[H₃O⁺] = 10⁻ᵖᴴ, en mol/L."},
 {r:"[HO⁻] à 25 °C ?", v:"[HO⁻] = {{1,0·10⁻¹⁴|[H₃O⁺]}}."},
 {r:"Transformation totale ?", v:"x_f = x_max : le réactif limitant disparaît."},
 {r:"Transformation limitée ?", v:"x_f < x_max : il reste une partie de chaque réactif."},
 {r:"Taux d'avancement final ?", v:"τ = {{x_f|x_max}}, entre 0 et 1."},
 {r:"τ pour un acide dans l'eau ?", v:"τ = {{10⁻ᵖᴴ|C}}."},
 {r:"τ pour une base dans l'eau ?", v:"τ = {{[HO⁻]_f|C}}."},
 {r:"τ avec la conductivité (acide AH) ?", v:"τ = {{σ|C·(λ(H₃O⁺) + λ(A⁻))}}, avec C en mol/m³."},
 {r:"Équilibre chimique ?", v:"Réactifs et produits sont présents ensemble, en quantités constantes."},
 {r:"Équilibre dynamique ?", v:"Les deux réactions continuent avec la même vitesse : v₁ = v₂ ≠ 0."},
 {r:"Effet de la dilution sur τ ?", v:"τ augmente."},
 {r:"Effet de la dilution sur le pH d'un acide ?", v:"Le pH augmente : la solution est moins acide."},
 {r:"Effet d'un réactif en excès sur τ ?", v:"τ augmente : une plus grande partie du réactif limitant réagit."},
 {r:"Pourquoi étalonner le pH-mètre ?", v:"Pour obtenir une valeur juste, avec des solutions de pH connu."},
 {r:"Limitée et lente : même chose ?", v:"Non. τ indique jusqu'où va la réaction ; t½ indique sa rapidité."}
];
ESSENTIEL['2bac/pc/deux-sens'] = [
 "Un acide cède H⁺, une base capte H⁺. L'eau peut faire les deux.",
 "pH = −log[H₃O⁺] et [H₃O⁺] = 10⁻ᵖᴴ.",
 "τ = {{x_f|x_max}}. Totale : τ = 1. Limitée : τ < 1.",
 "Acide dans l'eau : τ = {{10⁻ᵖᴴ|C}}. Base dans l'eau : τ = {{[HO⁻]_f|C}}.",
 "Une réaction limitée se fait dans les deux sens : on écrit ⇌.",
 "À l'équilibre, la composition est constante et v₁ = v₂ ≠ 0 : l'équilibre est dynamique."
];
METHODES['2bac/pc/deux-sens'] = [
 {id:'acide', titre:"Calculer τ pour un acide dans l'eau", quand:"On donne C et le pH.",
  etapes:["Écrire l'équation et dresser le tableau d'avancement.", "x_max = C·V, car l'eau est en excès.", "x_f = 10⁻ᵖᴴ·V.", "τ = {{10⁻ᵖᴴ|C}}, puis conclure."],
  exemple:"C = 1,0·10⁻² mol/L et pH = 3,41 : τ = {{3,9·10⁻⁴|1,0·10⁻²}} = 3,9 %.",
  piege:"Écrire x_f = 10⁻ᵖᴴ : c'est une concentration.",
  ex:"Application 1 : Ex 4, 6 ; Application 2 : Ex 3, 6 ; Travail 1 : Ex 1, 2"},
 {id:'base', titre:"Calculer τ pour une base dans l'eau", quand:"On donne C et le pH d'une solution basique.",
  etapes:["Écrire l'équation : elle forme HO⁻.", "[HO⁻] = {{1,0·10⁻¹⁴|10⁻ᵖᴴ}}.", "τ = {{[HO⁻]_f|C}}."],
  exemple:"Ammoniac, C = 1,0·10⁻² mol/L et pH = 10,60 : [HO⁻] = 4,0·10⁻⁴ mol/L et τ = 4,0 %.",
  piege:"Utiliser 10⁻ᵖᴴ à la place de [HO⁻].",
  ex:"Travail 1 : Ex 6 ; Entraînement 1 : Ex 8, 15 ; Entraînement 2 : Ex 2, 11"},
 {id:'cond', titre:"Calculer τ avec la conductivité", quand:"On donne σ, C et les λ.",
  etapes:["Faire la liste des ions formés.", "[H₃O⁺]_f = {{σ|λ(H₃O⁺) + λ(A⁻)}}, en mol/m³.", "Convertir : 1 mol/L = 1000 mol/m³.", "τ = {{[H₃O⁺]_f|C}}."],
  exemple:"σ = 34,7 mS/m : [H₃O⁺] = {{34,7|40,46}} = 0,858 mol/m³ = 8,6·10⁻⁴ mol/L.",
  piege:"Mélanger mol/L et mol/m³.",
  ex:"Travail 2 : Ex 1, 4, 9 ; Entraînement 1 : Ex 9"},
 {id:'tab', titre:"Trouver τ avec une courbe ou un reste", quand:"On donne x(t), n(t) ou la quantité finale d'une espèce.",
  etapes:["Trouver le réactif limitant et x_max.", "Lire x_f, ou écrire x_f = n₀ − n_f (coefficient 1).", "Calculer τ, puis la composition finale."],
  exemple:"n₀ = 1,0 mol et il reste 0,33 mol : x_f = 0,67 mol et τ = 67 %.",
  piege:"Lire x_f à la moitié de la courbe, ou oublier un coefficient.",
  ex:"Application 1 : Ex 5 ; Application 2 : Ex 2, 5 ; Entraînement 1 : Ex 10, 12, 14"},
 {id:'sens', titre:"Prévoir le sens d'évolution", quand:"On ajoute ou on enlève une espèce à l'équilibre.",
  etapes:["Écrire l'équation avec ⇌.", "Dire quelle vitesse change : v₁ (réactifs) ou v₂ (produits).", "Si v₁ > v₂ : sens direct. Si v₂ > v₁ : sens inverse."],
  exemple:"On ajoute CH₃COO⁻ : v₂ augmente, sens inverse, H₃O⁺ est consommé et le pH augmente.",
  piege:"Penser qu'à l'équilibre les réactions sont arrêtées.",
  ex:"Travail 1 : Ex 3 ; Entraînement 1 : Ex 2 ; Entraînement 2 : Ex 7, 12"},
 {id:'dilu', titre:"Étudier une dilution", quand:"On ajoute de l'eau à une solution d'acide.",
  etapes:["Calculer la nouvelle concentration.", "Calculer τ avant et après avec le pH mesuré.", "Réaction totale : le pH augmente de 1 si on dilue 10 fois. Réaction limitée : il augmente de moins de 1."],
  exemple:"Acide éthanoïque dilué 10 fois : le pH passe de 3,41 à 3,93 et τ de 3,9 % à 12 %.",
  piege:"Dire que la solution devient plus acide parce que τ augmente.",
  ex:"Travail 1 : Ex 8 ; Travail 2 : Ex 2 ; Entraînement 2 : Ex 6, 13"}
];
AIDES['2bac/pc/deux-sens'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relis les définitions : acide, transformation limitée, équilibre.", "τ compare x_f et x_max.", "tab"],
  ["Les couples acide/base", "La base a un ion H⁺ de moins que l'acide.", "Regarde si l'eau cède ou capte H⁺.", "acide"],
  ["Du pH à la concentration", "[H₃O⁺] = 10⁻ᵖᴴ.", "Sur la calculatrice : 10 puissance (−pH).", "acide"],
  ["L'acide éthanoïque et l'eau", "Le pH-mètre donne [H₃O⁺]_f.", "x_f = [H₃O⁺]_f·V, avec V en litres.", "acide"],
  ["Totale ou limitée ?", "Compare 5,0 et 8,0 : coefficients 1.", "x_f est la quantité de A consommée.", "tab"],
  ["National 2026 – normale", "L'eau est en excès.", "Calcule τ, puis compare avec 1.", "acide"]
 ],
 'application-2': [
  ["QCM justifié", "À l'équilibre, les réactions ne sont pas arrêtées.", "Un écart de 2 unités de pH donne un facteur 100.", "tab"],
  ["Une transformation limitée", "La limite de la courbe donne x_f.", "t½ : x = {{x_f|2}}, pas {{x_max|2}}.", "tab"],
  ["Deux acides, même concentration", "Lis le pH de chaque solution.", "τ = 1 : flèche simple.", "acide"],
  ["Les vitesses des deux réactions", "La vitesse dépend de la concentration des réactifs.", "L'équilibre commence quand les courbes se rejoignent.", "sens"],
  ["Reconnaître l'état d'équilibre", "Cherche à partir de quand la quantité reste constante.", "n(C) = x.", "tab"],
  ["National 2022 – normale", "τ = {{10⁻ᵖᴴ|C_a}}.", "Compare τ avec 1.", "acide"]
 ],
 'travail-1': [
  ["De l'acide pur à la solution", "n₀ = {{m|M}}.", "[CH₃COOH]_f = {{n₀ − x_f|V}}.", "acide"],
  ["National 2008 – normale", "C₀ = {{m|M·V₀}}, avec m en grammes.", "Compare x_f et x_max.", "acide"],
  ["Mettre en évidence la réaction inverse", "Le volume ne change pas : si [H₃O⁺] diminue, H₃O⁺ est consommé.", "Quelle espèce ajoutée peut capter H⁺ ?", "sens"],
  ["Deux chemins, un même état final", "Dans le mélange B, les réactifs sont CH₃COO⁻ et H₃O⁺.", "Le pH donne la quantité de H₃O⁺ qui reste.", "tab"],
  ["L'équilibre vu au microscope", "Compte avec soin : 20 particules à chaque date.", "La composition ne change plus entre 10 et 15 min.", "tab"],
  ["Une base dans l'eau : l'ammoniac", "La réaction forme HO⁻.", "[HO⁻] = {{1,0·10⁻¹⁴|[H₃O⁺]}}.", "base"],
  ["Un tableau à compléter", "τ = {{10⁻ᵖᴴ|C}} : isole la grandeur cherchée.", "Le pH dépend de C et de τ.", "acide"],
  ["Le vinaigre", "Calcule la masse d'un litre de vinaigre.", "Dilué 10 fois : C = {{C₀|10}}.", "dilu"],
  ["Reconnaître une réaction acido-basique", "L'acide donne H⁺ à la base.", "Vérifie la charge totale de chaque côté.", "sens"]
 ],
 'travail-2': [
  ["Le taux par conductimétrie", "Les ions sont H₃O⁺ et HCOO⁻.", "1 mol/m³ = 10⁻³ mol/L.", "cond"],
  ["National 2021 – rattrapage", "Lis τ sur la courbe pour chaque pH.", "C = {{10⁻ᵖᴴ|τ}}.", "dilu"],
  ["L'ion ammonium", "NH₄⁺ est un acide ; Cl⁻ est spectateur.", "τ est très petit : garde les puissances de 10.", "acide"],
  ["Un acide et la base d'un autre couple", "Na⁺ ne réagit pas, mais il conduit.", "V en m³ : 100 mL = 1,0·10⁻⁴ m³.", "cond"],
  ["Une transformation pratiquement totale", "HO⁻ est limitant.", "Le volume total est 30,0 mL.", "base"],
  ["Totale ou limitée ? Lente ou rapide ?", "Compare chaque limite avec 4,0 mmol.", "t½ : lis la date où x = {{x_f|2}}.", "tab"],
  ["Identifier un acide", "C = {{10⁻ᵖᴴ|τ}}, avec τ = 0,0256.", "M = 14n + 46.", "acide"],
  ["Doser l'acide restant", "À l'équivalence : n(acide) = C_B·V_E.", "x = 20,0 − n(acide restant).", "tab"],
  ["Qui conduit le mieux ?", "Acide chlorhydrique : réaction totale.", "Exprime C en mol/m³.", "cond"]
 ],
 'entrainement-1': [
  ["L'acide lactique", "C = {{m|M·V}}.", "[AH]_f = C − [A⁻]_f.", "acide"],
  ["L'eau gazeuse", "Compare [H₃O⁺] avant et après.", "CO₂ est un réactif : s'il part, v₁ diminue.", "sens"],
  ["National 2026 – rattrapage", "Lis −log C_A sur l'axe horizontal.", "C_A = 10 puissance (−valeur lue).", "dilu"],
  ["Corriger la copie d'un élève", "Compare les unités : mol et mol/L.", "À l'équilibre, les réactions continuent.", "acide"],
  ["Suivre un équilibre", "x = [B]·V.", "La tangente passe par l'origine et par (10 min ; 6 mmol/L).", "tab"],
  ["Un comprimé d'aspirine", "n = {{m|M}}.", "Il reste n − x_f mol de AH.", "acide"],
  ["Papier pH ou pH-mètre ?", "Calcule τ avec les deux valeurs limites du pH.", "Compare la largeur des deux intervalles.", "acide"],
  ["L'éthylamine", "Une base capte H⁺ de l'eau.", "Calcule d'abord [HO⁻]_f.", "base"],
  ["Conductivité et dilution", "[H₃O⁺]_f = [C₂H₅COO⁻]_f.", "2,0·10⁻² mol/L = 20 mol/m³.", "cond"],
  ["L'effet d'un réactif en excès", "Une courbe qui descend : un réactif.", "Dans le mélange 2, l'acide reste limitant.", "tab"],
  ["Calcul littéral", "x_max = C·V.", "Remplace x_f par τ·C·V.", "acide"],
  ["Lire des compositions", "x_f se lit sur C ou D.", "Mélange 3 : x_max est donné par C ou D.", "tab"],
  ["L'ion hydrogénosulfate", "C = {{m|M·V}}.", "[HSO₄⁻]_f = C − [SO₄²⁻]_f.", "acide"],
  ["Fabriquer du trioxyde de soufre", "Le coefficient de SO₃ est 2.", "x_f = {{n(SO₃)|2}}.", "tab"],
  ["Trois bases à comparer", "[HO⁻] = 10 puissance (pH − 14).", "Compare chaque valeur avec C.", "base"]
 ],
 'entrainement-2': [
  ["National 2009 – normale", "n(H₃O⁺) = x_éq.", "[H₃O⁺] = 10⁻ᵖᴴ.", "acide"],
  ["Un produit ménager à l'ammoniac", "Dilué 20 fois : V₀ = {{V|20}}.", "[HO⁻] = {{1,0·10⁻¹⁴|[H₃O⁺]}}.", "base"],
  ["Un acide et une base : l'acide éthanoïque et l'ammoniac", "n₀ = C × 50,0 mL pour chaque réactif.", "Il reste 1,0 − x_f mmol d'ammoniac.", "tab"],
  ["National 2023 – normale", "[CH₃COOH] + [CH₃COO⁻] = C_A.", "Remplace x_f par τ·C_A·V.", "acide"],
  ["Le taux en fonction de la concentration", "Lis les deux courbes à C = 10 mmol/L.", "[H₃O⁺] = τ·C.", "dilu"],
  ["Diluer dix fois : deux comportements", "τ = {{10⁻ᵖᴴ|C}} pour les quatre solutions.", "n = [H₃O⁺]·V avant et après.", "dilu"],
  ["Prévoir le sens", "Cherche quelle espèce est ajoutée ou consommée.", "NaCl n'apporte aucune espèce de l'équation.", "sens"],
  ["Un acide qui réagit peu avec l'eau", "La vitesse dépend de [H₃O⁺].", "Quand H₃O⁺ est consommé, l'acide restant réagit encore.", "sens"],
  ["Un équilibre entre deux gaz", "n(gaz) = n₀ − x + 2x.", "P en pascals, V en m³.", "tab"],
  ["Partir des réactifs ou des produits", "Mélange 2 : la réaction part de l'ester et de l'eau.", "Pour le mélange 2, x_f = 1,0 − n(ester)_f.", "tab"],
  ["L'ion carbonate", "Na₂CO₃ donne 2 Na⁺ et 1 CO₃²⁻.", "[CO₃²⁻]_f = C − [HO⁻]_f.", "base"],
  ["Le transport du dioxygène dans le sang", "Le dioxygène est un réactif.", "Volume libéré : n × V_m.", "sens"],
  ["Mélanger, diluer : que devient le pH ?", "On ajoute les quantités de H₃O⁺, pas les pH.", "Le volume total est 200 mL.", "dilu"],
  ["Vrai ou faux, avec un calcul", "Calcule 10⁻ᵖᴴ et compare avec C.", "Pour une base, utilise [HO⁻].", "acide"]
 ]
};
// 2ème Bac PC – Lois de Newton
SIMS['2bac/pc/newton'] = 'newt';
FLASH['2bac/pc/newton'] = [
 {r:"Vecteur vitesse ?", v:"La dérivée du vecteur position par rapport au temps. Il est tangent à la trajectoire."},
 {r:"Vecteur accélération ?", v:"La dérivée du vecteur vitesse par rapport au temps, en m·s⁻²."},
 {r:"a_T dans la base de Frenet ?", v:"a_T = {{dv|dt}} : variation de la valeur de la vitesse."},
 {r:"a_N dans la base de Frenet ?", v:"a_N = {{v²|ρ}} : variation de la direction de la vitesse."},
 {r:"Passer de km·h⁻¹ à m·s⁻¹ ?", v:"On divise par 3,6."},
 {r:"Mouvement rectiligne uniforme ?", v:"Trajectoire droite, a = 0 et x = v₀·t + x₀."},
 {r:"Mouvement rectiligne uniformément varié ?", v:"Trajectoire droite et accélération constante."},
 {r:"v(t) si a est constante ?", v:"v = a·t + v₀."},
 {r:"x(t) si a est constante ?", v:"x = ½·a·t² + v₀·t + x₀."},
 {r:"Relation sans le temps ?", v:"v₂² − v₁² = 2a·(x₂ − x₁)."},
 {r:"Comment reconnaître un mouvement ralenti ?", v:"Les vecteurs a et v ont un produit scalaire négatif."},
 {r:"Première loi de Newton ?", v:"Somme des forces extérieures nulle ⇔ vecteur vitesse de G constant."},
 {r:"Référentiel galiléen ?", v:"Un référentiel où la première loi de Newton est vérifiée."},
 {r:"Deuxième loi de Newton ?", v:"La somme des forces extérieures est égale à la masse multipliée par l'accélération de G."},
 {r:"Troisième loi de Newton ?", v:"Les forces réciproques ont la même intensité, la même droite d'action et des sens opposés."},
 {r:"Force extérieure ?", v:"Une force exercée par un objet qui n'appartient pas au système."},
 {r:"Composantes du poids sur une pente ?", v:"P_x = m·g·sin α le long du plan et P_y = −m·g·cos α perpendiculairement."},
 {r:"Descente avec frottement : a ?", v:"a = g·sin α − {{f|m}}."},
 {r:"Valeur de la réaction du plan avec frottement ?", v:"R = √(R_N² + f²)."},
 {r:"Étapes d'un exercice de dynamique ?", v:"Système, référentiel, forces, loi, projection, équations horaires."}
];
ESSENTIEL['2bac/pc/newton'] = [
 "La vitesse est la dérivée de la position, l'accélération est la dérivée de la vitesse.",
 "Frenet : a_T = {{dv|dt}} et a_N = {{v²|ρ}}.",
 "Accélération constante : v = a·t + v₀ et x = ½·a·t² + v₀·t + x₀.",
 "Première loi : somme des forces nulle ⇔ vecteur vitesse de G constant.",
 "Deuxième loi : somme des forces extérieures = m × accélération de G (référentiel galiléen).",
 "Troisième loi : deux forces de même intensité et de sens opposés, sur deux corps différents.",
 "Pente sans frottement : a = g·sin α et R_N = m·g·cos α."
];
METHODES['2bac/pc/newton'] = [
 {id:'horaire', titre:"Exploiter une équation horaire", quand:"On donne x(t), ou on cherche v(t) et x(t).",
  etapes:["Dériver x(t) pour trouver v(t).", "Dériver v(t) pour trouver a.", "Dans l'autre sens : chercher les primitives et utiliser v₀ et x₀."],
  exemple:"x = 1,5t² + 2t + 1 : v = 3t + 2 et a = 3 m·s⁻².",
  piege:"Oublier les conditions initiales.",
  ex:"Application 1 : Ex 1 ; Travail 1 : Ex 6 ; Entraînement 2 : Ex 6"},
 {id:'courbe', titre:"Lire une courbe v(t)", quand:"On donne la vitesse en fonction du temps.",
  etapes:["Repérer les parties droites.", "a = {{v₂ − v₁|t₂ − t₁}} avec deux points de la même partie.", "Donner la nature : accéléré, uniforme ou ralenti.", "Calculer la distance avec x = ½·a·t² + v₀·t, t étant compté depuis le début de la phase."],
  exemple:"De 4 à 10 m·s⁻¹ en 3 s : a = 2 m·s⁻².",
  piege:"Oublier le signe moins quand la vitesse diminue.",
  ex:"Application 1 : Ex 2, 4 ; Travail 2 : Ex 2 ; Entraînement 2 : Ex 2, 4"},
 {id:'frenet', titre:"Utiliser la base de Frenet", quand:"La trajectoire est un cercle ou une courbe.",
  etapes:["Calculer a_T = {{dv|dt}}.", "Calculer a_N = {{v²|ρ}} ; pour un cercle, ρ = R.", "Projeter la deuxième loi sur la normale : somme des forces = m·a_N."],
  exemple:"v = 2 m·s⁻¹ et R = 0,50 m : a_N = 8 m·s⁻².",
  piege:"Dire que l'accélération est nulle parce que v est constante.",
  ex:"Application 2 : Ex 3 ; Travail 1 : Ex 3 ; Travail 2 : Ex 5 ; Entraînement 1 : Ex 8"},
 {id:'horiz', titre:"Solide sur un plan horizontal ou mouvement vertical", quand:"Un solide est tiré, poussé ou levé.",
  etapes:["Choisir le système et faire le bilan des forces.", "Écrire la deuxième loi de Newton.", "Projeter sur l'axe du mouvement pour trouver a.", "Projeter sur l'autre axe pour trouver R_N."],
  exemple:"m = 2 kg, F = 9 N, f = 3 N : a = {{9 − 3|2}} = 3 m·s⁻².",
  piege:"Prendre R_N = m·g quand la force est inclinée.",
  ex:"Application 1 : Ex 3, 4 ; Travail 1 : Ex 1, 2, 5 ; Entraînement 1 : Ex 6, 9"},
 {id:'pente', titre:"Solide sur un plan incliné", quand:"Le solide monte ou descend une pente.",
  etapes:["Choisir un axe parallèle au plan, dans le sens du mouvement.", "Projeter le poids : m·g·sin α sur l'axe, m·g·cos α sur la normale.", "Placer le frottement dans le sens opposé au mouvement.", "Trouver a, puis v(t) et x(t)."],
  exemple:"α = 30°, sans frottement, g = 10 m·s⁻² : a = 5 m·s⁻².",
  piege:"Échanger sin α et cos α.",
  ex:"Application 2 : Ex 2, 4 ; Travail 2 : Ex 1, 3 ; Entraînement 1 : Ex 1, 2, 3, 4, 7"},
 {id:'deux', titre:"Étudier deux solides liés", quand:"Deux solides sont reliés par un fil ou se touchent.",
  etapes:["Écrire que les deux accélérations ont la même valeur.", "Appliquer la deuxième loi à chaque solide.", "Additionner les deux relations pour éliminer la force de liaison.", "Calculer a, puis la tension ou la force de contact."],
  exemple:"m₁ = 0,80 kg sur une table et m₂ = 0,20 kg suspendu : a = 2,0 m·s⁻² et T = 1,6 N.",
  piege:"Écrire T = m₂·g alors que le système accélère.",
  ex:"Travail 2 : Ex 4 ; Entraînement 1 : Ex 5 ; Entraînement 2 : Ex 5"}
];
AIDES['2bac/pc/newton'] = {
 'application-1': [
  ["De l'équation horaire à la vitesse", "Dérive chaque terme : (t²)' = 2t.", "L'accélération est la dérivée de v(t).", "horaire"],
  ["Lire une courbe de vitesse", "Une droite inclinée : a est constante. Une droite horizontale : a = 0.", "a = {{Δv|Δt}} dans chaque partie.", "courbe"],
  ["Un solide tiré sur un plan horizontal", "Quatre forces : deux verticales, deux horizontales.", "Projette sur l'axe horizontal, puis sur l'axe vertical.", "horiz"],
  ["National 2020 – rattrapage", "Pas de frottement : R est normale au plan.", "Sur AB, la somme des forces est nulle.", "horiz"]
 ],
 'application-2': [
  ["QCM justifié", "Pense à la définition de l'accélération.", "Troisième loi : les deux forces ont la même intensité.", "horiz"],
  ["Glisser sans frottement", "Deux forces seulement : le poids et la réaction normale.", "AB = ½·a·t².", "pente"],
  ["Accélération et base de Frenet", "v est constante, mais sa direction change.", "Durée d'un tour = {{2πR|v}}.", "frenet"],
  ["National 2015 – rattrapage", "Projette le poids sur l'axe incliné.", "v_B² = 2·a·AB.", "pente"]
 ],
 'travail-1': [
  ["National 2014 – normale", "Lis la vitesse à t = 0, 3 et 4 s.", "Sur l'axe vertical : T − m·g = m·a.", "horiz"],
  ["La distance d'arrêt", "108 km·h⁻¹ = 30 m·s⁻¹.", "Cherche la date où v = 0, puis remplace dans x(t).", "horiz"],
  ["Construire un vecteur accélération", "Un triangle avec un angle de 60° et deux côtés égaux est équilatéral.", "Le triangle des vitesses est aussi équilatéral.", "frenet"],
  ["National 2009 – normale", "a est le coefficient directeur de v(t).", "Sur la pente, ajoute la composante du poids.", "pente"],
  ["Tirer une caisse avec une corde", "La force F a deux composantes : F·cos β et F·sin β.", "Après la rupture, seule f agit sur l'axe horizontal.", "horiz"],
  ["La moto rattrape-t-elle la voiture ?", "x proportionnel à t : mouvement uniforme.", "Au dépassement, x₁ = x₂.", "horaire"]
 ],
 'travail-2': [
  ["National 2017 – normale", "Sur la pente : m·g·sin α − f = m·a.", "R = √(R_N² + f²).", "pente"],
  ["Une balance dans un ascenseur", "Trois phases : a > 0, a = 0, a < 0.", "R = m·(g + a).", "courbe"],
  ["National 2010 – normale", "Sur l'axe normal, l'accélération est nulle.", "V_B² = 2·a·AB.", "pente"],
  ["Deux solides reliés par un fil", "La tension T a la même valeur sur les deux solides.", "Additionne les deux relations : T disparaît.", "deux"],
  ["Une voiture dans un virage", "54 km·h⁻¹ = 15 m·s⁻¹.", "Somme des forces = m·{{v²|R}}.", "frenet"],
  ["Choisir un référentiel", "Applique la première loi de Newton à la bille.", "Compare le mouvement vu du sol et vu du bus.", "horiz"]
 ],
 'entrainement-1': [
  ["National 2022 – rattrapage", "x en fonction de t² : le coefficient directeur vaut {{a|2}}.", "Après A, la force F n'existe plus.", "pente"],
  ["Aller et retour sur un plan incliné", "Le frottement change de sens quand le solide redescend.", "Additionne a₁ et a₂, puis soustrais.", "pente"],
  ["National 2011 – normale", "Sans frottement : a = g·sin α.", "Élimine le temps : v_C² − v_B² = 2·a·L.", "pente"],
  ["Le téléski", "T a deux composantes : T·cos β et T·sin β.", "Vitesse constante : la somme des forces est nulle.", "pente"],
  ["Deux blocs en contact", "Système {A + B} : la force de contact est intérieure.", "Applique ensuite la deuxième loi à un seul bloc.", "deux"],
  ["Déterminer une masse avec une droite", "Écris a sous la forme : pente × F + constante.", "La pente vaut {{1|m}}.", "horiz"],
  ["Corriger la copie d'un élève", "Vérifie le sens de chaque force sur la figure.", "x = v·t est valable seulement si v est constante.", "pente"],
  ["Un solide attaché à un fil", "Le poids et la réaction se compensent.", "La tension est dirigée vers O.", "frenet"],
  ["Le décollage d'une fusée", "La poussée vient des gaz éjectés.", "La masse diminue et F reste constante.", "horiz"]
 ],
 'entrainement-2': [
  ["National 2019 – normale", "Le poids et F agissent dans le sens du mouvement.", "x = ½·a·t², puis v = a·t.", "pente"],
  ["La distance de sécurité", "90 km·h⁻¹ = 25 m·s⁻¹.", "Pour B, ajoute la distance de réaction et la distance de freinage.", "courbe"],
  ["National 2024 – rattrapage", "Le coefficient directeur de V_x(t) donne a.", "f = m·(g·sin α − a).", "pente"],
  ["Un plan horizontal puis une pente", "Chaque partie droite correspond à un plan.", "Sur la pente sans frottement : a = −g·sin α.", "courbe"],
  ["Une masse suspendue tire un solide", "Compare m₂·g avec m₁·g·sin α.", "Écris une relation pour chaque solide, puis additionne.", "deux"],
  ["Une vitesse et une accélération dans le plan", "Dérive x(t) et y(t) séparément.", "L'angle entre v et a est 45°.", "frenet"],
  ["La tension du câble d'une grue", "T − m·g = m·a.", "Calcule la hauteur phase par phase.", "courbe"],
  ["Un pendule pour mesurer une accélération", "La bille a la même accélération que le wagon.", "Divise les deux projections pour éliminer T.", "horiz"],
  ["Avec ou sans frottements ?", "x = ½·a·t² : la pente de la droite vaut {{a|2}}.", "Compare a avec g·sin α.", "pente"]
 ]
};
// 2ème Bac PC – Suivi temporel d'une transformation chimique – Vitesse de réaction
SIMS['2bac/pc/suivi-temp'] = 'cin';
FLASH['2bac/pc/suivi-temp'] = [
 {r:"Suivre une transformation ?", v:"Déterminer l'avancement x à différentes dates."},
 {r:"Vitesse volumique ?", v:"v = {{1|V}}·{{dx|dt}}, avec V le volume du mélange."},
 {r:"Unité courante de v ?", v:"mol·L⁻¹·s⁻¹ ou mol·L⁻¹·min⁻¹."},
 {r:"Comment lire {{dx|dt}} à la date t₁ ?", v:"C'est la pente de la tangente à la courbe x(t) au point d'abscisse t₁."},
 {r:"Temps de demi-réaction ?", v:"La durée au bout de laquelle x = {{x_f|2}}."},
 {r:"Pourquoi v diminue-t-elle ?", v:"Les réactifs sont consommés : les chocs efficaces sont moins fréquents."},
 {r:"v avec un produit P de coefficient b ?", v:"v = {{1|b}}·{{d[P]|dt}}."},
 {r:"v avec un réactif A de coefficient a ?", v:"v = −{{1|a}}·{{d[A]|dt}}."},
 {r:"Avancement avec un volume de gaz ?", v:"x = {{V(gaz)|V_m}} (coefficient 1)."},
 {r:"Avancement avec la pression ?", v:"x = {{ΔP·V_g|R·T}} (coefficient 1)."},
 {r:"Relation entre x, ΔP et ΔP_max ?", v:"x = x_max·{{ΔP|ΔP_max}}."},
 {r:"Avancement avec la masse de gaz échappé ?", v:"x = {{m₀ − m|M(gaz)}} (coefficient 1)."},
 {r:"Conductivité d'une solution ?", v:"σ est la somme des λ_i·[X_i], concentrations en mol/m³."},
 {r:"Conductance ?", v:"G = {{S|L}}·σ."},
 {r:"Valeur d'une grandeur affine de x à t½ ?", v:"{{Y₀ + Y_f|2}}, le milieu entre le début et la fin."},
 {r:"Pourquoi une trempe ?", v:"Pour arrêter pratiquement la réaction pendant le dosage."},
 {r:"Deux facteurs cinétiques ?", v:"La température et la concentration des réactifs."},
 {r:"Choc efficace ?", v:"Un choc qui transforme les réactifs en produits."},
 {r:"Quel volume pour x (pression), quel volume pour v ?", v:"V_g, le gaz, pour x ; V, la solution, pour v."},
 {r:"Réactif limitant à t½ ?", v:"S'il disparaît complètement, il reste la moitié de sa quantité initiale."}
];
ESSENTIEL['2bac/pc/suivi-temp'] = [
 "Suivre une transformation, c'est trouver x à chaque date avec une mesure : dosage, volume, pression, masse ou conductivité.",
 "v = {{1|V}}·{{dx|dt}} : pente de la tangente divisée par le volume du mélange.",
 "t½ est la date où x = {{x_f|2}}.",
 "Pression : x = {{ΔP·V_g|R·T}}, avec ΔP et non P.",
 "Conductivité ou masse : à t½, la grandeur est au milieu entre sa valeur initiale et sa valeur finale.",
 "Chauffer ou concentrer accélère la réaction ; chauffer ne change pas x_f d'une réaction totale."
];
METHODES['2bac/pc/suivi-temp'] = [
 {id:'vitesse', titre:"Calculer une vitesse volumique", quand:"On donne la courbe x(t) et une tangente.",
  etapes:["Choisir deux points éloignés sur la tangente.", "Calculer la pente {{dx|dt}}.", "Diviser par le volume V du mélange, en litres."],
  exemple:"(0 ; 2,1) et (20 min ; 8,0 mmol) : pente 0,295 mmol/min ; V = 0,200 L donne v ≈ 1,5 mmol·L⁻¹·min⁻¹.",
  piege:"Prendre deux points de la courbe ou oublier V.",
  ex:"Application 1 : Ex 2, 3, 5"},
 {id:'demi', titre:"Déterminer t½", quand:"On donne une courbe.",
  etapes:["Lire la valeur initiale et la valeur finale.", "Calculer le milieu : {{Y₀ + Y_f|2}}.", "Lire la date sur la courbe."],
  exemple:"G passe de 2,49 à 0,91 mS : G(t½) = 1,70 mS, donc t½ ≈ 7 min.",
  piege:"Prendre la moitié de la durée, ou {{G₀|2}}.",
  ex:"Application 2 : Ex 2, 3, 4"},
 {id:'gaz', titre:"Suivre avec un gaz", quand:"On mesure V(gaz) ou P.",
  etapes:["Écrire n(gaz) = coefficient × x.", "Volume : n = {{V(gaz)|V_m}}. Pression : n = {{ΔP·V_g|R·T}}.", "Convertir : Pa, m³, K."],
  exemple:"ΔP = 1,00·10⁴ Pa, V_g = 5,0·10⁻⁴ m³, T = 300 K : n ≈ 2,0 mmol.",
  piege:"Utiliser P à la place de ΔP.",
  ex:"Travail 1 : Ex 2, 3 ; Entraînement 1 : Ex 2, 6"},
 {id:'conduc', titre:"Suivre par conductimétrie", quand:"On donne les λ des ions.",
  etapes:["Faire la liste de tous les ions, même les ions spectateurs.", "Exprimer chaque concentration avec x.", "Écrire σ, puis regrouper : σ = σ₀ + k·x.", "Dériver pour trouver v."],
  exemple:"σ = 4,26 − 581·x, donc v = −{{1|581·V}}·{{dσ|dt}}.",
  piege:"Oublier l'ion spectateur, ou mettre V en litres.",
  ex:"Travail 1 : Ex 4 ; Travail 2 : Ex 3 ; Entraînement 1 : Ex 1, 4"},
 {id:'dosage', titre:"Exploiter des dosages successifs", quand:"On donne V_E à plusieurs dates.",
  etapes:["Écrire la relation à l'équivalence.", "Trouver la quantité dans le prélèvement.", "Passer au mélange entier.", "Tracer x(t)."],
  exemple:"10,0 mL prélevés dans 200 mL : on multiplie par 20.",
  piege:"Oublier de passer du prélèvement au mélange.",
  ex:"Travail 1 : Ex 1 ; Entraînement 1 : Ex 3 ; Entraînement 2 : Ex 2"},
 {id:'facteur', titre:"Associer des courbes à des expériences", quand:"On compare plusieurs mélanges.",
  etapes:["Calculer x_max de chaque mélange : c'est la limite.", "Même limite : comparer les températures et les concentrations.", "La plus rapide a le plus petit t½."],
  exemple:"Même limite 1,0 mmol : la courbe à 40 °C monte plus vite que celle à 20 °C.",
  piege:"Croire que chauffer change la limite.",
  ex:"Travail 1 : Ex 6 ; Entraînement 1 : Ex 9"}
];
AIDES['2bac/pc/suivi-temp'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relis la définition de t½.", "v diminue au cours du temps ; la température change la durée.", "demi"],
  ["Lire la courbe de l'avancement", "La limite de la courbe donne x_f.", "Divise la pente par le volume en litres.", "vitesse"],
  ["Un produit coloré : le diiode", "[I₂] = {{x|V}}.", "V est constant : v = {{d[I₂]|dt}}.", "vitesse"],
  ["Un volume de gaz", "n(H₂) = x.", "Compare 120 mL avec x_max·V_m.", "gaz"],
  ["National 2024 – normale", "x(t½) est la moitié de la limite.", "Prends deux points de la tangente (T).", "vitesse"]
 ],
 'application-2': [
  ["QCM justifié", "L'unité de v contient des litres et une durée.", "Pour B, pense au coefficient 2 et au signe moins.", "vitesse"],
  ["Un réactif qui disparaît", "n(HO⁻) = n₀ − x.", "À t½, [HO⁻] est la moitié de sa valeur initiale.", "demi"],
  ["La pression dans un ballon", "Écris PV = nRT avant et pendant la réaction.", "ΔP en pascals : 100 hPa = 10⁴ Pa.", "gaz"],
  ["La conductivité augmente", "Des ions apparaissent.", "À t½, σ = {{σ_max|2}}.", "conduc"],
  ["National 2025 – normale", "Une température plus élevée donne une courbe plus rapide.", "La limite commune se lit sur l'axe vertical.", "facteur"]
 ],
 'travail-1': [
  ["Dosages successifs du diiode", "I₂ réagit avec 2 ions S₂O₃²⁻.", "Le mélange est 20 fois plus grand que le prélèvement.", "dosage"],
  ["National 2011 – normale", "n(gaz) = n₀ + x.", "À t½, ΔP est la moitié de ΔP_max.", "gaz"],
  ["La pression totale", "Le gaz occupe le volume du ballon moins celui de la solution.", "Dérive P = P₀ + {{RT|V_g}}·x.", "gaz"],
  ["La conductance diminue", "Na⁺ ne réagit pas, mais il conduit.", "G(t½) est au milieu entre G₀ et G_f.", "conduc"],
  ["Une balance qui descend", "La masse perdue est celle de CO₂.", "Trouve d'abord le réactif limitant.", "demi"],
  ["Trois expériences, trois courbes", "Même x_max pour les trois expériences.", "Compare d'abord la température, ensuite la concentration.", "facteur"]
 ],
 'travail-2': [
  ["National 2019 – rattrapage", "n = {{m|M}} et n = C·V.", "La tangente est donnée à t = 100 s.", "vitesse"],
  ["La décomposition de l'eau oxygénée", "2 ions MnO₄⁻ réagissent avec 5 H₂O₂.", "[H₂O₂] = [H₂O₂]₀ − {{2x|V}}.", "dosage"],
  ["Des ions apparaissent", "Calcule la masse avec la masse volumique.", "V en m³ dans la formule de σ.", "conduc"],
  ["Un gaz est consommé", "Le gaz O₂ disparaît : P < P₀.", "x = {{(P₀ − P)·V_g|R·T}}.", "gaz"],
  ["La fermentation du glucose", "Le coefficient de CO₂ est 2.", "x = {{V(CO₂)|2·V_m}}.", "gaz"],
  ["Quatre courbes sur un graphe", "Les coefficients 2 donnent les plus grandes variations.", "Au croisement, écris l'égalité des deux quantités.", "demi"],
  ["Une lame qui devient plus lourde", "2 mol d'argent se déposent pour 1 mol de cuivre.", "Δm est proportionnelle à x.", "demi"]
 ],
 'entrainement-1': [
  ["National 2021 – normale", "L'ester est en excès : HO⁻ est limitant.", "Remplace x par {{x_f|2}} dans σ = 0,25 − 160x.", "conduc"],
  ["L'aluminium et le bouchon", "Le coefficient de H₂ est 3.", "Quand la masse d'aluminium augmente, l'acide peut devenir limitant.", "gaz"],
  ["La courbe des volumes à l'équivalence", "V_E est proportionnel à x.", "Passe du prélèvement de 5,0 mL au mélange de 100 mL.", "dosage"],
  ["Volume de gaz ou conductivité ?", "Cl⁻ est spectateur.", "{{dσ|dt}} = −581·{{dx|dt}}.", "conduc"],
  ["Choisir la bonne méthode", "Cherche ce qui change : gaz, ions, espèce dosable.", "Compare la masse de 1 mmol de CO₂ et de 1 mmol de H₂.", "gaz"],
  ["Une réaction entre gaz", "Compte toutes les moles de gaz : n₀ + 3x.", "À t½, x = {{n₀|4}}.", "gaz"],
  ["La courbe de la vitesse", "v = −{{d[H₂O₂]|dt}}.", "Compare v et [H₂O₂] aux mêmes dates.", "vitesse"],
  ["Un point de croisement trompeur", "Il reste des ions HO⁻ à la fin.", "Au croisement, 5 − x = x.", "demi"],
  ["Quatre mélanges à identifier", "La limite de la courbe donne x_max.", "Attention au volume 200 mL du mélange 4.", "facteur"],
  ["Trouver la concentration de l'acide", "x_max = {{V_f|V_m}}.", "n₀(H₃O⁺) = 2·x_max.", "gaz"]
 ],
 'entrainement-2': [
  ["National 2012 – rattrapage", "Prends deux points de la tangente (T).", "x(t½) est la moitié de la limite.", "vitesse"],
  ["Doser le réactif restant", "À l'équivalence, n(HO⁻) = C_A·V_E.", "Le tableau donne directement la moitié de 25,0 mL.", "dosage"],
  ["Le comprimé effervescent", "n(CO₂) = {{ΔP·V_g|R·T}}.", "n(NaHCO₃) = n(CO₂).", "gaz"],
  ["La conductance à deux températures", "La figure 1 donne G = 0,50·x.", "La courbe la plus rapide est à la température la plus élevée.", "conduc"],
  ["Peser le métal restant", "L'acide est limitant.", "m(Zn) = m₀ − M·x.", "demi"],
  ["Du volume à la concentration", "Le coefficient de H₂O₂ est 2.", "[H₂O₂] = {{n₀ − 2x|V_S}}.", "gaz"],
  ["Des ions chrome verts", "Les ions Cr₂O₇²⁻ gagnent 6 électrons.", "[Cr³⁺] = {{2x|V}}.", "vitesse"],
  ["Deux groupes, une même réaction", "Les quantités sont proportionnelles au volume.", "Divise chaque pente par le volume du groupe.", "vitesse"],
  ["Un réactif en excès", "Compare {{n(Al)|2}} et {{n(H₃O⁺)|6}}.", "À t½, n(H₃O⁺) = 12 − 6·{{x_max|2}}.", "demi"],
  ["Corriger la copie d'un élève", "Vérifie les unités et le réactif limitant.", "P n'est pas ΔP.", "demi"],
  ["Sans valeurs numériques", "Garde les lettres : C₀, V, V_m.", "x_max = {{C₀·V|2}}.", "gaz"]
 ]
};
// 2ème Bac PC – Transformations lentes et transformations rapides
FLASH['2bac/pc/lentes'] = [
 {r:"Oxydant ?", v:"Une espèce qui peut gagner des électrons."},
 {r:"Réducteur ?", v:"Une espèce qui peut perdre des électrons."},
 {r:"Ordre pour équilibrer une demi-équation en milieu acide ?", v:"L'élément commun, puis O avec H₂O, puis H avec H⁺, puis les charges avec e⁻."},
 {r:"Transformation rapide ?", v:"Elle semble terminée dès que les réactifs sont en contact."},
 {r:"Transformation lente ?", v:"On peut suivre son évolution à l'œil ou avec un appareil du laboratoire."},
 {r:"Deux exemples de transformations rapides ?", v:"Une précipitation ; la réaction entre MnO₄⁻ et Fe²⁺."},
 {r:"Facteur cinétique ?", v:"Une grandeur qui change la durée d'une transformation."},
 {r:"Les deux facteurs cinétiques à connaître ?", v:"La température et la concentration initiale des réactifs."},
 {r:"Effet de la température sur l'avancement maximal ?", v:"Aucun ici : elle change la durée."},
 {r:"Pourquoi une trempe avant un dosage ?", v:"Pour arrêter pratiquement la réaction pendant le dosage."}
];
ESSENTIEL['2bac/pc/lentes'] = [
 "L'oxydant gagne des électrons, le réducteur en perd.",
 "Rapide : terminée dès le contact. Lente : on peut la suivre.",
 "Facteurs cinétiques : la température et la concentration initiale des réactifs.",
 "Les facteurs cinétiques changent la durée ; les quantités initiales fixent l'état final.",
 "Trempe : refroidissement brusque qui arrête pratiquement la réaction."
];
METHODES['2bac/pc/lentes'] = [
 {id:'redox', titre:"Écrire une équation d'oxydoréduction", quand:"On donne deux couples.",
  etapes:["Écrire chaque demi-équation avec le réactif à gauche.", "Multiplier pour avoir le même nombre d'électrons.", "Additionner et simplifier.", "Vérifier les éléments et les charges."],
  exemple:"H₂O₂ + 2I⁻ + 2H₃O⁺ → I₂ + 4H₂O.",
  piege:"Laisser des électrons dans l'équation bilan.",
  ex:"Application : Ex 2, 4, 5 ; Travail : Ex 1, 2, 7"},
 {id:'classer', titre:"Dire si une transformation est lente ou rapide", quand:"On décrit une observation.",
  etapes:["Chercher ce qui change : couleur, précipité, gaz.", "Changement immédiat : rapide.", "Changement progressif : lente."],
  exemple:"H₂O₂ et I⁻ : la couleur fonce pendant plusieurs minutes, c'est lent.",
  piege:"Confondre « lente » et « non totale ».",
  ex:"Application : Ex 1, 3, 4, 6 ; Travail : Ex 1, 8"},
 {id:'facteur', titre:"Montrer l'effet d'un facteur cinétique", quand:"On compare plusieurs expériences.",
  etapes:["Vérifier qu'un seul facteur change.", "Comparer les durées.", "Conclure : température ou concentration initiale."],
  exemple:"130 s à 20 °C, 40 s à 40 °C, 12 s à 60 °C : la température accélère la transformation.",
  piege:"Changer deux facteurs en même temps.",
  ex:"Application : Ex 5, 6 ; Travail : Ex 3, 4, 5, 6"}
];
AIDES['2bac/pc/lentes'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Un oxydant gagne ou perd des électrons ?", "Que devient la concentration quand on ajoute de l'eau ?", "classer"],
  ["Les couples oxydant/réducteur", "L'oxydant est toujours écrit en premier.", "Fe³⁺ gagne un électron, Zn en perd deux.", "redox"],
  ["Lente ou rapide ?", "Regarde si le changement est immédiat.", "La durée ne dit rien sur l'état final.", "classer"],
  ["L'eau oxygénée et les ions iodure", "H₂O₂ gagne deux électrons, 2I⁻ en perdent deux.", "Compare n(H₂O₂) et {{n(I⁻)|2}}.", "redox"],
  ["Trois tubes, trois températures", "Plus il fait chaud, plus la durée est courte.", "Multiplie par 2 et par 5 pour avoir 10 électrons.", "facteur"],
  ["National 2018 – normale", "Compare la quantité d'ester avec 10⁻³ mol.", "Pense aux deux facteurs du cours.", "facteur"]
 ],
 'travail-1': [
  ["Corriger la copie d'un élève", "Compare les charges des deux côtés de chaque demi-équation.", "Sépare la durée (facteurs cinétiques) et l'état final (quantités initiales).", "classer"],
  ["Écrire des équations d'oxydoréduction", "Écris chaque demi-équation avec le réactif à gauche.", "Cherche le même nombre d'électrons avant d'additionner.", "redox"],
  ["Arrêter une réaction pour la mesurer", "L'eau glacée change la température et dilue le mélange.", "À l'équivalence : n(I₂) = {{C·V_E|2}}. Le mélange contient 20 prélèvements.", "facteur"],
  ["La croix qui disparaît", "Le volume total de chaque mélange est 100 mL.", "Pour 0,050 mol·L⁻¹, lis {{1|Δt}} sur la droite, puis calcule l'inverse.", "facteur"],
  ["Préparer l'expérience", "La quantité de matière se conserve lors d'une dilution.", "Le total vaut 100 mL, avec 20 mL d'acide.", "facteur"],
  ["Quatre courbes à identifier", "Compare n₀(S₂O₈²⁻) et {{n₀(I⁻)|2}}.", "Cherche d'abord la courbe qui tend vers 4 mmol.", "facteur"],
  ["Le cuivre et l'acide nitrique", "Le cuivre perd 2 électrons, NO₃⁻ en gagne 3.", "Divise chaque quantité initiale par son coefficient : 3, 2 et 8.", "redox"],
  ["L'horloge chimique", "Le diiode formé par la réaction (1) est consommé par la réaction (2).", "Deux ions thiosulfate consomment une molécule de diiode.", "classer"]
 ]
};
// 2ème Bac SM – Ondes mécaniques progressives
FLASH['2bac/sm/ondes-meca'] = [
 {r:"Définition d'une onde mécanique progressive ?", v:"La propagation d'une perturbation dans un milieu matériel élastique, sans transport de matière."},
 {r:"Onde transversale ?", v:"La perturbation est perpendiculaire à la direction de propagation."},
 {r:"Onde longitudinale ?", v:"La perturbation est parallèle à la direction de propagation."},
 {r:"Célérité sur une corde ?", v:"v = √({{F|μ}}) avec μ = {{m|L}} en kg/m."},
 {r:"De quoi la célérité ne dépend-elle pas ?", v:"De la forme et de l'amplitude, si l'amplitude reste faible."},
 {r:"Retard temporel de M sur S ?", v:"τ = {{SM|v}}."},
 {r:"Relation entre y_M et y_S ?", v:"y_M(t) = y_S(t − τ), sans amortissement."},
 {r:"Élongation du point x à la date t ?", v:"y(x, t) = y_S(t − {{x|v}})."},
 {r:"Où se trouve, à la date t, ce que S a fait à la date t' ?", v:"À l'abscisse x = v·(t − t')."},
 {r:"Longueur d'un ébranlement ?", v:"ℓ = v·θ, avec θ la durée du mouvement de S."},
 {r:"Un ébranlement passe sur une autre corde : qu'est-ce qui ne change pas ?", v:"La durée θ du mouvement. La longueur, elle, change."},
 {r:"Vitesse d'un point sur une partie rectiligne ?", v:"V = {{a|b}}·v, avec a la hauteur et b la longueur."},
 {r:"Que dit la superposition ?", v:"Les élongations s'ajoutent, puis chaque onde continue sans être modifiée."},
 {r:"Distance d'un obstacle avec un écho ?", v:"D = {{v·Δt|2}}."},
 {r:"Épaisseur d'une couche avec deux échos ?", v:"e = {{v·(t_2 − t_1)|2}}."},
 {r:"Décalage de deux ondes sur la même distance ?", v:"Δt = d·({{1|v_2}} − {{1|v_1}}), avec v_1 > v_2."},
 {r:"Onde dans une eau qui coule à la vitesse w ?", v:"v + w dans le sens du courant, v − w dans l'autre sens."},
 {r:"Différence de durée entre les deux sens ?", v:"τ = {{2·d·w|v² − w²}}, proche de {{2·d·w|v²}} si w est très petite devant v."},
 {r:"Que lit-on sur une horizontale du diagramme x(t) ?", v:"L'histoire d'un point : la date d'arrivée et la date de fin."},
 {r:"Comment éliminer un retard constant t_0 ?", v:"On fait la différence de deux mesures."}
];
ESSENTIEL['2bac/sm/ondes-meca'] = [
 "Une onde mécanique transporte de l'énergie, sans transport de matière, dans un milieu matériel élastique.",
 "v = {{d|Δt}} dépend du milieu ; pour une corde, v = √({{F|μ}}).",
 "τ = {{SM|v}} et y_M(t) = y_S(t − τ).",
 "Aspect du milieu : y(x, t) = y_S(t − {{x|v}}) ; longueur de l'ébranlement : ℓ = v·θ.",
 "Écho : D = {{v·Δt|2}} ; deux célérités : Δt = d·({{1|v_2}} − {{1|v_1}}).",
 "La célérité de l'onde et la vitesse d'un point sont différentes : V = {{a|b}}·v."
];
METHODES['2bac/sm/ondes-meca'] = [
 {id:'retard', titre:"Travailler avec des dates et des retards", quand:"Plusieurs points, une date de départ inconnue, deux signaux.",
  etapes:["Écrire la date d'arrivée en chaque point : t = t_0 + {{distance|v}}.", "Faire la différence de deux dates : t_0 s'élimine.", "Isoler v ou la distance.", "Revenir à une date pour trouver t_0."],
  exemple:"AB = 1,5 m, dates 0,15 s et 0,40 s : v = {{1,5|0,25}} = 6,0 m/s.",
  piege:"Prendre la date d'arrivée pour la durée du trajet.",
  ex:"Application 1 : Ex 2 · Travail 1 : Ex 3 · Travail 2 : Ex 2 · Entraînement 1 : Ex 7 · Entraînement 2 : Ex 2, 5, 6, 9, 10"},
 {id:'photo', titre:"Passer de y_S(t) à l'aspect de la corde", quand:"On donne une courbe et on demande l'autre.",
  etapes:["Front : x_f = v·t.", "Chaque point important de y_S, fait à la date t', est à x = v·(t − t').", "Placer les points, les relier ; repos après le front.", "Vérifier : longueur = v·θ."],
  exemple:"v = 5,0 m/s, t = 0,60 s, maximum à t' = 0,1 s : front à 3,0 m et maximum à 2,5 m.",
  piege:"Recopier y_S(t) sans inverser la forme.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 2 · Travail 1 : Ex 6 · Travail 2 : Ex 2, 5 · Entraînement 1 : Ex 8, 10 · Entraînement 2 : Ex 8, 10"},
 {id:'echo', titre:"Exploiter un écho", quand:"Sonde, sonar, plaque, mur, couche rocheuse.",
  etapes:["Faire le schéma du trajet complet.", "Écrire la durée dans chaque milieu, aller et retour.", "Entre deux échos, garder seulement la couche qui les sépare.", "Isoler la grandeur cherchée, puis calculer."],
  exemple:"Échos à 20 µs et 28 µs, v = 2500 m/s : e = {{2500 × 8,0×10⁻⁶|2}} = 1,0 cm.",
  piege:"Oublier le facteur 2.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 3, 4 · Travail 2 : Ex 1, 3, 4, 6 · Entraînement 1 : Ex 1, 3, 5, 11 · Entraînement 2 : Ex 3"},
 {id:'deux', titre:"Comparer deux célérités sur la même distance", quand:"Air et liquide, ondes P et S.",
  etapes:["Écrire t_1 = {{d|v_1}} et t_2 = {{d|v_2}}.", "Décalage : Δt = d·({{1|v_2}} − {{1|v_1}}).", "Si on donne une droite, sa pente est {{1|v_2}} − {{1|v_1}}.", "Isoler l'inverse de la célérité inconnue."],
  exemple:"Pente 2,0×10⁻³ s/m et v = 340 m/s dans l'air : v_h ≈ 1,06×10³ m/s.",
  piege:"Soustraire les célérités au lieu des durées.",
  ex:"Travail 1 : Ex 2, 5 · Entraînement 1 : Ex 4"},
 {id:'mouvement', titre:"Onde dans un milieu en mouvement", quand:"Eau qui coule, vent, train.",
  etapes:["Sens du mouvement : v + w ; sens contraire : v − w.", "Écrire les deux durées.", "Faire la différence et réduire au même dénominateur.", "Simplifier si w est très petite devant v."],
  exemple:"τ = 2,0 µs, d = 1,0 m, v = 1500 m/s : w = {{τ·v²|2d}} = 2,25 m/s.",
  piege:"Croire que l'aller et le retour se compensent.",
  ex:"Travail 1 : Ex 3, 4 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 1"},
 {id:'droite', titre:"Linéariser et vérifier une relation", quand:"On donne une relation ou une droite.",
  etapes:["Vérifier les dimensions : [v] = L·T⁻¹.", "Élever au carré ou prendre l'inverse pour obtenir y = k·x + b.", "Calculer la pente avec son unité, puis l'ordonnée à l'origine.", "Identifier chaque terme avec la théorie."],
  exemple:"{{1|τ²}} = {{g|μ·ℓ²}} × M : pente 500 et ℓ = 2,0 m donnent μ = 5,0 g/m.",
  piege:"Oublier les puissances de 10 écrites sur les axes.",
  ex:"Application 1 : Ex 4 · Travail 1 : Ex 1 · Travail 2 : Ex 4, 7 · Entraînement 1 : Ex 2, 9, 11 · Entraînement 2 : Ex 4, 7"}
];
AIDES['2bac/sm/ondes-meca'] = {
 'application-1': [
  ["Vrai ou faux justifié", "La durée du geste est la même partout.", "Longueur de l'ébranlement : v·θ.", "photo"],
  ["Une date de départ inconnue", "Le plus proche de S bouge le premier.", "t_0 = t_A − {{SA|v}}.", "retard"],
  ["National 2018 – rattrapage", "Entre les deux échos, l'onde traverse seulement le fœtus.", "2·ℓ_2 = v_c·(t_2 − t_1).", "echo"],
  ["Changer de fil", "Masse = ρ × volume.", "v est proportionnelle à {{1|D}} et à √F.", "droite"],
  ["Qui monte ? Qui descend ?", "Regarde la corde juste à gauche de chaque point.", "θ = {{longueur|v}}.", "photo"]
 ],
 'application-2': [
  ["QCM justifié", "1 Pa = 1 N/m².", "μ = {{m|L}} : que deviennent m et L ?", "droite"],
  ["De la photo au film", "Le front est ce que S a fait en premier.", "t' = t_1 − {{x|v}}.", "photo"],
  ["National 2026 – normale", "Procède par élimination pour la question 1.", "Dans l'huile : 2h = v_h·(t_2 − t_1).", "echo"],
  ["Entre deux immeubles", "2a = v·t_1 et 2b = v·t_2.", "Suis un son qui touche les deux murs.", "echo"]
 ],
 'travail-1': [
  ["Peser une corde avec un chronomètre", "{{1|τ²}} = {{v²|ℓ²}}.", "La pente est {{g|μ·ℓ²}}.", "droite"],
  ["National 2021 – normale", "L'onde dans l'air arrive la dernière.", "{{1|V_h}} = {{1|V_a}} − pente.", "deux"],
  ["Mesurer la vitesse d'un train avec deux signaux", "Le train s'approche : quelle ligne descend ?", "À la rencontre : v·(t − t_e) = x_0 − u·t.", "mouvement"],
  ["National 2012 – rattrapage", "Dans le 2ème cas, l'eau ralentit l'onde.", "Néglige v_e² devant v_0².", "mouvement"],
  ["Deux droites pour un séisme", "La pente est {{1|v}}.", "À d = 0, les deux ondes partent ensemble.", "deux"],
  ["Écrire une onde avec des formules", "Sur la descente, y_S = 0 à 0,3 s.", "Remplace t par t − 0,4, puis par t − {{x|v}}.", "photo"]
 ],
 'travail-2': [
  ["National 2014 – rattrapage", "Compte les divisions : 20 µs chacune.", "t_B − t_A = {{2e|v'}}.", "echo"],
  ["Un seul point raconte tout", "S_1 va vers le haut.", "S_1P + S_2P = L.", "photo"],
  ["Le son direct et le son réfléchi", "Pythagore dans le triangle de côtés h et {{d|2}}.", "ℓ² − d² = (ℓ − d)(ℓ + d).", "echo"],
  ["Une droite qui ne passe pas par l'origine", "Pour h = 0, il reste le plastique.", "Pente = {{2|v}}.", "echo"],
  ["Célérité de l'onde ou vitesse d'un point ?", "Cherche quand chaque partie passe devant M.", "Durée du passage : {{b|v}}.", "photo"],
  ["Reculer la plaque", "Le trajet augmente de 2 × 17 cm.", "Lis le décalage entre les deux échos.", "echo"],
  ["Trois démonstrations courtes", "Célérité moyenne = distance totale ÷ durée totale.", "√1,21 = 1,1.", "droite"]
 ],
 'entrainement-1': [
  ["National 2009 – normale", "Entre P_1 et P_2, l'onde traverse le métal.", "2D = v_a·(t_3 − t_2).", "echo"],
  ["Le ressort étonnant", "[k] = M·T⁻².", "τ = {{L|v}} : L s'élimine.", "droite"],
  ["Le sonar d'un navire en mouvement", "Le trajet est un triangle isocèle.", "AI² = H² + ({{AB|2}})².", "echo"],
  ["National 2016 – rattrapage", "L'onde dans l'eau de mer arrive la première.", "{{1|V_e}} = {{1|V_a}} − pente.", "deux"],
  ["Surveiller le niveau d'un réservoir", "2(H − h) = v·Δt.", "Fais la différence entre 9 h et 8 h.", "echo"],
  ["Le son et le vent", "Ajoute puis soustrais les deux inverses.", "Compare T avec {{2d|v}}.", "mouvement"],
  ["Éliminer un retard parasite", "Δt = {{d|v}} + t_0.", "Fais la différence des deux mesures.", "retard"],
  ["L'écho d'une corde fixée à un mur", "Le 2ème signal a parcouru L + (L − SM).", "Après le mur, l'ébranlement revient, vers le bas.", "photo"],
  ["La célérité du son dans un gaz", "Élève la relation au carré.", "Pente = γ·R·T.", "droite"],
  ["Une même source, deux cordes", "θ = {{longueur|v}}.", "μ = {{F|v²}} avec la même force.", "photo"],
  ["Trouver une couche rocheuse", "v·t = 2·OI.", "Attention : km² et 10⁻² s² sur les axes.", "echo"]
 ],
 'entrainement-2': [
  ["National 2025 – normale", "v = v_0 + v_e dans le 2ème cas.", "τ·v_0 est très petit devant L.", "mouvement"],
  ["Où se trouve la source ?", "B et C sont du même côté de S.", "t_A − t_B = {{2x − AB|v}}.", "retard"],
  ["Mesurer sans connaître la célérité", "La célérité est la même dans la cale et la pièce.", "{{e|e_0}} = {{Δt|Δt_0}}.", "echo"],
  ["Associer chaque droite à sa corde", "Pente = √({{μ|F}}).", "Une corde lente donne une pente plus grande.", "droite"],
  ["Le son d'un grand concert", "Différence de trajet : 85 m.", "Le son de H_2 part avec le retard τ_0.", "retard"],
  ["D'où vient le bruit ?", "H et D reçoivent le son en même temps.", "sin α = {{v·Δt|d}}.", "retard"],
  ["Un thermomètre à ultrasons", "{{L|τ}} = 331 + 0,6·θ.", "Refais le calcul avec τ ± 0,05 ms.", "droite"],
  ["Garder un point immobile", "Il faut y_1 + y_2 = 0 au point choisi.", "Compare les deux retards en P : 0,40 s et 0,80 s.", "photo"],
  ["Un feu d'artifice", "La lumière arrive presque tout de suite.", "h = r_A·sin 30°.", "retard"],
  ["Problème de synthèse : une corde filmée", "Entre les deux photos, le front avance de 2,0 m.", "Retard de M sur S : {{x_M|v}}.", "photo"],
  ["Trouver l'erreur dans un raisonnement", "μ = {{m|L}}.", "Compare toujours le front avec le front.", "retard"]
 ]
};
SIMS['2bac/sm/ondes-meca'] = 'onde';
// 2ème Bac SM – Ondes mécaniques progressives périodiques
FLASH['2bac/sm/ondes-perio'] = [
 {r:"Définition de la longueur d'onde ?", v:"La distance parcourue par l'onde pendant une période T."},
 {r:"Relation entre λ, v et N ?", v:"λ = v·T = {{v|N}}."},
 {r:"Qu'est-ce qui impose N ? et v ?", v:"La source impose N ; le milieu impose v."},
 {r:"Pourquoi tous les points ont-ils la période T ?", v:"Parce que y_M(t + T) = y_S(t − τ + T) = y_S(t − τ) = y_M(t)."},
 {r:"Relation entre distance et retard ?", v:"{{d|λ}} = {{τ|T}}."},
 {r:"Condition pour vibrer en phase ?", v:"d = k·λ, ou τ = k·T."},
 {r:"Condition pour vibrer en opposition de phase ?", v:"d = (2k+1)·{{λ|2}}, ou τ = (2k+1)·{{T|2}}."},
 {r:"Que veut dire « en opposition » pour les élongations ?", v:"y_P(t) = −y_M(t) à chaque instant."},
 {r:"Retard réel et retard lu sur l'écran ?", v:"τ = τ_lu + k·T, avec k entier naturel."},
 {r:"Comment trouver l'entier k ?", v:"On teste k = 0, 1, 2… avec l'encadrement donné, ou on écrit deux relations."},
 {r:"Deux points de part et d'autre de la source ?", v:"On compare leurs distances à S : |SP − SM|."},
 {r:"Avance de l'onde entre deux éclairs ?", v:"{{v|N_e}} = λ·{{N|N_e}}."},
 {r:"Condition d'immobilité apparente ?", v:"N = k·N_e, avec k entier non nul."},
 {r:"Vitesse apparente au ralenti ?", v:"V' = λ·(N − N_e), si N_e est voisine de N."},
 {r:"Condition d'une diffraction nette ?", v:"La largeur a est inférieure ou voisine de λ."},
 {r:"Que change la diffraction ?", v:"La forme et la direction. N, v et λ ne changent pas dans le même milieu."},
 {r:"Angle de la première annulation ?", v:"θ = {{λ|a}}, en radians, si l'angle est petit."},
 {r:"Milieu dispersif ?", v:"La célérité de l'onde dépend de sa fréquence."},
 {r:"Comment lire v sur la courbe λ = f(T) ?", v:"C'est la pente de la droite qui joint l'origine au point."},
 {r:"Pourquoi compter dix longueurs d'onde ?", v:"Pour diviser par dix l'erreur sur λ."}
];
ESSENTIEL['2bac/sm/ondes-perio'] = [
 "λ = v·T = {{v|N}} : la source impose N, le milieu impose v.",
 "{{d|λ}} = {{τ|T}} : entier, en phase ; entier et demi, en opposition de phase.",
 "Signaux périodiques : le retard réel est τ = τ_lu + k·T.",
 "Stroboscope : immobilité si N = k·N_e ; mouvement ralenti V' = λ·(N − N_e).",
 "Diffraction nette si a est inférieure ou voisine de λ ; N, v et λ ne changent pas ; θ = {{λ|a}}.",
 "Milieu dispersif : v dépend de N. Sur λ = f(T), v est la pente de la droite issue de l'origine."
];
METHODES['2bac/sm/ondes-perio'] = [
 {id:'lire', titre:"Lire T et λ, puis calculer", quand:"Une courbe, une photo de la corde ou un oscillogramme.",
  etapes:["Regarder l'axe : temps → T ; distance → λ.", "Compter les intervalles, pas les crêtes.", "Utiliser v = {{λ|T}} = λ·N et x_f = v·t.", "Si le milieu change : garder N, recalculer v et λ."],
  exemple:"T = 20 ms et λ = 0,30 m : v = 15 m/s. À 50 ms, le front est à 0,75 m.",
  piege:"Lire une période sur une photo.",
  ex:"Application 1 : Ex 2, 3 · Application 2 : Ex 4 · Travail 1 : Ex 2, 5 · Travail 2 : Ex 2, 5 · Entraînement 1 : Ex 1, 5 · Entraînement 2 : Ex 4, 7"},
 {id:'phase', titre:"Comparer les mouvements de deux points", quand:"On demande : en phase, en opposition, ou l'état d'un point.",
  etapes:["Calculer {{d|λ}} ou {{τ|T}}.", "Entier : en phase. Entier et demi : en opposition.", "Sinon, garder la partie décimale : c'est la fraction de période de retard.", "Si S est entre les points, comparer les distances à S."],
  exemple:"{{d|λ}} = 1,25 et M au maximum : P est à zéro, en montant.",
  piege:"Utiliser une distance que l'onde n'a pas parcourue.",
  ex:"Application 1 : Ex 1, 4 · Travail 2 : Ex 1 · Entraînement 1 : Ex 2, 9, 11 · Entraînement 2 : Ex 1, 5, 6, 9, 10, 11"},
 {id:'entier', titre:"Trouver un nombre entier inconnu", quand:"Plusieurs périodes ou longueurs d'onde sont cachées.",
  etapes:["Écrire d = k·λ ou τ = τ_lu + k·T.", "Avec un encadrement : tester k = 0, 1, 2…", "Avec deux réglages successifs : k devient k + 1.", "Écrire les deux relations, trouver k, puis la grandeur."],
  exemple:"T = 1,0 ms, décalage 0,25 ms, d = 1,105 m : k = 3 donne 340 m/s.",
  piege:"Prendre le décalage lu pour le retard réel.",
  ex:"Application 2 : Ex 2 · Travail 1 : Ex 3 · Travail 2 : Ex 6 · Entraînement 1 : Ex 7, 10"},
 {id:'strobo', titre:"Exploiter un stroboscope ou un film", quand:"L'onde paraît immobile, avance ou recule.",
  etapes:["Avance entre deux éclairs : λ·{{N|N_e}}.", "Entier : immobilité, N = k·N_e.", "Enlever le nombre entier de λ : il reste l'avance visible.", "Diviser par {{1|N_e}} pour la vitesse apparente."],
  exemple:"λ = 1,2 cm, N = 25 Hz, N_e = 27 Hz : V' = −2,4 cm/s.",
  piege:"Oublier que l'œil ne voit pas une avance de λ.",
  ex:"Travail 1 : Ex 4 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 8"},
 {id:'diffraction', titre:"Exploiter une diffraction", quand:"Une ouverture, un obstacle ou un angle θ.",
  etapes:["Calculer λ = {{v|N}} et comparer à a.", "Écrire que N, v et λ ne changent pas.", "Si l'angle est petit : θ = {{λ|a}} en radians.", "Longueur sur un arc : s = r·θ."],
  exemple:"λ = 0,85 cm, a = 2,6 cm, r = 40 cm : s ≈ 13 cm.",
  piege:"Laisser θ en degrés dans la relation.",
  ex:"Application 1 : Ex 5 · Application 2 : Ex 3 · Travail 1 : Ex 6 · Travail 2 : Ex 3, 7 · Entraînement 1 : Ex 3"},
 {id:'dispersion', titre:"Étudier un milieu et linéariser", quand:"Une relation v(λ), un tableau ou une courbe.",
  etapes:["Remplacer λ par v·T pour exprimer v avec T ou N seulement.", "v dépend de N : milieu dispersif.", "Sur λ = f(T) : v est la pente depuis l'origine.", "Choisir les axes qui donnent une droite et identifier la pente."],
  exemple:"v² = {{g·λ|2π}} donne v = {{g·T|2π}} : dispersif.",
  piege:"Conclure avec λ au lieu de v.",
  ex:"Application 2 : Ex 1 · Travail 1 : Ex 1 · Travail 2 : Ex 4 · Entraînement 1 : Ex 4, 6 · Entraînement 2 : Ex 2, 3"}
];
AIDES['2bac/sm/ondes-perio'] = {
 'application-1': [
  ["Vrai ou faux justifié", "En phase : distance k·λ.", "Pour chaque phrase, demande-toi si N, v ou λ change.", "phase"],
  ["Une photo, une fréquence", "Mesure la distance entre deux maximums voisins.", "t_1 = {{x_f|v}}. Regarde la forme juste derrière le front.", "lire"],
  ["National 2012 – rattrapage", "λ = {{v_0|N}}.", "La fréquence reste la même dans l'air.", "lire"],
  ["De la distance au retard", "Divise d = v·τ par λ = v·T.", "3,75·T de retard : même état qu'à 0,25·T plus tard.", "phase"],
  ["Un seul schéma est correct", "Compare λ avant et après l'ouverture.", "v = λ·N pour les deux fréquences.", "diffraction"]
 ],
 'application-2': [
  ["QCM justifié", "v est proportionnelle à √F.", "Pour la dispersion, compare v = λ·N.", "dispersion"],
  ["Un retard caché", "Un retard τ et un retard τ + T donnent la même image.", "Teste k avec l'encadrement de v.", "entier"],
  ["National 2020 – rattrapage", "Le son a besoin d'un milieu matériel.", "La diffraction ne change pas la fréquence.", "diffraction"],
  ["La source s'arrête", "La fin de l'onde est partie à 30 ms.", "Longueur = nombre de périodes × λ.", "lire"]
 ],
 'travail-1': [
  ["La houle vue du ciel", "La pente est {{g|2π}}.", "Pour la tempête : Δt = {{d|v_2}} − {{d|v_1}}.", "dispersion"],
  ["National 2016 – rattrapage", "Lis T sur la figure 2.", "Quatrième fois en phase : d = 4·λ.", "lire"],
  ["Deux tensions, une même phase", "AB est fixe et λ diminue.", "{{k+1|k}} = √({{F_1|F_2}}).", "entier"],
  ["Une droite qui change de signe", "Enlève λ à l'avance entre deux éclairs.", "La pente est −λ ; V' = 0 pour N_e = N.", "strobo"],
  ["National 2022 – rattrapage", "M commence à bouger à l'instant τ.", "S a une avance τ sur M.", "lire"],
  ["Régler une fente", "La pente de θ en fonction de {{1|a}} est λ.", "Sur l'arc : s = r·θ.", "diffraction"]
 ],
 'travail-2': [
  ["National 2009 – normale", "En phase pour la première fois : d = λ.", "Dans l'air, cherche le multiple de λ_a juste au-dessus de 3 cm.", "phase"],
  ["Une onde sur deux cordes", "La durée du passage est la même sur les deux cordes.", "Place le début et la fin de l'onde à 0,20 s.", "lire"],
  ["National 2018 – rattrapage", "d = 12·λ.", "θ = {{λ|a}} puis s = r·θ.", "diffraction"],
  ["Trois milieux, trois courbes", "{{λ|T}} est la célérité.", "Trace la droite qui joint l'origine au point.", "dispersion"],
  ["Un bateau rencontre la houle", "Vitesse de rapprochement : v + u.", "Soustrais {{λ|T_2}} de {{λ|T_1}}.", "lire"],
  ["De l'opposition à la phase", "{{d|λ}} augmente de {{1|2}}.", "Égale les deux expressions de d.", "entier"],
  ["Voir un petit poisson", "λ doit être au plus égale à la taille du poisson.", "240 m = 6 × 40 m.", "diffraction"]
 ],
 'entrainement-1': [
  ["National 2019 – rattrapage", "Aspect de la corde : l'axe est une distance.", "λ' = √2·λ.", "lire"],
  ["Une source au milieu de la corde", "L'onde part de S dans les deux sens.", "Compare SE et SF.", "phase"],
  ["National 2023 – normale", "Une division vaut 1,25 s.", "V² = g·H dans chaque milieu.", "diffraction"],
  ["Trois tensions, trois droites", "La pente est v.", "F = μ·v².", "dispersion"],
  ["De la corde à l'oreille", "La fréquence est commune.", "√1,21 = 1,1.", "lire"],
  ["Le chant d'un lac gelé", "Remplace v par √(b·N) dans λ = {{v|N}}.", "Les ondes rapides arrivent d'abord.", "dispersion"],
  ["Mesurer avec deux longueurs d'onde", "d = (k + 0,40)·λ_1.", "Écris les deux listes et cherche la valeur commune.", "entier"],
  ["Deux réglages du stroboscope", "N = 40·k = 30·(k + 1).", "Pour 2N : avance de {{λ|2}}.", "strobo"],
  ["Compter les vagues dans un chenal", "La période est la même dans les trois zones.", "Durée dans une zone : n_i·T.", "phase"],
  ["Dans quel sens l'onde se propage-t-elle ?", "Dans chaque sens, le retard contient k·T.", "Garde la célérité entre 12 et 20 m/s.", "entier"],
  ["Démontrer la double périodicité", "Remplace t par t + T.", "{{v·T|v}} = T.", "phase"]
 ],
 'entrainement-2': [
  ["National 2022 – normale", "Deux vagues successives : d = λ.", "τ = {{MN|v}} = {{T|2}}.", "phase"],
  ["National 2024 – rattrapage", "Corrige l'agrandissement : × {{ℓ|L}}.", "Avec l'encadrement de V_2, trouve 2k + 1.", "dispersion"],
  ["La plus petite célérité des rides", "[σ] = M·T⁻².", "Trace la droite horizontale v = 0,30 m/s.", "dispersion"],
  ["Une source qui change de rythme", "La partie proche du front est partie la première.", "Date du changement : t_1 − {{0,20|v}}.", "lire"],
  ["Un débitmètre qui compare deux signaux", "Célérités : v + w et v − w.", "De nouveau en phase pour τ = T.", "phase"],
  ["La houle arrive de travers", "Projette AB sur la direction de propagation.", "En T, le point de rencontre avance de {{λ|cos α}}.", "phase"],
  ["La règle mal placée", "d = n·λ + d_0.", "Utilise la pente, pas un seul point.", "lire"],
  ["Filmer une corde", "Entre deux images : {{1|50}} s.", "{{N|50}} vaut 2 + 0,20 ou 2 − 0,20.", "strobo"],
  ["Un vibreur pour deux cordes", "A_2 est en retard de τ_2 − τ_1 sur A_1.", "N·(τ_2 − τ_1) entier : en phase.", "phase"],
  ["Problème de synthèse : deux capteurs sur une corde", "Lis le début de chaque mouvement.", "{{AB|λ}} = 1,25, puis 1 pour F'.", "phase"],
  ["Trouver l'erreur dans un raisonnement", "Quatre crêtes : trois intervalles.", "2,5·T n'est pas un nombre entier de périodes.", "phase"]
 ]
};
SIMS['2bac/sm/ondes-perio'] = 'per';
// 2ème Bac SM – Propagation d'une onde lumineuse
FLASH['2bac/sm/onde-lum'] = [
 {r:"Que montre la diffraction de la lumière ?", v:"Son aspect ondulatoire."},
 {r:"Définition de l'écart angulaire θ ?", v:"L'angle entre le milieu de la tache centrale et la première extinction, vu depuis la fente."},
 {r:"Relation entre θ, λ et a ?", v:"θ = {{λ|a}}, avec θ en radians."},
 {r:"Largeur de la tache centrale ?", v:"L = {{2·λ·D|a}}."},
 {r:"Comment démontrer L = {{2·λ·D|a}} ?", v:"tan θ = {{L|2D}} ≈ θ et θ = {{λ|a}}."},
 {r:"Que devient L dans un liquide d'indice n ?", v:"Elle est divisée par n."},
 {r:"Pente de L en fonction de {{1|a}} ?", v:"2·λ·D."},
 {r:"Pente de {{1|L}} en fonction de a ?", v:"{{1|2·λ·D}}."},
 {r:"Pourquoi le centre est-il blanc en lumière blanche ?", v:"Toutes les radiations s'y superposent."},
 {r:"Quelle radiation est à sa première extinction à la distance x du centre ?", v:"λ = {{a·x|D}}."},
 {r:"Définition de l'indice de réfraction ?", v:"n = {{c|v}}, sans unité, avec n ≥ 1."},
 {r:"Longueur d'onde dans un milieu d'indice n ?", v:"λ = {{λ₀|n}}."},
 {r:"De quoi dépend la couleur ?", v:"De la fréquence, donc de λ₀ dans le vide."},
 {r:"Retard dû à une épaisseur e ?", v:"Δt = {{(n − 1)·e|c}}."},
 {r:"Condition pour sortir en phase, verre contre air ?", v:"{{(n − 1)·e|λ₀}} est un nombre entier."},
 {r:"Loi de la réfraction ?", v:"n₁·sin i₁ = n₂·sin i₂, angles mesurés à partir de la normale."},
 {r:"Milieu dispersif ?", v:"La célérité de la lumière y dépend de la fréquence."},
 {r:"Quelle couleur est la plus déviée par un prisme ?", v:"Le violet, car son indice est le plus grand."},
 {r:"Comment trouver B dans n = A + {{B|λ₀²}} ?", v:"On soustrait les relations de deux radiations, puis on isole B."},
 {r:"Énergie d'un photon ?", v:"E = {{h·c|λ₀}} ; on divise par 1,6×10⁻¹⁹ pour l'avoir en eV."}
];
ESSENTIEL['2bac/sm/onde-lum'] = [
 "θ = {{λ|a}} et L = {{2·λ·D|a}} : θ ne dépend pas de D.",
 "Dans un liquide d'indice n, λ, θ et L sont divisées par n ; la couleur ne change pas.",
 "Une droite donne λ par sa pente ; si elle est décalée, l'ordonnée à l'origine donne la grandeur oubliée.",
 "n = {{c|v}} et λ = {{λ₀|n}} ; retard d'une épaisseur e : Δt = {{(n − 1)·e|c}}.",
 "Lumière blanche sur une fente : centre blanc, bords irisés ; première extinction : λ = {{a·x|D}}.",
 "Milieu dispersif : n dépend de la fréquence ; le violet est le plus lent et le plus dévié."
];
METHODES['2bac/sm/onde-lum'] = [
 {id:'diffraction', titre:"Utiliser θ et L", quand:"Une fente, un fil, une tache centrale à mesurer.",
  etapes:["Lire la largeur entière L, entre les deux extinctions.", "Écrire {{L|2D}} = {{λ|a}}.", "Isoler la grandeur demandée, puis tout convertir en mètres.", "Avec deux expériences : faire le rapport des deux relations."],
  exemple:"λ = 600 nm, D = 2,0 m, L = 16 mm : a = {{2·λ·D|L}} = 150 µm.",
  piege:"Oublier le facteur 2 : θ = {{L|2D}}, pas {{L|D}}.",
  ex:"Application 1 : Ex 2, 4 · Application 2 : Ex 2, 3 · Travail 1 : Ex 4 · Travail 2 : Ex 3 · Entraînement 1 : Ex 5, 6, 7 · Entraînement 2 : Ex 1, 11"},
 {id:'droite', titre:"Exploiter une droite", quand:"Un graphe de L, {{1|L}} ou θ, avec {{1|a}}, a, D, N ou t.",
  etapes:["Écrire la relation avec les grandeurs des axes.", "Calculer la pente avec deux points éloignés, en unités SI.", "Égaler la pente à son expression littérale.", "Si la droite est décalée, exploiter l'ordonnée à l'origine."],
  exemple:"{{1|L}} = f(a), pente 4,0×10⁵ m⁻², D = 2,00 m : λ = {{1|2·p·D}} = 625 nm.",
  piege:"Oublier la puissance de 10 écrite sur l'axe.",
  ex:"Travail 1 : Ex 1, 2, 5 · Travail 2 : Ex 4 · Entraînement 1 : Ex 2, 4 · Entraînement 2 : Ex 4, 8"},
 {id:'indice', titre:"Passer d'un milieu à un autre", quand:"Un indice, un liquide, un verre, une couleur.",
  etapes:["Écrire que ν ne change pas.", "Utiliser v = {{c|n}} et λ = {{λ₀|n}}.", "Pour la couleur, revenir à λ₀ dans le vide.", "Pour la réfraction : sin i₁ = n·sin i₂ depuis l'air."],
  exemple:"λ = 450 nm dans n = 1,5 : λ₀ = 675 nm, la radiation est rouge.",
  piege:"Écrire v = n·c : on trouverait une célérité plus grande que c.",
  ex:"Application 1 : Ex 1, 3 · Application 2 : Ex 1 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 6"},
 {id:'retard', titre:"Calculer une durée ou un retard", quand:"Une impulsion, un écho, une fibre, une lame.",
  etapes:["Durée dans un milieu : {{n·e|c}}.", "Écho : compter l'aller et le retour.", "Écrire la différence des deux durées : ce qui est commun disparaît.", "Pour la phase : calculer {{(n − 1)·e|λ₀}}."],
  exemple:"Δt = 134 ns dans l'eau (n = 1,34) : h = {{c·Δt|2·n}} = 15 m.",
  piege:"Oublier l'indice : la profondeur trouvée est trop grande.",
  ex:"Travail 2 : Ex 5, 6 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 5"},
 {id:'blanche', titre:"Lumière blanche ou plusieurs radiations", quand:"Une fente éclairée par plusieurs couleurs à la fois.",
  etapes:["Traiter chaque radiation séparément.", "Au centre : toutes les radiations se superposent.", "Première extinction : x = {{λ·D|a}}.", "Comparer les λ trouvées au domaine 400 à 800 nm."],
  exemple:"a = 50 µm, D = 1,5 m, x = 1,5 cm : λ = {{a·x|D}} = 500 nm est éteinte.",
  piege:"Croire que toutes les couleurs s'éteignent au même endroit.",
  ex:"Travail 1 : Ex 6 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 2, 7"},
 {id:'dispersion', titre:"Étudier la dispersion", quand:"Un prisme, un tableau d'indices, une loi n = A + {{B|λ₀²}}.",
  etapes:["Comparer les indices, donc les célérités, pas les λ.", "Calculer l'angle r de chaque couleur.", "Pour B : soustraire les relations de deux radiations.", "Conclure : le violet est le plus dévié et le plus lent."],
  exemple:"n = 1,700 à 400 nm et 1,625 à 800 nm : B ≈ 0,016 µm² et A ≈ 1,600.",
  piege:"Confondre dispersion (indice) et diffraction (fente).",
  ex:"Application 2 : Ex 4 · Travail 1 : Ex 3 · Travail 2 : Ex 1, 2 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 3, 9, 10"}
];
AIDES['2bac/sm/onde-lum'] = {
 'application-1': [
  ["Vrai ou faux justifié", "λ = {{λ₀|n}} dans un milieu.", "La couleur se lit avec λ₀, dans le vide.", "indice"],
  ["Deux figures, une seule fente", "L va d'une extinction à l'autre.", "Avec la même fente : {{L_A|L_B}} = {{λ_A|λ_B}}.", "diffraction"],
  ["D'un milieu à un autre", "ν est la même dans les deux milieux.", "λ₀ = n₁·λ₁.", "indice"],
  ["National 2010 – rattrapage", "λ = {{c|ν}}.", "Dans le verre, λ est divisée par n.", "diffraction"]
 ],
 'application-2': [
  ["QCM justifié", "Écris la relation avant de choisir.", "L = {{2·λ·D|a}} : regarde ce qui est multiplié.", "indice"],
  ["Associer chaque obstacle à sa figure", "La figure est perpendiculaire à la fente.", "Un fil et une fente de même direction donnent la même figure.", "diffraction"],
  ["Une mesure fausse", "Calcule d·L pour chaque fil.", "d·L = 2·λ·D.", "diffraction"],
  ["National 2015 – rattrapage", "λ₀ est la longueur d'onde dans l'air.", "v = {{c|n}} et λ = {{λ₀|n}}.", "dispersion"]
 ],
 'travail-1': [
  ["Un graphe, deux lasers", "La pente est 2·λ·D.", "Attention : cm sur un axe et 10⁴ m⁻¹ sur l'autre.", "droite"],
  ["National 2008 – rattrapage", "La pente de θ = f({{1|d}}) est λ.", "Au centre, toutes les couleurs se superposent.", "droite"],
  ["La lumière blanche traverse une vitre", "L'angle sur la seconde face est r.", "Dans la lame, un rayon s'écarte de e·tan r.", "dispersion"],
  ["National 2017 – normale", "{{ℓ|2D}} = {{λ|a}}.", "Cherche deux niveaux séparés de 1,96 eV.", "diffraction"],
  ["L'inverse de la largeur", "{{1|L}} = {{a|2·λ·D}}.", "Dans le liquide, λ est divisée par n.", "droite"],
  ["Deux radiations mélangées", "Calcule L pour chaque radiation.", "Première extinction : x = {{L|2}}.", "blanche"]
 ],
 'travail-2': [
  ["National 2011 – rattrapage", "La fente est horizontale.", "r₂ = r₁ − α.", "dispersion"],
  ["Dispersif ou pas ?", "n = {{λ₀|λ}}.", "Compare les indices, pas les longueurs d'onde.", "dispersion"],
  ["Étirer un fil", "Le volume {{π·d²|4}}·ℓ est constant.", "L² est proportionnelle à ℓ.", "diffraction"],
  ["National 2021 – rattrapage", "La pente de θ = f({{1|a}}) est λ.", "θ = {{L₁|2D}}.", "droite"],
  ["Mesurer la profondeur de la mer", "Le trajet dans l'air est commun aux deux échos.", "Δt = {{2·n·h|c}}.", "retard"],
  ["Compter les longueurs d'onde", "Dans le verre : {{n·e|λ₀}}.", "Fais la différence des deux nombres.", "retard"]
 ],
 'entrainement-1': [
  ["National 2013 – normale", "Soustrais les deux relations pour éliminer A.", "Pente de d = f({{1|a}}) : 2·λ·D.", "dispersion"],
  ["Une fente réglable", "Remplace a par a₀ + p·N.", "L'ordonnée à l'origine donne a₀.", "droite"],
  ["National 2020 – normale", "{{λ|X}} ne dépend que du montage.", "λ₂ = λ₁·{{X₂|X₁}}.", "blanche"],
  ["Le bon graphe pour mesurer un indice", "sin i₁ = n·sin i₂.", "Le plus grand angle i₂ correspond à i₁ = 90°.", "droite"],
  ["National 2025 – rattrapage", "θ = {{L|2D}}.", "ν = {{c|θ·d}}.", "diffraction"],
  ["Trois inconnues, trois mesures", "Fais des rapports : les inconnues communes disparaissent.", "{{L₂|L₁}} = {{D + 0,50|D}}.", "diffraction"],
  ["L'image donnée par un capteur", "Lis les zéros de la courbe.", "L est proportionnelle à λ et le centre ne bouge pas.", "diffraction"],
  ["Une impulsion qui s'étale", "La radiation la plus lente arrive en dernier.", "Il faut τ ≤ 20 ns.", "retard"],
  ["Trois mesures du même indice", "L' = {{L|n}}.", "Pour encadrer n, prends les valeurs extrêmes.", "indice"]
 ],
 'entrainement-2': [
  ["National 2020 – rattrapage", "λ₁ = {{c|f₁}}.", "Compare λ₂ à λ₁.", "diffraction"],
  ["National 2024 – normale", "Pente : 2·α·λ·D.", "La partie blanche a la largeur de la plus petite tache.", "blanche"],
  ["L'arc-en-ciel dans une goutte d'eau", "OI = OJ = OK.", "Calcule r, puis Δ, pour chaque couleur.", "dispersion"],
  ["Un écran qui recule", "D = D₀ + V·t dans L.", "Au changement de laser, D est la même.", "droite"],
  ["Une jauge de niveau à laser", "Sépare le trajet dans l'air et dans le liquide.", "Pente : {{2·(n − 1)|c}}.", "retard"],
  ["Une seule étape est juste", "Compare chaque célérité à c.", "L = 2·θ·D.", "indice"],
  ["Les couleurs qui manquent", "λ_k = {{a·x|k·D}}.", "Garde seulement les valeurs entre 400 et 800 nm.", "blanche"],
  ["Retrouver une loi à partir des mesures", "Compare deux expériences où une seule grandeur change.", "K = {{L·a|λ·D}}.", "droite"],
  ["La célérité selon la couleur", "n = {{c|v}}.", "Soustrais les relations pour trouver B.", "dispersion"],
  ["Reconnaître un gaz par sa lumière", "Pars de x, puis descends sur l'axe des λ₀.", "Compare la pente de la courbe des deux côtés.", "dispersion"],
  ["Un écran entre deux fentes", "D₁ + D₂ = 5,0 m.", "{{D₁|a₁}} = {{D₂|a₂}}.", "diffraction"]
 ]
};
SIMS['2bac/sm/onde-lum'] = 'lum';
// 2ème Bac SM – Évolution spontanée d'un système chimique
SIMS['2bac/sm/evolution'] = 'evs';
FLASH['2bac/sm/evolution'] = [
 {r:"Qr pour aA + bB ⇌ cC + dD ?", v:"Qr = {{[C]ᶜ[D]ᵈ|[A]ᵃ[B]ᵇ}}, sans les solides ni l'eau solvant."},
 {r:"Constante d'équilibre ?", v:"La valeur de Qr à l'équilibre ; elle dépend seulement de la température."},
 {r:"K de la réaction inverse ?", v:"{{1|K}}"},
 {r:"K si les coefficients sont multipliés par n ?", v:"K puissance n"},
 {r:"K de la somme de deux équations ?", v:"K₁ × K₂"},
 {r:"K acide-base ?", v:"{{K_A1|K_A2}} = 10 puissance (pK_A2 − pK_A1)"},
 {r:"K de NH₄⁺ + HO⁻ ⇌ NH₃ + H₂O ?", v:"{{K_A|K_e}}"},
 {r:"Comment varie Qr avec l'avancement ?", v:"Qr est strictement croissante."},
 {r:"Pourquoi un seul état d'équilibre ?", v:"Une fonction croissante prend une seule fois la valeur K."},
 {r:"Qr,i < K ?", v:"Sens direct : x_éq > 0."},
 {r:"Qr,i > K ?", v:"Sens inverse : x_éq < 0."},
 {r:"Mélange équimolaire A + B ⇌ C + D ?", v:"τ = {{√K|1 + √K}}"},
 {r:"K = 10⁴ : τ ?", v:"Environ 99 %."},
 {r:"Critère avec le pH ?", v:"Sens direct si pH > pK_A + log {{[A⁻]|[AH]}}."},
 {r:"Effet d'une dilution ?", v:"Le système va vers le côté qui a le plus d'espèces dissoutes."},
 {r:"Dilution d'un acide faible ?", v:"Qr = {{K_A|f}} : sens direct, τ augmente."},
 {r:"Dilution de Fe²⁺ + Ag⁺ ⇌ Fe³⁺ + Ag ?", v:"Qr = f·K : sens inverse, τ diminue."},
 {r:"M + N²⁺ ⇌ M²⁺ + N : que vaut [N²⁺] à l'équilibre ?", v:"{{S|1 + K}}, où S est la somme des deux concentrations."},
 {r:"Second degré : quelle solution garder ?", v:"Celle où toutes les quantités sont positives."},
 {r:"Un réactif solide manque ?", v:"Le système s'arrête avant l'équilibre : Qr ≠ K."}
];
ESSENTIEL['2bac/sm/evolution'] = [
 "Qr = {{produits|réactifs}}, avec les exposants ; ni solide, ni solvant ; K = Qr à l'équilibre.",
 "Équation inversée : {{1|K}} ; coefficients × n : Kⁿ ; somme de deux équations : K₁ × K₂.",
 "Acide et base : K = {{K_A1|K_A2}} = 10 puissance (pK_A2 − pK_A1).",
 "Qr est une fonction croissante de x : il existe un seul état d'équilibre.",
 "Qr,i < K : sens direct, x_éq > 0. Qr,i > K : sens inverse, x_éq < 0.",
 "Une dilution favorise le côté qui a le plus d'espèces dissoutes ; K ne change pas."
];
METHODES['2bac/sm/evolution'] = [
 {id:'comb', titre:"Combiner des constantes d'équilibre", quand:"On donne K pour des réactions et on demande K pour une autre.",
  etapes:["Écrire la réaction cherchée comme une combinaison des réactions données.", "Inverser une équation : {{1|K}}. Multiplier par n : Kⁿ.", "Additionner deux équations : multiplier les constantes.", "Vérifier en écrivant K avec les concentrations."],
  exemple:"Cu + 2Fe³⁺ ⇌ Cu²⁺ + 2Fe²⁺ = (2) − 2 × (1) : K = {{K₂|K₁²}}.",
  piege:"Additionner les constantes au lieu de les multiplier.",
  ex:"Application 1 : Ex 2 ; Entraînement 1 : Ex 7 ; Entraînement 2 : Ex 6"},
 {id:'sens', titre:"Justifier un sens d'évolution", quand:"On connaît la composition initiale et K.",
  etapes:["Calculer K si besoin.", "Exprimer Qr,i avec les concentrations du mélange.", "Comparer Qr,i et K.", "Nommer le sens et les espèces formées."],
  exemple:"Qr,i = ({{V₂|V₁}})² = 56 et K = 32 : sens inverse.",
  piege:"Oublier la dilution quand les volumes ne se simplifient pas.",
  ex:"Application 1 : Ex 3, 4, 5 ; Application 2 : Ex 5 ; Travail 1 : Ex 1 ; Travail 2 : Ex 6"},
 {id:'eq', titre:"Calculer un état d'équilibre", quand:"On cherche x_éq, τ ou des concentrations.",
  etapes:["Le signe de x_éq vient de la comparaison de Qr,i et K.", "Dresser le tableau d'avancement.", "Écrire Qr(x_éq) = K.", "Racine carrée si possible, sinon second degré ; garder la solution possible."],
  exemple:"{{x²|(6 − x)(3 − x)}} = 4 : x = 9,46 ou 2,54 ; on garde 2,54 mmol.",
  piege:"Garder une solution plus grande que x_max.",
  ex:"Travail 1 : Ex 3, 6 ; Travail 2 : Ex 2, 3 ; Entraînement 1 : Ex 3, 4, 6"},
 {id:'dil', titre:"Étudier une dilution ou un ajout", quand:"On modifie un système à l'équilibre.",
  etapes:["Calculer les concentrations juste après la modification.", "Exprimer le nouveau Qr en fonction de K.", "Comparer : Qr < K, Qr > K ou Qr = K.", "Calculer le nouvel état d'équilibre si on le demande."],
  exemple:"Volume doublé, Fe²⁺ + Ag⁺ ⇌ Fe³⁺ + Ag : Qr = 2K, sens inverse.",
  piege:"Dire qu'une dilution ne change jamais Qr.",
  ex:"Application 1 : Ex 4 ; Travail 1 : Ex 5 ; Travail 2 : Ex 5, 7 ; Entraînement 2 : Ex 2, 8"},
 {id:'cond', titre:"Trouver K avec une mesure", quand:"On donne σ, un pH, une masse ou un volume équivalent.",
  etapes:["Relier la mesure à x_éq ou à une concentration.", "Calculer toutes les concentrations à l'équilibre.", "Calculer K = Qr à l'équilibre.", "Déduire un pK_A si on le demande."],
  exemple:"σ = 81,9 + 1,37·10⁴·x : x_éq = 9,88·10⁻⁵ mol, puis K ≈ 10.",
  piege:"Mélanger les unités : x en mol, σ en mS/m.",
  ex:"Travail 2 : Ex 1 ; Entraînement 1 : Ex 1, 5, 9 ; Entraînement 2 : Ex 1, 3, 7"},
 {id:'graf', titre:"Exploiter un graphe", quand:"On donne Qr, log Qr, τ ou une concentration en fonction d'une variable.",
  etapes:["Lire les grandeurs et les unités des axes.", "Repérer la valeur initiale et la limite.", "Relier la courbe à une relation littérale.", "Vérifier avec un point calculé."],
  exemple:"log Qr tend vers 0,60 : K = 10 puissance 0,60 = 4,0.",
  piege:"Lire log K et oublier de calculer K.",
  ex:"Application 2 : Ex 3 ; Travail 1 : Ex 1, 5, 6 ; Travail 2 : Ex 4 ; Entraînement 1 : Ex 2, 8"}
];
AIDES['2bac/sm/evolution'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris Qr avec les coefficients doublés.", "Qr s'arrête quand il atteint K.", "sens"],
  ["Combiner des équations", "Un solide n'apparaît pas dans K.", "Écris K₄ et fais apparaître [Ag⁺].", "comb"],
  ["Choisir le volume pour choisir le sens", "L'acide réactif est NH₄⁺.", "Équilibre : ({{V₂|V₁}})² = K.", "sens"],
  ["La dilution change le sens", "Il y a deux concentrations en bas et une en haut.", "Compare {{1|C}} avec 3,2.", "dil"],
  ["National 2008 – rattrapage", "Les deux concentrations sont égales.", "Compare Qr,i avec 10¹⁸.", "sens"]
 ],
 'application-2': [
  ["QCM justifié", "Divise les coefficients par 2 : prends la racine.", "Écris Qr avant et après la modification.", "dil"],
  ["Un critère avec le pH", "pH = −log [H₃O⁺].", "Sens direct : log Qr < −pK_A.", "sens"],
  ["Lire \\log{Qr}", "Les courbes ont la même limite : log K.", "Qr,i = 10 puissance (valeur au départ).", "graf"],
  ["L'étain et le plomb : calcul littéral", "K = {{C₂V + x|C₁V − x}}.", "Un avancement négatif correspond au sens inverse.", "eq"],
  ["National 2016 – rattrapage", "Attention aux exposants 2 et 3.", "Compare avec 10⁻⁹⁰.", "sens"]
 ],
 'travail-1': [
  ["Le sens dépend d'un seul nombre", "Qr,i = a².", "Prends la racine carrée des deux côtés.", "graf"],
  ["National 2016 – rattrapage", "L'acide réactif est CH₃COOH.", "√K = {{τ|1 − τ}}.", "eq"],
  ["Une équation du second degré", "x ne peut pas dépasser 3,0 mmol.", "Après l'ajout, recommence avec 6,0 mmol de chaque réactif.", "eq"],
  ["L'ion cuivre (I) existe-t-il en solution ?", "Cu⁺ apparaît dans les deux couples.", "[Cu⁺] = √({{[Cu²⁺]|K}}).", "eq"],
  ["Suivre la formation des ions fer (III)", "[Fe²⁺] = [Ag⁺] = C₀ − [Fe³⁺].", "Après dilution, chaque concentration est divisée par 2.", "dil"],
  ["Deux départs, une seule arrivée", "Les deux mélanges ont la même limite.", "Moitié de la variation : 6,7 mmol puis 1,7 mmol.", "graf"],
  ["Quand le métal vient à manquer", "Suppose d'abord l'étain en excès.", "Compare la quantité d'étain avec x_éq.", "eq"]
 ],
 'travail-2': [
  ["National 2012 – normale", "Tire x_éq de la relation entre σ et x.", "Base prédominante si pH > pK_A.", "cond"],
  ["Un résultat surprenant", "Les volumes se simplifient dans Qr,i.", "La somme des deux concentrations est constante.", "eq"],
  ["La solution de diiode", "Écris K avec y.", "99 % : {{[I₃⁻]|[I₂]}} = 99.", "eq"],
  ["Une droite pour mesurer K", "[Fe²⁺] = [Ag⁺] à l'équilibre.", "La pente de la droite est K.", "graf"],
  ["Deux événements à expliquer", "Cherche la courbe qui fait un saut.", "Écris K avec les concentrations divisées par 2.", "dil"],
  ["National 2020 – rattrapage", "[I⁻] a l'exposant 2.", "Compare avec 10⁴⁶.", "sens"],
  ["Reconnaître les ions ammonium", "Multiplie en haut et en bas par [H₃O⁺].", "[NH₃] ≈ C car K est grande.", "dil"]
 ],
 'entrainement-1': [
  ["National 2013 – rattrapage", "Trois ions conduisent : Na⁺, C₆H₅COO⁻, CH₃COO⁻.", "Les deux réactifs sont en quantités égales.", "cond"],
  ["Démontrer le critère d'évolution", "Aucune quantité ne peut être négative.", "Une somme de termes positifs est positive.", "graf"],
  ["Deux solutions, une seule possible", "[N⁺] = C − 2y.", "y doit être plus petit que {{C|2}}.", "eq"],
  ["Quel mélange donne le plus de produit ?", "n₁ = C·V₁ et n₂ = C·V₂.", "Ne confonds pas x_éq et τ.", "eq"],
  ["Une conductivité qui donne le sens", "Dans le mélange, [Na⁺] = 20 mmol/L.", "Seuls HCOO⁻ et CH₃COO⁻ changent.", "cond"],
  ["Dissoudre de l'argent", "[Ag⁺] = [Fe²⁺] = y.", "On connaît y : calcule C.", "eq"],
  ["Le cadmium de la station d'épuration", "[Cd²⁺] = {{C|1 + K}}.", "Divise les deux constantes.", "comb"],
  ["Le critère vu avec les vitesses", "Sans produit, v₂ = 0.", "Divise v₁ par v₂.", "graf"],
  ["Mesurer K avec un dosage", "n(Fe²⁺) = 5·C·V_E.", "[Ag⁺] = [Fe²⁺] à l'équilibre.", "cond"],
  ["L'indicateur coloré obéit au critère", "Écris K_Ai puis isole le rapport.", "Le rapport n'a pas encore changé juste après l'ajout.", "sens"],
  ["Le calcul d'un élève", "Vérifie les unités et les exposants.", "2 ions Ag⁺ pour 1 atome Cu.", "eq"]
 ],
 'entrainement-2': [
  ["National 2024 – normale", "V = 100 mL = 10⁻⁴ m³.", "K = {{K_A|K'_A}}.", "cond"],
  ["Le rendement d'une dilution", "[Fe³⁺] = τ·C.", "Lis la courbe pour C = 0,125 mol/L.", "dil"],
  ["La balance donne la constante", "Cd se dépose, Fe disparaît.", "x = {{Δm|56,6}}.", "cond"],
  ["National 2016 – normale", "Les courbes se coupent à pH = pK_A.", "Attention : chaque concentration est divisée par 2 dans le mélange.", "eq"],
  ["L'aquarium", "{{[NH₃]|[NH₄⁺]}} = 10 puissance (pH − pK_A).", "Le pH augmente : [H₃O⁺] diminue.", "dil"],
  ["Graver le cuivre et récupérer les ions", "Combine (2) et 2 fois (1).", "Il se forme 2 Fe²⁺ pour 1 Cu²⁺.", "comb"],
  ["Trouver un pK_A sans pH-mètre", "Le volume double : C₀ = 5,0·10⁻³ mol/L.", "Compare K avec 1.", "cond"],
  ["Chauffer un système à l'équilibre", "Juste après le chauffage, la composition est la même.", "Écris l'équation avec 20 mmol de A et 10 mmol de B.", "dil"],
  ["Pourquoi un dosage est-il « total » ?", "K = {{K_A|K_e}}.", "Demi-équivalence : pH = pK_A.", "comb"]
 ]
};
// 2ème Bac SM – Transformations spontanées dans les piles
SIMS['2bac/sm/piles'] = 'pls';
FLASH['2bac/sm/piles'] = [
 {r:"Quand une pile débite-t-elle ?", v:"Quand Qr est différent de K."},
 {r:"Anode d'une pile ?", v:"Oxydation, pôle −."},
 {r:"Cathode d'une pile ?", v:"Réduction, pôle +."},
 {r:"Critère et pôles ?", v:"Qr,i < K : sens direct. Qr,i > K : sens inverse, pôles inversés."},
 {r:"Lien entre électrons et avancement ?", v:"n(e⁻) = N·x, où N est le nombre d'électrons du bilan."},
 {r:"N pour 2Al + 3Zn²⁺ → 2Al³⁺ + 3Zn ?", v:"6"},
 {r:"Avancement à la date t ?", v:"x = {{I·t|N·F}}"},
 {r:"Variation de masse d'une électrode ?", v:"|Δm| = {{I·Δt·M|z·F}}"},
 {r:"Variation de concentration ?", v:"|ΔC| = {{I·Δt|z·F·V}}"},
 {r:"Rapport des variations de masse ?", v:"{{M₁·z₂|M₂·z₁}} : il ne dépend pas de I."},
 {r:"Arrêt si K est très grande ?", v:"Le réactif limitant est épuisé."},
 {r:"Arrêt si K n'est pas grande ?", v:"Qr = K, avec x_éq plus petit que x_max."},
 {r:"x_éq de M + N²⁺ ⇌ M²⁺ + N ?", v:"{{V(K·C₁ − C₂)|1 + K}}"},
 {r:"Date d'arrêt ?", v:"t_éq = {{N·x_éq·F|I}}"},
 {r:"Comment obtenir une droite ?", v:"{{1|1 + Qr}} = {{[N²⁺]|C₁ + C₂}}"},
 {r:"Pile de concentration ?", v:"Même couple, K = 1, pôle − dans la solution diluée."},
 {r:"Concentration finale (pile de concentration) ?", v:"{{C₁V₁ + C₂V₂|V₁ + V₂}}"},
 {r:"Taux d'avancement si C₁ = C₂ ?", v:"τ = {{K − 1|K + 1}}"},
 {r:"Intensité variable ?", v:"Q est l'aire sous la courbe I(t)."},
 {r:"Rôle du pont salin ?", v:"Fermer le circuit et garder les solutions neutres."}
];
ESSENTIEL['2bac/sm/piles'] = [
 "Une pile est un système hors équilibre : elle débite tant que Qr ≠ K.",
 "Qr,i < K : sens direct. Qr,i > K : les pôles sont inversés.",
 "n(e⁻) = {{I·Δt|F}} = N·x ; N est le nombre d'électrons du bilan.",
 "|Δm| = {{I·Δt·M|z·F}} et |ΔC| = {{I·Δt|z·F·V}}.",
 "Arrêt : réactif limitant épuisé si K est très grande, sinon x_éq = {{V(K·C₁ − C₂)|1 + K}}.",
 "Pile de concentration : K = 1, pôle − dans la solution diluée."
];
METHODES['2bac/sm/piles'] = [
 {id:'pol', titre:"Prévoir les pôles avec K", quand:"On donne les concentrations et K.",
  etapes:["Écrire l'équation associée à K.", "Calculer Qr,i.", "Comparer avec K : le sens donne le métal oxydé.", "Le métal oxydé est l'anode, pôle −."],
  exemple:"Qr,i = 10 et K = 2,3 : sens inverse, le plomb est le pôle −.",
  piege:"Dire qu'une pile ne marche pas si Qr,i > K.",
  ex:"Application 1 : Ex 3 ; Travail 1 : Ex 3, 6 ; Travail 2 : Ex 2"},
 {id:'bil', titre:"Relier le courant aux quantités", quand:"On donne I et Δt, on demande une masse ou une concentration.",
  etapes:["Écrire les demi-équations et le bilan.", "Trouver N : n(e⁻) = N·x.", "x = {{I·Δt|N·F}}, Δt en secondes.", "En déduire Δm ou ΔC."],
  exemple:"2Al + 3Cu²⁺ : n(e⁻) = 6x.",
  piege:"Prendre n(e⁻) = x ou laisser Δt en heures.",
  ex:"Application 1 : Ex 2, 5 ; Application 2 : Ex 2, 4 ; Travail 2 : Ex 1, 4"},
 {id:'arr', titre:"Calculer une date d'arrêt", quand:"On cherche la durée de vie de la pile.",
  etapes:["Regarder K : réaction totale ou non.", "Totale : chercher le réactif limitant.", "Non totale : résoudre Qr = K pour trouver x_éq.", "t = {{N·x·F|I}}"],
  exemple:"K = 100 : x_éq = {{V(K·C₁ − C₂)|1 + K}}, t_éq = 5,16·10³ s.",
  piege:"Utiliser x_max quand K est petite.",
  ex:"Travail 1 : Ex 2, 3, 4 ; Travail 2 : Ex 3 ; Entraînement 2 : Ex 1, 4, 5"},
 {id:'graf', titre:"Exploiter un graphe", quand:"On donne une concentration, Qr, le pH ou une autre grandeur en fonction du temps.",
  etapes:["Trouver la relation entre la grandeur et x.", "Remplacer x par {{I·t|N·F}}.", "Identifier la pente et l'ordonnée à l'origine.", "Lire le palier : il correspond à l'équilibre."],
  exemple:"{{1|1 + Qr}} : palier 0,30, donc K = 2,3.",
  piege:"Dire que Qr est proportionnel au temps.",
  ex:"Application 1 : Ex 4 ; Travail 1 : Ex 1, 5, 6 ; Entraînement 1 : Ex 3, 4, 6 ; Entraînement 2 : Ex 2, 7"},
 {id:'conc', titre:"Étudier une pile de concentration", quand:"Les deux demi-piles ont le même couple.",
  etapes:["K = 1 : équilibre quand les concentrations sont égales.", "Solution diluée : anode, pôle −.", "Conserver la quantité totale d'ions.", "Calculer la quantité échangée, puis la durée."],
  exemple:"C_f = {{0,020 × 50 + 0,100 × 150|200}} = 0,080 mol/L.",
  piege:"Faire la moyenne simple quand les volumes sont différents.",
  ex:"Travail 2 : Ex 2 ; Entraînement 2 : Ex 3"},
 {id:'demi', titre:"Écrire une demi-équation complexe", quand:"Milieu acide ou basique, sans métal.",
  etapes:["Équilibrer l'élément oxydé ou réduit.", "Équilibrer O avec H₂O, puis H avec H⁺.", "Équilibrer les charges avec des électrons.", "En milieu basique, ajouter HO⁻ des deux côtés."],
  exemple:"Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.",
  piege:"Oublier les charges dans la vérification.",
  ex:"Travail 2 : Ex 5, 6 ; Entraînement 1 : Ex 8, 9 ; Entraînement 2 : Ex 5, 6"}
];
AIDES['2bac/sm/piles'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Pense à la réaction à chaque électrode.", "Q_max dépend du réactif limitant.", "pol"],
  ["Une relation pour tous les métaux", "n(e⁻) = z·n(M).", "Fais le rapport : I et Δt se simplifient.", "bil"],
  ["Peut-on inverser les pôles ?", "Calcule Qr,i.", "Cherche [Co²⁺] pour que Qr,i = K.", "pol"],
  ["Deux droites pour une pile", "L'ion consommé a une concentration qui diminue.", "3 Fe²⁺ pour 2 Al³⁺.", "graf"],
  ["National 2021 – rattrapage", "Ag⁺ reçoit un électron.", "Compare {{n(Ag⁺)|2}} et n(Ni).", "bil"]
 ],
 'application-2': [
  ["QCM justifié", "Compte les électrons de 2 atomes Al.", "Q = I·Δt est la même dans la question 2.", "bil"],
  ["De l'équation à la pile", "Compte les électrons dans chaque bilan.", "Fe³⁺ et Fe²⁺ sont dissous tous les deux.", "bil"],
  ["Une constante mesurée avec une pile", "N = {{I·Δt|e}}.", "Un électron dépose un atome d'argent.", "bil"],
  ["Prévoir la taille d'une pile", "n(Cu²⁺) = {{I·Δt|2F}}.", "I·Δt ne change pas dans la question 4.", "bil"],
  ["National 2008 – rattrapage", "Compare Qr,i et 10¹⁸.", "Ni²⁺ est le réactif limitant.", "arr"]
 ],
 'travail-1': [
  ["Rendre la courbe droite", "1 + Qr = {{S|[Pb²⁺]}}.", "La pente vaut −{{I|2F·V·S}}.", "graf"],
  ["National 2015 – normale", "Ni²⁺ est réduit, Co est oxydé.", "Cherche x_éq avec Qr = K.", "arr"],
  ["Deux béchers de volumes différents", "Ne simplifie pas les volumes.", "[Cd²⁺] = C₁ − {{x|V₁}}.", "arr"],
  ["Quelle masse d'aluminium choisir ?", "Deux réactifs possibles : Al ou Ni²⁺.", "n(e⁻) = {{3m₀|M}}.", "arr"],
  ["Un courant qui faiblit", "Aire d'un triangle : {{base × hauteur|2}}.", "10 % de la charge reste dans le petit triangle.", "graf"],
  ["La tension qui s'annule", "E = 0 correspond à l'équilibre.", "La pente vaut −30 mV.", "graf"]
 ],
 'travail-2': [
  ["Trouver la charge d'un ion avec une balance", "Cherche la lame qui perd de la masse.", "Les deux lames échangent les mêmes électrons.", "bil"],
  ["National 2011 – normale", "I₂ = 0 : équilibre.", "Cu²⁺ est réduit dans le bécher le plus concentré.", "conc"],
  ["Diluer une pile usée", "[Sn²⁺] = K·[Pb²⁺].", "Après l'eau, un seul volume a changé.", "arr"],
  ["National 2017 – rattrapage", "Ag⁺ a le coefficient 2 dans le bilan.", "x = {{I·t|2F}}, avec t = 36 000 s.", "bil"],
  ["La balise qui s'allume dans la mer", "AgCl reçoit un électron et libère Cl⁻.", "Calcule d'abord n(e⁻).", "demi"],
  ["La pile alcaline AA", "Compte les charges des deux côtés.", "2,8 A·h = 2,8 × 3600 C.", "demi"]
 ],
 'entrainement-1': [
  ["National 2021 – normale", "La masse de plomb augmente : réduction.", "x = {{Δm|M(Pb)}}.", "pol"],
  ["Des électrons qui ne passent pas par le fil", "m₁ vient du courant seulement.", "Le reste du zinc réagit directement avec Cu²⁺.", "bil"],
  ["National 2023 – normale", "[Sn²⁺] augmente.", "x = {{I·t|2F}}, puis écris K.", "graf"],
  ["Un pH qui mesure le courant", "[H⁺] = 10 puissance (−pH).", "Un électron pour un ion H⁺.", "graf"],
  ["Quatre métaux, trois constantes", "Additionne ou soustrais les équations.", "Calcule {{E|log K}}.", "pol"],
  ["National 2012 – normale", "Lis C₀ sur la figure 2.", "La pente donne I.", "graf"],
  ["Quelle constante pour une bonne pile ?", "x_éq = τ·C·V.", "K = {{1 + τ|1 − τ}}.", "arr"],
  ["Recharger son téléphone avec du méthanol", "Équilibre le carbone, puis O avec H₂O.", "6 électrons pour une molécule de méthanol.", "demi"],
  ["Des réservoirs pour garder l'énergie du soleil", "V²⁺ donne un électron.", "W = Q·U.", "demi"]
 ],
 'entrainement-2': [
  ["National 2018 – rattrapage", "2 Ag⁺ pour 1 Fe.", "La pile s'arrête quand [Ag⁺] = 0.", "arr"],
  ["À mi-chemin de l'équilibre", "x est proportionnel à t.", "À la mi-durée, x = {{x_éq|2}}.", "graf"],
  ["Deux béchers d'argent", "K = 1 pour deux couples identiques.", "La quantité totale de Ag⁺ se conserve.", "conc"],
  ["National 2024 – normale", "Qr diminue : sens (2).", "Lis Qr,i, K et t_éq.", "arr"],
  ["La pile au dichromate", "7 H₂O équilibrent les atomes O.", "Divise chaque quantité par son coefficient.", "demi"],
  ["National 2020 – rattrapage", "Dosage : n(I₂) = {{C_r·V_E|2}}.", "n(e⁻) = 2·n_c(I₂).", "demi"],
  ["Une droite pour la pile cuivre-argent", "√Qr = {{1|[Ag⁺]}}.", "La date d'arrêt donne I.", "graf"],
  ["D'où vient l'énergie électrique ?", "n(e⁻) = 2x.", "À vide, W = E·Q.", "bil"],
  ["Le zinc qui protège le bateau", "Le métal le plus facile à oxyder protège l'autre.", "Un an = 3,16·10⁷ s.", "bil"]
 ]
};
// 2ème Bac SM – Transformations forcées – Électrolyse
SIMS['2bac/sm/forcees'] = 'fcs';
FLASH['2bac/sm/forcees'] = [
 {r:"Transformation forcée ?", v:"Un générateur impose le sens inverse du sens spontané."},
 {r:"Évolution de Qr ?", v:"Qr s'éloigne de K."},
 {r:"Anode d'un électrolyseur ?", v:"Oxydation, pôle +."},
 {r:"Cathode d'un électrolyseur ?", v:"Réduction, pôle −."},
 {r:"Oxydation de l'eau ?", v:"2H₂O → O₂ + 4H⁺ + 4e⁻"},
 {r:"Réduction de l'eau ?", v:"2H₂O + 2e⁻ → H₂ + 2HO⁻"},
 {r:"Milieu basique : formation de O₂ ?", v:"4HO⁻ → O₂ + 2H₂O + 4e⁻"},
 {r:"Quantité d'électrons ?", v:"n(e⁻) = {{I·Δt|F}}"},
 {r:"Masse déposée ?", v:"m = {{M·I·Δt|z·F}}"},
 {r:"Volume de H₂ ?", v:"V = {{I·Δt·V_m|2F}}"},
 {r:"Volume de O₂ ?", v:"V = {{I·Δt·V_m|4F}}"},
 {r:"Épaisseur d'un dépôt ?", v:"e = {{M·I·Δt|z·F·ρ·S}}"},
 {r:"Rendement ?", v:"η = {{m obtenue|m calculée}}"},
 {r:"Électrons perdus ?", v:"La fraction 1 − η, souvent pour former H₂."},
 {r:"Ions H⁺ formés à l'anode (eau) ?", v:"n(H⁺) = {{I·Δt|F}}"},
 {r:"pH d'un compartiment basique ?", v:"pH = 14 + log {{I·t|F·V}}"},
 {r:"Date d'épuisement d'un ion M²⁺ ?", v:"t₁ = {{2F·C·V|I}}"},
 {r:"Intensité variable ?", v:"Q est l'aire sous I(t)."},
 {r:"Énergie électrique ?", v:"W = U·Q"},
 {r:"Rendement d'un accumulateur ?", v:"{{U₂·Q₂|U₁·Q₁}}"}
];
ESSENTIEL['2bac/sm/forcees'] = [
 "Électrolyse : transformation forcée, Qr s'éloigne de K.",
 "Anode : oxydation, pôle +. Cathode : réduction, pôle −.",
 "Les observations permettent de choisir les demi-équations.",
 "n(e⁻) = {{I·Δt|F}} = N·x, puis masse, volume ou pH.",
 "Dépôt : m = ρ·S·e. Rendement : η = {{m obtenue|m calculée}}.",
 "Ion épuisé : une autre espèce réagit. Accumulateur : pile en décharge, électrolyseur en charge."
];
METHODES['2bac/sm/forcees'] = [
 {id:'bil', titre:"Écrire le bilan d'une électrolyse", quand:"On donne des observations aux électrodes.",
  etapes:["Anode : pôle +. Cathode : pôle −.", "Identifier les produits avec les observations.", "Écrire les demi-équations.", "Égaliser les électrons et additionner."],
  exemple:"Gaz qui rallume une allumette : 2H₂O → O₂ + 4H⁺ + 4e⁻.",
  piege:"Réduire Na⁺ ou K⁺ dans l'eau.",
  ex:"Application 1 : Ex 3, 5 ; Application 2 : Ex 2, 5 ; Entraînement 1 : Ex 1"},
 {id:'mas', titre:"Calculer une masse, un volume ou une épaisseur", quand:"On donne I et Δt, ou on les cherche.",
  etapes:["n(e⁻) = {{I·Δt|F}}.", "Diviser par le nombre d'électrons.", "m = n·M ou V = n·V_m.", "Épaisseur : e = {{m|ρ·S}}."],
  exemple:"Cadmium : m = 2,62 g sur deux faces de 90 cm² donne e = 17 µm.",
  piege:"Oublier la deuxième face ou laisser cm et µm ensemble.",
  ex:"Application 1 : Ex 2, 4 ; Travail 1 : Ex 2, 5 ; Travail 2 : Ex 4 ; Entraînement 2 : Ex 3, 4"},
 {id:'ren', titre:"Utiliser un rendement ou deux réactions à la fois", quand:"La masse ne correspond pas au calcul.",
  etapes:["Calculer la quantité totale d'électrons.", "Calculer les électrons utiles.", "La différence fait l'autre réaction.", "Écrire un système si deux métaux réagissent."],
  exemple:"η = 0,90 : 10 % des électrons forment H₂.",
  piege:"Inverser le rapport du rendement.",
  ex:"Travail 1 : Ex 1, 3, 4 ; Entraînement 2 : Ex 2, 9"},
 {id:'ph', titre:"Calculer un pH pendant une électrolyse", quand:"L'eau réagit à une électrode.",
  etapes:["Chercher l'ion formé ou consommé : H⁺ ou HO⁻.", "Sa quantité est liée à n(e⁻).", "Calculer la concentration finale.", "pH = −log[H₃O⁺] ou pH = 14 + log[HO⁻]."],
  exemple:"1,0 A, 600 s, 0,50 L : [HO⁻] = 1,24·10⁻², pH = 12,1.",
  piege:"Oublier les ions présents au départ.",
  ex:"Travail 2 : Ex 1 ; Entraînement 1 : Ex 4, 5 ; Entraînement 2 : Ex 1, 5"},
 {id:'graf', titre:"Exploiter un graphe", quand:"On donne m, V, e, P, pH ou ln C.",
  etapes:["Écrire la relation littérale.", "Identifier la pente.", "Chercher un palier ou un changement de pente.", "Calculer I, z ou τ."],
  exemple:"Or : pente {{0,60 mg|2,2 s}}, donc z = 3.",
  piege:"Lire la pente sans changer les unités.",
  ex:"Application 2 : Ex 4 ; Travail 2 : Ex 1, 2, 5 ; Entraînement 1 : Ex 2, 4 ; Entraînement 2 : Ex 4, 6, 8"},
 {id:'acc', titre:"Étudier un accumulateur", quand:"Le système se charge puis se décharge.",
  etapes:["Charge : transformation forcée.", "Décharge : pile, Qr revient vers K.", "Calculer les charges Q₁ et Q₂.", "Énergies : W = U·Q."],
  exemple:"Rendement {{1,20 × 2,25|1,45 × 2,5}} = 0,74.",
  piege:"Confondre rendement en charge et rendement en énergie.",
  ex:"Application 2 : Ex 3 ; Travail 2 : Ex 3, 6 ; Entraînement 1 : Ex 7, 9"}
];
AIDES['2bac/sm/forcees'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Regarde ce que fait l'anode en cuivre.", "Écris e en fonction de {{I|S}}.", "mas"],
  ["Trois droites pour trois ions", "Un ion prend z électrons.", "La pente vaut {{1|z}}.", "mas"],
  ["Les couleurs du bleu de bromothymol", "A est reliée au pôle +.", "Compte H⁺ et HO⁻ pour 4 électrons.", "bil"],
  ["Calculer l'intensité avant de commencer", "L'objet à couvrir est la cathode.", "Convertis 15 µm en cm.", "mas"],
  ["National 2008 – normale", "L'étain se dépose par réduction.", "2 électrons pour un atome Sn.", "bil"]
 ],
 'application-2': [
  ["QCM justifié", "Le générateur impose le sens inverse.", "2 volumes de H₂ pour 1 volume de O₂.", "bil"],
  ["Des observations aux équations", "Le gaz qui rallume une allumette est O₂.", "La solution brune contient I₂.", "bil"],
  ["Forcer une pile à l'envers", "Compare Qr,i = 1 et K.", "[Cu²⁺] augmente, [Ni²⁺] diminue.", "acc"],
  ["Des bulles pour contrôler un ampèremètre", "n(H₂) = {{I·t|2F}}.", "Convertis mL en L et min en s.", "graf"],
  ["National 2015 – rattrapage", "HO⁻ apparaît à la cathode.", "n(Cl₂) = {{I·Δt|2F}}.", "bil"]
 ],
 'travail-1': [
  ["Où sont passés les électrons ?", "Compare les deux droites à 4 h.", "10 % des électrons forment H₂.", "ren"],
  ["National 2010 – rattrapage", "m = ρ·S·e.", "Tout l'argent vient de la solution.", "mas"],
  ["La cathode gagne plus que l'anode ne perd", "Cu et Fe donnent chacun 2 électrons.", "Élimine a entre les deux relations.", "ren"],
  ["National 2014 – normale", "n(e⁻) = 2x.", "O₂ : 4 électrons, puis le rendement.", "ren"],
  ["L'épaisseur ne dépend pas de la surface", "Écris m de deux façons.", "S disparaît si tu utilises j.", "mas"],
  ["Les deux gaz dans le même tube", "Ajoute n(H₂) et n(O₂).", "Dans le bilan, HO⁻ disparaît.", "graf"]
 ],
 'travail-2': [
  ["Quand le cuivre est épuisé", "Cu²⁺ est le réactif limitant.", "Après t₁, c'est H⁺ qui est réduit.", "ph"],
  ["National 2025 – normale", "Lis un point loin de l'origine.", "p = {{I·t·M|m·F}}.", "graf"],
  ["Lire la charge d'une batterie dans son acide", "2 H₂SO₄ pour 2 électrons.", "1 A·h = 3600 C.", "acc"],
  ["National 2012 – rattrapage", "Le dépôt couvre deux faces.", "M(NiSO₄) = 154,7 g/mol.", "mas"],
  ["Doser le diiode pour trouver l'intensité", "Le prélèvement est 20 fois plus petit.", "n(I₂) = {{C_r·V_E|2}}.", "graf"],
  ["Ce que l'on donne et ce que l'on récupère", "L'aire sous une droite est U·Q.", "Un atome H pour un électron.", "acc"]
 ],
 'entrainement-1': [
  ["National 2009 – rattrapage", "Zn²⁺ prend 2 électrons.", "Δn(Zn²⁺) = {{I·Δt'|2F}}.", "bil"],
  ["Un courant qui diminue", "Aire du trapèze.", "Cherche t qui donne {{Q_T|2}}.", "graf"],
  ["National 2018 – normale", "À l'anode, il y a une oxydation.", "F = N_A·e.", "bil"],
  ["Une droite de pente 1", "Un ion HO⁻ pour un électron.", "log(a·t) = log a + log t.", "ph"],
  ["National 2016 – normale", "4 ions H₃O⁺ pour un avancement x.", "I·t₁ = 4x·F.", "ph"],
  ["Une peau d'oxyde pour protéger l'aluminium", "Équilibre O avec H₂O, puis H avec H⁺.", "6 électrons pour un Al₂O₃.", "mas"],
  ["National 2013 – normale", "Pendant la charge, les rôles sont inversés.", "[Zn²⁺] n'est plus 10⁻² au début de la recharge.", "acc"],
  ["Respirer dans une station spatiale", "4 électrons pour un O₂.", "Le même courant traverse les 60 cellules.", "mas"],
  ["S'éloigner de K, puis revenir", "Compare l'évolution de Qr avec K.", "À 6 h, toute la charge est rendue.", "acc"]
 ],
 'entrainement-2': [
  ["National 2026 – normale", "E₁ est reliée au pôle +.", "[HO⁻] = {{I·Δt|F·V}}.", "ph"],
  ["Un dépôt de bronze", "Les deux ions prennent 2 électrons.", "Deux inconnues, deux relations.", "ren"],
  ["National 2022 – normale", "La plaque de cadmium s'use.", "S = 2·L·ℓ.", "mas"],
  ["Le fil qui défile", "Surface d'un cylindre : 2π·r·longueur.", "La pente contient I.", "graf"],
  ["National 2019 – normale", "2 H⁺ pour 2 électrons.", "Calcule ce qui reste de H₃O⁺.", "ph"],
  ["Récupérer l'argent d'un bain usé", "n(e⁻) = {{I·dt|F}}.", "Compare avec un circuit RC.", "graf"],
  ["National 2011 – rattrapage", "O₂ se forme à l'anode.", "n(e⁻) = 2x.", "bil"],
  ["La pression monte dans la bouteille", "Chaque cellule produit {{I·t|2F}}.", "P·V = n·R·T.", "graf"],
  ["Un cycle qui ne perd pas d'acide", "Additionne les deux étapes.", "Divise par 0,95 pour la charge totale.", "ren"]
 ]
};
// 2ème Bac SM – Transformations chimiques s'effectuant dans les deux sens
FLASH['2bac/sm/deux-sens'] = [
 {r:"pH d'un acide en fonction de C et τ ?", v:"pH = −log C − log τ."},
 {r:"Deux acides, même C : {{τ₁|τ₂}} ?", v:"10^(pH₂ − pH₁)."},
 {r:"Dilution F fois : variation du pH d'un acide ?", v:"log F − log({{τ'|τ}})."},
 {r:"Augmentation maximale du pH d'un acide dilué F fois ?", v:"log F."},
 {r:"τ comme proportion ?", v:"{{[A⁻]_f|[A⁻]_f + [AH]_f}}."},
 {r:"{{[A⁻]_f|[AH]_f}} avec τ ?", v:"{{τ|1 − τ}}."},
 {r:"τ avec la conductivité ?", v:"{{σ|C·(λ(H₃O⁺) + λ(A⁻))}}."},
 {r:"τ d'une base, à 25 °C ?", v:"{{10^(pH − 14)|C}}."},
 {r:"Autoprotolyse de l'eau ?", v:"2H₂O ⇌ H₃O⁺ + HO⁻."},
 {r:"Gaz A → b·B, coefficient 1 pour A : {{P_f|P₀}} ?", v:"1 + (b − 1)·τ."},
 {r:"Deux départs, même état final : relation ?", v:"τ₁ + τ₂ = 1 (mélanges équivalents)."},
 {r:"Équilibre sur un graphe v₁(x), v₂(x) ?", v:"Le point d'intersection : v₁ = v₂."},
 {r:"Équilibre sur v₁(t), v₂(t) ?", v:"Les deux courbes ont la même limite, non nulle."},
 {r:"On ajoute un produit : que se passe-t-il ?", v:"v₂ augmente : sens inverse."},
 {r:"On enlève un produit : que se passe-t-il ?", v:"v₂ diminue : sens direct."},
 {r:"Preuve de l'équilibre dynamique ?", v:"Un isotope marqué passe d'une espèce à l'autre, à composition constante."},
 {r:"Loi {{dx|dt}} = k₁(n₀ − x) − k₂·x : τ ?", v:"{{k₁|k₁ + k₂}}."},
 {r:"Même loi : t½ ?", v:"{{ln 2|k₁ + k₂}}."},
 {r:"Solution électriquement neutre de HCl ?", v:"[H₃O⁺] = C + [HO⁻]."},
 {r:"Même pH : quel acide demande le plus de soude ?", v:"Celui dont le taux τ est le plus petit : C est plus grande."}
];
ESSENTIEL['2bac/sm/deux-sens'] = [
 "pH = −log C − log τ : la distance entre les courbes d'un acide et de HCl est −log τ.",
 "Quand on dilue F fois, τ augmente et le pH d'un acide augmente au maximum de log F.",
 "Conductivité : τ = {{σ|C·(λ(H₃O⁺) + λ(A⁻))}}, avec C en mol/m³.",
 "Tout est gazeux : écrire n_total en fonction de x, puis utiliser {{P|P₀}}.",
 "Mélanges équivalents : même état final et τ₁ + τ₂ = 1.",
 "À l'équilibre v₁ = v₂ ≠ 0 ; ajouter ou enlever une espèce change une des deux vitesses."
];
METHODES['2bac/sm/deux-sens'] = [
 {id:'ph', titre:"Relier le pH, C et τ", quand:"On donne le pH ou on compare des solutions.",
  etapes:["Écrire l'équation avec l'eau et le tableau d'avancement.", "Acide : 10⁻ᵖᴴ = τ·C. Base : [HO⁻] = 10^(pH − 14) = τ·C.", "Garder les lettres et prendre le logarithme si on demande un pH.", "Conclure : totale (τ = 1) ou limitée (τ < 1)."],
  exemple:"C = 10⁻² mol/L et pH = 3,44 : τ = {{10^(−3,44)|10⁻²}} = 3,6 %.",
  piege:"Utiliser 10⁻ᵖᴴ pour une base.",
  ex:"Application 1 : Ex 2, 3, 5 · Application 2 : Ex 4 · Travail 1 : Ex 1, 4, 8 · Travail 2 : Ex 5, 8 · Entraînement 1 : Ex 1, 4 · Entraînement 2 : Ex 4"},
 {id:'cond', titre:"Relier la conductivité et τ", quand:"On donne σ, G ou des λ.",
  etapes:["Faire la liste de tous les ions, même spectateurs.", "Écrire leurs concentrations avec τ et C.", "Écrire σ, puis isoler τ.", "Mettre C en mol/m³."],
  exemple:"NH₄Cl : σ = λ₁·τ·C + λ₂·(1 − τ)·C + λ₃·C.",
  piege:"Oublier Na⁺ ou Cl⁻ quand ils sont présents.",
  ex:"Application 2 : Ex 3, 5 · Travail 1 : Ex 2 · Travail 2 : Ex 1, 2, 6 · Entraînement 1 : Ex 6, 7 · Entraînement 2 : Ex 1, 7"},
 {id:'bilan', titre:"Faire un bilan de matière ou de gaz", quand:"On donne une courbe, une pression ou une composition.",
  etapes:["Dresser le tableau d'avancement avec les coefficients.", "Trouver x_max avec le réactif limitant.", "Trouver x_f avec la mesure ; pour des gaz : {{P|P₀}} = {{n_total|n₀}}.", "Calculer τ, puis la composition finale."],
  exemple:"N₂ + 3H₂ ⇌ 2NH₃ : {{160|200}} = 1 − {{τ|2}}, donc τ = 40 %.",
  piege:"Oublier un coefficient dans n_total.",
  ex:"Application 1 : Ex 4 · Application 2 : Ex 2 · Travail 1 : Ex 6, 7 · Travail 2 : Ex 3 · Entraînement 1 : Ex 3, 5 · Entraînement 2 : Ex 6, 9"},
 {id:'sens', titre:"Utiliser v₁ et v₂", quand:"On demande un sens d'évolution ou on perturbe l'équilibre.",
  etapes:["Dire de quelles espèces dépend chaque vitesse.", "Comparer v₁ et v₂ juste après le changement.", "v₁ > v₂ : sens direct. v₂ > v₁ : sens inverse.", "Le système s'arrête d'évoluer quand v₁ = v₂."],
  exemple:"On ajoute A : v₁ augmente d'un coup, v₂ non ; le sens est direct.",
  piege:"Dire que les réactions s'arrêtent à l'équilibre.",
  ex:"Travail 1 : Ex 3, 5 · Travail 2 : Ex 4 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 2"},
 {id:'dilu', titre:"Étudier une dilution", quand:"On compare plusieurs concentrations.",
  etapes:["Exprimer la nouvelle concentration : {{C|F}}.", "Calculer τ avant et après.", "Comparer l'augmentation du pH à log F.", "Sur un graphe, la distance à la droite de HCl donne −log τ."],
  exemple:"Acide éthanoïque dilué 10 fois : pH +0,52 et τ multiplié par 3.",
  piege:"Utiliser pH = −log C pour une solution trop diluée.",
  ex:"Application 1 : Ex 1 · Application 2 : Ex 1 · Travail 2 : Ex 7 · Entraînement 1 : Ex 10 · Entraînement 2 : Ex 3"},
 {id:'preuve', titre:"Démontrer un résultat", quand:"On demande « montrer que » ou « établir ».",
  etapes:["Partir de la définition τ = {{x_f|x_max}}.", "Garder les lettres jusqu'au bout.", "À l'équilibre, écrire v₁ = v₂ ou {{dx|dt}} = 0.", "Vérifier avec un cas simple : τ = 1 ou τ = 0."],
  exemple:"k₁·(n₀ − x_f) = k₂·x_f, donc τ = {{k₁|k₁ + k₂}}.",
  piege:"Remplacer par des nombres trop tôt.",
  ex:"Entraînement 1 : Ex 2, 8 · Entraînement 2 : Ex 5, 8, 10"}
];
AIDES['2bac/sm/deux-sens'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Constant ne veut pas dire égal.", "Quand on dilue, que devient τ ?", "dilu"],
  ["L'eau réagit avec elle-même", "Une molécule cède H⁺, l'autre le capte.", "Deux molécules d'eau réagissent pour un avancement de 1.", "ph"],
  ["Comparer sans connaître la concentration", "10⁻ᵖᴴ = τ·C.", "Après la dilution, la concentration est {{C|2}}.", "ph"],
  ["Retrouver l'équation avec les courbes", "Compare la baisse de [A] et la hausse de [B].", "x_f = [B]_f·V.", "bilan"],
  ["National 2018 – normale", "τ = {{10⁻ᵖᴴ|C}}.", "Compare τ et 1 − τ.", "ph"]
 ],
 'application-2': [
  ["La distance entre deux courbes", "Pour HCl, τ = 1.", "τ = 10^(−distance verticale).", "dilu"],
  ["Une pression pour trouver le taux", "n_total = n₀ + x.", "À t½, P est au milieu entre P₀ et P_f.", "bilan"],
  ["Une base et un conductimètre", "Les ions sont NH₄⁺ et HO⁻.", "C = 10 mol/m³.", "cond"],
  ["Même pH, trois concentrations", "[H₃O⁺] = 1,0·10⁻³ mol/L dans les trois.", "HO⁻ réagit avec tout l'acide.", "ph"],
  ["National 2015 – rattrapage", "σ dépend de [H₃O⁺] et de [CH₃COO⁻], qui sont égales.", "σ donne des mol/m³ : convertis en mol/L.", "cond"]
 ],
 'travail-1': [
  ["National 2008 – normale", "m = c_a·V·M.", "x_f = 10⁻ᵖᴴ·V.", "ph"],
  ["Une droite et une courbe", "1 mmol/L = 1 mol/m³.", "{{σ|C}} est la pente de (OM).", "cond"],
  ["L'équilibre à l'intersection de deux droites", "B seul : x = 10 mmol.", "À gauche de l'intersection, v₁ > v₂.", "sens"],
  ["National 2016 – normale", "[HO⁻] = K_e·10^pH.", "τ₂ est la proportion de NH₄⁺ : lis la courbe (1).", "ph"],
  ["Un acide gêne l'autre", "Dans S', τ' = {{[CH₃COO⁻]_f|C}}.", "H₃O⁺ est un produit de la réaction.", "sens"],
  ["Une pression qui ne dit rien", "Compte les moles de gaz des deux côtés.", "n(HI) = 2x pour le mélange 1.", "bilan"],
  ["Un sel et un acide fort", "H₃O⁺ est le réactif limitant.", "Le pH donne la quantité de H₃O⁺ qui reste.", "bilan"],
  ["La moyenne des pH est fausse", "On additionne des quantités, pas des pH.", "Dans la question 4, le volume total est 100 mL.", "ph"]
 ],
 'travail-2': [
  ["National 2014 – rattrapage", "C = 10 mol/m³.", "[H₃O⁺] = τ·C.", "cond"],
  ["Le taux sans la constante de la cellule", "HCl : réaction totale.", "Divise G₂ par G₁ : k et C se simplifient.", "cond"],
  ["Tout lire sur un seul graphe", "La pente donne le coefficient et son signe.", "x_max : le premier réactif qui s'annule.", "bilan"],
  ["Voir que l'équilibre est dynamique", "L'eau est un réactif de la réaction inverse.", "10 % de l'eau est marquée : multiplie par 10.", "sens"],
  ["L'ammoniac, un gaz très soluble", "n = {{V|V_m}}.", "[HO⁻] = 10^(pH − 14).", "ph"],
  ["National 2026 – rattrapage", "p(HIn) + τ = 1.", "Calcule le pH de la solution d'ammoniac.", "cond"],
  ["Une droite pour le taux", "Calcule −log C pour chaque solution.", "10^(0,5·log C) = √C.", "dilu"],
  ["Le même acide, deux partenaires", "Dans l'expérience 2, HO⁻ est limitant.", "1 − τ = {{n(HO⁻)_f|x_max}}.", "ph"]
 ],
 'entrainement-1': [
  ["National 2012 – normale", "La réaction forme HO⁻.", "[HO⁻] = K_e·10^pH.", "ph"],
  ["Cinq résultats à démontrer", "[A⁻]_f + [AH]_f = C.", "Après la dilution : 10^(−pH') = τ'·{{C|F}}.", "preuve"],
  ["Trois courbes sans nom", "Compare les variations des trois concentrations.", "Le milieu de la variation correspond à x = {{x_f|2}}.", "bilan"],
  ["National 2022 – normale", "τ = {{10⁻ᵖᴴ|C}}.", "α(AH) = 1 − τ.", "ph"],
  ["La synthèse de l'ammoniac", "n_total = 4n₀ − 2x.", "La plus petite pression possible correspond à τ = 1.", "bilan"],
  ["National 2021 – rattrapage", "Il y a trois ions : H₃O⁺, NH₄⁺ et Cl⁻.", "[NH₄⁺] = (1 − τ)·C.", "cond"],
  ["Une conductivité qui diminue sans s'annuler", "L'urée n'est pas un ion.", "[NH₄⁺] = [CNO⁻] = C − {{x|V}}.", "cond"],
  ["Quelle mesure est la plus précise ?", "Calcule τ avec pH = 3,36 et pH = 3,46.", "10^δ = 1,01.", "preuve"],
  ["Un équilibre dérangé", "v₁ dépend de [A], v₂ dépend de [B].", "Δv₁ = 0,060·Δ[A].", "sens"],
  ["Quatre solutions que l'on dilue", "pH < 7 : acide ; pH > 7 : base.", "Pour log F = 2, C = 10⁻⁴ mol/L.", "dilu"]
 ],
 'entrainement-2': [
  ["National 2025 – normale", "Na⁺ conduit aussi : [Na⁺] = C.", "[CH₃COO⁻] = (1 − τ)·C.", "cond"],
  ["Quatre départs, quatre graphes", "Regarde v₁ et v₂ à t = 0.", "Réaction totale : v₂ = 0.", "sens"],
  ["Préparer une solution de pH donné", "Sur la deuxième courbe, τ·C = 10⁻³ mol/L.", "Dilution : C₀·V₀ = C·V.", "dilu"],
  ["National 2020 – rattrapage", "À l'équivalence : C_A·V_A = C_B·V_BE.", "M = 14n + 46.", "ph"],
  ["Du taux aux deux constantes", "À l'équilibre, {{dx|dt}} = 0.", "La tangente donne k₁ + k₂ et τ donne k₁.", "preuve"],
  ["L'ion hydrogénocarbonate", "HCO₃⁻ peut capter ou céder H⁺.", "2HCO₃⁻ : x_max = {{n₀|2}}.", "bilan"],
  ["National 2017 – normale", "[H₃O⁺] = {{x_f|V₁}}.", "C = 40 mol/m³.", "cond"],
  ["Une solution très, très diluée", "Les ions sont H₃O⁺, HO⁻ et Cl⁻.", "[HO⁻] = {{10⁻¹⁴|h}}.", "preuve"],
  ["Un triangle et une courbe", "Trouve le réactif limitant pour chaque volume.", "Compare n_f à n_max pour calculer τ.", "bilan"],
  ["Un jeu de billes pour comprendre l'équilibre", "bₙ = 100 − aₙ.", "Calcule aₙ₊₁ − 20.", "preuve"]
 ]
};
SIMS['2bac/sm/deux-sens'] = 'deu';
// 2ème Bac SM – Suivi temporel d'une transformation chimique – Vitesse de réaction
FLASH['2bac/sm/suivi-temp'] = [
 {r:"Vitesse volumique ?", v:"v = {{1|V}}·{{dx|dt}}."},
 {r:"v avec un produit C de coefficient c ?", v:"v = {{1|c}}·{{d[C]|dt}}."},
 {r:"v avec un réactif A de coefficient a ?", v:"v = −{{1|a}}·{{d[A]|dt}}."},
 {r:"Grandeur affine : expression de x ?", v:"x = x_f·{{Y − Y₀|Y_f − Y₀}}."},
 {r:"Grandeur affine : valeur à t½ ?", v:"{{Y₀ + Y_f|2}}."},
 {r:"Grandeur affine : expression de v ?", v:"v = {{x_f|V·(Y_f − Y₀)}}·{{dY|dt}}."},
 {r:"x = x_f·(1 − e⁻ᵏᵗ) : vitesse ?", v:"v = {{k|V}}·(x_f − x)."},
 {r:"x = x_f·(1 − e⁻ᵏᵗ) : t½ ?", v:"{{ln 2|k}}."},
 {r:"x = x_f·(1 − e⁻ᵏᵗ) : avancement à t₁ = {{1|k}} ?", v:"63 % de x_f."},
 {r:"[A] = C₀·e⁻ᵏᵗ : que tracer pour avoir une droite ?", v:"ln({{C₀|[A]}}) en fonction de t : la pente est k."},
 {r:"{{1|[A]}} = {{1|C₀}} + k·t : que tracer ?", v:"{{1|[A]}} en fonction de t : la pente est k."},
 {r:"{{1|[A]}} = {{1|C₀}} + k·t : t½ ?", v:"{{1|k·C₀}}."},
 {r:"Durée pour consommer 75 % (loi exponentielle) ?", v:"2·t½."},
 {r:"Durée pour consommer 75 % (loi en {{1|[A]}}) ?", v:"3·t½."},
 {r:"Tout est gazeux : méthode ?", v:"Écrire n_total en fonction de x, puis {{P|P₀}} = {{n_total|n₀}}."},
 {r:"Avancement avec ΔP, un gaz de coefficient c ?", v:"x = {{ΔP·V_g|c·R·T}}."},
 {r:"Effet d'un ajout d'eau sur x ?", v:"Aucun à cet instant ; ensuite la réaction est plus lente."},
 {r:"Vitesse sans tangente ?", v:"Pente entre les deux dates voisines."},
 {r:"Pourquoi une courbe en S ?", v:"Un produit formé accélère la réaction."},
 {r:"Deux volumes à ne pas confondre ?", v:"V_g, le gaz, pour x ; V, la solution, pour v."}
];
ESSENTIEL['2bac/sm/suivi-temp'] = [
 "v = −{{1|a}}·{{d[A]|dt}} = {{1|c}}·{{d[C]|dt}} : un seul v pour toutes les espèces.",
 "Si Y = α + β·x : Y(t½) = {{Y₀ + Y_f|2}}, sans connaître α ni β.",
 "Une loi exponentielle donne t½ = {{ln 2|k}} et v proportionnelle à x_f − x.",
 "Pour vérifier une loi, on trace la grandeur qui donne une droite.",
 "Tout est gazeux : compter n_total, puis utiliser {{P|P₀}}.",
 "Ajouter de l'eau ou chauffer ne change pas x_max d'une réaction totale."
];
METHODES['2bac/sm/suivi-temp'] = [
 {id:'especes', titre:"Relier v à la concentration d'une espèce", quand:"On donne une courbe de concentration.",
  etapes:["Écrire n = n₀ − a·x ou n = c·x.", "Diviser par V, puis dériver.", "Isoler v : diviser par le coefficient, avec un signe − pour un réactif."],
  exemple:"n(Cu²⁺) = 3x, donc v = {{1|3}}·{{d[Cu²⁺]|dt}}.",
  piege:"Diviser encore par V quand on utilise déjà une concentration.",
  ex:"Application 1 : Ex 2, 4, 5 · Travail 1 : Ex 5, 6 · Entraînement 1 : Ex 3 · Entraînement 2 : Ex 1, 3"},
 {id:'affine', titre:"Utiliser la règle de la moyenne", quand:"On mesure G, σ, P, V ou n.",
  etapes:["Montrer que Y = α + β·x.", "Lire Y₀ et Y_f.", "Calculer {{Y₀ + Y_f|2}} et lire t½.", "Vitesse : v = {{x_f|V·(Y_f − Y₀)}}·{{dY|dt}}."],
  exemple:"G passe de 2,50 à 1,31 mS : G(t½) ≈ 1,9 mS.",
  piege:"Prendre {{Y₀|2}} ou {{Y_f|2}} sans vérifier.",
  ex:"Application 1 : Ex 3 · Travail 1 : Ex 1 · Entraînement 1 : Ex 5, 7 · Entraînement 2 : Ex 5, 6, 9"},
 {id:'gaz', titre:"Exploiter une pression ou un volume de gaz", quand:"Un gaz est formé ou consommé.",
  etapes:["Compter le gaz avec le tableau d'avancement.", "Tout est gazeux : {{P|P₀}} = {{n_total|n₀}}.", "Sinon : n(gaz) = {{ΔP·V_g|R·T}} ou {{V(gaz)|V_m}}.", "Convertir en Pa, m³ et K."],
  exemple:"C₂H₄ + H₂ → C₂H₆ avec 2n₀ de H₂ : {{P_f|P₀}} = {{2|3}}.",
  piege:"Oublier le coefficient du gaz.",
  ex:"Application 2 : Ex 1, 4 · Travail 1 : Ex 2, 4 · Travail 2 : Ex 2, 3, 6 · Entraînement 1 : Ex 9 · Entraînement 2 : Ex 8"},
 {id:'droite', titre:"Vérifier une loi avec une droite", quand:"L'énoncé propose une loi.",
  etapes:["Transformer la loi : ln ou inverse.", "Tracer la nouvelle grandeur en fonction du temps.", "La pente donne k ; l'ordonnée à l'origine donne C₀.", "Établir t½ avec la loi."],
  exemple:"{{1|[HO⁻]}} = 25 + 1,25·t : C₀ = 40 mmol/L, t½ = 20 min.",
  piege:"Oublier l'unité de k.",
  ex:"Application 2 : Ex 2, 3 · Travail 1 : Ex 3 · Travail 2 : Ex 4, 5 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 7"},
 {id:'preuve', titre:"Démontrer un résultat général", quand:"On demande « montrer que ».",
  etapes:["Partir de la définition de v ou de t½.", "Garder les lettres jusqu'au bout.", "Remplacer x par {{x_f|2}} pour t½.", "Vérifier l'unité, puis le graphe."],
  exemple:"Croisement : n₀ − a·x = b·x, donc x = {{n₀|a + b}}.",
  piege:"Remplacer par des nombres trop tôt.",
  ex:"Application 1 : Ex 1 · Entraînement 1 : Ex 1, 6 · Entraînement 2 : Ex 2, 4, 10"},
 {id:'dosage', titre:"Exploiter des dosages ou des mesures en tableau", quand:"On donne V_E ou une concentration à plusieurs dates.",
  etapes:["Écrire la relation à l'équivalence.", "Chercher un rapport : les constantes se simplifient.", "Tracer la courbe ou la droite.", "Lire t½ dans le tableau quand c'est possible."],
  exemple:"{{V_E|V₀}} = {{[H₂O₂]|C₀}} : ni C ni V_p ne sont nécessaires.",
  piege:"Oublier la trempe ou le volume du prélèvement.",
  ex:"Travail 2 : Ex 1 · Entraînement 1 : Ex 2, 8, 10"}
];
AIDES['2bac/sm/suivi-temp'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Calcule x_max avec le coefficient 2.", "{{dx|dt}} = V·v.", "preuve"],
  ["Une seule vitesse pour toutes les espèces", "n(Br₂) = 3x.", "Pour H₃O⁺, le coefficient est 6.", "especes"],
  ["La règle de la moyenne", "Écris G₀ et G_f avec a, b et x_f.", "Pour la question 4, utilise la relation de la question 1.", "affine"],
  ["Les ions fer changent de couleur", "n(Fe²⁺) = 2x.", "[Fe³⁺] + [Fe²⁺] est constante.", "especes"],
  ["National 2018 – rattrapage", "n(ClO⁻) = C₀·V − 2x.", "v = −{{1|2}}·{{d[ClO⁻]|dt}}.", "especes"]
 ],
 'application-2': [
  ["Un gaz qui en donne deux", "n_total = n₀ + x.", "dP en pascals : 500 hPa = 5·10⁴ Pa.", "gaz"],
  ["Une droite pour trouver une loi", "L'ordonnée à l'origine est ln(C₀).", "Dérive C₀·e⁻ᵏᵗ.", "droite"],
  ["La vitesse en fonction de l'avancement", "La vitesse est nulle à la fin : x = x_max.", "V = {{dx|dt}} divisé par v.", "droite"],
  ["National 2019 – normale", "n(CO₂) = x.", "Garde V(CO₂) en m³ et V_S en m³.", "gaz"]
 ],
 'travail-1': [
  ["Une cellule de constante inconnue", "Na⁺ ne réagit pas, mais il conduit.", "À la fin, x = n₂.", "affine"],
  ["National 2013 – rattrapage", "n_T = n₀ + 3x.", "Divise les deux équations des gaz.", "gaz"],
  ["L'inverse de la concentration", "L'ordonnée à l'origine est {{1|C₀}}.", "À 75 %, il reste {{C₀|4}}.", "droite"],
  ["Identifier un métal avec une pression", "n(H₂) = {{z|2}}·n(M).", "M et z vont ensemble : calcule {{M|z}} pour chaque métal.", "gaz"],
  ["National 2019 – rattrapage", "[CH₃COO⁻] = {{x|V_T}}.", "La plus petite valeur de t½ donne la température la plus élevée.", "especes"],
  ["Une courbe en forme de S", "La pente change au cours du temps.", "La tangente est la plus inclinée à t½.", "especes"]
 ],
 'travail-2': [
  ["Trouver la loi sans calculer les concentrations", "2 MnO₄⁻ réagissent avec 5 H₂O₂.", "{{V_E|V₀}} = {{[H₂O₂]|C₀}}.", "dosage"],
  ["Une bouteille « 10 volumes »", "1 L de solution libère 10 L de O₂.", "La solution étudiée est diluée 10 fois.", "gaz"],
  ["National 2024 – rattrapage", "Le gaz occupe V − V₀.", "La tangente donne {{dP|dt}} en Pa/min.", "gaz"],
  ["Trouver l'effet de chaque concentration", "Compare deux mélanges où une seule concentration change.", "L'ajout d'eau divise les deux concentrations par 2.", "droite"],
  ["Deux droites, deux températures", "Au départ, il n'y a pas d'ions : σ est proportionnelle à x.", "À t½, y = ln 2.", "droite"],
  ["Une pression qui diminue", "n_total = 3n₀ − x.", "L'éthène est limitant.", "gaz"]
 ],
 'entrainement-1': [
  ["Cinq résultats à démontrer", "La dérivée de e⁻ᵏᵗ est −k·e⁻ᵏᵗ.", "e^(−n·ln 2) = {{1|2ⁿ}}.", "preuve"],
  ["National 2026 – rattrapage", "Chaque tube contient le dixième de S.", "n_E est une fonction affine de V_BE.", "dosage"],
  ["Le cuivre et l'acide nitrique", "n(Cu²⁺) = 3x et n(NO) = 2x.", "La quantité de cuivre qui a réagi est égale à n(Cu²⁺).", "especes"],
  ["Choisir le bon axe", "Divise [NO₂] par 5 : que devient v ?", "n_total = n₀ + x.", "droite"],
  ["La transformation de l'urée", "100 mL = 1,0·10⁻⁴ m³.", "À 5,0 mmol/L, il reste un quart de l'urée.", "affine"],
  ["L'oubli de la trempe", "x_e(t) = x(t + 5).", "Résous x_e = {{x_f|2}}.", "preuve"],
  ["National 2018 – normale", "À t½, n(E) est au milieu entre 600 et 400 mmol.", "Sans catalyseur, la réaction est plus lente.", "affine"],
  ["Le bleu qui revient", "1 I₂ consomme 2 S₂O₃²⁻.", "Le bleu n° 4 correspond à x = 2,0 mmol.", "dosage"],
  ["L'alliage magnésium-aluminium", "1 Mg donne 1 H₂ ; 2 Al donnent 3 H₂.", "Deux inconnues : la masse et le gaz donnent deux équations.", "gaz"],
  ["Calculer une vitesse sans tracer de tangente", "À t = 5 min, utilise les valeurs à 0 et à 10 min.", "Calcule {{v|[S]}} pour chaque date.", "dosage"]
 ],
 'entrainement-2': [
  ["Six allures à reconnaître", "Regarde la valeur au départ et la limite.", "Un réactif en excès ne disparaît pas.", "especes"],
  ["Une courbe étirée dans le temps", "Remplace t par t½(θ₂) dans la relation.", "La dérivée de x₁(α·t) contient le facteur α.", "preuve"],
  ["National 2012 – rattrapage", "n_E = n_i − x.", "Compare les concentrations dans le tube et dans le bécher.", "especes"],
  ["Ajouter de l'eau pendant la réaction", "n = [I₂] × volume du mélange.", "Le volume passe de 200 à 400 mL.", "preuve"],
  ["Trois graphes, une seule réaction", "Il reste 3,0 mmol de zinc.", "n(H₃O⁺) = 2·x_max au départ.", "affine"],
  ["National 2015 – rattrapage", "n_r = n₁ − x.", "n_r(t½) est au milieu entre 0,20 et 0,08 mol.", "affine"],
  ["Conserver l'eau de Javel", "L'ordonnée à l'origine est {{1|C₀}}.", "80 % de C₀ : {{1|0,40}} = 2,5 L/mol.", "droite"],
  ["Préparer l'expérience pour protéger le capteur", "n(H₂) = {{m|M}}.", "m est proportionnelle à ΔP.", "gaz"],
  ["National 2013 – normale", "La limite de la courbe est x_f.", "V = V_A + V_B, avec V_B = {{m_B|ρ_B}}.", "affine"],
  ["Où se croisent les courbes ?", "Au croisement, n₀ − a·x = b·x.", "x(t½) = {{n₀|2a}}.", "preuve"]
 ]
};
SIMS['2bac/sm/suivi-temp'] = 'cin';
// 2ème Bac SM – Transformations lentes et transformations rapides
FLASH['2bac/sm/lentes'] = [
 {r:"Oxydant ?", v:"Espèce qui peut gagner des électrons."},
 {r:"Réducteur ?", v:"Espèce qui peut donner des électrons."},
 {r:"Dismutation ?", v:"Réaction où la même espèce est l'oxydant et le réducteur."},
 {r:"Couples de l'eau oxygénée ?", v:"H₂O₂/H₂O et O₂/H₂O₂."},
 {r:"Équation générale avec deux couples ?", v:"n₂ Ox₁ + n₁ Red₂ → n₂ Red₁ + n₁ Ox₂."},
 {r:"Bilan d'électrons dans un mélange stœchiométrique ?", v:"n₁·n(Ox₁) = n₂·n(Red₂)."},
 {r:"Demi-équation MnO₄⁻/Mn²⁺ ?", v:"MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O."},
 {r:"Demi-équation Cr₂O₇²⁻/Cr³⁺ ?", v:"Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O."},
 {r:"Demi-équation S₄O₆²⁻/S₂O₃²⁻ ?", v:"S₄O₆²⁻ + 2e⁻ ⇌ 2S₂O₃²⁻."},
 {r:"Transformation rapide ?", v:"Elle semble terminée dès le contact des réactifs."},
 {r:"Transformation lente ?", v:"On peut suivre son évolution pendant un temps assez long."},
 {r:"Facteur cinétique ?", v:"Grandeur qui change la durée d'une transformation."},
 {r:"Deux facteurs cinétiques ?", v:"La température et la concentration initiale des réactifs."},
 {r:"Trempe ?", v:"Refroidissement brusque, souvent avec dilution, qui arrête pratiquement la réaction."},
 {r:"Effet de l'eau glacée sur les concentrations ?", v:"Elles sont divisées par 1 + {{V_e|V_p}}."},
 {r:"Effet de l'eau glacée sur les quantités ?", v:"Aucun."},
 {r:"Horloge chimique ?", v:"Une réaction rapide consomme I₂ ; le bleu apparaît quand le thiosulfate est épuisé."},
 {r:"Concentration initiale dans un mélange ?", v:"{{C₁·V₁|V_total}}."},
 {r:"Effet de la température sur x_max d'une réaction totale ?", v:"Aucun."},
 {r:"Que signifie un saut à t = 0 ?", v:"Une réaction rapide a eu lieu dès le contact."}
];
ESSENTIEL['2bac/sm/lentes'] = [
 "n₂ Ox₁ + n₁ Red₂ → n₂ Red₁ + n₁ Ox₂ : autant d'électrons gagnés que perdus.",
 "Dismutation : la même espèce est l'oxydant et le réducteur.",
 "Facteurs cinétiques : la température et les concentrations initiales.",
 "Ajouter de l'eau : les concentrations diminuent, les quantités ne changent pas.",
 "Trempe : elle refroidit et dilue ; la réaction est pratiquement arrêtée.",
 "La durée et l'état final sont deux questions différentes."
];
METHODES['2bac/sm/lentes'] = [
 {id:'redox', titre:"Écrire une équation d'oxydoréduction", quand:"On donne deux couples.",
  etapes:["Écrire chaque demi-équation avec le réactif à gauche.", "Équilibrer O avec H₂O, puis H avec H⁺, puis les charges avec e⁻.", "Multiplier pour avoir le même nombre d'électrons.", "Additionner et simplifier."],
  exemple:"3ClO⁻ → 2Cl⁻ + ClO₃⁻ : 4 électrons échangés.",
  piege:"Oublier de simplifier H⁺ et H₂O.",
  ex:"Application : Ex 2 · Travail : Ex 1, 6, 8"},
 {id:'limitant', titre:"Trouver le réactif limitant d'un mélange", quand:"On donne des volumes et des concentrations.",
  etapes:["Calculer n = C·V pour chaque réactif.", "Diviser par le coefficient.", "Le plus petit résultat est x_max.", "Mélange stœchiométrique : les deux résultats sont égaux."],
  exemple:"C₁ = 0,050, C₂ = 0,20 mol/L, avec H₂O₂ + 2I⁻ : {{V₂|V₁}} = 0,50.",
  piege:"Utiliser la concentration de la solution à la place de celle du mélange.",
  ex:"Application : Ex 3 · Travail : Ex 5, 7"},
 {id:'trempe', titre:"Exploiter une trempe", quand:"On verse un prélèvement dans l'eau glacée.",
  etapes:["Séparer concentration et quantité.", "Calculer la dilution : 1 + {{V_e|V_p}}.", "Passer du prélèvement au mélange : multiplier par {{V|V_p}}."],
  exemple:"10 mL dans 40 mL : concentrations divisées par 5, quantité inchangée.",
  piege:"Dire que la quantité est divisée.",
  ex:"Application : Ex 1 · Travail : Ex 2"},
 {id:'facteur', titre:"Exploiter l'effet d'un facteur cinétique", quand:"On compare des durées.",
  etapes:["Vérifier qu'un seul facteur change.", "Comparer deux expériences : par combien la durée est-elle divisée ?", "Chercher un produit constant ou une droite.", "Séparer la durée et l'état final."],
  exemple:"Δt·[I⁻]₀·[S₂O₈²⁻]₀ est constant : {{1|Δt}} est proportionnel au produit.",
  piege:"Croire que la température change x_max.",
  ex:"Application : Ex 4, 5 · Travail : Ex 3, 4"}
];
AIDES['2bac/sm/lentes'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Écris les deux couples de H₂O₂.", "Compare les concentrations dans le mélange, pas les volumes.", "trempe"],
  ["Une espèce qui réagit avec elle-même", "Écris une demi-équation dans chaque sens.", "Pour ClO₃⁻/ClO⁻, il y a 4 électrons.", "redox"],
  ["Choisir les volumes", "Compare C₁·V₁ et {{C₂·V₂|2}}.", "Pour la question 3, exprime V₁ en fonction de V.", "limitant"],
  ["Tout mesurer à la même date", "x₅ est l'avancement à 5 min, pas l'avancement final.", "Le palier donne x_max.", "facteur"],
  ["National 2022 – rattrapage", "Cherche l'expérience la plus rapide.", "Compare aussi la limite de chaque courbe.", "facteur"]
 ],
 'travail-1': [
  ["La règle des électrons", "Multiplie la première demi-équation par n₂, la seconde par n₁.", "Un ion Cr₂O₇²⁻ gagne 6 électrons.", "redox"],
  ["La trempe, avec des nombres", "n = C·V : l'eau ne change pas n.", "Chaque baisse de 10 °C double la durée : 40 °C donnent 2⁴.", "trempe"],
  ["Trouver une loi avec l'horloge chimique", "Le bleu apparaît quand il n'y a plus de thiosulfate.", "Compare des mélanges où une seule concentration change.", "facteur"],
  ["Durée et température : une droite", "Prends deux points éloignés sur la droite.", "Calcule le rapport Δt(θ) sur Δt(θ + 10).", "facteur"],
  ["Le sommet du triangle", "À gauche du sommet, x_max = C₁·V₁.", "À droite, V₂ = V − V₁.", "limitant"],
  ["Une réaction rapide, puis une réaction lente", "Le saut correspond à la réaction avec Fe²⁺.", "Après le saut, il reste 1,0 mmol de MnO₄⁻.", "redox"],
  ["La coque d'un bateau", "La plaque rouille sur deux faces.", "Masse = masse volumique × volume.", "limitant"],
  ["National 2024 – rattrapage", "Couples : H₂O₂/H₂O et O₂/H₂O₂.", "x_max = {{C₀·V₀|2}}.", "redox"]
 ]
};
// 2ème Bac PC – Ondes mécaniques progressives périodiques
FLASH['2bac/pc/ondes-perio'] = [
 {r:"Onde progressive périodique ?", v:"Le mouvement de la source se répète identique à lui-même à intervalles de temps égaux."},
 {r:"Onde sinusoïdale ?", v:"L'élongation de la source est une fonction sinusoïdale du temps."},
 {r:"Définition de la période T ?", v:"La plus petite durée au bout de laquelle un point se retrouve dans le même état de mouvement."},
 {r:"Définition de la fréquence ?", v:"Le nombre de périodes par seconde : N = {{1|T}}, en hertz."},
 {r:"Définition de la longueur d'onde ?", v:"La distance parcourue par l'onde pendant une période T."},
 {r:"Relation entre λ, v et N ?", v:"λ = v·T = {{v|N}}."},
 {r:"Sur quelle courbe lit-on T ?", v:"Sur la courbe en fonction du temps : y(t)."},
 {r:"Sur quelle courbe lit-on λ ?", v:"Sur la photo de la corde : y en fonction de x."},
 {r:"Qu'est-ce qui impose la fréquence ?", v:"La source. Elle ne change pas quand l'onde change de milieu."},
 {r:"Points en phase ?", v:"d = k·λ, avec k entier."},
 {r:"Points en opposition de phase ?", v:"d = (2k+1)·{{λ|2}}, avec k entier."},
 {r:"Combien de λ entre la 1re et la 6e crête ?", v:"5λ : on compte les intervalles."},
 {r:"Condition d'immobilité apparente ?", v:"N = k·N_e, avec k entier non nul."},
 {r:"Que voit-on si N_e est un peu plus petite que N ?", v:"L'onde semble avancer lentement, dans le sens réel."},
 {r:"Que voit-on si N_e est un peu plus grande que N ?", v:"L'onde semble reculer lentement."},
 {r:"Qu'est-ce que la diffraction ?", v:"La modification de la forme et de la direction de l'onde par une ouverture ou un obstacle de petite dimension."},
 {r:"Condition d'une diffraction nette ?", v:"La largeur a est inférieure ou voisine de λ."},
 {r:"Que change la diffraction ?", v:"La forme de l'onde. N, v et λ ne changent pas dans le même milieu."},
 {r:"Milieu dispersif ?", v:"Un milieu où la célérité de l'onde dépend de sa fréquence."},
 {r:"Un exemple de milieu dispersif et un exemple non dispersif ?", v:"La surface de l'eau est dispersive ; l'air ne l'est pas pour le son."}
];
ESSENTIEL['2bac/pc/ondes-perio'] = [
 "Une onde périodique a deux périodicités : T dans le temps et λ dans l'espace.",
 "N = {{1|T}} et λ = v·T = {{v|N}}.",
 "La source impose la fréquence ; quand le milieu change, v et λ changent.",
 "En phase : d = k·λ. En opposition de phase : d = (2k+1)·{{λ|2}}.",
 "Diffraction nette si a est inférieure ou voisine de λ ; N, v et λ ne changent pas.",
 "Milieu dispersif : la célérité dépend de la fréquence. Stroboscope : immobilité si N = k·N_e."
];
METHODES['2bac/pc/ondes-perio'] = [
 {id:'lire', titre:"Lire T et λ, puis calculer v", quand:"On donne une courbe, une photo de la corde ou un oscillogramme.",
  etapes:["Regarder l'axe horizontal : temps ou distance ?", "Temps : lire T, puis N = {{1|T}}. Distance : lire λ.", "Pour plus de précision, mesurer plusieurs périodes ou plusieurs λ.", "Calculer v = λ·N."],
  exemple:"T = 0,04 s et λ = 0,40 m : v = {{0,40|0,04}} = 10 m/s.",
  piege:"Compter les crêtes au lieu des intervalles.",
  ex:"Application 1 : Ex 2, 3, 6 · Application 2 : Ex 2, 3, 6 · Travail 2 : Ex 1, 8 · Entraînement 1 : Ex 6"},
 {id:'phase', titre:"Comparer les mouvements de deux points", quand:"On donne leur distance d ou leur retard τ.",
  etapes:["Calculer {{d|λ}} ou {{τ|T}}.", "Nombre entier : les points sont en phase.", "Entier et demi : ils sont en opposition de phase.", "Sinon, ils ne sont ni en phase ni en opposition."],
  exemple:"d = 30 cm et λ = 20 cm : {{30|20}} = 1,5 ; opposition de phase.",
  piege:"Arrondir le rapport pour obtenir un entier.",
  ex:"Application 1 : Ex 4 · Travail 1 : Ex 1, 7 · Travail 2 : Ex 3 · Entraînement 1 : Ex 5, 8 · Entraînement 2 : Ex 4, 10, 11"},
 {id:'aspect', titre:"Dessiner la corde à un instant t", quand:"On donne le mouvement de la source et la célérité.",
  etapes:["Calculer λ = v·T et le front x_f = v·t.", "Calculer le nombre de motifs : {{x_f|λ}}.", "Partir du front : la corde est au-dessus de l'axe si S a commencé vers le haut.", "Dessiner jusqu'à S ; la corde est au repos après le front."],
  exemple:"v = 10 m/s, T = 0,04 s, t = 0,09 s : front à 0,90 m, soit 2,25 λ.",
  piege:"Dessiner à partir de S sans vérifier la forme au front.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 1 · Entraînement 1 : Ex 2, 9 · Entraînement 2 : Ex 2"},
 {id:'strobo', titre:"Exploiter un stroboscope", quand:"L'onde paraît immobile, avance ou recule lentement.",
  etapes:["Entre deux éclairs, l'onde avance de {{v|N_e}} = {{N|N_e}}·λ.", "Immobilité si {{N|N_e}} est un entier.", "La plus grande fréquence d'immobilité est N_e = N.", "Un peu plus que kλ : avance lente ; un peu moins : recul lent."],
  exemple:"N = 60 Hz : immobilité pour 60, 30, 20 Hz…",
  piege:"Prendre N_e = 2N : l'onde n'avance que de {{λ|2}}.",
  ex:"Application 2 : Ex 4 · Travail 1 : Ex 8 · Entraînement 1 : Ex 6 · Entraînement 2 : Ex 3"},
 {id:'diffraction', titre:"Reconnaître une diffraction", quand:"L'onde rencontre une ouverture ou un obstacle.",
  etapes:["Calculer λ = {{v|N}}.", "Comparer la largeur a à λ, dans la même unité.", "a inférieure ou voisine de λ : diffraction nette, ondes circulaires.", "Écrire que N, v et λ ne changent pas."],
  exemple:"Houle : λ = 70 m et a = 60 m : la houle est diffractée.",
  piege:"Dire que la longueur d'onde change après l'ouverture.",
  ex:"Application 1 : Ex 5 · Travail 1 : Ex 2, 5 · Entraînement 1 : Ex 1 · Entraînement 2 : Ex 6, 7"},
 {id:'dispersion', titre:"Dire si un milieu est dispersif", quand:"On donne λ ou v pour plusieurs fréquences, ou une relation.",
  etapes:["Calculer v = λ·N pour chaque fréquence.", "v change avec N : milieu dispersif.", "v est constante : milieu non dispersif.", "Avec une relation : chercher si v dépend de N, de T ou de λ."],
  exemple:"Eau : 20 Hz et 11,9 mm donnent 0,24 m/s ; 80 Hz et 4,2 mm donnent 0,34 m/s : dispersif.",
  piege:"Conclure avec deux milieux différents au lieu de deux fréquences.",
  ex:"Application 2 : Ex 3 · Travail 1 : Ex 4, 6, 7 · Travail 2 : Ex 4, 5 · Entraînement 1 : Ex 3, 7 · Entraînement 2 : Ex 5, 9"}
];
AIDES['2bac/pc/ondes-perio'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relis la définition de λ.", "En phase : distance égale à k·λ.", "phase"],
  ["Compléter un tableau", "N = {{1|T}} et λ = {{v|N}}.", "Convertis ms, kHz et cm avant de calculer.", "lire"],
  ["Deux courbes, deux périodicités", "Regarde le nom et l'unité de l'axe horizontal.", "v = {{λ|T}}.", "lire"],
  ["En phase ou en opposition ?", "Lis la distance entre deux minimums voisins.", "Entier : en phase ; entier et demi : en opposition.", "phase"],
  ["Une vague devant une ouverture", "Compare a et λ.", "N = {{v|λ}} avec λ en mètres.", "diffraction"],
  ["National 2019 – normale", "1,5 cm est la distance entre deux crêtes voisines.", "Sur la figure, SM = 2λ.", "lire"]
 ],
 'application-2': [
  ["QCM justifié", "λ = {{v|N}}.", "Si v est constante, λ et N varient en sens inverse.", "lire"],
  ["Le son d'un diapason", "Compte les divisions d'une période.", "Dans l'eau, la fréquence reste la même.", "lire"],
  ["Des rides circulaires", "Compte les intervalles, pas les crêtes.", "Compare les deux célérités.", "dispersion"],
  ["Une corde sous le stroboscope", "Immobilité : N = k·N_e.", "À 59 Hz, l'onde avance d'un peu plus que λ.", "strobo"],
  ["Dessiner la corde à un instant donné", "x_f = v·t_1.", "Commence le dessin par le front.", "aspect"],
  ["National 2022 – rattrapage", "M commence à bouger à l'instant τ.", "v = {{L|τ}} avec L en mètres.", "lire"]
 ],
 'travail-1': [
  ["De la source à la corde", "λ = v·T et x_f = v·t.", "Calcule {{τ|T}} pour comparer M et S.", "aspect"],
  ["National 2009 – rattrapage", "V = {{λ|T}} avec λ = 70 m.", "Compare a = 60 m à λ.", "diffraction"],
  ["Mesurer la longueur d'onde des ultrasons", "Dix coïncidences : d = 10·λ.", "En opposition pour la première fois : d = {{λ|2}}.", "lire"],
  ["L'eau de la cuve est-elle dispersive ?", "v = λ·N avec λ en mètres.", "Regarde si v change avec N.", "dispersion"],
  ["Entendre derrière un mur", "Calcule λ pour chaque son.", "Le son dont λ est plus grande que a contourne la porte.", "diffraction"],
  ["La tension et la longueur d'onde", "Élève v = λ·N au carré.", "La pente est {{1|μ·N²}}.", "dispersion"],
  ["La bouée et la houle", "T = {{60|12}}.", "Calcule {{100|40}}.", "phase"],
  ["Le vibreur et le stroboscope", "La plus grande fréquence d'immobilité est N.", "Distance entre deux éclairs : {{v|N_e}}.", "strobo"]
 ],
 'travail-2': [
  ["National 2017 – normale", "Une division de la règle vaut 1 cm.", "t = {{x_f|v}}.", "lire"],
  ["Un ressort qui vibre", "Les spires bougent dans la direction du ressort.", "Mesure 4 intervalles entre zones comprimées.", "lire"],
  ["Deux points de la même corde", "Lis le décalage entre les deux courbes.", "v = {{MN|τ}}.", "phase"],
  ["Les ultrasons dans l'eau", "λ = v·T : la pente est v.", "v constante : milieu non dispersif.", "dispersion"],
  ["D'une zone profonde à une zone peu profonde", "La fréquence est imposée par le vibreur.", "v = λ·N dans chaque zone.", "dispersion"],
  ["Raisonner sans calculatrice", "λ = v·T.", "En phase : 8, 16, 24 cm…", "phase"],
  ["Corriger la copie d'un élève", "Vérifie d'abord la formule, puis les unités.", "De la 1re à la 5e crête : 4 intervalles.", "lire"],
  ["Le diapason et la flûte", "Un signal peut être périodique sans être sinusoïdal.", "Calcule {{1,02|λ}}.", "lire"]
 ],
 'entrainement-1': [
  ["National 2014 – normale", "v = √(g·h) avec h en mètres.", "Compare d = 100 km à λ = 120 km.", "diffraction"],
  ["De l'aspect de la corde au mouvement de la source", "Le front est à 0,70 m.", "La forme juste derrière le front donne le début du mouvement de S.", "aspect"],
  ["La houle du large", "v dépend de λ, donc de N.", "Remplace v par {{λ|T}} dans la relation.", "dispersion"],
  ["Les détails d'une échographie", "Durée de l'impulsion : 3T.", "Le second écho parcourt 2e de plus.", "lire"],
  ["Compter les coïncidences", "d = n·λ.", "Calcule {{0,425|λ}}.", "phase"],
  ["L'écran de la cuve à ondes", "Divise la distance lue sur l'écran par le grandissement.", "Compte les intervalles entre les bandes.", "lire"],
  ["Un séisme qui s'étale", "Lis v pour 20 s et pour 50 s.", "{{d|v_1}} − {{d|v_2}} = 100 s.", "dispersion"],
  ["Régler le mouvement d'un point", "Cherche les distances k·λ plus petites que 1,10 m.", "SA = k·λ et λ = {{v|N}}.", "phase"],
  ["Deux photos de la même corde", "L'onde a pu avancer de plusieurs λ en plus.", "Garde la valeur de k qui donne v < 20 m/s.", "aspect"],
  ["Mesurer la profondeur d'un chenal", "150 m correspondent à 5 intervalles.", "h = {{v²|g}}.", "dispersion"]
 ],
 'entrainement-2': [
  ["National 2020 – normale", "1 cm correspond à deux longueurs d'onde.", "τ = {{d|v}}.", "lire"],
  ["Du mouvement d'un point à la photo de la corde", "Le retard se lit au début du mouvement de M.", "S et M commencent leur mouvement dans le même sens.", "aspect"],
  ["Trouver une fréquence inconnue", "N est un multiple de 40 et de 60.", "À chaque éclair, l'onde semble avancer de {{N|N_e}}·λ − λ.", "strobo"],
  ["Deux cordes, un seul vibreur", "La fréquence est commune.", "μ est proportionnelle à {{1|v²}}.", "phase"],
  ["La célérité et la profondeur", "v² = g·h : la pente est g.", "Compare λ et h dans la même unité.", "dispersion"],
  ["Un bateau à l'abri ?", "θ = {{λ|a}} en radians.", "tan α = {{80|100}} pour le bateau.", "diffraction"],
  ["L'expérience de diffraction des ultrasons", "λ = {{v|N}}.", "La petite ouverture étale davantage l'onde.", "diffraction"],
  ["Pourquoi les vagues se serrent près de la plage", "La période ne change pas.", "λ = T·√(g·h).", "lire"],
  ["Les petites rides", "Remplace v par λ·N dans la relation au carré.", "Si N est 8 fois plus grande, λ³ est divisée par 64.", "dispersion"],
  ["Prévoir l'élongation d'un point", "y_M(t) = y_S(t − τ).", "Écris l'instant sous la forme n·T + une fraction de T.", "phase"],
  ["Une célérité à encadrer", "MP = k·λ = k·{{v|N}}.", "Garde la valeur de k qui donne v entre 20 et 30 m/s.", "phase"]
 ]
};
SIMS['2bac/pc/ondes-perio'] = 'per';
// 2ème Bac PC – Propagation d'une onde lumineuse
FLASH['2bac/pc/onde-lum'] = [
 {r:"Que montre la diffraction de la lumière ?", v:"Son aspect ondulatoire."},
 {r:"Quelle est la nature de l'onde lumineuse ?", v:"C'est une onde électromagnétique ; elle se propage aussi dans le vide."},
 {r:"Célérité de la lumière dans le vide ?", v:"c ≈ 3,00×10⁸ m/s."},
 {r:"Définition de l'écart angulaire θ ?", v:"L'angle entre le milieu de la tache centrale et la première extinction, vu depuis la fente."},
 {r:"Relation entre θ, λ et a ?", v:"θ = {{λ|a}}, avec θ en radians."},
 {r:"Relation entre θ, L et D ?", v:"θ ≈ {{L|2D}} pour un petit angle."},
 {r:"Largeur de la tache centrale ?", v:"L = {{2λ·D|a}}."},
 {r:"Que devient L si la fente est plus étroite ?", v:"L augmente."},
 {r:"Diamètre d'un fil avec un laser ?", v:"d = {{2λ·D|L}}."},
 {r:"Direction des taches de diffraction ?", v:"Elles sont alignées perpendiculairement à la fente."},
 {r:"Figure de diffraction en lumière blanche ?", v:"Un centre blanc et des bords colorés."},
 {r:"Lumière monochromatique ?", v:"Une lumière qui a une seule fréquence."},
 {r:"Lumière polychromatique ?", v:"Une lumière formée de plusieurs radiations, comme la lumière blanche."},
 {r:"Limites du spectre visible dans le vide ?", v:"400 nm (violet) et 800 nm (rouge)."},
 {r:"Relation entre λ₀ et la fréquence ν ?", v:"λ₀ = {{c|ν}}."},
 {r:"Définition de l'indice de réfraction ?", v:"n = {{c|v}} ; il n'a pas d'unité."},
 {r:"Longueur d'onde dans un milieu d'indice n ?", v:"λ = {{λ₀|n}}."},
 {r:"Que devient la couleur dans l'eau ?", v:"Elle ne change pas, car la fréquence ne change pas."},
 {r:"Milieu dispersif ?", v:"Un milieu où la célérité de la lumière dépend de sa fréquence."},
 {r:"Pourquoi le prisme sépare-t-il les couleurs ?", v:"L'indice du verre dépend de la fréquence : chaque couleur est déviée différemment."}
];
ESSENTIEL['2bac/pc/onde-lum'] = [
 "La diffraction montre l'aspect ondulatoire de la lumière, une onde électromagnétique.",
 "θ = {{λ|a}} et θ ≈ {{L|2D}}, donc L = {{2λ·D|a}}.",
 "Dans le vide : λ₀ = {{c|ν}} ; spectre visible de 400 nm à 800 nm.",
 "Indice : n = {{c|v}} ; dans le milieu, λ = {{λ₀|n}}.",
 "La fréquence et la couleur ne changent pas quand la lumière change de milieu.",
 "Le verre est dispersif : son indice dépend de la fréquence, et le violet est le plus dévié."
];
METHODES['2bac/pc/onde-lum'] = [
 {id:'diff', titre:"Exploiter une figure de diffraction", quand:"On cherche λ, la largeur a d'une fente ou le diamètre d d'un fil.",
  etapes:["Faire le schéma : a, D, L et θ.", "Écrire θ = {{λ|a}} et θ ≈ {{L|2D}}.", "Égaler les deux et isoler la grandeur cherchée.", "Tout convertir en mètres avant le calcul."],
  exemple:"L = 5,2 cm, D = 2,0 m, a = 50 µm : λ = {{a·L|2D}} = 650 nm.",
  piege:"Écrire θ = {{L|D}} : L est la largeur entière.",
  ex:"Application 1 : Ex 3, 6 · Application 2 : Ex 2, 5 · Travail 1 : Ex 2, 5, 8 · Travail 2 : Ex 1, 4 · Entraînement 2 : Ex 1, 3"},
 {id:'droite', titre:"Utiliser une droite L = f(…)", quand:"On donne L en fonction de {{1|a}}, de D ou de {{1|ν}}.",
  etapes:["Écrire L = {{2λ·D|a}}.", "Repérer la variable en abscisse ; le reste est la pente.", "Calculer la pente avec deux points éloignés, en unités SI.", "Isoler la grandeur cherchée."],
  exemple:"L = f({{1|a}}) : k = 2,0×10⁻⁶ m² et D = 1,60 m donnent λ = {{k|2D}} = 625 nm.",
  piege:"Oublier de convertir les cm ou les puissances de 10 des axes.",
  ex:"Travail 1 : Ex 1 · Travail 2 : Ex 2 · Entraînement 1 : Ex 1, 3, 4 · Entraînement 2 : Ex 2, 5"},
 {id:'comparer', titre:"Comparer deux figures", quand:"On change une seule grandeur : laser, fente, distance ou milieu.",
  etapes:["Écrire L = {{2λ·D|a}} dans les deux cas.", "Faire le rapport des deux largeurs.", "Simplifier les grandeurs qui ne changent pas.", "Calculer sans chercher les autres grandeurs."],
  exemple:"Même fente : λ₂ = 650 × {{4,2|5,2}} = 525 nm.",
  piege:"Oublier que L et a varient en sens inverse.",
  ex:"Travail 2 : Ex 5 · Entraînement 1 : Ex 2, 6 · Entraînement 2 : Ex 1, 4"},
 {id:'indice', titre:"Passer du vide à un milieu", quand:"On donne l'indice, la célérité ou la longueur d'onde.",
  etapes:["Écrire n = {{c|v}}.", "Dire que la fréquence ne change pas.", "Utiliser λ = {{λ₀|n}}.", "Vérifier : v < c et λ < λ₀."],
  exemple:"λ₀ = 600 nm et n = 1,5 : v = 2,0×10⁸ m/s et λ = 400 nm.",
  piege:"Trouver la couleur avec la longueur d'onde dans le milieu.",
  ex:"Application 1 : Ex 2, 4 · Application 2 : Ex 3, 4 · Travail 1 : Ex 3 · Travail 2 : Ex 3, 7 · Entraînement 1 : Ex 9"},
 {id:'dispersion', titre:"Montrer qu'un milieu est dispersif", quand:"On donne les indices, une courbe n = f(λ₀) ou deux radiations.",
  etapes:["Prendre deux radiations de fréquences différentes.", "Calculer v = {{c|n}} ou v = λ·ν pour chacune.", "Célérités différentes : le milieu est dispersif.", "Prisme : le violet a le plus grand indice, il est le plus dévié."],
  exemple:"v_r = 1,85×10⁸ m/s et v_j = 1,81×10⁸ m/s : le prisme est dispersif.",
  piege:"Confondre la dispersion et la diffraction.",
  ex:"Application 1 : Ex 5 · Travail 1 : Ex 7 · Travail 2 : Ex 8 · Entraînement 1 : Ex 1, 5, 10 · Entraînement 2 : Ex 6"},
 {id:'duree', titre:"Calculer une durée de trajet", quand:"Fibre optique, bloc de verre, aller et retour, oscillogramme.",
  etapes:["Oscillogramme : retard = nombre de divisions × sensibilité.", "Dans un milieu : v = {{c|n}}.", "Durée : Δt = {{d|v}} = {{n·d|c}}.", "Écho ou miroir : compter l'aller et le retour."],
  exemple:"200 m de fibre en 1,0 µs : v = 2,0×10⁸ m/s et n = 1,5.",
  piege:"Utiliser c au lieu de v dans le verre.",
  ex:"Application 2 : Ex 6 · Travail 1 : Ex 4, 6 · Travail 2 : Ex 6 · Entraînement 1 : Ex 8 · Entraînement 2 : Ex 6, 7, 9"}
];
AIDES['2bac/pc/onde-lum'] = {
 'application-1': [
  ["Vrai ou faux justifié", "La lumière du Soleil traverse le vide.", "Pense à la relation L = {{2λ·D|a}}.", "comparer"],
  ["Compléter un tableau", "λ₀ = {{c|ν}}.", "Convertis les nm en m avant de calculer.", "indice"],
  ["Lire une figure de diffraction", "Cherche les deux bords sombres de la tache centrale.", "a = {{λ|θ}}.", "diff"],
  ["De l'air au verre", "v = {{c|n}}.", "La fréquence est la même dans l'air et dans le verre.", "indice"],
  ["La lumière blanche et le prisme", "Regarde quel rayon s'écarte le plus.", "Compare les deux célérités.", "dispersion"],
  ["National 2017 – rattrapage", "θ = {{λ|d}} et θ ≈ {{L|2D}}.", "L est proportionnelle à λ.", "diff"]
 ],
 'application-2': [
  ["QCM justifié", "n = {{c|v}}.", "L est proportionnelle à D.", "indice"],
  ["Deux fentes, un seul laser", "Lis les deux bords de chaque tache.", "a = {{2λ·D|L}}.", "diff"],
  ["Trois milieux transparents", "Plus n est grand, plus v est petite.", "λ = {{λ₀|n}}.", "indice"],
  ["Visible ou invisible ?", "Calcule λ₀ = {{c|ν}}.", "Compare avec 400 nm et 800 nm.", "indice"],
  ["Un fil à la place de la fente", "Remplace a par d.", "Si D est divisée par 2, L aussi.", "diff"],
  ["National 2015 – normale", "Compte les divisions entre les deux signaux.", "n = {{c|v}} ; énergie du photon : E = {{h·c|λ}}.", "duree"]
 ],
 'travail-1': [
  ["Mesurer la longueur d'onde d'un laser", "Égale {{λ|a}} et {{L|2D}}.", "La pente est 2λ·D.", "droite"],
  ["National 2019 – rattrapage", "Quelle expression donne une longueur ?", "L est proportionnelle à λ.", "diff"],
  ["Mesurer un indice avec un laser", "n = {{sin i₁|sin i₂}}.", "La fréquence se calcule avec la longueur d'onde dans l'air.", "indice"],
  ["National 2010 – rattrapage", "Le retard se lit entre les débuts des deux signaux.", "τ' = {{n'·L|c}}.", "duree"],
  ["De la lumière blanche sur une fente", "Calcule L pour chaque couleur.", "Au centre, toutes les couleurs sont présentes.", "diff"],
  ["Un laser vers la Lune", "La lumière fait l'aller et le retour.", "Longueur de l'impulsion : c × durée.", "duree"],
  ["Le verre et les couleurs", "Lis n sur la courbe pour 400 nm et 700 nm.", "Δt = {{e·(n₄₀₀ − n₇₀₀)|c}}.", "dispersion"],
  ["Choisir la bonne fente", "La plus petite fente donne la plus grande tache.", "Isole a, puis calcule pour 10 cm et pour 3,0 cm.", "diff"]
 ],
 'travail-2': [
  ["National 2025 – rattrapage", "Dans le liquide, λ est divisée par n.", "n_L = {{L|L'}}.", "diff"],
  ["Contrôler le diamètre d'un fil", "L = 2λ·D × {{1|d}}.", "d = {{k|L}}, avec k la pente.", "droite"],
  ["Deux radiations dans le même verre", "ν = {{c|λ₀}}.", "La couleur dépend de la fréquence.", "indice"],
  ["National 2012 – rattrapage", "λ = {{a·L₁|2D}}.", "Pour le fil, remplace a par d.", "diff"],
  ["Prévoir sans calculatrice", "Écris L = {{2λ·D|a}}.", "Dans l'eau, λ est divisée par {{4|3}}.", "comparer"],
  ["Fibre optique ou onde radio ?", "Dans la fibre, v = {{c|n}}.", "Dans l'air, la radio va à la célérité c.", "duree"],
  ["Corriger la copie d'un élève", "Un indice est toujours supérieur ou égal à 1.", "θ part du centre de la tache, pas de son bord.", "indice"],
  ["Séparer le rouge et le violet", "sin i' = n × 0,5.", "1° = {{π|180}} rad.", "dispersion"]
 ],
 'entrainement-1': [
  ["National 2021 – normale", "v = λ·ν dans le prisme.", "La pente de L = f(D) est {{2λ|a}}.", "dispersion"],
  ["Deux lasers, une fente", "D et a sont les mêmes.", "λ₂ = λ₁ × {{L₂|L₁}}.", "comparer"],
  ["National 2008 – rattrapage", "θ = λ × {{1|a}} : la pente est λ.", "d = {{2λ·D|L₂}}.", "droite"],
  ["Le zéro de la règle est mal placé", "D = x + d₀.", "Pour x = 0, L = pente × d₀.", "droite"],
  ["La loi de l'indice", "A se lit à l'origine de l'axe horizontal.", "La pente est B, en m².", "dispersion"],
  ["On recule l'écran", "{{L₂|L₁}} = {{D + 0,80|D}}.", "a = {{λ|θ}}.", "comparer"],
  ["Voir et entendre", "Compare λ à la largeur de la porte.", "L'éclair arrive presque tout de suite.", "diff"],
  ["Le retard dû à un bloc transparent", "Dans le bloc : {{n·e|c}} ; dans l'air : {{e|c}}.", "n = 1 + pente × c.", "duree"],
  ["Le spectre visible sous l'eau", "ν = {{c|λ₀}}.", "La couleur suit la fréquence, pas λ dans l'eau.", "indice"],
  ["Un rayon de soleil dans un bassin", "sin i₂ = {{sin 60°|n}}.", "Garde plusieurs décimales pour les angles.", "dispersion"]
 ],
 'entrainement-2': [
  ["National 2023 – rattrapage", "{{λ|L}} garde la même valeur pour les deux radiations.", "λ = {{λ₀|n}} dans le milieu.", "comparer"],
  ["National 2013 – normale", "La pente de la droite est 2λ·D.", "Énergie : E = {{h·c|λ}}, puis divise par 1,6×10⁻¹⁹ pour l'avoir en eV.", "droite"],
  ["Le diamètre d'un cheveu et sa précision", "d diminue quand L augmente.", "À 4,00 m, L est deux fois plus grande.", "diff"],
  ["Reconnaître un liquide", "Dans le liquide, λ = {{λ₀|n}}.", "n = {{L_air|L}}.", "comparer"],
  ["Retrouver la célérité de la lumière", "Remplace λ₀ par {{c|ν}}.", "c = {{pente·a|2D}}.", "droite"],
  ["Deux signaux dans une fibre", "Compte les divisions entre les deux pics.", "Δt = {{(n₂ − n₁)·ℓ|c}}.", "dispersion"],
  ["L'expérience de Fizeau (1849)", "La roue a 1440 largeurs égales.", "La lumière parcourt 2d.", "duree"],
  ["La courbe d'un filtre", "Cherche les deux points à 40 % sur la courbe.", "Regarde la courbe à 650 nm.", "diff"],
  ["Un signal qui vient de l'espace", "λ = {{c|ν}} avec ν en Hz.", "Erreur sur la distance : c × erreur de temps.", "duree"],
  ["Quand la diffraction devient invisible", "À la limite, L = a₀.", "a₀² = 2λ·D.", "diff"]
 ]
};
SIMS['2bac/pc/onde-lum'] = 'lum';
SIMS['2bac/sm/noyaux'] = 'nuc';
SIMS['2bac/sm/equilibre'] = 'eqx';

FLASH['2bac/pc/equilibre'] = [
 {r:"Taux d'avancement final ?", v:"τ = {{x_f|x_{max}}} (entre 0 et 1) ; τ < 1 : transformation non totale, τ = 1 : totale."},
 {r:"Qu'est-ce qu'un équilibre dynamique ?", v:"Les réactions directe et inverse se poursuivent à la même vitesse : la composition reste constante à l'échelle macroscopique."},
 {r:"Quotient de réaction pour aA + bB ⇌ cC + dD ?", v:"Q_r = {{[C]^{c}·[D]^{d}|[A]^{a}·[B]^{b}}} ; ni solvant ni solide."},
 {r:"Définition de la constante d'équilibre ?", v:"K = Q_{r,éq} : même valeur pour tout état d'équilibre à T donnée."},
 {r:"De quoi dépend K ?", v:"Uniquement de l'équation de la réaction et de la température."},
 {r:"Sens d'évolution spontanée ?", v:"Q_{r,i} < K : sens direct ; Q_{r,i} > K : sens inverse ; Q_{r,i} = K : équilibre."},
 {r:"Réaction inverse et coefficients multipliés par n ?", v:"Inverse : {{1|K}} ; équation × n : K^{n}."},
 {r:"Acide faible AH dans l'eau : K ?", v:"K = {{[A^{−}][H_3O^{+}]|[AH]}} = {{C·τ^{2}|1 − τ}} = {{10^{−2pH}|C − 10^{−pH}}}."},
 {r:"Réactifs en proportions égales, A + B ⇌ C + D ?", v:"τ = {{√K|1 + √K}} (sans produits au départ)."},
 {r:"Excès d'un réactif ?", v:"Augmente τ (par rapport au réactif limitant) sans changer K."},
 {r:"Effet de la dilution sur un acide faible ?", v:"τ augmente quand C diminue : {{τ^{2}|1 − τ}} = {{K|C}} ; juste après dilution Q_{r,i} = {{K|n}} < K."},
 {r:"Conductivité d'une solution ?", v:"σ = Σλ_i[X_i] avec [X_i] en mol·m^{−3} ; pour un acide faible σ = (λ_{H_3O^{+}} + λ_{A^{−}})[H_3O^{+}]."},
 {r:"Mesure du pH et τ ?", v:"[H_3O^{+}] = 10^{−pH} ; τ = {{[H_3O^{+}]|C}} pour un monoacide faible."},
 {r:"Réaction quasi totale ?", v:"K ≥ 10^{4} environ : τ proche de 1."},
 {r:"Évolution de Q_r au cours du temps ?", v:"Q_r tend vers K en restant du même côté de K ; à l'équilibre Q_r = K."},
 {r:"Effet d'un catalyseur ?", v:"Accélère la transformation, ne modifie ni K ni l'état d'équilibre."},
 {r:"État final atteint dans les deux sens ?", v:"Un même équilibre peut être atteint à partir de compositions initiales différentes (réactifs seuls ou produits seuls)."},
 {r:"Étapes pour calculer un état d'équilibre ?", v:"Tableau d'avancement ⟹ K = Q_{r,éq} ⟹ équation en x ⟹ racine < x_{max} ⟹ composition ⟹ vérifier Q_{r,éq} = K."}
];

ESSENTIEL['2bac/pc/equilibre'] = [
 "τ = {{x_f|x_{max}}} ; Q_r = {{[C]^{c}[D]^{d}|[A]^{a}[B]^{b}}} (sans solvant ni solide) ; K = Q_{r,éq}.",
 "K ne dépend que de l'équation et de T : inverse {{1|K}} ; × n : K^{n}.",
 "Q_{r,i} < K : sens direct ; Q_{r,i} > K : sens inverse ; équilibre : Q_r = K.",
 "Acide faible : K = {{C·τ^{2}|1 − τ}} = {{10^{−2pH}|C − 10^{−pH}}} ; dilution : τ augmente ; K inchangé.",
 "A + B ⇌ C + D, proportions égales : τ = {{√K|1 + √K}} ; un excès d'un réactif augmente τ.",
 "Mesures : [H_3O^{+}] = 10^{−pH} ; σ = Σλ_i[X_i] ; vérifier Q_{r,éq} = K."
];

METHODES['2bac/pc/equilibre'] = [
 {id:'qr', titre:"Écrire Q_r et K, prévoir le sens d'évolution", quand:"On donne une équation et des concentrations initiales.",
  etapes:["Écrire Q_r avec les espèces dissoutes (pas de solvant ni de solide).","Calculer Q_{r,i} avec les concentrations initiales.","Comparer à K : Q_{r,i} < K ⟹ sens direct, > K ⟹ sens inverse, = K ⟹ équilibre.","Les exposants sont les coefficients stœchiométriques."],
  exemple:"Q_{r,i} = 4 < K = 40 ⟹ le système évolue dans le sens direct.",
  piege:"Mettre l'eau ou un solide dans Q_r ; inverser produits et réactifs ; se tromper de sens.",
  ex:"Application 1 : Ex 2, 6 · Application 2 : Ex 7 · Travail 1 : Ex 3, 5 · Travail 2 : Ex 5 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 8, 9"},
 {id:'combi', titre:"Constante d'une équation inversée ou multipliée", quand:"On inverse une équation ou on multiplie ses coefficients.",
  etapes:["Inverse : K' = {{1|K}} ; équation × n : K' = K^{n}.","Équation divisée par 2 : K' = √K.","Classer : K ≥ 10^{4} ⟹ quasi totale."],
  exemple:"K = 50 pour H₂ + I₂ ⇌ 2 HI : pour {{1|2}}H₂ + {{1|2}}I₂ ⇌ HI, K' = √50 = 7,1.",
  piege:"Oublier que × 2 donne K² ; garder K au lieu de {{1|K}} pour l'inverse.",
  ex:"Application 1 : Ex 5 · Travail 1 : Ex 8 · Travail 2 : Ex 7, 8 · Entraînement 1 : Ex 7"},
 {id:'xf', titre:"Calculer l'état d'équilibre", quand:"On connaît K et l'état initial, on cherche x_f, τ et la composition.",
  etapes:["Tableau d'avancement (évolution dans le sens prévu).","K = Q_{r,éq} avec les expressions en x.","Résoudre ; garder la racine 0 < x_f < x_{max} (cas équimolaire : √K = {{x_f|c_0 − x_f}}).","Vérifier Q_{r,éq} = K."],
  exemple:"A + B ⇌ C + D, K = 4, 0,10 mol·L^{−1} de A et de B : τ = {{2|3}} = 67 %.",
  piege:"Garder la racine supérieure à x_{max} ; oublier un produit déjà présent ; oublier V.",
  ex:"Application 1 : Ex 4, 7 · Application 2 : Ex 5, 6 · Travail 1 : Ex 3, 5, 6 · Travail 2 : Ex 2, 4, 5 · Entraînement 1 : Ex 5, 8, 9 · Entraînement 2 : Ex 2, 4, 6"},
 {id:'acide', titre:"Acide ou base faible : τ, K, dilution", quand:"On donne un pH, une concentration, ou on dilue.",
  etapes:["[H_3O^{+}] = 10^{−pH} ; [A^{−}] = [H_3O^{+}] ; [AH] = C − [H_3O^{+}] (pour une base : [HO^{−}] = 10^{pH−14}).","τ = {{[H_3O^{+}]|C}} ; K = {{C·τ^{2}|1 − τ}}.","K se lit aussi : {{10^{−2pH}|C − 10^{−pH}}}.","Dilution : C diminue, τ augmente, K inchangé."],
  exemple:"C = 1,0×10^{−2}, pH = 3,4 ⟹ τ = 4,0 % ; K = 1,7×10^{−5}.",
  piege:"Confondre [AH] et C ; oublier que K est le même après dilution.",
  ex:"Application 1 : Ex 3 · Application 2 : Ex 2, 4 · Travail 1 : Ex 1, 2, 7 · Travail 2 : Ex 1, 3, 6 · Entraînement 1 : Ex 1, 6 · Entraînement 2 : Ex 5, 9"},
 {id:'demo', titre:"Démontrer une expression de K ou de τ", quand:"L'énoncé demande : « démontrer que K = … » ou « montrer que τ = … ».",
  etapes:["Écrire K = Q_{r,éq} avec les concentrations à l'équilibre.","Exprimer chaque concentration : Cτ, {{x_f|V}}, 10^{−pH}.","Remplacer [AH] = C(1 − τ) et simplifier.","Vérifier une valeur numérique."],
  exemple:"[A^{−}] = [H_3O^{+}] = Cτ ⟹ K = {{C·τ^{2}|1 − τ}}.",
  piege:"Oublier V entre quantités de matière et concentrations ; K n'a pas d'unité.",
  ex:"Application 2 : Ex 1 · Travail 1 : Ex 1 · Entraînement 1 : Ex 1, 2, 7 · Entraînement 2 : Ex 1, 2, 9"},
 {id:'conduc', titre:"Conductimétrie d'un acide ou d'une base faible", quand:"On donne σ et les conductivités molaires ioniques.",
  etapes:["σ = Σλ_i[X_i] avec [X_i] en mol·m^{−3}.","Les ions présents : H₃O⁺ et A⁻ (de même concentration).","[H_3O^{+}] = {{σ|λ_{H_3O^{+}} + λ_{A^{−}}}}.","Puis τ, K et pH."],
  exemple:"σ = 1,59×10^{−2} S·m^{−1}, Λ = 38,99 mS·m²·mol^{−1} ⟹ [H₃O⁺] = 0,41 mol·m^{−3}.",
  piege:"Oublier de convertir mol·m^{−3} en mol·L^{−1} (÷ 1000) ou les mS en S.",
  ex:"Application 2 : Ex 3 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 1"},
 {id:'lin', titre:"Exploiter un graphe", quand:"On fournit x(t), Q_r(t), Q_r(x), τ(C), ou une droite linéarisée.",
  etapes:["Repérer le palier : x_f, K = Q_{r,éq}.","Relation à droite : {{τ^{2}|1 − τ}} = K·{{1|C}} (droite par l'origine, pente K).","[H_3O^{+}]^{2} = K·(C − [H_3O^{+}]) : droite par l'origine, pente K.","Lire une valeur, puis vérifier par le calcul."],
  exemple:"Pente de τ²/(1 − τ) = f(1/C) : 6,3×10^{−5} mol·L^{−1} ⟹ K = 6,3×10^{−5}.",
  piege:"Confondre les axes ; oublier les unités de C ou les puissances de 10.",
  ex:"Application 2 : Ex 5 · Travail 1 : Ex 3 · Travail 2 : Ex 3 · Entraînement 1 : Ex 3, 4 · Entraînement 2 : Ex 3, 4"}
];

AIDES['2bac/pc/equilibre'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Relation du cours pour chaque affirmation.", "K ne dépend que de T et de l'équation.", 'qr'],
  ["Écrire des quotients de réaction", "Écrire Q_r avec les exposants = coefficients.", "Pas de solvant ni de solide.", 'qr'],
  ["Acide benzoïque dans l'eau", "[H_3O^{+}] = 10^{−pH} ; τ = {{[H_3O^{+}]|C}}.", "K = {{[A^{−}][H_3O^{+}]|[AH]}}.", 'acide'],
  ["Fer(III) et thiocyanate", "Concentrations à l'équilibre : c_0 − {{x_f|V}}.", "K = Q_{r,éq}.", 'xf'],
  ["Constante et écriture de l'équation", "Inverse : {{1|K}} ; × n : K^{n}.", "Équation ÷ 2 : √K.", 'combi'],
  ["Prévoir le sens d'évolution", "Calculer Q_{r,i} pour chaque mélange.", "Comparer à K.", 'qr'],
  ["Exploiter x(t)", "Lire x_f sur le palier ; x_{max} par le réactif limitant.", "τ = {{x_f|x_{max}}} ; t_{1/2} : x = {{x_f|2}}.", 'xf']
 ],
 'application-2': [
  ["Questions flash", "Écris la relation correspondante.", "Équimolaire : τ = {{√K|1 + √K}}.", 'demo'],
  ["Ammoniac en solution", "[HO^{−}] = 10^{pH − 14}.", "K = {{[HO^{−}]^{2}|C − [HO^{−}]}}.", 'acide'],
  ["Conductivité de l'acide éthanoïque", "[H_3O^{+}] = {{σ|Λ}} avec σ en S·m^{−1}.", "Convertir mol·m^{−3} en mol·L^{−1}.", 'conduc'],
  ["Effet de la dilution", "K ne change pas avec C.", "Compare τ avant et après.", 'acide'],
  ["Courbe Q_r(x)", "Lire l'abscisse où Q_r = K.", "x_f puis τ.", 'lin'],
  ["Influence d'un excès", "√K = {{x_f|c_0 − x_f}} pour proportions égales.", "Compare τ_1 et τ_2.", 'xf'],
  ["Diiode et ions iodure", "Q_{r,i} pour chaque mélange.", "L'ajout de I⁻ fait baisser Q_r.", 'qr']
 ],
 'travail-1': [
  ["Acide propanoïque : démonstration", "[A^{−}] = Cτ ; [AH] = C(1 − τ).", "K = {{C·τ^{2}|1 − τ}} = {{10^{−2pH}|C − 10^{−pH}}}.", 'demo'],
  ["Effet de la dilution sur τ et K", "Tableau : τ, puis K pour chaque C.", "Q_{r,i} = {{K|10}} après dilution × 10.", 'acide'],
  ["Courbe Q_r(t)", "Q_r(0) = 0 ; palier = K.", "√(Q_r) = {{x|a − x}} pour proportions égales.", 'lin'],
  ["Transformation quasi totale", "K ≫ 10^{4}.", "[Cu^{2+}] = {{[Zn^{2+}]|K}}.", 'qr'],
  ["Ajout d'un réactif à l'équilibre", "Q_r juste après l'ajout.", "Nouvelle équation en x'.", 'xf'],
  ["Dissociation de N₂O₄", "K = {{4x_f^{2}|V(n_0 − x_f)}}.", "Volume doublé : Q_{r,i} = {{K|2}}.", 'xf'],
  ["Comparer deux acides", "τ et K à même concentration.", "Équimolaire K' = 13 : τ = {{√K'|1 + √K'}}.", 'acide'],
  ["Vrai ou faux justifié", "Relation puis conclusion.", "Équilibre dynamique : v₁ = v₂.", 'combi']
 ],
 'travail-2': [
  ["Solutions d'ammoniac", "[HO^{−}] = 10^{pH − 14} ; τ = {{[HO^{−}]|C}}.", "K constante pour les 3 solutions.", 'acide'],
  ["Réactifs en proportions non égales", "Équation du second degré à résoudre.", "Racine < x_{max}.", 'xf'],
  ["Courbe τ(C)", "τ augmente quand C diminue.", "K = {{C·τ^{2}|1 − τ}} ; C = {{K(1 − τ)|τ^{2}}}.", 'acide'],
  ["Mélange de deux solutions", "Dilution au mélange : V = V_1 + V_2.", "K = {{x_f·V|(n_0 − x_f)^{2}}}.", 'xf'],
  ["Équilibre atteint dans les deux sens", "Q_{r,i} → sens inverse si très grand.", "Même état d'équilibre.", 'qr'],
  ["Acide lactique", "n_0 = {{m|M}} ; C = {{n_0|V}}.", "Dilution × 2 : Q_{r,i} = {{K|2}}.", 'acide'],
  ["Lire une constante d'équilibre", "τ = {{√K|1 + √K}}.", "K ≥ 10^{4} : quasi totale.", 'combi'],
  ["Questions à choix multiples", "Relation correspondante.", "K inchangé par la dilution.", 'combi']
 ],
 'entrainement-1': [
  ["Démonstrations sur un acide faible", "K = {{C·τ^{2}|1 − τ}} ⟹ Cτ² + Kτ − K = 0.", "τ ≪ 1 : τ ≈ √({{K|C}}).", 'demo'],
  ["Conductimétrie et constante d'équilibre", "[H_3O^{+}] = {{σ|Λ}}.", "K = {{σ^{2}|Λ(ΛC − σ)}}.", 'demo'],
  ["Linéarisation τ²/(1 − τ) = f(1/C)", "y = K·{{1|C}}.", "Pente = K.", 'lin'],
  ["Un même équilibre atteint de deux façons", "Q_{r,i} dans chaque expérience.", "Même composition finale.", 'lin'],
  ["Une isomérisation", "K = {{n(β)|n(α)}} : V disparaît.", "x_f = {{K|1 + K}}n_0.", 'xf'],
  ["Dilution d'une solution d'acide éthanoïque", "Q_{r,i} = {{K|n}}.", "Résoudre Cτ² + Kτ − K = 0.", 'acide'],
  ["Quand une transformation est-elle quasi totale ?", "τ = {{√K|1 + √K}}.", "τ = 0,99 ⟹ √K = 99.", 'demo'],
  ["Dimérisation de NO₂", "K = {{x_f|(n_0 − 2x_f)^{2}}}.", "Racine ≤ {{n_0|2}}.", 'xf'],
  ["Réaction acide-base quasi totale", "√K = {{x_f|c_0 − x_f}}.", "c_0 − x_f = {{c_0|1 + √K}}.", 'xf'],
  ["Acide fluorhydrique et dilution", "Q_{r,i} = {{K|4}} après dilution × 4.", "Cτ'² + Kτ' − K = 0.", 'acide'],
  ["Réaction dans le sens inverse", "Q_{r,i} > K : sens inverse.", "Équation du 2ᵉ degré en y.", 'xf'],
  ["Influence de la température", "K change avec T : τ = {{√K|1 + √K}} à chaque T.", "Q_r inchangé au premier instant.", 'xf'],
  ["Vrai ou faux avec justification", "Relation puis conclusion.", "Dilution : Q_r change selon l'équation.", 'qr'],
  ["Conductimétrie de l'acide méthanoïque", "[H_3O^{+}] = {{σ|Λ}}.", "Puis τ, K, pH.", 'conduc'],
  ["Influence de K sur τ et le pH", "τ = {{−K + √(K^{2} + 4CK)|2C}}.", "τ ≈ √({{K|C}}) si τ ≪ 1.", 'acide']
 ],
 'entrainement-2': [
  ["Conductimétrie d'une solution d'ammoniac", "σ = (λ_{NH_4^{+}} + λ_{HO^{−}})[HO^{−}].", "pH = 14 + log[HO^{−}].", 'demo'],
  ["Cas général : proportions quelconques", "(K − 1)x² − K(a + b)x + Kab = 0.", "Choisir la racine < a.", 'demo'],
  ["Linéarisation [H₃O⁺]² = f(C − [H₃O⁺])", "Droite par l'origine, pente K.", "Calculer X et Y pour chaque solution.", 'lin'],
  ["Influence d'un excès sur τ", "K = {{τ^{2}|(1 − τ)(r − τ)}}.", "r = τ + {{τ^{2}|K(1 − τ)}}.", 'lin'],
  ["Deux acides de même pH", "C_2 = [H_3O^{+}] + {{[H_3O^{+}]^{2}|K}}.", "Dilution : le pH d'un acide faible varie moins.", 'acide'],
  ["Formation de l'ion triiodure", "Équation en x de degré 2.", "Racine < a.", 'xf'],
  ["Affirmations à justifier", "Q_{r,i} = K : équilibre.", "K ne dépend pas de C ; τ si.", 'qr'],
  ["Quatre situations, un seul critère", "Q_r avec [Fe^{3+}] au numérateur.", "L'argent solide n'intervient pas.", 'qr'],
  ["Dilution et équilibre : démonstration", "Concentrations ÷ n.", "Q_{r,i} = {{K|n}} < K.", 'acide'],
  ["Une base faible : la méthylamine", "[HO^{−}] = 10^{pH − 14}.", "Dilution × 10 : Q_{r,i} = {{K|10}}.", 'acide'],
  ["Mélange de deux solutions", "Concentrations après mélange : ÷ 2.", "τ = {{√K|1 + √K}}.", 'xf'],
  ["Tableau de mesures", "x_f = valeur du palier ; t_{1/2} : x = {{x_f|2}}.", "K = Q_{r,éq}.", 'lin'],
  ["Évolution de Q_r", "[A] = c_0 − [C] ; Q_r croît vers K.", "x_f par √K = {{x_f|c_0 − x_f}}.", 'qr'],
  ["Acide fort et acide faible : conductivités", "σ = Σλ_i[X_i] ; [X] en mol·m^{−3}.", "τ ≪ 1 : peu d'ions.", 'conduc'],
  ["Ajout d'un produit à l'équilibre", "Q_r juste après l'ajout.", "Sens inverse : y, 3y² + 0,450y − 0,00333 = 0.", 'xf']
 ]
};
SIMS['2bac/pc/equilibre'] = 'eqx';



/* ===== 1ère Bac SM – Physique – Travail et énergie cinétique ===== */
FLASH['1bac/sm/ec'] = [
 {r:"Énergie cinétique d'un solide en translation ?", v:"E_c = {{1|2}}·m·v² (J) ; E_c ≥ 0 ; elle dépend du référentiel."},
 {r:"Énergie cinétique d'un solide en rotation autour d'un axe fixe ?", v:"E_c = {{1|2}}·J_Δ·ω² avec J_Δ = Σ m_i·r_i² (kg·m²)."},
 {r:"Pourquoi E_c = {{1|2}}·J_Δ·ω² ?", v:"Chaque point a v_i = ω·r_i, donc E_c = Σ {{1|2}}m_i·ω²·r_i² = {{1|2}}(Σ m_i r_i²)ω²."},
 {r:"Moments d'inertie usuels (axe de symétrie) ?", v:"Cylindre/disque plein {{1|2}}MR² ; anneau MR² ; sphère pleine {{2|5}}MR² ; masse ponctuelle m·r²."},
 {r:"Convertir 3 000 tr·min⁻¹ en rad·s⁻¹ ?", v:"ω = 2π·3 000/60 = 314 rad·s⁻¹."},
 {r:"Travail d'une force constante ?", v:"W = F·AB·cos α : moteur (α < 90°), résistant (α > 90°), nul (α = 90°)."},
 {r:"Travail du poids ?", v:"W = m·g·(z_A − z_B) : ne dépend que de la dénivellation, pas du chemin."},
 {r:"Travail du poids sur un plan incliné de longueur AB ?", v:"± m·g·AB·sin α : + à la descente, − à la montée."},
 {r:"Travail d'un frottement constant ?", v:"W = −f·ℓ où ℓ est la longueur du chemin parcouru : toujours résistant."},
 {r:"Travail de la réaction normale d'un support ?", v:"Nul (perpendiculaire au déplacement)."},
 {r:"Travail d'un couple de moment constant ?", v:"W = ℳ·Δθ (Δθ en rad) ; pour une force tangentielle à la distance R : ℳ = F·R."},
 {r:"Puissance moyenne, instantanée en translation et en rotation ?", v:"P_m = {{W|Δt}} ; P = F·v ; P = ℳ·ω (watt)."},
 {r:"Rendement ?", v:"η = {{P_utile|P_absorbée}} ≤ 1."},
 {r:"Énoncé du théorème de l'énergie cinétique ?", v:"ΔE_c = E_c(B) − E_c(A) = ΣW_{A→B}(forces extérieures) ; translation et rotation."},
 {r:"Que dit le signe de ΣW ?", v:"ΣW > 0 : le solide accélère ; ΣW < 0 : il ralentit ; ΣW = 0 : sa vitesse ne change pas."},
 {r:"Distance d'arrêt sur route horizontale ?", v:"d = {{m·v²|2f}} : proportionnelle à v² (v×2 ⟹ d×4)."},
 {r:"Distance d'arrêt à la montée d'un plan rugueux ?", v:"d = {{v_0²|2(g·sin α + f/m)}}."},
 {r:"Vitesse en bas d'un quart de cercle lisse de rayon R ?", v:"v = √(2·g·R), indépendante de la masse."},
 {r:"Vitesse sur un arc de cercle à l'angle θ (départ θ_0) ?", v:"v = √(2·g·R·(cos θ − cos θ_0))."},
 {r:"Que vaut la vitesse à l'arrivée d'un vol ?", v:"v_D = √(v_C² + 2g(z_C − z_D)) : seul le poids travaille, la forme de la trajectoire n'intervient pas."},
 {r:"Masse et poulie : vitesse après une chute h ?", v:"v = √({{2·m·g·h|m + J_Δ/r²}}) ; cylindre plein : m + M/2 ; fil sans glissement v = ω·r."},
 {r:"Volant freiné par un couple constant ?", v:"Δθ = J_Δ·ω_0² / (2·|ℳ_f|) ∝ ω_0²."},
 {r:"Démarrage à puissance constante ?", v:"P·Δt = {{1|2}}J_Δ·ω² ; le moment ℳ = P/ω n'est pas constant."},
 {r:"Treuil : relation entre longueur de câble et angle ?", v:"d = r·Δθ ; W(moteur) = ℳ·d/r."},
 {r:"Parcours A→B→C→D : comment procéder ?", v:"TEC portion par portion, ou de A à D en additionnant tous les travaux ; vol : poids seul."}
];
ESSENTIEL['1bac/sm/ec'] = [
 "E_c = {{1|2}}·m·v² (translation) ; E_c = {{1|2}}·J_Δ·ω² avec J_Δ = Σ m_i·r_i² (rotation) ; on additionne pour plusieurs solides.",
 "W(F) = F·AB·cos α ; W(P) = m·g·(z_A − z_B) ; W(R_N) = 0 ; W(f) = −f·ℓ ; couple : W = ℳ·Δθ.",
 "P = {{W|Δt}} = F·v = ℳ·ω ; rendement η = {{P_u|P_a}}.",
 "TEC : ΔE_c = ΣW(F_ext) entre A et B : on relie directement deux états sans connaître le détail du mouvement.",
 "Parcours : TEC portion par portion ou en une équation ; en vol seul le poids travaille (v indépendante de la trajectoire).",
 "Systèmes couplés : v = ω·r ; E_c totale = Σ {{1|2}}m_i v_i² + Σ {{1|2}}J_k ω_k² ; les travaux de la tension d'un fil s'annulent."
];
METHODES['1bac/sm/ec'] = [
 {id:'ecin', titre:"Calculer une énergie cinétique", quand:"Un solide se translate, tourne, ou fait les deux.",
  etapes:["Convertir : v en m·s^{−1} (÷3,6), N en rad·s^{−1} (ω = 2πN/60).", "Translation : {{1|2}}·m·v².", "Rotation : {{1|2}}·J_Δ·ω² (J_Δ donné ou Σ m·r²).", "Plusieurs solides : additionner ; relier v et ω (v = ω·r)."],
  exemple:"J_Δ = 0,56 kg·m² et ω = 13,7 rad·s^{−1} : E_c = {{1|2}}×0,56×13,7² = 52,6 J.",
  piege:"Garder des km·h^{−1} ou des tr·min^{−1} dans la formule.", ex:"Application 1 : Ex 2 · Entraînement 1 : Ex 2, 8"},
 {id:'wforces', titre:"Calculer le travail des forces", quand:"On demande ΣW ou le travail d'une force précise.",
  etapes:["Schéma et bilan des forces.", "Poids : m·g·(z_A − z_B) ; R_N : 0 ; frottement : −f·ℓ.", "Force oblique : F·AB·cos α ; couple : ℳ·Δθ.", "Garder le signe de chaque travail et additionner."],
  exemple:"Caisse tirée sur 12 m (T = 140 N à 35°, f = 45 N) : W(T) = 1 376 J, W(f) = −540 J, ΣW = 836 J.",
  piege:"Mettre un signe + à un frottement ; utiliser la longueur du chemin pour le poids.", ex:"Application 1 : Ex 3, 4 · Travail 1 : Ex 9 · Travail 2 : Ex 9"},
 {id:'tec', titre:"Appliquer le théorème de l'énergie cinétique à un parcours", quand:"Vitesse, distance ou force à trouver entre deux positions.",
  etapes:["Choisir les états A et B (souvent départ et arrêt) et le système.", "Écrire chaque travail en littéral avec son signe.", "{{1|2}}·m·v_B² − {{1|2}}·m·v_A² = ΣW.", "Isoler l'inconnue en littéral, puis application numérique."],
  exemple:"Montée lisse : 0 − {{1|2}}m·v_0² = −m·g·d·sin α, donc d = {{v_0²|2g·sin α}} (la masse se simplifie).",
  piege:"Oublier un tronçon rugueux ou compter le travail de la réaction normale.", ex:"Application 1 : Ex 4, 5, 7 · Travail 1 : Ex 1, 5 · Entraînement 1 : Ex 1, 9"},
 {id:'vol', titre:"Traiter une phase de vol", quand:"Le solide quitte la piste et retombe plus bas ou plus haut.",
  etapes:["Montrer que seul le poids travaille en vol.", "W = m·g·(z_C − z_D) (altitude de départ moins altitude d'arrivée).", "{{1|2}}·m·v_D² = {{1|2}}·m·v_C² + m·g·(z_C − z_D).", "Conclure : v_D ne dépend pas de l'angle de départ."],
  exemple:"v_C = 7,7 m·s^{−1}, descente de 1,5 m : v_D = √(60 + 30) = 9,5 m·s^{−1}.",
  piege:"Chercher la durée ou la portée : hors programme ici ; on ne demande que la vitesse.", ex:"Travail 1 : Ex 1 · Travail 2 : Ex 3 · Entraînement 1 : Ex 9"},
 {id:'couplage', titre:"Système avec poulie, tambour ou courroie", quand:"Une masse entraîne (ou est entraînée par) un solide en rotation.",
  etapes:["Fil sans glissement : v = ω·r (courroie : ω₁r₁ = ω₂r₂).", "E_c totale = {{1|2}}Σm v² + {{1|2}}ΣJ ω² = {{1|2}}(m + J/r²)v².", "TEC sur le système : tensions non comptées.", "Isoler v ou le couple."],
  exemple:"m = 0,50 kg, poulie M = 1,0 kg, h = 0,80 m : {{1|2}}(m + M/2)v² = m·g·h donne v = 2,8 m·s^{−1}.",
  piege:"Oublier l'énergie de la poulie ou écrire ω = v·r.", ex:"Application 2 : Ex 4 · Travail 1 : Ex 4, 6 · Entraînement 1 : Ex 4, 8 · Entraînement 2 : Ex 2"},
 {id:'graphes', titre:"Exploiter un graphe d'énergie ou de vitesse", quand:"Graphes E_c(x), v²(d), ω²(θ), E_c(v²), F(x).",
  etapes:["Écrire la relation théorique (TEC) entre les deux grandeurs.", "Identifier la forme : droite, origine, pente.", "Pente de E_c(x) = résultante des forces ; pente de v²(d) = 2·ΣF/m.", "Lire pente et ordonnée, en déduire les inconnues."],
  exemple:"Montée : pente −8 ; descente : pente +2 (m·s^{−2}) : g·sin α = 2,5 donc sin α = 0,25, et f/m = 1,5.",
  piege:"Confondre pente de E_c(x) (en N) et pente de v²(d) (en m·s^{−2}).", ex:"Application 2 : Ex 2 · Travail 1 : Ex 2, 3 · Travail 2 : Ex 1 · Entraînement 2 : Ex 3, 7"}
];
AIDES['1bac/sm/ec'] = {
 'application-1': [
  ["Vrai ou faux justifié", "Rappelle E_c = {{1|2}}mv², W(P) = mg(z_A − z_B), v = ωr, W = ℳΔθ.", "(a) ½m₁v₁² = ½m₂v₂² ; (c) distingue chaque force et leur somme ; (e) v = ωr varie avec r.", 'tec'],
  ["Énergies cinétiques", "v en m·s⁻¹ (÷3,6) ; ω = 2πN/60.", "E_c = ½mv² et ½J_Δω² ; pour (c) : v = √(2E_c/m).", 'ecin'],
  ["Bilan des travaux", "W(T) = T·d·cos α ; W(f) = −f·d ; P et R_N : 0.", "Plan lisse : seul le poids travaille ; v = √(2W/m).", 'wforces'],
  ["Chariot poussé", "Départ du repos : ½mv_B² = (F cos α − f)·AB.", "Sur BC : ΣW = 0 donc v constante ; angle limite : F cos α₀ = f.", 'tec'],
  ["Montée sur un plan rugueux", "0 − ½mv₀² = −(mg sin α + f)·d.", "Il redescend si mg sin α > f ; aller-retour : poids 0, frottement −2fd.", 'tec'],
  ["Arrêt d'un volant", "ω = 2πN/60 ; E_c = ½J_Δω².", "0 − E_c = ℳ_f·Δθ donc Δθ = E_c/|ℳ_f| ; tours = Δθ/2π.", 'tec'],
  ["Quart de cercle puis plat", "AB : poids de A à B descend de R, R_N : 0.", "BC : 0 − ½mv_B² = −f·BC ; avec frottement sur AB : W(f) = ΔE_c − mgR.", 'tec']
 ],
 'application-2': [
  ["Une seule bonne réponse", "Écris la formule puis applique le facteur (m×2, v×3).", "Poids : seule la dénivellation compte ; v = √(2gh) ; E_c = ½Jω² ∝ ω².", 'ecin'],
  ["Graphe E_c(v²)", "E_c = ½m·v² : droite passant par l'origine.", "Pente = m/2 ; ΔE_c = pente × Δ(v²) = ΣW.", 'graphes'],
  ["Luge : pente puis plat", "A→C : départ et arrivée au repos ; mg·L·sin α − f(L + BC) = 0.", "Si f = kmg, m se simplifie : BC = L(sin α/k − 1).", 'tec'],
  ["Masse et poulie", "E_c = ½(m + M/2)v² (fil sans glissement).", "W(P) = mgh ; comparer avec √(2gh) ; énergies : translation et rotation.", 'couplage'],
  ["Puissance d'une grue", "Vitesse constante : P_u = m·g·v.", "η = P_u/P_a ; E = P·Δt ; ω = v/r ; ℳ = P/ω.", 'wforces'],
  ["Perceuse", "P = ℳ·ω avec ω = 2πN/60.", "W = ℳ·Δθ ; ½Jω² = ℳ·Δθ pour le démarrage.", 'wforces'],
  ["Distance d'arrêt", "0 − ½mv² = −f·d donc d = mv²/(2f).", "Montée : f devient f + mg sin α ; rapport = f/(f + mg sin α).", 'tec']
 ],
 'travail-1': [
  ["Parcours plat, rampe, vol", "AB : ½mv_B² = (F − f)AB ; BC : poids résistant ; vol : poids seul.", "v_D = √(v_C² + 2gh) = v_B ; sans F : ½mv_A² = f·AB + mgh.", 'vol'],
  ["Volant freiné : graphe ω²(θ)", "TEC : ½Jω² − ½Jω₀² = −|ℳ_f|θ.", "Pente = −2|ℳ_f|/J ; θ_a ∝ ω₀² et ∝ J.", 'graphes'],
  ["Pente d'un graphe E_c(x)", "ΔE_c = ΣF_x·Δx : la pente est la résultante des forces.", "CD : −f ; AB : F − f ; BC : −(mg sin α + f).", 'graphes'],
  ["Treuil et charge sur une pente", "Câble sans glissement : d = r·Δθ.", "E_c = ½(m + J/r²)v² ; ℳ_min = (mg sin α + f)·r.", 'couplage'],
  ["Arc de cercle puis plat", "h = R(1 − cos θ₀) ; v_B = √(2gh).", "En M : W(P) = mgR(cos θ − cos θ₀) ; BC = mgh/f.", 'tec'],
  ["Deux masses et poulie massive", "E_c = ½(m₁ + m₂ + M/2)v².", "W = m₂gd − m₁gd sin α − fd ; condition : m₂ > m₁ sin α.", 'couplage'],
  ["Voiture sur une rampe", "v constante : F = mg sin α + f ; P = F·v.", "Point mort : 0 − ½mv² = −F·d ; v_lim = P_max/F.", 'wforces'],
  ["Bras tournant puis vol", "W = ℳ·Δθ ; le poids est ⟂ au déplacement : 0.", "J = J₀ + mℓ² ; v = ωℓ ; en vol : v_sol = √(v² + 2gH).", 'couplage'],
  ["Questions courtes à justifier", "Tension ⟂ vitesse : travail nul ; Ec égale ⟹ d = E/f.", "Anneau/disque : J ×2 ; 2ᵉ phase : (100² − 50²)/50² = 3.", 'tec']
 ],
 'travail-2': [
  ["Montée puis descente : graphes v²(d)", "Montée : v² = v₀² − 2(g sin α + f/m)d ; descente : v² = 2(g sin α − f/m)d.", "Somme et différence des pentes donnent g sin α et f/m.", 'graphes'],
  ["Meule freinée", "ℳ_f = −f·R ; J = ½MR² ; E_c = ½Jω².", "Δθ = E_c/(f·R) ; s = R·Δθ ; W = −f·s.", 'tec'],
  ["Saut à ski", "AB : ½mv_B² = mgL sin α − fL ; BC : −f·BC ; CD : −(mg sin β + f)·CD.", "Vol : v_E = √(v_D² + 2gH) ; L_min par le TEC de A à D.", 'vol'],
  ["Rouler ou glisser ?", "Roulement sans glissement : le frottement statique ne travaille pas.", "E_c = ¾Mv² (cylindre) ; sphère : 7/10 Mv².", 'couplage'],
  ["Rotor à puissance constante", "P·Δt = ½Jω² ; ℳ = P/ω.", "Au bout de t : ω = √(2Pt/J).", 'wforces'],
  ["Ascenseur à contrepoids", "Vitesse constante : P = (m_c − m_w)g·v.", "Démarrage : W_m = E_c + (m_c − m_w)g·d ; ℳ_moy = W_m/(d/r).", 'couplage'],
  ["Piste en V", "TEC entre deux arrêts : mg(h − h₁) = f(h/sin α₁ + h₁/sin α₂).", "Arrêt final en bas : mgh = f·s.", 'tec'],
  ["Masse tombante et volant", "h = r·Δθ₁ ; TEC avec −|ℳ_f|Δθ₁.", "Ensuite le volant seul : E_c = |ℳ_f|·Δθ₂.", 'couplage'],
  ["Rampes de chargement", "v constante : F = mg sin α + f ; W = F·L avec L = h/sin α.", "W = mgh + f·h/sin α ; sans f, W = mgh (on gagne en force, pas en travail).", 'wforces']
 ],
 'entrainement-1': [
  ["Rampe de skate", "AB : v_B = √(2gz_A) ; BC : −f·BC ; CD : le poids monte de R₂.", "h = z_A − R₂ − f·BC/(mg) ; v_D = 0 pour BC = mg(z_A − R₂)/f.", 'tec'],
  ["Tige tournante chargée", "J = m₁r₁² + m₂r₂² ; W = ℳ·Δθ.", "ω = √(2W/J) ; v_i = ω·r_i ; frein : |ℳ_f| = E_c/Δθ.", 'ecin'],
  ["Camion en descente", "Vitesse constante : F_b = mg sin α − f.", "Sans frein : v² = v₀² + 2(mg sin α − f)d/m ; rampe : d = ½mv²/(…).", 'tec'],
  ["Chariot, poulie et masse", "E_c = ½(m₁ + m₂ + J/r²)v².", "Bilan : m₂gh = E_c,1 + E_c,2 + E_c,p + f·h ; ensuite −f·d'.", 'couplage'],
  ["Deux toboggans", "ℓ = h/sin α ; W(f) = −f·h/sin α.", "v = √(2gh − 2fh/(m sin α)) ; α_min : sin α = f/(mg).", 'tec'],
  ["Téléski", "F = mg sin α + f ; P = F·v.", "P_tot = 40·P ; P_e = P_tot/η ; après la perche : d = ½mv²/F.", 'wforces'],
  ["Exploitation de mesures", "v² = v₀² − 2g sin α·x.", "Pente −2(g sin α + f/m) sur plan rugueux : en déduire f.", 'graphes'],
  ["Roue de Maxwell", "v = ω·r ; E_c = ½(m + J/r²)v².", "mgh = ½(m + J/r²)v² ; fraction rotation = (J/r²)/(m + J/r²).", 'couplage'],
  ["Kart : accélération, rampe et saut", "AB : ½mv_B² = (F − f)AB ; BC : −(mg h + f·BC).", "Vol : v_D² = v_C² + 2g(z_C − z_D).", 'vol']
 ],
 'entrainement-2': [
  ["Looping dans un tube", "v = √(2g(z_A − z)) ; tube : v_T > 0 suffit.", "Plat : d = mg z_A/f.", 'tec'],
  ["Deux poulies et une courroie", "ω₁r₁ = ω₂r₂ ; J_éq = J₁ + J₂(r₁/r₂)².", "Avec charge : ½J_éq ω₁² = ℳθ₁ − |ℳ₂|θ₁r₁/r₂.", 'couplage'],
  ["Force motrice par paliers", "W = F × longueur du palier (aires).", "TEC à chaque fin de palier ; v max quand F − f change de signe.", 'graphes'],
  ["Bille dans le sable", "v = √(2gh) ; de l'arrêt : mg(h + d) = F·d.", "d' = m'gh/(F − m'g).", 'tec'],
  ["Une moto, deux roues", "E_c = ½(m + 2J_w/R²)v².", "Freinage : d = E_c/f_b ; côte : d = E_c/(mg sin α + f).", 'couplage'],
  ["Freinage à disque", "Roue sans glisser : Δθ = d/R ; ℳ_b = E_c/Δθ.", "ℳ_b = F_p·r_d ; P = ℳ_b·ω.", 'wforces'],
  ["Chute dans l'huile", "E_c = (mg − f)h : droite.", "Pente = mg − f ; h = ½mv²/(mg − f).", 'graphes'],
  ["Problème inverse : frottements", "Chaque portion : ΔE_c = ΣW donne f.", "AB : f₁ = mg sin α − mv_B²/(2L₁) ; Q = f·L.", 'tec'],
  ["Turbine hydraulique", "W = ρQΔt·g·h donc P = ρQgh.", "P_u = η·P ; ℳ = P_u/ω ; Δt = E_c/P_u.", 'wforces']
 ]
};
SIMS['1bac/sm/ec'] = 'ec';

/* ===== 1ère Bac SM – Chimie – Suivi d'une transformation chimique ===== */
FLASH['1bac/sm/suivi'] = [
 {r:"Qu'est-ce qu'un système chimique et comment décrit-on son état ?", v:"L'ensemble des espèces présentes ; son état : nature, état physique et quantité de matière de chaque espèce, T et P."},
 {r:"Réactifs, produits, espèces spectatrices ?", v:"Réactifs : disparaissent. Produits : apparaissent. Spectatrices : ne changent pas et n'apparaissent pas dans l'équation."},
 {r:"Que doit respecter une équation de réaction ?", v:"La conservation de chaque élément et de la charge électrique ; nombres stœchiométriques entiers les plus petits."},
 {r:"Définition de l'avancement x ?", v:"Grandeur en mol, nulle à l'état initial, telle que n(A) = n₀(A) − a·x et n(C) = n₀(C) + c·x."},
 {r:"Relation entre x et la variation d'une espèce ?", v:"x = {{n₀(A) − n(A)|a}} = {{n(C) − n₀(C)|c}} : les variations sont proportionnelles aux coefficients."},
 {r:"Que contient un tableau d'avancement ?", v:"3 lignes : état initial (x = 0), état intermédiaire (x), état final (x_max). Le coefficient figure dans chaque case."},
 {r:"Comment trouve-t-on x_max ?", v:"On résout n(R) = 0 pour chaque réactif ; x_max = la plus petite valeur : min({{n₀(A)|a}} , {{n₀(B)|b}})."},
 {r:"Pourquoi la plus petite valeur ?", v:"Au-delà, une quantité deviendrait négative : le réactif limitant est entièrement consommé en premier."},
 {r:"Quand le mélange est-il stœchiométrique ?", v:"Quand {{n₀(A)|a}} = {{n₀(B)|b}} : tous les réactifs disparaissent en même temps."},
 {r:"Quantité finale du réactif en excès B quand A est limitant ?", v:"n_f(B) = n₀(B) − {{b|a}}·n₀(A)  (positive)."},
 {r:"Comment calculer n₀ ?", v:"n = {{m|M}} (solide, liquide) ; n = C·V (soluté) ; n = {{V|V_m}} ou {{PV|RT}} (gaz)."},
 {r:"Concentration finale d'un ion après mélange ?", v:"[X] = {{n_f(X)|V₁ + V₂}} : on utilise le volume total."},
 {r:"Que représente la pente d'une droite n = f(x) ?", v:"−ν pour un réactif ; +ν pour un produit. L'ordonnée à l'origine est n₀."},
 {r:"Comment lit-on x_max sur le graphe n = f(x) ?", v:"C'est l'abscisse où la première droite de réactif atteint n = 0."},
 {r:"Volume d'un gaz formé en fonction de x ?", v:"V = ν_g·x·V_m (ou V = {{ν_g·x·RT|P}})."},
 {r:"Pression d'un mélange gazeux en vase clos ?", v:"P = {{n_tot·R·T|V}} avec n_tot = quantité de gaz seulement (solides et liquides exclus)."},
 {r:"Expression de P(x) ?", v:"P = P₀ + Δν_g·{{RT|V}}·x avec Δν_g = Σν(gaz produits) − Σν(gaz réactifs)."},
 {r:"Si Δν_g = 0, que devient P à V, T constants ?", v:"Elle reste constante : n_tot de gaz ne change pas."},
 {r:"Variation de masse d'une plaque métallique ?", v:"Δm = x·(ν_dép·M_dép − ν_cons·M_cons) : masse déposée moins masse dissoute."},
 {r:"Zn + Cu²⁺ : la lame s'alourdit-elle ?", v:"Non : Δm = x(63,5 − 65) = −1,5·x < 0 ; le cuivre déposé est plus léger que le zinc dissous."},
 {r:"Pourquoi la masse d'un flacon ouvert diminue-t-elle si un gaz se dégage ?", v:"Le gaz quitte le système ; la perte vaut n(gaz)·M. Dans un système fermé la masse est conservée."},
 {r:"Gaz mesurés dans les mêmes conditions de T et P ?", v:"V ∝ n : on peut raisonner directement avec les volumes (même V_m)."},
 {r:"Pureté d'un échantillon ?", v:"p = {{m(espèce pure)|m(échantillon)}} × 100 ; m(pure) se déduit de x_max et de la stœchiométrie."},
 {r:"Méthode pour tout problème de suivi ?", v:"Équilibrer → n₀ → tableau → x_max (plus petite valeur) → état final → convertir (m, V, [X], P)."}
];
ESSENTIEL['1bac/sm/suivi'] = [
 "n = {{m|M}} = C·V = {{V|V_m}} = {{PV|RT}} : on commence toujours par calculer les quantités initiales.",
 "n(A) = n₀(A) − a·x ; n(C) = n₀(C) + c·x : le coefficient figure dans chaque case du tableau.",
 "x_max = min({{n₀(A)|a}} , {{n₀(B)|b}}) : on compare n₀/coefficient, jamais n₀ seuls.",
 "Graphe n = f(x) : pente −ν (réactif) ou +ν (produit), ordonnée à l'origine n₀, x_max = premier zéro.",
 "Gaz en vase clos : P = P₀ + Δν_g·{{RT|V}}·x ; plaque : Δm = x·(ν_dép·M_dép − ν_cons·M_cons).",
 "Après un mélange, [X] = {{n_f|V₁ + V₂}} ; un ion spectateur garde sa quantité."
];
METHODES['1bac/sm/suivi'] = [
 {id:'eq', titre:"Équilibrer une équation", quand:"On donne les formules des réactifs et des produits.",
  etapes:["Équilibrer chaque élément (C, puis H, puis O…).", "Équilibrer la charge avec les ions.", "Supprimer les fractions en multipliant tout par le dénominateur.", "Vérifier : éléments et charge conservés."],
  exemple:"C₄H₁₀ + O₂ → CO₂ + H₂O : 4 CO₂ et 5 H₂O → 13 O → 6,5 O₂ → ×2 : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.",
  piege:"Garder un coefficient fractionnaire ; oublier la charge pour les ions.", ex:"Application 1 : Ex 2 · Application 2 : Ex 1 · Travail 1 : Ex 1"},
 {id:'tab', titre:"Dresser le tableau d'avancement", quand:"Il faut suivre l'évolution d'un système chimique.",
  etapes:["Calculer les quantités initiales (m/M, C·V, V/V_m).", "Écrire l'équation en en-tête, état initial (x = 0).", "État intermédiaire : n₀ − ν·x (réactif) et n₀ + ν·x (produit).", "État final : remplacer x par x_max."],
  exemple:"Zn + 2 H₃O⁺ → … avec 20 et 32 mmol : n(Zn) = 20 − x ; n(H₃O⁺) = 32 − 2x ; n(Zn²⁺) = n(H₂) = x.",
  piege:"Oublier le coefficient 2 dans la case de H₃O⁺.", ex:"Application 1 : Ex 3, 5 · Application 2 : Ex 3 · Entraînement 1 : Ex 1"},
 {id:'xmax', titre:"Déterminer x_max et le réactif limitant", quand:"Plusieurs réactifs sont mélangés avec des quantités données.",
  etapes:["Pour chaque réactif : n₀ − ν·x = 0 donne x_R = {{n₀|ν}}.", "x_max = la plus petite valeur.", "Le réactif qui la donne est limitant (quantité nulle à la fin).", "Mélange stœchiométrique si les x_R sont égaux."],
  exemple:"A + 3 B : {{4,0|1}} = 4,0 et {{9,0|3}} = 3,0 → x_max = 3,0 mmol ; B limitant.",
  piege:"Comparer directement n₀(A) et n₀(B).", ex:"Application 1 : Ex 1, 4 · Travail 1 : Ex 1 · Travail 2 : Ex 1"},
 {id:'final', titre:"Composition finale et concentrations", quand:"On demande ce qui reste à la fin.",
  etapes:["Remplacer x par x_max dans chaque ligne du tableau.", "Convertir : m = n·M ; V = n·V_m ou {{nRT|P}} ; [X] = {{n|V_tot}}.", "Dans un mélange, V_tot = V₁ + V₂.", "Vérifier l'électroneutralité (somme des charges + = somme des charges −)."],
  exemple:"Ag⁺ (1,0 mmol) + Cl⁻ (1,5 mmol) dans 40 mL : Cl⁻ restant = 0,5 mmol → [Cl⁻] = {{0,5|40}} = 0,0125 mol·L⁻¹.",
  piege:"Oublier la dilution ; garder des mmol avec des litres.", ex:"Application 1 : Ex 4, 6 · Travail 1 : Ex 4 · Entraînement 1 : Ex 6"},
 {id:'gaz', titre:"Gaz : volume et pression", quand:"Un gaz est formé ou consommé.",
  etapes:["Compter n_tot de GAZ seulement (pas de solide ni de liquide).", "Δν_g = Σν(gaz produits) − Σν(gaz réactifs).", "P = P₀ + Δν_g·{{RT|V}}·x ; T en K, V en m³, P en Pa.", "Mêmes T et P : V ∝ n."],
  exemple:"2 NO + O₂ → 2 NO₂ : Δν_g = −1, P = P₀ − {{RT|V}}·x.",
  piege:"Mettre V en litres dans PV = nRT ; compter l'eau liquide comme gaz.", ex:"Application 2 : Ex 7 · Travail 1 : Ex 6 · Travail 2 : Ex 3 · Entraînement 2 : Ex 4, 8"},
 {id:'masse', titre:"Variation de masse d'une plaque", quand:"Un métal se dépose sur une lame et un autre se dissout.",
  etapes:["Identifier le métal déposé (d) et le métal consommé (c).", "Δm = x·(ν_d·M_d − ν_c·M_c).", "Δm = m_f − m_i donne x.", "En déduire m déposée et concentrations."],
  exemple:"Cu + 2 Ag⁺ : Δm = x(2×108 − 63,5) = 152,5·x ; Δm = 1,52 g → x = 10 mmol.",
  piege:"Oublier le coefficient ν ; Δm n'est pas toujours positif (Zn + Cu²⁺ : −1,5·x).", ex:"Application 2 : Ex 5 · Travail 1 : Ex 3 · Travail 2 : Ex 6 · Entraînement 1 : Ex 5"},
 {id:'graph', titre:"Exploiter un graphe", quand:"On donne n = f(x), m = f(V) ou P = f(x).",
  etapes:["Repérer les droites : décroissante = réactif, croissante = produit.", "Pente = ∓ν et ordonnée à l'origine = n₀.", "Un coude ou un palier marque le changement de réactif limitant.", "Écrire la loi littérale puis identifier avec la pente."],
  exemple:"m(BaSO₄) = M·C₂·V jusqu'à V_E puis palier : pente → C₂ ; palier → C₁.",
  piege:"Lire x_max sur une droite de produit ; oublier l'unité des axes.", ex:"Application 1 : Ex 7 · Application 2 : Ex 2 · Travail 1 : Ex 2, 4, 8 · Entraînement 1 : Ex 3, 7 · Entraînement 2 : Ex 3, 7"}
];
AIDES['1bac/sm/suivi'] = {
 'application-1': [
  ["Vrai ou faux", "Réactif limitant : compare n₀/coefficient.", "Mélange stœchiométrique : {{n₀(A)|a}} = {{n₀(B)|b}}.", 'xmax'],
  ["Équilibrer", "Éléments puis charge.", "Pas de fractions : multiplie par le dénominateur.", 'eq'],
  ["Tableau de Zn + H₃O⁺", "n₀(Zn) = {{m|M}} ; n₀(H₃O⁺) = C·V.", "n(H₃O⁺) = n₀ − 2x ; x_max = plus petite valeur.", 'tab'],
  ["Précipitation Fe³⁺ / HO⁻", "Stœchiométrie : n₀(HO⁻) = 3·n₀(Fe³⁺).", "Concentrations finales : divise par V₁ + V₂.", 'final'],
  ["Combustion du butane", "n = {{m|M}} ; n(O₂) = {{V|V_m}} ; compare {{n₀|2}} et {{n₀|13}}.", "n(CO₂) = 8x_max ; V = n·V_m.", 'xmax'],
  ["Ions Ag⁺ et Cl⁻", "Chaque n = C·V ; x_max = plus petite valeur.", "Ions spectateurs : leur quantité ne change pas ; [X] = {{n|V_tot}}.", 'final'],
  ["Lire le graphe", "Pente négative → réactif ; positive → produit.", "ν = |pente| ; x_max = premier zéro.", 'graph']
 ],
 'application-2': [
  ["QCM justifié", "Calcule x_max et fais le test avec n₀/ν.", "P = {{n_tot·RT|V}}.", 'xmax'],
  ["Graphe V(H₂) = f(m)", "Avant le palier : V = {{m|M}}·V_m ; au palier : V = {{n₀(H₃O⁺)|2}}·V_m.", "C = {{n₀(H₃O⁺)|V_s}}.", 'graph'],
  ["Aluminothermie", "n = {{m|M}} ; compare {{n₀(Fe₂O₃)|1}} et {{n₀(Al)|2}}.", "Masse initiale = masse finale (système fermé).", 'tab'],
  ["Marbre et acide", "n(H₃O⁺) = 2·n₀(CaCO₃) pour tout dissoudre.", "V(CO₂) = x_max·V_m.", 'xmax'],
  ["Lame de cuivre", "Δm = x·(2M(Ag) − M(Cu)).", "[Cu²⁺] = {{x|V}} ; NO₃⁻ spectateur.", 'masse'],
  ["Mélange de gaz", "Mêmes T et P : V ∝ n.", "x_max en volume ; gaz restant = excès.", 'gaz'],
  ["Pression en vase clos", "P₀ = {{n₀RT|V}} avec V en m³.", "Δν_g = −1 : P = P₀ − {{RT|V}}·x.", 'gaz']
 ],
 'travail-1': [
  ["Raisonnement justifié", "A limitant ⟺ {{n₀(A)|a}} ≤ {{n₀(B)|b}}.", "Excès : n_f(B) = n₀(B) − {{b|a}}·n₀(A).", 'xmax'],
  ["Équation d'après le graphe", "Pentes = ∓ν.", "Intersection : écris n(A) = n(C) en fonction de x.", 'graph'],
  ["Lame de zinc et Pb²⁺", "Δm = x·(M(Pb) − M(Zn)) = 142·x.", "Lame retirée avant la fin : x < x_max.", 'masse'],
  ["Graphe de précipitation", "Avant V_E : m = M·C₂·V ; après : palier = M·C₁·V₁.", "Pente → C₂ ; palier → C₁.", 'graph'],
  ["Combustion dans l'air", "V(O₂) = 20 % du volume d'air.", "Volumes proportionnels aux quantités.", 'gaz'],
  ["Décomposition thermique", "Seuls CO₂ et H₂O sont gazeux : n_gaz = 2x.", "P = {{2x·RT|V}}.", 'gaz'],
  ["Alliage Mg–Zn", "n(H₂) = n₁ + n₂ ; 24·n₁ + 65·n₂ = m.", "Résous le système.", 'final'],
  ["Variations continues", "Si A limitant : x_max = {{C·V₁|a}} ; si B : {{C·(V_T − V₁)|b}}.", "Maximum quand les deux sont égaux : V₁ = {{a|a+b}}·V_T.", 'graph'],
  ["Vinaigre et bicarbonate", "Coefficients tous égaux à 1.", "Flacon ouvert : perte de masse = m(CO₂).", 'final']
 ],
 'travail-2': [
  ["Vrai ou faux argumenté", "Δν = (c + d) − (a + b) change la somme des n.", "Un système fermé conserve sa masse.", 'xmax'],
  ["Reconstituer une équation", "Δn des espèces proportionnelles à ν.", "Divise par le plus petit Δn.", 'eq'],
  ["Graphe P = f(x)", "Pente = Δν_g·{{RT|V}}.", "P₀ → n_tot,0 ; V à partir de la pente.", 'gaz'],
  ["Comprimé antiacide", "Compare n₀(CaCO₃) et {{n₀(H₃O⁺)|2}}.", "V = {{nRT|P}} avec T = 310 K.", 'final'],
  ["Électroneutralité", "n₀(Fe³⁺) = C·V ; Zn limitant ?", "Σ charges + = Σ charges − (SO₄²⁻ spectateur).", 'final'],
  ["Laine de fer", "Δm = x·(2M(Fe₂O₃) − 4M(Fe)).", "Gain de masse = masse d'O₂ fixé.", 'masse'],
  ["Formule d'un hydrocarbure", "CO₂ absorbé = volume avant − après potasse.", "O₂ consommé = (x + y/4)·V(CxHy).", 'gaz'],
  ["Construire un graphe", "Deux droites : origine puis palier.", "V_E par intersection ; m_max au palier.", 'graph'],
  ["Coussin gonflable", "n(N₂) = {{PV|RT}}.", "n(NaN₃) = 2x ; m = n·M.", 'gaz']
 ],
 'entrainement-1': [
  ["Tableau à compléter", "n(H₂) = 3x_max.", "n₀ = n_f + ν·x_max.", 'tab'],
  ["Alliage Al–Cu", "Cu ne réagit pas ; n(H₂) = {{V|V_m}}.", "n(Al) = 2x ; % = {{m(Al)|m}}.", 'final'],
  ["Mesures de pression", "ΔP = {{x·RT|V}} ; palier ⟹ H₃O⁺ limitant.", "n₀(H₃O⁺) = 2x_max ; C = {{n₀|V_s}}.", 'gaz'],
  ["Deux hydrocarbures", "V₁ + V₂ = V_total ; V₁ + 2·V₂ = V(CO₂).", "Résous puis calcule V(O₂).", 'gaz'],
  ["Masse qui diminue", "Δm = −1,5·x pour Zn + Cu²⁺.", "[Cu²⁺] = {{n₀ − x|V}}.", 'masse'],
  ["Bilan ionique", "n(Cl⁻) = 2·C·V pour BaCl₂.", "Ba²⁺ et NO₃⁻ spectateurs ; vérifie l'électroneutralité.", 'final'],
  ["n_f en fonction de n₀(B)", "Deux droites ; coude pour n₀(B) = {{b|a}}·n₀(A).", "Pente de n_f(A) : −{{a|b}}.", 'graph'],
  ["Combustion d'un carburant", "m = ρ·V ; n = {{m|M}}.", "x_max = {{n|2}} ; n(CO₂) = 16x_max.", 'final'],
  ["Comprimé effervescent", "Compare {{n(acide)|1}} et {{n(HCO₃⁻)|3}}.", "Flacon ouvert : perte de masse = m(CO₂).", 'xmax']
 ],
 'entrainement-2': [
  ["Mélange stœchiométrique", "C₁V₁ = {{C₂V₂|3}} et V₁ + V₂ = V_T.", "Résous en V₁ puis V₂.", 'xmax'],
  ["Deux réactions successives", "x₁ : CaC₂ → C₂H₂ ; n(C₂H₂) = x₁.", "Puis réaction 2 avec n(O₂) disponible : x₂ = min({{n(C₂H₂)|2}} , {{n(O₂)|5}}).", 'xmax'],
  ["Eau de chaux et CO₂", "Montée : réaction (1) ; descente : réaction (2).", "Deux volumes possibles pour une même masse (deux branches).", 'graph'],
  ["Bombe fermée", "Δν_g = 0 : P ∝ T.", "Après refroidissement : eau liquide, hors du calcul de P.", 'gaz'],
  ["Réduction d'un oxyde", "Δm = −x·M(O).", "Solide final = Cu formé + CuO restant.", 'masse'],
  ["Ballon d'hydrogène", "n(H₂) = {{PV|RT}} ; n(Al) = 2x.", "n(HO⁻)min = 2x.", 'gaz'],
  ["Détartrage", "m_r = m₀ − {{M·C|2}}·V ; palier = impuretés.", "Pureté = {{m(CaCO₃)|m₀}}.", 'graph'],
  ["Piston libre ou rigide", "Rigide : P ∝ n_tot. Piston : V ∝ n_tot.", "La masse totale est conservée.", 'gaz'],
  ["Eau oxygénée à 10 volumes", "n(O₂) = {{V|22,4}} ; n(H₂O₂) = 2x.", "C = {{n(H₂O₂)|V}}.", 'final']
 ]
};
SIMS['1bac/sm/suivi'] = 'suivi';

/* ===== 1ère Bac SM – Physique – Travail et énergie interne ===== */
FLASH['1bac/sm/einterne'] = [
 {r:"Comment passe-t-on des °C aux kelvins ?", v:"T(K) = θ(°C) + 273 ; le zéro absolu 0 K = −273 °C ; ΔT = Δθ."},
 {r:"Définition de la pression d'un gaz ?", v:"P = {{F|S}} : force pressante (⟂ à la paroi) sur surface S ; en pascal (1 bar = 10^{5} Pa)."},
 {r:"Pourquoi un gaz exerce-t-il une pression ?", v:"Les chocs incessants de ses molécules sur les parois exercent une force pressante."},
 {r:"Équation d'état du gaz parfait ?", v:"P·V = n·R·T avec P en Pa, V en m³, T en K et R = 8,31 J·mol^{−1}·K^{−1}."},
 {r:"Loi de Boyle-Mariotte ?", v:"À T et n constants : P·V = constante, donc P_{1}·V_{1} = P_{2}·V_{2}."},
 {r:"Relation entre deux états d'un gaz parfait (n constant) ?", v:"{{P_{1}·V_{1}|T_{1}}} = {{P_{2}·V_{2}|T_{2}}} (T en kelvin)."},
 {r:"Volume molaire d'un gaz parfait ?", v:"V_{m} = {{R·T|P}} ; à 0 °C et 1,013×10^{5} Pa : 22,4 L·mol^{−1}."},
 {r:"Expression du travail des forces de pression (P constante) ?", v:"W = −P·ΔV ; compression : W > 0 (reçu) ; détente : W < 0 (cédé) ; isochore : W = 0."},
 {r:"Travail d'un piston de section S déplacé de d ?", v:"W = F·d = P·S·d, avec ΔV = −S·d en compression."},
 {r:"Que représente l'aire sous la courbe de Clapeyron ?", v:"La valeur absolue du travail |W| ; 1 bar·L = 100 J."},
 {r:"Forme des isobare, isochore, isotherme dans le diagramme P(V) ?", v:"Isobare : segment horizontal ; isochore : segment vertical ; isotherme : hyperbole P·V = cte."},
 {r:"Définition de l'énergie interne ?", v:"Somme des énergies microscopiques (agitation thermique et interactions) des particules du système, en J."},
 {r:"De quoi dépend U pour un gaz parfait ?", v:"Uniquement de T : T constante → ΔU = 0."},
 {r:"Variation d'énergie interne et capacité thermique ?", v:"ΔU = C·ΔT (sans changement d'état) ; C en J·K^{−1}, donnée de l'énoncé."},
 {r:"U est-elle une fonction d'état ?", v:"Oui : ΔU ne dépend que de l'état initial et de l'état final, pas du chemin (contrairement à W et Q)."},
 {r:"Convention de signes pour W et Q ?", v:"Énergie reçue par le système : positive ; énergie cédée : négative."},
 {r:"Énoncé du premier principe ?", v:"ΔU = W + Q pour un système au repos macroscopique."},
 {r:"Que deviennent W, Q, ΔU en isochore ?", v:"W = 0 donc ΔU = Q."},
 {r:"Que deviennent W, Q, ΔU en isotherme (gaz parfait) ?", v:"ΔU = 0 donc W = −Q."},
 {r:"Que deviennent W, Q, ΔU en adiabatique ?", v:"Q = 0 donc ΔU = W (compression : T augmente)."},
 {r:"Que devient l'énergie mécanique perdue par frottements ?", v:"Elle est transformée en énergie interne : ΔE_{m} + ΔU = 0, soit ΔU = −ΔE_{m}."},
 {r:"Bilan de l'expérience de Joule ?", v:"Calorimètre isolé : ΔU = N·m·g·h = C·ΔT ; rendement η = {{ΔU|W}}."}
];
ESSENTIEL['1bac/sm/einterne'] = [
 "T(K) = θ + 273 ; P = {{F|S}} ; P·V = n·R·T avec P en Pa, V en m³, T en K ; Boyle : P·V = cte à T constante.",
 "Travail des forces de pression à P constante : W = −P·ΔV (compression W > 0, détente W < 0, isochore W = 0).",
 "Diagramme de Clapeyron P(V) : |W| = aire sous la courbe ; isobare horizontale, isochore verticale, isotherme hyperbole.",
 "Énergie interne : ΔU = C·ΔT ; pour un gaz parfait U ne dépend que de T (isotherme : ΔU = 0) ; fonction d'état.",
 "Premier principe : ΔU = W + Q (reçu +, cédé −) ; isochore ΔU = Q ; isotherme W = −Q ; adiabatique ΔU = W.",
 "Frottements, marteau, Joule : l'énergie mécanique perdue devient énergie interne : ΔU = −ΔE_{m} = C·ΔT."
];
METHODES['1bac/sm/einterne'] = [
 {id:"pression", titre:"Pression, force pressante et conversions", quand:"On donne une force et une surface, ou on veut une force à partir d'une pression.",
  etapes:["Convertir : 1 cm² = 10^{−4} m² ; 1 bar = 10^{5} Pa ; 1 L = 10^{−3} m³.","P = {{F|S}} (F ⟂ à la surface) ou F = P·S.","Si deux pressions s'opposent : F_{résultante} = (P_{1} − P_{2})·S.","Conclure avec l'unité (Pa ou bar)."],
  exemple:"300 N sur 60 cm² : P = {{300|60×10^{−4}}} = 5,0×10^{4} Pa.",
  piege:"Oublier de convertir cm² en m², ou de faire la différence des pressions pour la force résultante.", ex:"Application 1 : Ex 1, 2 · Entraînement 1 : Ex 2 · Entraînement 2 : Ex 1, 2, 13"},
 {id:"gp", titre:"Loi des gaz parfaits et conversions", quand:"On cherche P, V, n ou T, ou on compare deux états d'un même gaz.",
  etapes:["Convertir : T en kelvin, V en m³, P en pascal.","Un seul état : P·V = n·R·T avec R = 8,31 J·mol^{−1}·K^{−1}.","Deux états, même n : {{P_{1}·V_{1}|T_{1}}} = {{P_{2}·V_{2}|T_{2}}}.","Cas simples : T constante → P·V = cte ; V constant → P/T = cte ; P constante → V/T = cte."],
  exemple:"n = 0,50 mol, 12 L, 300 K : P = {{0,50×8,31×300|12×10^{−3}}} ≈ 1,04×10^{5} Pa.",
  piege:"Garder T en °C ou V en litre dans PV = nRT avec R = 8,31.", ex:"Application 1 : Ex 3 · Application 2 : Ex 3 · Travail 2 : Ex 2 · Entraînement 1 : Ex 3, 7, 11, 12 · Entraînement 2 : Ex 3, 9, 11"},
 {id:"wpress", titre:"Calculer le travail des forces de pression", quand:"Un piston se déplace ou le volume d'un gaz varie à pression constante.",
  etapes:["Calculer ΔV = V_{f} − V_{i} en m³ (ΔV = −S·d si le piston avance de d).","W = −P·ΔV avec P en pascal.","Signe : compression ΔV < 0 donc W > 0 (reçu) ; détente W < 0 (cédé).","Vérifier avec W = F·d = P·S·d."],
  exemple:"P = 1,0×10^{5} Pa, ΔV = −2,0×10^{−4} m³ : W = +20 J.",
  piege:"Oublier le signe moins ; si P n'est pas constante, utiliser l'aire du diagramme.", ex:"Application 1 : Ex 4 · Application 2 : Ex 2 · Travail 1 : Ex 1 · Travail 2 : Ex 6 · Entraînement 2 : Ex 6"},
 {id:"clap", titre:"Exploiter un diagramme de Clapeyron", quand:"On donne ou on demande une courbe P = f(V), un cycle ou des aires.",
  etapes:["Lire P et V aux points (convertir bar et litre).","Identifier : horizontale = isobare, verticale = isochore, hyperbole = isotherme.","|W| = aire sous la courbe ; signe : V augmente → W < 0, V diminue → W > 0.","Sur un cycle : |W_{tot}| = aire intérieure ; ΔU_{cycle} = 0 donc W_{tot} = −Q_{tot}."],
  exemple:"Isobare à 2,0 bar de 3 L à 5 L : aire = 2,0×10^{5}×2,0×10^{−3} = 400 J → W = −400 J.",
  piege:"Un carreau vaut 1 bar × 1 L = 100 J, pas 1 J ; ΔU ne se lit pas comme une aire.", ex:"Application 1 : Ex 6 · Travail 1 : Ex 2 · Travail 2 : Ex 3, 4, 7, 8 · Entraînement 1 : Ex 4, 10 · Entraînement 2 : Ex 4, 10"},
 {id:"premier", titre:"Appliquer le premier principe", quand:"On connaît deux grandeurs parmi ΔU, W, Q et on cherche la troisième.",
  etapes:["Fixer la convention : reçu +, cédé −.","Écrire ΔU = W + Q.","Isoler : Q = ΔU − W ou W = ΔU − Q.","Interpréter le signe (énergie reçue ou cédée, T qui monte ou baisse)."],
  exemple:"W = +120 J, Q = −45 J : ΔU = +75 J.",
  piege:"Mélanger les signes : un transfert « cédé » est négatif.", ex:"Application 1 : Ex 5 · Entraînement 1 : Ex 13"},
 {id:"transf", titre:"Transformations particulières", quand:"L'énoncé précise isochore, isobare, isotherme ou adiabatique (ou « rapide », « calorifugé »).",
  etapes:["Repérer la condition : V cste, P cste, T cste, Q = 0.","Isochore : W = 0 → ΔU = Q. Adiabatique : Q = 0 → ΔU = W.","Isotherme (gaz parfait) : ΔU = 0 → Q = −W.","Isobare : W = −P·ΔV puis Q = ΔU − W."],
  exemple:"Compression adiabatique, W = 180 J : ΔU = 180 J ; avec C = 12,5 J·K^{−1} : ΔT = 14,4 K.",
  piege:"Adiabatique ne signifie pas isotherme : la température d'un gaz comprimé rapidement augmente.", ex:"Application 2 : Ex 1, 5 · Travail 1 : Ex 6 · Travail 2 : Ex 1 · Entraînement 1 : Ex 1, 6, 8, 9 · Entraînement 2 : Ex 7"},
 {id:"iso", titre:"Compression ou détente isotherme", quand:"Un gaz parfait est comprimé ou détendu lentement, à température constante.",
  etapes:["Boyle-Mariotte : P_{1}·V_{1} = P_{2}·V_{2}.","ΔU = 0 (gaz parfait, T constante).","Q = −W : le travail reçu est cédé sous forme de chaleur.","n = {{P·V|R·T}} si on cherche la quantité de matière."],
  exemple:"P_{1} = 1,0 bar, V_{1} = 6,0 L → V_{2} = 2,0 L : P_{2} = 3,0 bar ; W = +660 J donc Q = −660 J.",
  piege:"Utiliser ΔU = C·ΔT : en isotherme ΔT = 0 donc ΔU = 0.", ex:"Application 2 : Ex 4 · Travail 1 : Ex 3, 5, 7 · Entraînement 2 : Ex 14"},
 {id:"joule", titre:"Conversion travail mécanique → énergie interne", quand:"Frottements, freinage, marteau, chute répétée (Joule), agitateur.",
  etapes:["Calculer l'énergie mécanique perdue (E_{c}, m·g·h, N·m·g·h ou P·t).","Système isolé : ΔU = énergie perdue (avec rendement η si donné).","ΔT = {{ΔU|C}} (C donnée).","Conclure : l'énergie mécanique n'est pas conservée mais l'énergie totale l'est."],
  exemple:"Palet 2,0 kg à 3,0 m·s^{−1} arrêté, C = 4,5 J·K^{−1} : ΔU = 9,0 J ; ΔT = 2,0 K.",
  piege:"Oublier que le rendement est inférieur à 1 ; ΔU n'est pas toujours égale à l'énergie fournie.", ex:"Application 1 : Ex 7 · Application 2 : Ex 6 · Travail 1 : Ex 4, 8 · Travail 2 : Ex 5 · Entraînement 1 : Ex 5, 14 · Entraînement 2 : Ex 5, 8, 12"}
];
AIDES['1bac/sm/einterne'] = {
 'application-1': [
  ["Vrai ou faux justifié","Chocs sur les parois → pression ; la force pressante est ⟂ à la paroi ; T = θ + 273.","Compression : ΔV < 0 donc W > 0 ; ΔU = W + Q ; zéro absolu : 0 K = −273 °C.","pression"],
  ["Conversions et pression","T = θ + 273 ; 1 L = 10⁻³ m³ ; 1 bar = 10⁵ Pa ; 1 cm² = 10⁻⁴ m².","P = F/S avec S en m² donne P en Pa ; puis divise par 10⁵ pour le bar.","pression"],
  ["Équation des gaz parfaits","Convertis d\'abord : V en m³, T en kelvin, P en pascal.","P = nRT/V ; n = PV/(RT) ; attention : 1 bar = 10⁵ Pa.","gp"],
  ["Compression dans un cylindre","F = P·S avec S en m² ; le déplacement est dans le sens de F : W = F·d.","ΔV = −S·d (volume qui diminue) ; −PΔV = P·S·d = F·d.","wpress"],
  ["Premier principe","ΔU = W + Q ; signe + = énergie reçue par le système, signe − = cédée.","Isole l\'inconnue : Q = ΔU − W ou W = ΔU − Q.","premier"],
  ["Détente isobare sur un diagramme","Lis P (constante) et les volumes en litres ; convertis en m³.","|W| = aire sous la courbe ; détente → W < 0 ; puis ΔU = W + Q.","clap"],
  ["Marteler un bloc de cuivre","Q = 0 : tout le travail reçu augmente l\'énergie interne.","ΔT = ΔU / C ; un écart de 1 K vaut un écart de 1 °C.","joule"]
 ],
 'application-2': [
  ["QCM : une seule réponse exacte","Isochore : V constant ; adiabatique : Q = 0 ; isotherme : T constante.","Revois W = −PΔV et PV = nRT pour la dernière question.","transf"],
  ["Chauffage isobare","Isobare : P constante ; W = −P(V₂ − V₁) avec V en m³.","ΔU = W + Q ; pour un gaz parfait ΔU > 0 signifie que T augmente.","wpress"],
  ["Bouteille rigide chauffée","Volume constant → ΔV = 0 → W = 0, donc ΔU = Q.","À n et V constants, P/T est constant (T en kelvin).","gp"],
  ["Compression isotherme","n = PV/(RT) ; Boyle-Mariotte : P₁V₁ = P₂V₂.","Gaz parfait, T constante → ΔU = 0 donc Q = −W.","iso"],
  ["Compression adiabatique","Calorifugé → Q = 0 ; donc ΔU = W.","ΔT = ΔU / C.","transf"],
  ["Expérience de Joule","Travail du poids pour une descente : W = mgh.","Calorimètre isolé : Q = 0 ; ΔT = ΔU / C.","joule"]
 ],
 'travail-1': [
  ["Piston lesté","Équilibre : la force du gaz équilibre le poids du piston plus la force de l\'air extérieur.","P = P₀ + mg/S ; ΔV = S·d ; W = −P·ΔV ; puis ΔU = W + Q.","wpress"],
  ["Transformations successives d\'un gaz parfait","AB et CD : P constante ; BC et DA : V constant.","U = 3/2 PV ; W = −PΔV (nul si V constant) ; Q = ΔU − W.","clap"],
  ["Seringue bouchée","Gaz parfait à T constante : P₁V₁ = P₂V₂.","Équilibre du piston : F + P₀S = P₂S ; ΔU = 0 pour un gaz parfait isotherme.","iso"],
  ["Forger un bloc de plomb","En chute libre l\'énergie mécanique se conserve : mgh = ½mv².","Énergie reçue par le bloc : 80 % de Ec par choc, puis ΔT = ΔU / C.","joule"],
  ["Exploiter une série de mesures","Calcule P×V pour chaque colonne du tableau.","P = nRT × (1/V) : droite en fonction de 1/V ; 1 bar·L = 100 J.","iso"],
  ["Compression puis chauffage","Isotherme : ΔU = 0 donc Q = −W ; isochore : W = 0 donc ΔU = Q.","ΔT = ΔU / C puis P₃V₃/T₃ = P₁V₁/T₁.","transf"],
  ["Bouteille de plongée","n = PV/(RT) avec P en Pa, V en m³.","À T constante : P₁V₁ = P₂V₂ ; volume utilisable = (200 − 50)×12 L à 1 bar.","iso"],
  ["Mesurer une capacité thermique","W = N·m·g·h ; Q = 0 donc ΔU = W = C·ΔT.","ΔT = (mgh/C)·N : pente a = mgh/C.","joule"]
 ],
 'travail-2': [
  ["Interpréter des situations","Compression rapide : Q ≈ 0 ; ΔU = W.","PV = nRT : à V et n constants, P est proportionnelle à T.","transf"],
  ["Pression d\'un pneu","Convertis en kelvin ; n = P₁V/(RT₁).","À V et n constants : P₂ = P₁·T₂/T₁ ; V constant → W = 0.","gp"],
  ["Parcours dans le diagramme de Clapeyron","Lis P et V ; AB isochore (W = 0), BC isobare.","Aire sous CA : trapèze ; puis Q = ΔU − W pour chaque étape ; somme des ΔU = 0.","clap"],
  ["Deux chemins, mêmes états extrêmes","ΔU ne dépend que de l\'état initial et final.","W = −aire ou −PΔV étape par étape ; Q = ΔU − W.","clap"],
  ["Freinage d\'une voiture","Théorème de l\'énergie cinétique : ΔEc = W(f) = −f·d.","Énergie reçue par les disques = 90 % de l\'énergie dissipée ; ΔT = ΔU / C.","joule"],
  ["Ballon refroidi","P constante : V/T = constante (T en kelvin).","W = −P(V₂ − V₁) ; ΔU = W + Q.","wpress"],
  ["Compression isotherme ou adiabatique","U = 3/2 PV ; adiabatique : Q = 0 donc W = ΔU.","Isotherme : ΔU = 0 donc Q = −W. Compare ensuite les aires.","clap"],
  ["Estimer un travail par comptage de carreaux","1 carreau = 1 bar × 1 L = 100 J.","Détente → W < 0 ; isotherme → ΔU = 0 donc Q = −W.","clap"]
 ],
 'entrainement-1': [
  ["Vrai ou faux","Température absolue en kelvin ; isochore : V constant ; adiabatique : Q = 0.","U est une fonction d\'état ; l\'aire sous la courbe de Clapeyron donne |W|.","transf"],
  ["La ventouse","F = P·S avec S en m² ; les deux forces pressantes sont opposées.","Force résultante = F_ext − F_int ; M = F/g.","pression"],
  ["Tableau de gaz parfaits","Convertis V en m³ et P en pascal avant d\'appliquer PV = nRT.","À V et n constants : P\'/P = T\'/T.","gp"],
  ["Un gaz parcourt trois transformations","Isobare : V/T constant ; isochore : W = 0 ; isotherme : ΔU = 0.","ΔU = C·ΔT ; Q = ΔU − W ; sur un cycle ΔU = 0.","clap"],
  ["Glissade avec frottements","Em = Ec + Epp ; ΔEm = W(f) < 0 avec frottements.","L\'énergie mécanique perdue devient énergie interne ; ΔT = ΔU / C.","joule"],
  ["La pompe à vélo chauffe","U = 3/2 PV ; adiabatique : Q = 0 donc W = ΔU.","T₂ = T₁·(P₂V₂)/(P₁V₁) avec T en kelvin.","transf"],
  ["Pression d\'un gaz à volume constant","Calcule P/T avec T en kelvin pour chaque mesure.","P = (nR/V)·T : droite par l\'origine ; P = 0 ⟺ T = 0 K.","gp"],
  ["Détente dans le vide","Parois rigides : W = 0 ; calorifugé : Q = 0.","ΔU = 0 → T constante (gaz parfait) ; P₁V₁ = P_f(V₁ + V₂).","transf"],
  ["Bouteille qui se vide","Transformation très rapide : Q ≈ 0 donc ΔU = W.","W < 0 donc ΔU < 0 ; ΔT = ΔU / C.","transf"],
  ["Travail sur une transformation en escalier","Isobare : W = −PΔV ; isochore : W = 0.","|W| = aire sous la courbe ; Q = ΔU − W ; T_D = T_A·(P_DV_D)/(P_AV_A).","clap"],
  ["L\'air d\'une salle de classe","n = PV/(RT) ; m = n·M avec M en kg/mol.","ρ = m/V = PM/(RT) ; même P : m inversement proportionnelle à T.","gp"],
  ["Volume molaire d\'un gaz","PV = nRT donne V/n = RT/P.","n = m/M ; V = n·Vm.","gp"],
  ["Bilan de signes","Reçu : signe + ; cédé : signe − ; ΔU = W + Q.","Isotherme : ΔU = 0 ; adiabatique : Q = 0 ; isochore : W = 0.","premier"],
  ["L\'agitateur motorisé","W = P·t avec t en secondes.","ΔU = C·ΔT ; η = ΔU / W.","joule"]
 ],
 'entrainement-2': [
  ["Questions flash","T = θ + 273 ; P = F/S avec S en m².","PV = cte à T constante ; ΔU = W + Q avec les signes de reçu/cédé.","pression"],
  ["Pneus d\'une voiture","Poids = mg ; il se répartit sur 4 pneus.","P = F/S avec S en m² (1 cm² = 10⁻⁴ m²).","pression"],
  ["Ballon-sonde","n constante : P₁V₁/T₁ = P₂V₂/T₂ (T en kelvin).","V₂ = V₁·(P₁/P₂)·(T₂/T₁) ; à T constante P·V = cte.","gp"],
  ["Isotherme, isochore, adiabatique","Isotherme : ΔU = 0 ; isochore : W = 0 ; adiabatique : Q = 0.","ΔU = C·ΔT ; sur un cycle la somme des ΔU est nulle.","clap"],
  ["Joule : l\'énergie perdue","W = N·m·g·h ; ΔU = C·ΔT.","Rendement = ΔU / W ; pense aux frottements.","joule"],
  ["On ajoute une masse sur le piston","Équilibre du piston : P = P₀ + (poids)/S.","À T constante P₁V₁ = P₂V₂ ; d = |ΔV|/S ; ΔU = 0 donc Q = −W.","wpress"],
  ["Pistolet à air comprimé","Ec = ½mv² avec m en kg.","Q = 0 donc ΔU = W = −Ec ; ΔT = ΔU / C.","transf"],
  ["Le tube retourné","Energie potentielle perdue par chute : mgL.","N chutes : ΔU = N·mgL ; ΔT = ΔU / C.","joule"],
  ["Gonfler un réservoir","n = PV/(RT) au début et à la fin, T constante.","Volume ajouté à 1 bar = Δn·RT/P₀ ; divise par 2 L par coup.","gp"],
  ["Une détente qui n\'est pas isotherme","Aire du trapèze = (P_A + P_B)/2 × ΔV.","ΔU = 0 si T_A = T_B ; ensuite Q = −W ; compare PV au milieu.","clap"],
  ["Cinq états d\'une même quantité de gaz","T = PV/(nR) avec P en Pa, V en m³.","Même PV → même T ; ΔU = 3/2 Δ(PV).","gp"],
  ["Au pied d\'une chute d\'eau","Ep = mgh pour chaque kg ; ΔU = Ep (tout est transformé).","ΔT = ΔU / C ; puissance = énergie par seconde.","joule"],
  ["La cocotte-minute","F = P·S pour l\'intérieur et pour l\'extérieur.","Équilibre de la soupape : (P − P₀)s = mg.","pression"],
  ["Vérifier la loi de Boyle-Mariotte","Pour rester à T constante : mouvement lent du piston.","P = a·(1/V) avec a = nRT ; 1 bar·mL = 0,1 J.","iso"]
 ]
};
SIMS['1bac/sm/einterne'] = 'gaz';

/* ===== 1ère Bac SM – Physique – Énergie thermique et transfert thermique ===== */
FLASH['1bac/sm/ethermique'] = [
 {r:"Définition de la chaleur Q ?", v:"Énergie transférée d'un corps à un autre à cause d'une différence de température ; en joule (J)."},
 {r:"Sens spontané du transfert thermique ?", v:"Du corps chaud vers le corps froid, jusqu'à l'égalité des températures."},
 {r:"Qu'est-ce que l'équilibre thermique ?", v:"État où les corps en contact ont la même température ; le transfert de chaleur s'arrête."},
 {r:"Différence entre température et chaleur ?", v:"La température décrit l'état d'un corps (agitation des particules) ; la chaleur est une énergie échangée."},
 {r:"Convention de signe pour Q ?", v:"Q > 0 si le système reçoit de la chaleur ; Q < 0 s'il en cède."},
 {r:"Les trois modes de transfert thermique ?", v:"Conduction, convection, rayonnement."},
 {r:"Qu'est-ce que la conduction ?", v:"Transfert de proche en proche dans la matière, sans déplacement de matière ; surtout dans les solides."},
 {r:"Qu'est-ce que la convection ?", v:"Transfert par le mouvement d'un fluide (liquide ou gaz)."},
 {r:"Quel mode de transfert existe dans le vide ?", v:"Le rayonnement (ondes électromagnétiques)."},
 {r:"Chaleur échangée sans changement d'état ?", v:"Q = m·c·(θ_{f} − θ_{i})."},
 {r:"Définition et unité de c ?", v:"Chaleur à fournir à 1 kg du corps pour l'échauffer de 1 °C ; en J·kg^{−1}·K^{−1}."},
 {r:"Capacité thermique d'un corps, d'un ensemble ?", v:"C = m·c en J·K^{−1} ; pour un ensemble, les capacités s'ajoutent."},
 {r:"Faut-il ajouter 273 dans Q = m·c·Δθ ?", v:"Non : ΔT = Δθ, une variation a la même valeur en K et en °C."},
 {r:"À quoi sert un calorimètre ?", v:"À limiter les échanges de chaleur avec l'extérieur, pour mesurer des chaleurs, c, C ou L."},
 {r:"Équation calorimétrique ?", v:"Système isolé sans travail : Q_{1} + Q_{2} + … = 0."},
 {r:"Température finale d'un mélange sans changement d'état ?", v:"θ_{f} = {{C_{1}·θ_{1} + C_{2}·θ_{2}|C_{1} + C_{2}}} avec C = m·c."},
 {r:"Noms des changements d'état ?", v:"Fusion, solidification, vaporisation, liquéfaction."},
 {r:"Chaleur échangée lors d'un changement d'état ?", v:"Q = +m·L (fusion, vaporisation) ; Q = −m·L (solidification, liquéfaction)."},
 {r:"Unité de la chaleur latente massique L ?", v:"J·kg^{−1}."},
 {r:"Que signifie un palier sur la courbe θ(t) ?", v:"Changement d'état d'un corps pur à pression constante : la température reste constante."},
 {r:"Glace dans l'eau : que vérifier d'abord ?", v:"Si la chaleur que l'eau peut céder jusqu'à 0 °C suffit pour réchauffer puis fondre toute la glace."},
 {r:"Puissance thermique et rendement ?", v:"Q = P·Δt ; η = {{Q_{utile}|E_{fournie}}} ; 1 kWh = 3,6×10^{6} J."}
];
ESSENTIEL['1bac/sm/ethermique'] = [
 "Chaleur Q : énergie transférée du corps chaud vers le corps froid ; équilibre thermique = même température. Trois modes : conduction, convection, rayonnement.",
 "Sans changement d'état : Q = m·c·(θ_{f} − θ_{i}) ; capacité d'un corps C = m·c (J·K^{−1}) ; les capacités s'ajoutent ; ΔT = Δθ.",
 "Changement d'état d'un corps pur à pression constante : température constante (palier) et Q = ±m·L (+ fusion, vaporisation ; − solidification, liquéfaction).",
 "Calorimétrie : système isolé → ΣQ_{i} = 0, sans oublier le calorimètre.",
 "Glace dans l'eau : comparer la chaleur disponible (eau jusqu'à 0 °C) à la chaleur nécessaire ; si elle ne suffit pas, θ_{f} = 0 °C et il reste de la glace.",
 "Q = P·Δt ; η = {{Q_{utile}|E_{fournie}}} ; avec des pertes p : (P − p)·Δt = m·c·Δθ ; les frottements transforment l'énergie mécanique en énergie thermique."
];
METHODES['1bac/sm/ethermique'] = [
 {id:"modes", titre:"Reconnaître un mode de transfert", quand:"On demande d'expliquer un échauffement, un refroidissement ou une isolation.",
  etapes:["Chercher le corps chaud et le corps froid.","Matière présente ? Si non : rayonnement.","Solide, sans déplacement : conduction.","Fluide en mouvement : convection."],
  exemple:"Radiateur : conduction dans le métal, convection de l'air, rayonnement vers la pièce.",
  piege:"Plusieurs modes agissent souvent en même temps : citer le principal, puis les autres.", ex:"Application 1 : Ex 1, 2 · Travail 1 : Ex 7 · Entraînement 2 : Ex 1"},
 {id:"q", titre:"Utiliser Q = m·c·Δθ", quand:"Un corps s'échauffe ou se refroidit sans changer d'état.",
  etapes:["Convertir m en kg.","Calculer Δθ = θ_{f} − θ_{i} avec son signe.","Appliquer Q = m·c·Δθ ou isoler l'inconnue : c = {{Q|m·Δθ}}.","Interpréter le signe de Q."],
  exemple:"0,40 kg de fer de 20 à 95 °C : Q = 0,40 × 460 × 75 = 13 800 J.",
  piege:"Ajouter 273 à une variation de température.", ex:"Application 1 : Ex 3, 4 · Application 2 : Ex 2"},
 {id:"melange", titre:"Température finale d'un mélange", quand:"Plusieurs corps à des températures différentes, dans une enceinte isolée, sans changement d'état.",
  etapes:["Calculer la capacité C_{i} = m_{i}·c_{i} de chaque corps.","Écrire ΣC_{i}·(θ_{f} − θ_{i}) = 0.","Isoler θ_{f} = {{ΣC_{i}·θ_{i}|ΣC_{i}}}.","Vérifier que θ_{f} est entre les températures extrêmes."],
  exemple:"200 g d'eau à 70 °C et 300 g à 20 °C : θ_{f} = 40 °C.",
  piege:"Prendre la simple moyenne des températures.", ex:"Application 1 : Ex 5 · Application 2 : Ex 4 · Travail 1 : Ex 9 · Travail 2 : Ex 4, 8, 9 · Entraînement 2 : Ex 2"},
 {id:"calo", titre:"Mesurer C ou c avec un calorimètre", quand:"On cherche la capacité d'un calorimètre ou la capacité thermique massique d'un corps.",
  etapes:["Regrouper l'eau et le calorimètre, qui ont la même température : (m·c_{eau} + C).","Écrire l'équation calorimétrique.","Isoler littéralement l'inconnue.","Calculer, puis comparer à un tableau de valeurs."],
  exemple:"Q reçue par l'eau et le calorimètre : 5290 J ; métal de 180 g perdant 75,2 °C : c = 391 J·kg^{−1}·K^{−1} (cuivre).",
  piege:"Oublier la capacité du calorimètre.", ex:"Travail 1 : Ex 1, 2 · Travail 2 : Ex 1 · Entraînement 1 : Ex 2"},
 {id:"latent", titre:"Traiter un changement d'état", quand:"Un corps fond, se solidifie, se vaporise ou se liquéfie.",
  etapes:["Découper la transformation en étapes.","Partie sans changement d'état : m·c·Δθ.","Palier : +m·L ou −m·L.","Additionner toutes les chaleurs."],
  exemple:"100 g de glace à −10 °C → eau à 30 °C : 2100 + 33 500 + 12 540 ≈ 4,81×10^{4} J.",
  piege:"Utiliser c_{eau} pour la glace, ou oublier de réchauffer l'eau de fusion.", ex:"Application 1 : Ex 6 · Application 2 : Ex 1, 5, 7 · Travail 1 : Ex 10 · Travail 2 : Ex 2, 3 · Entraînement 2 : Ex 5, 9, 10"},
 {id:"etat", titre:"Déterminer un état final inconnu", quand:"On mélange de l'eau avec de la glace, de la vapeur ou un métal très chaud.",
  etapes:["Faire une hypothèse sur l'état final.","Comparer la chaleur disponible et la chaleur nécessaire à chaque étape.","Hypothèse fausse : θ_{f} = 0 °C (ou 100 °C) et changement d'état partiel.","Calculer la masse transformée : m = {{chaleur restante|L}}."],
  exemple:"200 g d'eau à 20 °C + 100 g de glace à 0 °C : 16 720 J disponibles, 33 500 J nécessaires → 49,9 g fondus, θ_{f} = 0 °C.",
  piege:"Accepter une température finale impossible (eau liquide à −30 °C ou à 210 °C).", ex:"Travail 1 : Ex 3 · Travail 2 : Ex 5 · Entraînement 1 : Ex 4 · Entraînement 2 : Ex 3, 4"},
 {id:"graphe", titre:"Exploiter une courbe θ(t) ou une droite", quand:"On donne une courbe de chauffage, de refroidissement ou une droite expérimentale.",
  etapes:["Repérer les paliers et les parties inclinées.","Énergie reçue : P·Δt.","Partie inclinée : P·Δt = m·c·Δθ ; palier : P·Δt = m·L.","Pour une droite : écrire la relation littérale et identifier la pente."],
  exemple:"0,50 kg, 100 W, palier de 300 s : L_{f} = {{100 × 300|0,50}} = 6,0×10^{4} J·kg^{−1}.",
  piege:"Lire l'instant de fin du palier au lieu de sa durée.", ex:"Application 2 : Ex 6 · Travail 1 : Ex 5 · Travail 2 : Ex 6 · Entraînement 1 : Ex 3, 5, 12 · Entraînement 2 : Ex 6"},
 {id:"puiss", titre:"Puissance, rendement et pertes", quand:"Un appareil chauffe un corps, ou un liquide s'écoule dans un échangeur.",
  etapes:["Énergie consommée : E = P·Δt.","Chaleur utile : m·c·Δθ ou m·L.","Rendement : η = {{Q_{utile}|E}} ; avec pertes : (P − p)·Δt = Q.","Débit massique D : puissance = D·c·Δθ."],
  exemple:"2000 W pendant 190 s pour 3,34×10^{5} J utiles : η ≈ 88 %.",
  piege:"Mélanger W et J, ou minutes et secondes.", ex:"Application 1 : Ex 7 · Application 2 : Ex 3 · Travail 1 : Ex 4, 8 · Travail 2 : Ex 10 · Entraînement 1 : Ex 6, 10, 11 · Entraînement 2 : Ex 8"},
 {id:"meca", titre:"Énergie mécanique transformée en chaleur", quand:"Freinage, choc, chute, glissement avec frottement.",
  etapes:["Calculer l'énergie mécanique perdue (E_{c}, m·g·h).","Appliquer la fraction reçue par le corps.","Égaler à m·c·Δθ, ou à m·L pendant un palier.","Commenter l'ordre de grandeur."],
  exemple:"Plomb tombant 50 fois de 1,0 m : Δθ = {{N·g·h|c}} ≈ 3,8 °C.",
  piege:"Oublier de convertir la vitesse en m·s^{−1}.", ex:"Travail 1 : Ex 6 · Travail 2 : Ex 7 · Entraînement 1 : Ex 7, 8 · Entraînement 2 : Ex 11"},
 {id:"premier", titre:"Relier ΔU, W et Q", quand:"Le système échange à la fois du travail et de la chaleur.",
  etapes:["Repérer W et Q avec leurs signes.","Écrire ΔU = W + Q.","Volume constant : W = 0 ; transformation rapide : Q ≈ 0 ; pression constante : W = −P·ΔV.","Gaz parfait : ΔU = C·ΔT."],
  exemple:"Compression rapide avec W = 42 J : ΔU = 42 J, la température augmente.",
  piege:"Croire qu'une hausse de température prouve toujours un apport de chaleur.", ex:"Entraînement 1 : Ex 1, 9 · Entraînement 2 : Ex 7, 12"}
];
AIDES['1bac/sm/ethermique'] = {
 'application-1': [
  ["Vrai ou faux","Sens spontané : du chaud vers le froid ; Q est une énergie, θ décrit un état.","Changement d'état d'un corps pur à P constante : palier ; rayonnement : possible dans le vide.","modes"],
  ["Reconnaître le mode de transfert","Conduction : dans la matière sans déplacement ; convection : avec déplacement d'un fluide ; rayonnement : même dans le vide.","Demande-toi ce qui transporte l'énergie : le solide, le fluide en mouvement ou la lumière.","modes"],
  ["Chauffer de l'eau dans une casserole","Q = m·c·(θ_{f} − θ_{i}) avec m en kg ; 1 L d'eau a une masse de 1 kg.","La casserole subit le même Δθ = 80 °C ; divise par 3,6×10⁶ pour passer en kWh.","q"],
  ["Compléter un tableau","Isole l'inconnue dans Q = m·c·(θ_{f} − θ_{i}).","Garde le signe de Q : Q < 0 signifie que la température baisse.","q"],
  ["Eau chaude et eau froide","Système isolé : la somme des chaleurs échangées est nulle.","c se simplifie : θ_{f} est la moyenne des températures, pondérée par les masses.","melange"],
  ["Faire fondre de la glace","Fusion : Q = m·L_f, sans variation de température.","Ensuite l'eau liquide s'échauffe : Q = m·c_eau·Δθ ; additionne les deux.","latent"],
  ["La bouilloire électrique","Énergie fournie par l'appareil : E = P·Δt.","Rendement = {{chaleur utile reçue par l'eau|énergie électrique consommée}}.","puiss"]
 ],
 'application-2': [
  ["Reçue ou cédée ?","Reçue : Q > 0 ; cédée : Q < 0.","Pendant un changement d'état d'un corps pur, la température ne varie pas.","latent"],
  ["Même chaleur, trois corps","Δθ = {{Q|m·c}} : plus c est grande, plus Δθ est petite.","Grande capacité thermique = bon réservoir de chaleur.","q"],
  ["Capacité thermique d'un ensemble","Les capacités thermiques s'ajoutent : C_t = m·c + C.","Q = P·Δt avec Δt en secondes ; puis Δθ = {{Q|C_{t}}}.","puiss"],
  ["Un bloc de cuivre dans l'eau","Système isolé : Q_Cu + Q_eau = 0.","Calcule d'abord m₁c_Cu et m₂c_eau, puis la moyenne pondérée.","melange"],
  ["Pourquoi la vapeur brûle-t-elle autant ?","Vaporisation : Q = m·L_v ; la liquéfaction restitue la même énergie.","Pour la vapeur, additionne la chaleur de liquéfaction et celle du refroidissement de l'eau.","latent"],
  ["Lire une courbe de chauffage","Palier = changement d'état = deux états en même temps.","Pente de θ(Q) = {{1|m·c}}.","graphe"],
  ["Fabriquer de la glace","Trois étapes : refroidir l'eau, la solidifier, refroidir la glace.","Toutes les chaleurs sont négatives ; solidification : Q = −m·L_f.","latent"]
 ],
 'travail-1': [
  ["Capacité thermique d'un calorimètre","Le calorimètre et l'eau froide ont la même température initiale : ils reçoivent ensemble (m₁c + C)(θ_{f} − θ₁).","Écris que la somme des chaleurs est nulle, puis isole C.","calo"],
  ["Identifier un métal","Chaleur cédée par le métal = chaleur reçue par l'eau et le calorimètre.","c = {{Q|m'·(98,0 − 22,8)}} ; compare au tableau.","calo"],
  ["Des glaçons dans le jus d'orange","Compare la chaleur nécessaire à la fusion et celle que le jus peut céder jusqu'à 0 °C.","Si toute la glace fond : m_g·L_f + m_g·c·θ_{f} + m·c·(θ_{f} − 25) = 0.","etat"],
  ["Le chauffe-eau électrique","Q = m·c·Δθ puis E = {{Q|η}}.","Durée = {{E|P}} ; en kWh et kW on obtient des heures. L'énergie est proportionnelle à Δθ.","puiss"],
  ["Courbe de chauffage d'un métal","Énergie reçue pendant Δt : P·Δt.","Partie inclinée : P·Δt = m·c·Δθ ; palier : P·Δt = m·L_f.","graphe"],
  ["Le freinage d'une voiture","L'énergie cinétique perdue devient énergie thermique ; v en m·s^{−1}.","Vitesse constante en descente : l'énergie dissipée est M·g·h.","meca"],
  ["La bouteille thermos","Sans matière, ni conduction ni convection ; une surface brillante réfléchit le rayonnement.","Puissance moyenne = {{chaleur cédée|Δt}} avec Δt en secondes.","modes"],
  ["Le chauffe-eau solaire","Énergie reçue = puissance par m² × surface × durée (en s).","Chaleur utile = 50 % de cette énergie ; Δθ est proportionnelle à la surface.","puiss"],
  ["Préparer un bain","Écris l'équation calorimétrique avec m_c et m − m_c.","Pour la baignoire, ajoute sa capacité thermique au bilan.","melange"],
  ["Recycler l'aluminium","Deux étapes : échauffement jusqu'à 660 °C puis fusion.","Énergie utile du four = rendement × P × Δt ; divise par la chaleur pour 1 kg.","latent"]
 ],
 'travail-2': [
  ["Capacité massique d'une huile","La résistance chauffe l'huile ET le calorimètre.","Q = (m·c + C)·Δθ : isole c.","calo"],
  ["Mesurer la chaleur latente de fusion","La glace fond (m_g·L_f) puis l'eau formée se réchauffe jusqu'à θ_{f}.","L'eau du calorimètre et le vase cèdent (m·c + C)(θ₁ − θ_{f}).","latent"],
  ["Chauffer de l'eau avec de la vapeur","La vapeur se liquéfie (−m_v·L_v) puis l'eau formée refroidit de 100 °C à θ_{f}.","Somme des chaleurs nulle : regroupe les termes en θ_{f}.","latent"],
  ["Un mélange de trois corps","Écris Σ m·c·(θ_{f} − θ_{i}) = 0 et mets θ_{f} en facteur.","Calcule d'abord les trois capacités m·c.","melange"],
  ["Quel est l'état final ?","Compare la chaleur disponible (eau jusqu'à 0 °C) aux chaleurs nécessaires (réchauffer puis fondre).","Si elle est insuffisante pour tout fondre : θ_{f} = 0 °C et m_fondue = {{Q₃ − Q₁|L_{f}}}.","etat"],
  ["Deux corps en contact","Les deux courbes se rejoignent à la température d'équilibre.","C₁·(80 − 40) = m₂·c_eau·(40 − 20).","graphe"],
  ["Les grains de plomb","À chaque chute, l'énergie m·g·h devient énergie thermique.","N·m·g·h = m·c·Δθ : la masse se simplifie.","meca"],
  ["La trempe d'une pièce d'acier","Équilibre : chaleur cédée par l'acier = chaleur reçue par l'huile.","Pour la limite, impose θ_{f} = 60 °C et cherche la masse.","melange"],
  ["Le thé à la menthe","Premier mélange : eau + théière ; deuxième : thé + verre.","Chaque fois, θ_{f} est la moyenne des températures pondérée par les capacités thermiques.","melange"],
  ["La sueur du coureur","75 % de la puissance devient thermique.","Température constante : évaporation = puissance produite − pertes par convection et rayonnement.","puiss"]
 ],
 'entrainement-1': [
  ["Raisonner sans calculer","Pense au rôle du récipient, à la conduction et au palier d'un changement d'état.","ΔU = W + Q : l'énergie interne varie aussi par un travail.","premier"],
  ["Deux expériences pour deux inconnues","Écris la même équation calorimétrique pour les deux expériences.","Divise les deux équations pour éliminer c, puis trouve C.","calo"],
  ["Exploiter une droite","Pars de P·τ = (m·c + C)·Δθ et divise par P·τ·Δθ.","c = pente × Pτ ; C = ordonnée à l'origine × Pτ.","graphe"],
  ["Discuter selon la masse de glace","Fais l'hypothèse « toute la glace fond », puis écris la condition θ_{f} ≥ 0.","Sur le palier θ_{f} = 0 °C : chaleur cédée par l'eau = échauffement de la glace + fusion partielle.","etat"],
  ["Mesurer les pertes thermiques","Raisonne en puissance : énergie reçue par seconde = (mc + C) × pente.","Additionne les deux relations : p disparaît.","graphe"],
  ["La pasteurisation du lait","Raisonne sur une durée de 1 s : la masse est donnée par le débit.","Puissance cédée par l'eau = puissance reçue par le lait.","puiss"],
  ["Une balle de plomb peut-elle fondre ?","Raisonne par unité de masse : {{v²|2}} est l'énergie disponible par kg.","Fusion : il faut d'abord c(θ_{fus} − θ_{i}), puis L_f.","meca"],
  ["Le bloc de glace qui glisse","Vitesse constante : la somme des travaux est nulle.","La moitié de l'énergie perdue sert à la fusion : m_f = {{0,5 × énergie perdue|L_{f}}}.","meca"],
  ["Chauffer un gaz : deux façons","Volume constant : W = 0. Pression constante : W = −P·ΔV = −nR·ΔT.","Remplace dans ΔU = W + Q avec ΔU = C·ΔT.","premier"],
  ["Le poêle et le mur de briques","Puissance = {{énergie utile par heure|3600 s}}.","Excédent = puissance du poêle − pertes ; il chauffe les briques.","puiss"],
  ["Deux résistances dans un chauffe-eau","La chaleur utile Q est la même dans tous les cas : P = {{Q|t}}.","Avec pertes : P₁ = {{Q|t₁}} + p ; additionne et retire p une seule fois.","puiss"],
  ["Stocker la chaleur dans la paraffine","Trois termes : m·c_s·14 + m·L_f + m·c_l·6.","Pendant la solidification, la température reste à 54 °C : durée = {{m·L_{f}|P}}.","graphe"]
 ],
 'entrainement-2': [
  ["Affirmations à discuter","Cherche la relation qui relie les grandeurs, puis un contre-exemple.","Compare c·80 et L_v ; un isolant ralentit les transferts dans les deux sens.","modes"],
  ["Refroidir en une ou deux fois","Fais apparaître l'écart à θ_{e} dans l'équation calorimétrique.","La même formule s'applique à la seconde étape avec {{C|2}}.","melange"],
  ["Du fer rouge dans l'eau","Si θ_{f} calculée dépasse 100 °C, l'hypothèse « tout reste liquide » est fausse.","L'excédent de chaleur du fer vaporise l'eau : m_v = {{excédent|L_{v}}}.","etat"],
  ["Vapeur contre glace","1 g de vapeur cède L_v puis c·100 si l'eau arrive à 0 °C.","Compare m à m₁ avant d'écrire l'équation calorimétrique.","etat"],
  ["Éliminer les pertes","Écris (P − p)·Δt = m·L_v pour les deux expériences.","Soustrais les deux équations : p disparaît.","latent"],
  ["Une courbe qui dit tout","La partie « eau liquide » donne P car c_eau est connue.","Ensuite P·Δt = m·c·Δθ (partie inclinée) ou m·L_f (palier).","graphe"],
  ["Percer de l'aluminium","Travail fourni = P·Δt ; le bloc en reçoit 70 %.","Pour l'eau de refroidissement, raisonne en puissance : D·c·Δθ.","premier"],
  ["Chauffer une pièce","En 1 s, la masse d'eau D cède D·c·15 joules.","Puissance utile = puissance du radiateur − pertes.","puiss"],
  ["Le calorimètre à glace","Même masse, mais l'eau occupe moins de volume que la glace.","Métal : de 100 °C à 0 °C ; Q = m_f·L_f.","latent"],
  ["La khabia, un réfrigérateur sans électricité","L'eau qui s'évapore prend m_v·L_v à l'eau restante.","Partie B : évaporation = refroidissement de l'eau + chaleur reçue de l'air.","latent"],
  ["La descente d'un camion","Vitesse constante : toute l'énergie potentielle perdue est dissipée.","Puissance = {{M·g·h|Δt}} ; les freins gardent 40 % de l'énergie reçue.","meca"],
  ["Le briquet à air","Transformation rapide : Q ≈ 0, donc ΔU = W.","Piston bloqué : W' = 0 et Q' = C·(T₁ − T₂).","premier"]
 ]
};
SIMS['1bac/sm/ethermique'] = 'calo';
