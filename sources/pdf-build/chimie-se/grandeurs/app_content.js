const q = (q, c, r, e, vf) => ({ q, c, r, e, vf });
const QCM = [
 q("Une mole d'atomes de fer contient :", ["6,02 × 10^{23} atomes", "56 atomes", "1000 atomes"], 0, "C'est le nombre d'entités dans une mole."),
 q("La relation entre n, m et M est :", ["n = m·M", "n = {{M|m}}", "n = {{m|M}}"], 2, "m en g et M en g·mol^{−1}."),
 q("La quantité de matière contenue dans 9,0 g d'eau (M = 18 g·mol^{−1}) est :", ["2,0 mol", "0,50 mol", "162 mol"], 1, "{{9,0|18}} = 0,50."),
 q("Un liquide a une densité de 0,79. La masse de 100 mL est :", ["79 g", "127 g", "0,79 g"], 0, "ρ = 0,79 g·mL^{−1}, donc m = 79 g."),
 q("Pour un liquide, la quantité de matière est :", ["{{V|V_{m}}}", "{{ρ·V|M}}", "ρ·V·M"], 1, "m = ρ·V, puis on divise par M."),
 q("Les variables d'état d'un gaz sont :", ["la masse et la couleur", "P et V seulement", "P, V, T et n"], 2, "Pression, volume, température et quantité de matière."),
 q("L'unité SI de la pression est :", ["le bar", "le pascal", "le kelvin"], 1, "1 bar = 10^{5} Pa."),
 q("À température constante, on divise par 2 le volume d'un gaz enfermé. Sa pression :", ["double", "est divisée par 2", "ne change pas"], 0, "P·V reste constant."),
 q("60 mL d'air à 1000 hPa sont comprimés à 40 mL. La pression devient :", ["667 hPa", "2400 hPa", "1500 hPa"], 2, "{{1000 × 60|40}} = 1500 hPa."),
 q("Vrai ou faux : la loi de Boyle-Mariotte s'applique quand la température change.", ["Vrai", "Faux"], 1, "Elle demande T et n constants.", true),
 q("27 °C correspond à :", ["−246 K", "300 K", "273 K"], 1, "27 + 273 = 300."),
 q("Le zéro absolu correspond à :", ["−273 °C", "0 °C", "−100 °C"], 0, "C'est l'origine de l'échelle kelvin."),
 q("Dans PV = nRT avec R = 8,314, le volume V s'exprime en :", ["L", "mL", "m³"], 2, "P en Pa, V en m³ et T en K."),
 q("Un gaz est chauffé de 300 K à 600 K à volume constant. Sa pression :", ["ne change pas", "double", "est divisée par 2"], 1, "{{P|T}} est constant."),
 q("Vrai ou faux : si la température passe de 20 °C à 40 °C, la pression d'un gaz enfermé double.", ["Vrai", "Faux"], 1, "En kelvins, T passe de 293 à 313 seulement.", true),
 q("L'expression du volume molaire d'un gaz est :", ["{{P|RT}}", "{{RT|P}}", "RTP"], 1, "On prend n = 1 mol dans PV = nRT."),
 q("À 20 °C et 1,013 × 10^{5} Pa, 12 L de gaz contiennent :", ["0,50 mol", "2,0 mol", "12 mol"], 0, "{{12|24}} = 0,50."),
 q("Vrai ou faux : dans les mêmes conditions, 1 L de H_{2} et 1 L de CO_{2} contiennent autant de molécules.", ["Vrai", "Faux"], 0, "C'est la loi d'Avogadro-Ampère.", true),
 q("La densité du dioxyde de carbone (M = 44 g·mol^{−1}) par rapport à l'air est :", ["0,66", "44", "1,52"], 2, "{{44|29}} ≈ 1,52."),
 q("Le butane a une densité de 2 par rapport à l'air. En cas de fuite :", ["il s'accumule au sol", "il monte au plafond", "il disparaît"], 0, "Il est plus lourd que l'air.")];
