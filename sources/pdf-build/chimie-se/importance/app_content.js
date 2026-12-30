const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Une étiquette sur une bouteille d'eau sert d'abord à :", ["agir", "informer", "détruire l'échantillon"], 1, "Elle informe le consommateur de la composition."),
 q("Un médecin change un traitement après une analyse. On a mesuré pour :", ["informer", "décorer", "agir"], 2, "Une décision suit la mesure."),
 q("Une station mesure la qualité de l'air. Le but est de :", ["surveiller et protéger", "vendre", "agir sur le malade"], 0, "Elle permet de prévenir la population."),
 q("L'unité de la concentration massique est :", ["mol·L^{−1}", "g·L^{−1}", "g·mol^{−1}"], 1, "C_{m} = {{m|V}} avec m en g et V en L."),
 q("La relation entre C_{m} et C est :", ["C_{m} = C·M", "C_{m} = {{C|M}}", "C_{m} = C + M"], 0, "m = n·M, on divise par V."),
 q("On dissout 5,0 g de sel dans 250 mL de solution. C_{m} vaut :", ["1,25 g·L^{−1}", "0,020 g·L^{−1}", "20 g·L^{−1}"], 2, "{{5,0|0,250}} = 20 g·L^{−1}."),
 q("C = 0,10 mol·L^{−1} et M = 180 g·mol^{−1}. C_{m} vaut :", ["1800 g·L^{−1}", "18 g·L^{−1}", "1,8 g·L^{−1}"], 1, "0,10 × 180 = 18."),
 q("Vrai ou faux : la densité s'exprime en g·mL^{−1}.", ["Vrai", "Faux"], 1, "La densité n'a pas d'unité.", true),
 q("50 mL d'un liquide pèsent 46 g. Sa densité est :", ["0,92", "1,09", "46"], 0, "{{46|50}} = 0,92."),
 q("Un lait de densité 1,022 (normale : 1,030 à 1,034) :", ["est pur", "contient trop de sel", "a sans doute reçu de l'eau"], 2, "L'eau ajoutée rapproche la densité de 1."),
 q("Un lait frais a un pH compris entre :", ["6,5 et 6,7", "2 et 3", "9 et 10"], 0, "Un pH plus faible montre que le lait a tourné."),
 q("Une solution de pH = 9 est :", ["acide", "neutre", "basique"], 2, "Son pH est supérieur à 7."),
 q("Le papier pH est une technique :", ["précise", "approximative", "en continu"], 1, "On compare une couleur à une échelle."),
 q("Pour mesurer exactement 100 mL, on choisit :", ["un bécher", "une fiole jaugée", "un verre"], 1, "Son col étroit porte un trait de jauge."),
 q("Vrai ou faux : un détecteur de monoxyde de carbone doit mesurer en continu.", ["Vrai", "Faux"], 0, "Le danger peut apparaître à tout moment.", true),
 q("On broie un comprimé pour l'analyser. La technique est :", ["non destructive", "en continu", "destructive"], 2, "Le comprimé ne peut plus être utilisé."),
 q("La norme choisie est 50 mg·L^{−1} de nitrate. Une eau à 0,062 g·L^{−1} :", ["est conforme", "dépasse la norme", "ne contient pas de nitrate"], 1, "0,062 g·L^{−1} = 62 mg·L^{−1}."),
 q("On mélange 1 L à 60 mg·L^{−1} et 1 L d'eau pure. On obtient :", ["30 mg·L^{−1}", "60 mg·L^{−1}", "120 mg·L^{−1}"], 0, "La même masse occupe un volume double."),
 q("Une valeur mesurée est 95, la référence est 100. L'écart relatif vaut :", ["95 %", "0,5 %", "5 %"], 2, "{{100 − 95|100}} = 0,05."),
 q("Vrai ou faux : 1 m³ = 100 L.", ["Vrai", "Faux"], 1, "1 m³ = 1000 L.", true)];
const FL = [
 ["Quels sont les trois buts de la mesure en chimie ?", "Informer, surveiller et protéger, agir."], ["À quoi sert une étiquette ?", "À informer le consommateur."], ["Donne un exemple de mesure pour agir.", "Une analyse de sang suivie d'un traitement."], ["Qu'est-ce qu'une norme ?", "Une valeur limite ou un intervalle à respecter."],
 ["Définition de la concentration massique ?", "C_{m} = {{m|V}}, en g·L^{−1}."], ["Définition de la concentration molaire ?", "C = {{n|V}}, en mol·L^{−1}."], ["Relation entre les deux concentrations ?", "C_{m} = C·M."], ["Comment calculer la masse d'un ion dans une bouteille ?", "m = C_{m} × V, avec V en litres."],
 ["Définition de la densité d'un liquide ?", "d = {{m|m_{e}}} : masses de volumes égaux du liquide et d'eau."], ["Unité de la densité ?", "Aucune."], ["Densité d'un lait entier pur ?", "Entre 1,030 et 1,034."], ["pH d'un lait frais ?", "Entre 6,5 et 6,7."],
 ["Que devient la densité d'un lait si l'on ajoute de l'eau ?", "Elle diminue et se rapproche de 1."], ["Limite en ions nitrate dans l'eau potable ?", "50 mg·L^{−1}."], ["Glycémie normale à jeun ?", "Entre 0,70 et 1,10 g·L^{−1}."], ["Papier pH ou pH-mètre : lequel est précis ?", "Le pH-mètre."],
 ["Technique destructive : que veut dire ce mot ?", "L'échantillon est transformé, il ne peut plus servir."], ["Avantage de la mesure en continu ?", "On voit toutes les variations et l'alerte est immédiate."], ["Pourquoi contrôler seulement quelques comprimés d'un lot ?", "Parce que l'analyse les détruit."], ["Écart relatif ?", "Différence avec la référence, divisée par la référence."],
 ["Que se conserve-t-il pendant une dilution ?", "La masse et la quantité de matière du soluté."], ["1 m³ correspond à combien de litres ?", "1000 L."]];
