const fs = require('fs'); const mods = { 'application-1': './app1.js', 'application-2': './app2.js', 'travail-1': './trav1.js', 'travail-2': './trav2.js', 'entrainement-1': './ent1.js', 'entrainement-2': './ent2.js' };
const K = '1bac/sm/einterne';
const q = (t, c, r, e, vf) => ({ q: t, c, r, e, ...(vf ? { vf: true } : {}) });
const QCM = [
 q("La température de 27 °C correspond, en kelvin, à :", ["246 K", "300 K", "27 K"], 1, "T(K) = θ(°C) + 273 = 27 + 273 = 300 K."),
 q("Le zéro absolu vaut :", ["0 °C", "−273 °C", "−100 °C"], 1, "T = 0 K correspond à θ = −273 °C : l'agitation thermique y est minimale."),
 q("Une force pressante de 300 N s'exerce perpendiculairement sur 60 cm². La pression vaut :", ["5,0×10⁴ Pa", "5,0×10⁶ Pa", "5,0 Pa"], 0, "P = F/S = 300 / (60×10⁻⁴) = 5,0×10⁴ Pa (1 cm² = 10⁻⁴ m²)."),
 q("À température constante, on divise par 2 le volume d'un gaz parfait. Sa pression :", ["est divisée par 2", "est multipliée par 2", "ne change pas"], 1, "Boyle-Mariotte : P·V = constante, donc si V est divisé par 2, P est multipliée par 2."),
 q("Un gaz parfait de volume constant passe de 300 K à 600 K. Sa pression :", ["double", "est divisée par 2", "reste constante"], 0, "P/T = nR/V est constant : P est proportionnelle à T (en kelvin), elle double."),
 q("n = 0,50 mol de gaz parfait occupe 12 L à 300 K (R = 8,31 J·mol⁻¹·K⁻¹). La pression vaut environ :", ["1,04×10⁵ Pa", "1,04×10² Pa", "3,5×10⁵ Pa"], 0, "P = nRT/V = 0,50 × 8,31 × 300 / (12×10⁻³) ≈ 1,04×10⁵ Pa."),
 q("Un gaz est comprimé à pression constante. Le travail des forces de pression qu'il reçoit est :", ["positif", "nul", "négatif"], 0, "W = −P·ΔV avec ΔV < 0 en compression : W > 0, le gaz reçoit du travail."),
 q("Un gaz sous un piston de section 25 cm² est comprimé par P = 1,0×10⁵ Pa ; le piston avance de 8,0 cm. Le travail reçu vaut :", ["+20 J", "−20 J", "+200 J"], 0, "F = P·S = 250 N ; W = F·d = 250 × 0,080 = +20 J."),
 q("Dans un diagramme de Clapeyron P = f(V), l'aire sous la courbe représente :", ["la valeur absolue du travail |W|", "le transfert thermique Q", "la variation d'énergie interne ΔU"], 0, "Pour une transformation de V₁ à V₂, |W| est égale à l'aire sous la courbe."),
 q("Lors d'une transformation isochore, le travail des forces de pression est :", ["nul", "égal à −P·V", "toujours positif"], 0, "ΔV = 0 donc W = −P·ΔV = 0."),
 q("Détente à P = 2,0×10⁵ Pa de V = 3,0 L à V = 5,0 L. Le travail reçu par le gaz vaut :", ["−400 J", "+400 J", "−4,0×10⁻³ J"], 0, "W = −P·ΔV = −2,0×10⁵ × 2,0×10⁻³ = −400 J : le gaz cède du travail."),
 q("Pour un gaz parfait, lors d'une transformation isotherme :", ["ΔU = 0", "W = 0", "Q = 0"], 0, "U ne dépend que de T pour un gaz parfait : T constante → ΔU = 0 donc Q = −W."),
 q("Vrai ou faux : la variation d'énergie interne d'un gaz entre deux états dépend du chemin suivi.", ["Vrai", "Faux", "Seulement pour un gaz parfait"], 1, "U est une fonction d'état : ΔU ne dépend que des états initial et final ; seuls W et Q dépendent du chemin.", true),
 q("Un gaz reçoit W = +120 J et Q = −45 J. Sa variation d'énergie interne est :", ["+75 J", "+165 J", "−75 J"], 0, "ΔU = W + Q = 120 − 45 = +75 J."),
 q("Lors d'une transformation adiabatique :", ["Q = 0", "W = 0", "ΔU = 0"], 0, "Adiabatique signifie sans transfert thermique : Q = 0, donc ΔU = W."),
 q("Vrai ou faux : lors d'une compression adiabatique, la température du gaz reste constante.", ["Vrai", "Faux", "On ne peut pas conclure"], 1, "ΔU = W > 0 : l'énergie interne augmente, donc la température aussi. C'est l'isotherme qui garde T constante.", true),
 q("Un gaz parfait est comprimé lentement à température constante : W = +660 J. Le transfert thermique Q vaut :", ["−660 J", "+660 J", "0"], 0, "ΔU = 0 donc Q = −W = −660 J : le gaz cède de la chaleur."),
 q("Un bloc de capacité thermique C = 77 J·K⁻¹ s'échauffe de 20 K. Sa variation d'énergie interne vaut :", ["1,5×10³ J", "3,9 J", "97 J"], 0, "ΔU = C·ΔT = 77 × 20 = 1,5×10³ J."),
 q("Un palet de 2,0 kg lancé à 3,0 m·s⁻¹ s'arrête par frottements. L'énergie transformée en énergie interne vaut :", ["9,0 J", "18 J", "6,0 J"], 0, "ΔU = Ec = ½·m·v² = ½ × 2,0 × 3,0² = 9,0 J."),
 q("Dans l'expérience de Joule (masse 10 kg, 20 chutes de 2,0 m, C = 2,1×10³ J·K⁻¹), l'élévation de température est :", ["≈ 1,9 K", "≈ 19 K", "≈ 0,19 K"], 0, "ΔU = N·m·g·h = 20×10×10×2,0 = 4000 J ; ΔT = 4000 / 2100 ≈ 1,9 K.")
];
const jsq = s => JSON.stringify(s);
const qcmTxt = `'${K}': [\n` + QCM.map(x => ' {q:' + jsq(x.q) + ', c:' + jsq(x.c) + ', r:' + x.r + ', e:' + jsq(x.e) + (x.vf ? ', vf:true' : '') + '}').join(',\n') + '\n],\n';
const FL = [
 ["Comment passe-t-on des °C aux kelvins ?", "T(K) = θ(°C) + 273 ; le zéro absolu 0 K = −273 °C ; ΔT = Δθ."],
 ["Définition de la pression d'un gaz ?", "P = {{F|S}} : force pressante (⟂ à la paroi) sur surface S ; en pascal (1 bar = 10^{5} Pa)."],
 ["Pourquoi un gaz exerce-t-il une pression ?", "Les chocs incessants de ses molécules sur les parois exercent une force pressante."],
 ["Équation d'état du gaz parfait ?", "P·V = n·R·T avec P en Pa, V en m³, T en K et R = 8,31 J·mol^{−1}·K^{−1}."],
 ["Loi de Boyle-Mariotte ?", "À T et n constants : P·V = constante, donc P_{1}·V_{1} = P_{2}·V_{2}."],
 ["Relation entre deux états d'un gaz parfait (n constant) ?", "{{P_{1}·V_{1}|T_{1}}} = {{P_{2}·V_{2}|T_{2}}} (T en kelvin)."],
 ["Volume molaire d'un gaz parfait ?", "V_{m} = {{R·T|P}} ; à 0 °C et 1,013×10^{5} Pa : 22,4 L·mol^{−1}."],
 ["Expression du travail des forces de pression (P constante) ?", "W = −P·ΔV ; compression : W > 0 (reçu) ; détente : W < 0 (cédé) ; isochore : W = 0."],
 ["Travail d'un piston de section S déplacé de d ?", "W = F·d = P·S·d, avec ΔV = −S·d en compression."],
 ["Que représente l'aire sous la courbe de Clapeyron ?", "La valeur absolue du travail |W| ; 1 bar·L = 100 J."],
 ["Forme des isobare, isochore, isotherme dans le diagramme P(V) ?", "Isobare : segment horizontal ; isochore : segment vertical ; isotherme : hyperbole P·V = cte."],
 ["Définition de l'énergie interne ?", "Somme des énergies microscopiques (agitation thermique et interactions) des particules du système, en J."],
 ["De quoi dépend U pour un gaz parfait ?", "Uniquement de T : T constante → ΔU = 0."],
 ["Variation d'énergie interne et capacité thermique ?", "ΔU = C·ΔT (sans changement d'état) ; C en J·K^{−1}, donnée de l'énoncé."],
 ["U est-elle une fonction d'état ?", "Oui : ΔU ne dépend que de l'état initial et de l'état final, pas du chemin (contrairement à W et Q)."],
 ["Convention de signes pour W et Q ?", "Énergie reçue par le système : positive ; énergie cédée : négative."],
 ["Énoncé du premier principe ?", "ΔU = W + Q pour un système au repos macroscopique."],
 ["Que deviennent W, Q, ΔU en isochore ?", "W = 0 donc ΔU = Q."],
 ["Que deviennent W, Q, ΔU en isotherme (gaz parfait) ?", "ΔU = 0 donc W = −Q."],
 ["Que deviennent W, Q, ΔU en adiabatique ?", "Q = 0 donc ΔU = W (compression : T augmente)."],
 ["Que devient l'énergie mécanique perdue par frottements ?", "Elle est transformée en énergie interne : ΔE_{m} + ΔU = 0, soit ΔU = −ΔE_{m}."],
 ["Bilan de l'expérience de Joule ?", "Calorimètre isolé : ΔU = N·m·g·h = C·ΔT ; rendement η = {{ΔU|W}}."]
];
const flTxt = `FLASH['${K}'] = [\n` + FL.map(x => ' {r:' + jsq(x[0]) + ', v:' + jsq(x[1]) + '}').join(',\n') + '\n];\n';
const ESS = [
 "T(K) = θ + 273 ; P = {{F|S}} ; P·V = n·R·T avec P en Pa, V en m³, T en K ; Boyle : P·V = cte à T constante.",
 "Travail des forces de pression à P constante : W = −P·ΔV (compression W > 0, détente W < 0, isochore W = 0).",
 "Diagramme de Clapeyron P(V) : |W| = aire sous la courbe ; isobare horizontale, isochore verticale, isotherme hyperbole.",
 "Énergie interne : ΔU = C·ΔT ; pour un gaz parfait U ne dépend que de T (isotherme : ΔU = 0) ; fonction d'état.",
 "Premier principe : ΔU = W + Q (reçu +, cédé −) ; isochore ΔU = Q ; isotherme W = −Q ; adiabatique ΔU = W.",
 "Frottements, marteau, Joule : l'énergie mécanique perdue devient énergie interne : ΔU = −ΔE_{m} = C·ΔT."
];
const essTxt = `ESSENTIEL['${K}'] = [\n` + ESS.map(x => ' ' + jsq(x)).join(',\n') + '\n];\n';
const METH = [
 { id: 'pression', titre: "Pression, force pressante et conversions", quand: "On donne une force et une surface, ou on veut une force à partir d'une pression.", etapes: ["Convertir : 1 cm² = 10^{−4} m² ; 1 bar = 10^{5} Pa ; 1 L = 10^{−3} m³.", "P = {{F|S}} (F ⟂ à la surface) ou F = P·S.", "Si deux pressions s'opposent : F_{résultante} = (P_{1} − P_{2})·S.", "Conclure avec l'unité (Pa ou bar)."], exemple: "300 N sur 60 cm² : P = {{300|60×10^{−4}}} = 5,0×10^{4} Pa.", piege: "Oublier de convertir cm² en m², ou de faire la différence des pressions pour la force résultante." },
 { id: 'gp', titre: "Loi des gaz parfaits et conversions", quand: "On cherche P, V, n ou T, ou on compare deux états d'un même gaz.", etapes: ["Convertir : T en kelvin, V en m³, P en pascal.", "Un seul état : P·V = n·R·T avec R = 8,31 J·mol^{−1}·K^{−1}.", "Deux états, même n : {{P_{1}·V_{1}|T_{1}}} = {{P_{2}·V_{2}|T_{2}}}.", "Cas simples : T constante → P·V = cte ; V constant → P/T = cte ; P constante → V/T = cte."], exemple: "n = 0,50 mol, 12 L, 300 K : P = {{0,50×8,31×300|12×10^{−3}}} ≈ 1,04×10^{5} Pa.", piege: "Garder T en °C ou V en litre dans PV = nRT avec R = 8,31." },
 { id: 'wpress', titre: "Calculer le travail des forces de pression", quand: "Un piston se déplace ou le volume d'un gaz varie à pression constante.", etapes: ["Calculer ΔV = V_{f} − V_{i} en m³ (ΔV = −S·d si le piston avance de d).", "W = −P·ΔV avec P en pascal.", "Signe : compression ΔV < 0 donc W > 0 (reçu) ; détente W < 0 (cédé).", "Vérifier avec W = F·d = P·S·d."], exemple: "P = 1,0×10^{5} Pa, ΔV = −2,0×10^{−4} m³ : W = +20 J.", piege: "Oublier le signe moins ; si P n'est pas constante, utiliser l'aire du diagramme." },
 { id: 'clap', titre: "Exploiter un diagramme de Clapeyron", quand: "On donne ou on demande une courbe P = f(V), un cycle ou des aires.", etapes: ["Lire P et V aux points (convertir bar et litre).", "Identifier : horizontale = isobare, verticale = isochore, hyperbole = isotherme.", "|W| = aire sous la courbe ; signe : V augmente → W < 0, V diminue → W > 0.", "Sur un cycle : |W_{tot}| = aire intérieure ; ΔU_{cycle} = 0 donc W_{tot} = −Q_{tot}."], exemple: "Isobare à 2,0 bar de 3 L à 5 L : aire = 2,0×10^{5}×2,0×10^{−3} = 400 J → W = −400 J.", piege: "Un carreau vaut 1 bar × 1 L = 100 J, pas 1 J ; ΔU ne se lit pas comme une aire." },
 { id: 'premier', titre: "Appliquer le premier principe", quand: "On connaît deux grandeurs parmi ΔU, W, Q et on cherche la troisième.", etapes: ["Fixer la convention : reçu +, cédé −.", "Écrire ΔU = W + Q.", "Isoler : Q = ΔU − W ou W = ΔU − Q.", "Interpréter le signe (énergie reçue ou cédée, T qui monte ou baisse)."], exemple: "W = +120 J, Q = −45 J : ΔU = +75 J.", piege: "Mélanger les signes : un transfert « cédé » est négatif." },
 { id: 'transf', titre: "Transformations particulières", quand: "L'énoncé précise isochore, isobare, isotherme ou adiabatique (ou « rapide », « calorifugé »).", etapes: ["Repérer la condition : V cste, P cste, T cste, Q = 0.", "Isochore : W = 0 → ΔU = Q. Adiabatique : Q = 0 → ΔU = W.", "Isotherme (gaz parfait) : ΔU = 0 → Q = −W.", "Isobare : W = −P·ΔV puis Q = ΔU − W."], exemple: "Compression adiabatique, W = 180 J : ΔU = 180 J ; avec C = 12,5 J·K^{−1} : ΔT = 14,4 K.", piege: "Adiabatique ne signifie pas isotherme : la température d'un gaz comprimé rapidement augmente." },
 { id: 'iso', titre: "Compression ou détente isotherme", quand: "Un gaz parfait est comprimé ou détendu lentement, à température constante.", etapes: ["Boyle-Mariotte : P_{1}·V_{1} = P_{2}·V_{2}.", "ΔU = 0 (gaz parfait, T constante).", "Q = −W : le travail reçu est cédé sous forme de chaleur.", "n = {{P·V|R·T}} si on cherche la quantité de matière."], exemple: "P_{1} = 1,0 bar, V_{1} = 6,0 L → V_{2} = 2,0 L : P_{2} = 3,0 bar ; W = +660 J donc Q = −660 J.", piege: "Utiliser ΔU = C·ΔT : en isotherme ΔT = 0 donc ΔU = 0." },
 { id: 'joule', titre: "Conversion travail mécanique → énergie interne", quand: "Frottements, freinage, marteau, chute répétée (Joule), agitateur.", etapes: ["Calculer l'énergie mécanique perdue (E_{c}, m·g·h, N·m·g·h ou P·t).", "Système isolé : ΔU = énergie perdue (avec rendement η si donné).", "ΔT = {{ΔU|C}} (C donnée).", "Conclure : l'énergie mécanique n'est pas conservée mais l'énergie totale l'est."], exemple: "Palet 2,0 kg à 3,0 m·s^{−1} arrêté, C = 4,5 J·K^{−1} : ΔU = 9,0 J ; ΔT = 2,0 K.", piege: "Oublier que le rendement est inférieur à 1 ; ΔU n'est pas toujours égale à l'énergie fournie." }
];
const refs = {}; const names = { 'application-1': 'Application 1', 'application-2': 'Application 2', 'travail-1': 'Travail 1', 'travail-2': 'Travail 2', 'entrainement-1': 'Entraînement 1', 'entrainement-2': 'Entraînement 2' };
const aid = {};
for (const [k, m] of Object.entries(mods)) { const C = require(m); aid[k] = C.ex.map((e, i) => { refs[e.aide[3]] = refs[e.aide[3]] || {}; (refs[e.aide[3]][k] = refs[e.aide[3]][k] || []).push(i + 1); return e.aide; }); }
const mTxt = `METHODES['${K}'] = [\n` + METH.map(m => { const rr = refs[m.id] || {}; const ex = Object.keys(names).filter(k => rr[k]).map(k => names[k] + ' : Ex ' + rr[k].join(', ')).join(' · '); return ` {id:${jsq(m.id)}, titre:${jsq(m.titre)}, quand:${jsq(m.quand)},\n  etapes:${jsq(m.etapes)},\n  exemple:${jsq(m.exemple)},\n  piege:${jsq(m.piege)}, ex:${jsq(ex)}}`; }).join(',\n') + '\n];\n';
const aTxt = `AIDES['${K}'] = {\n` + Object.entries(aid).map(([k, v]) => ` '${k}': [\n` + v.map(a => '  ' + jsq(a).replace(/'/g, "\\'")).join(',\n') + '\n ]').join(',\n') + '\n};\n';
const out = `\n/* ===== 1ère Bac SM – Physique – Travail et énergie interne ===== */\n${flTxt}${essTxt}${mTxt}${aTxt}SIMS['${K}'] = 'gaz';\n`;
fs.writeFileSync('extras_ei.txt', out); fs.writeFileSync('qcm_ei.txt', qcmTxt);
console.log(Object.entries(refs).map(([m, v]) => m + ':' + JSON.stringify(v)).join('\n'));
const missing = METH.map(m => m.id).filter(i => !refs[i]); console.log('methodes sans exercice:', missing);
const unk = Object.keys(refs).filter(i => !METH.find(m => m.id === i)); console.log('ids inconnus:', unk);