const FL = [
 ["Qu'est-ce qu'une mole ?", "Un ensemble de 6,02 × 10^{23} entités identiques."], ["Relation entre n et m ?", "n = {{m|M}}."], ["Relation entre N et n ?", "N = n·N_{A}."], ["Comment calculer une masse molaire moléculaire ?", "On ajoute les masses molaires de tous les atomes."],
 ["Définition de la masse volumique ?", "ρ = {{m|V}}."], ["Densité d'un liquide ?", "d = {{ρ|ρ_{e}}}, sans unité."], ["Quantité de matière d'un liquide de volume V ?", "n = {{ρ·V|M}}."], ["Quelles sont les quatre variables d'état d'un gaz ?", "P, V, T et n."],
 ["Origine de la pression d'un gaz ?", "Les chocs des molécules sur les parois."], ["Loi de Boyle-Mariotte ?", "P·V = constante, si T et n sont constants."], ["1 bar en pascals ?", "10^{5} Pa."], ["1 mL en m³ ?", "10^{−6} m³."],
 ["Relation entre T et θ ?", "T = θ + 273."], ["Valeur du zéro absolu ?", "0 K, soit −273 °C."], ["Équation d'état du gaz parfait ?", "P·V = n·R·T."], ["Unités dans PV = nRT ?", "Pa, m³, mol, K ; R = 8,314 SI."],
 ["À V et n constants, quelle relation ?", "{{P_{1}|T_{1}}} = {{P_{2}|T_{2}}}."], ["Loi d'Avogadro-Ampère ?", "Mêmes V, T et P : même quantité de matière, quel que soit le gaz."], ["Expression du volume molaire ?", "V_{m} = {{RT|P}}."], ["V_{m} à 0 °C et 1,013 × 10^{5} Pa ?", "22,4 L·mol^{−1}."],
 ["V_{m} à 20 °C et 1,013 × 10^{5} Pa ?", "24,0 L·mol^{−1}."], ["Densité d'un gaz par rapport à l'air ?", "d = {{M|29}}."]];