const ESS = ["On mesure pour informer, pour surveiller et protéger, et pour agir.", "C_{m} = {{m|V}} en g·L^{−1} ; C = {{n|V}} en mol·L^{−1} ; C_{m} = C·M.", "Densité : d = {{m|m_{e}}} pour des volumes égaux ; elle n'a pas d'unité.", "Un résultat s'interprète en le comparant à une norme, dans la même unité.", "Une technique est approximative ou précise, en continu ou par prélèvement, destructive ou non destructive.", "Écart relatif : différence avec la référence, divisée par la référence."];
const M = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 M('but', "Trouver le but d'une mesure", "On décrit une situation de la vie courante.", ["Chercher qui utilise le résultat.", "Composition affichée : informer.", "Comparaison régulière à une norme : surveiller et protéger.", "Décision ou traitement : agir."], "Test de l'eau d'une piscine puis ajout de chlore : surveiller, puis agir.", "Une même mesure peut avoir deux buts."),
 M('cm', "Calculer une concentration ou une masse", "On connaît une masse, un volume ou une étiquette.", ["Convertir le volume en litres.", "C_{m} = {{m|V}}, ou m = C_{m}·V.", "Pour la concentration molaire : C = {{C_{m}|M}}."], "9,0 g dans 0,500 L : C_{m} = 18 g·L^{−1}.", "Ne laisse pas V en mL."),
 M('dens', "Utiliser la densité", "On donne une masse et un volume, ou une densité.", ["Retirer la masse du récipient vide.", "Masse du même volume d'eau : 1,00 g par mL.", "d = {{m|m_{e}}} ; un litre pèse d·1000 grammes.", "Comparer à la valeur attendue."], "50,0 mL pèsent 51,6 g : d = 1,032.", "Les masses s'ajoutent, pas toujours les volumes."),
 M('norme', "Interpréter une analyse", "On donne un résultat et un intervalle normal.", ["Mettre les valeurs dans la même unité.", "Placer le résultat par rapport à l'intervalle.", "Conclure : normal, trop faible ou trop élevé.", "Proposer la suite : agir, puis mesurer à nouveau."], "1,35 g·L^{−1} dépasse 1,10 g·L^{−1} : trop élevé.", "Vérifie l'unité : g·L^{−1} ou mmol·L^{−1}."),
 M('melange', "Mélanger pour respecter une norme", "On mélange deux eaux, ou on ajoute de l'eau pure.", ["Calculer la masse apportée par chaque solution.", "Additionner les masses et les volumes.", "Diviser la masse totale par le volume total.", "Imposer la norme et résoudre."], "744 mg dans 15 L : 49,6 mg·L^{−1}.", "On n'additionne jamais des concentrations."),
 M('dilu', "Diluer une solution", "On prépare des solutions à partir d'une solution mère.", ["Écrire la conservation : C_{0}·V_{0} = C_{1}·V_{1}.", "Isoler le volume à prélever.", "Volume d'eau : V_{1} − V_{0}."], "200 mg·L^{−1} vers 80 mg·L^{−1}, 10 mL : V_{0} = 4,0 mL.", "Garde la même unité de volume des deux côtés."),
 M('tech', "Choisir une technique de mesure", "On compare deux techniques.", ["Chercher la précision nécessaire.", "Chercher si le résultat peut changer vite.", "Demander si l'échantillon doit rester intact.", "Calculer l'écart relatif si les deux valeurs sont connues."], "Un détecteur de gaz doit mesurer en continu.", "La technique la plus précise n'est pas toujours la plus utile."),
 M('graph', "Exploiter un graphe ou un histogramme", "Le résultat est donné par une courbe ou des barres.", ["Lire les titres et les unités des axes.", "Tracer la ligne de la norme.", "Lire les points demandés.", "Conclure avec une durée, un maximum ou un dépassement."], "Rivière : moins de 5 mg·L^{−1} pendant 4 h environ.", "Compte bien la valeur d'une petite graduation.")];
module.exports = { QCM, FL, ESS, METH };