const ESS = ["Pour tous les corps : n = {{m|M}} ; pour un liquide : n = {{ρ·V|M}} avec ρ = d·ρ_{e}.", "Un gaz est décrit par P, V, T et n.", "Boyle-Mariotte : à T et n constants, P_{1}V_{1} = P_{2}V_{2}.", "Échelle absolue : T(K) = θ(°C) + 273 ; zéro absolu : −273 °C.", "Gaz parfait : PV = nRT avec P en Pa, V en m³, T en K et R = 8,314 SI.", "Volume molaire : V_{m} = {{RT|P}} ; n = {{V|V_{m}}} ; densité d'un gaz : d = {{M|29}}."];
const M = (id, titre, quand, etapes, exemple, piege) => ({ id, titre, quand, etapes, exemple, piege });
const METH = [
 M('mole', "Passer entre masse, moles et entités", "On donne une masse, une formule ou un nombre d'entités.", ["Calculer M à partir de la formule.", "n = {{m|M}}.", "N = n·N_{A} pour compter les entités.", "Dans une formule, les indices donnent les moles d'atomes."], "36 g d'eau : {{36|18}} = 2,0 mol.", "Mets la masse en grammes."),
 M('liq', "Utiliser le volume d'un solide ou d'un liquide", "On donne V et d, ou V et ρ.", ["ρ = d × 1,00 g·mL^{−1}.", "m = ρ·V.", "n = {{m|M}}."], "50 mL d'éthanol (d = 0,79) : m = 39,5 g ; n ≈ 0,86 mol.", "N'utilise jamais V_{m} pour un liquide."),
 M('unit', "Convertir les unités d'un gaz", "Avant tout calcul avec PV = nRT.", ["Pression : 1 bar = 10^{5} Pa ; 1 hPa = 100 Pa.", "Volume : 1 L = 10^{−3} m³ ; 1 mL = 10^{−6} m³.", "Température : ajouter 273."], "2,5 bar ; 40 L ; 15 °C : 2,5 × 10^{5} Pa ; 0,040 m³ ; 288 K.", "R = 8,314 impose le pascal et le mètre cube."),
 M('boyle', "Appliquer la loi de Boyle-Mariotte", "Un gaz enfermé change de volume à température constante.", ["Vérifier : T constante, n constante.", "P_{1}V_{1} = P_{2}V_{2}.", "Garder la même unité des deux côtés.", "Sur un graphe : P en fonction de l'inverse de V est une droite par l'origine."], "1000 hPa et 60 mL : à 40 mL, P = 1500 hPa.", "Pense au volume du tuyau s'il n'est pas négligeable."),
 M('abs', "Exploiter une droite P(θ)", "Un graphe donne P en fonction de la température en °C.", ["Prolonger la droite jusqu'à P = 0 : on lit −273 °C.", "Passer en kelvins.", "Vérifier que {{P|T}} est constant.", "Pente : {{nR|V}}."], "900 hPa à 273 K : {{900|273}} ≈ 3,30 hPa·K^{−1}.", "P n'est pas proportionnelle à θ, mais à T."),
 M('pvnrt', "Calculer n avec PV = nRT", "On connaît P, V et T d'un gaz.", ["Convertir les trois données.", "n = {{PV|RT}}.", "Trouver ensuite m = n·M ou N."], "1,0 × 10^{5} Pa ; 1,5 × 10^{−3} m³ ; 293 K : n ≈ 0,062 mol.", "Un litre d'air contient environ 0,04 mol : vérifie l'ordre de grandeur."),
 M('etats', "Comparer deux états d'un gaz", "Le même gaz passe d'un état 1 à un état 2.", ["Chercher ce qui reste constant.", "Si n est constante : {{P_{1}V_{1}|T_{1}}} = {{P_{2}V_{2}|T_{2}}}.", "Simplifier par les grandeurs constantes.", "Si du gaz sort ou entre, calculer n dans chaque état."], "V constant, 288 K à 323 K : P est multipliée par 1,12.", "Les rapports se font en kelvins."),
 M('vm', "Utiliser le volume molaire", "On connaît le volume d'un gaz et les conditions.", ["Calculer V_{m} = {{RT|P}} si les conditions ne sont pas usuelles.", "Multiplier par 1000 pour passer en litres.", "n = {{V|V_{m}}}."], "4,8 L avec V_{m} = 24 L·mol^{−1} : 0,20 mol.", "24 L·mol^{−1} n'est valable qu'à 20 °C et 1,013 × 10^{5} Pa."),
 M('dgaz', "Identifier un gaz", "On donne une densité ou la masse d'un volume de gaz.", ["n = {{V|V_{m}}}, puis M = {{m|n}} ; ou M = 29·d.", "Écrire M à partir de la formule générale.", "Trouver le nombre d'atomes.", "Si deux gaz ont la même masse molaire, proposer un test."], "d = 2 : M = 58 g·mol^{−1}, c'est C_{4}H_{10}.", "29 g·mol^{−1} est la masse d'une mole d'air."),
 M('rho', "Calculer la masse volumique d'un gaz", "Montgolfière, altitude, air chaud.", ["n = {{m|M}} dans PV = nRT.", "ρ = {{PM|RT}}.", "M en kg·mol^{−1} donne ρ en kg·m^{−3}."], "Air à 10 °C et 10^{5} Pa : ρ ≈ 1,23 kg·m^{−3}.", "Plus l'air est chaud, plus il est léger."),
 M('melg', "Étudier un mélange de gaz", "Deux gaz dans un récipient, ou un gaz que l'on ajoute.", ["Ajouter les quantités de matière.", "Appliquer PV = nRT à la quantité totale.", "Masse d'une mole de mélange : x·M_{1} + (1 − x)·M_{2}.", "Résoudre pour trouver x."], "CH_{4} et CO_{2} avec d = 0,90 : x ≈ 0,64.", "On n'ajoute ni les densités ni les volumes pris à des pressions différentes.")];
module.exports = { QCM, FL, ESS, METH };
