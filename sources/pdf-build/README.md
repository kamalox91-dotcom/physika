# Sources de construction des PDF (séries d'entraînement, énergie mécanique)

- `content1.js` / `content2.js` + `figs1.js` / `figs2.js` + `build.js` : séries 1ère Bac SE (figures à côté des énoncés, cas particulier).
- `sm1.js` / `sm2.js` + `figsm.js` + `build_sm.js` : séries 1ère Bac SM (texte pleine largeur, figure centrée dessous, parties A/B/C…).
- `svglib.js` : petite bibliothèque SVG pour les figures.
- Réglages finals SM : S1 `10.6,1.2,1.45,3.8,1.0,1.5` ; S2 `10.4,1.3,1.4,3.6,0.9,1.5` (fs, fig, lh, gap, qg, fg).

Utilisation : `npm install` (katex), puis `node run1.js 1 <réglages>` (SM) ; PDF = Chromium/Playwright. `pg.py` mesure le remplissage des pages.

Corrections SM : `corr1.js` / `corr2.js` + `build_corr.js` (+ `frame.py` pour le cadre ; polices @fontsource/comic-relief et poppins). Réglages : S1 `11.5,1.7,4,2.4`, S2 `11.3,1.7,4,2.4` (`node build_corr.js <n> <fs,lh,eg,qg>`).

## Leçon « Travail et énergie interne » (1ère Bac SM) : `einterne/`
- Séries : `app1/app2.js` (application), `trav1/trav2.js` (+ `add1/add2.js`), `ent1/ent2.js` (+ `adde1/adde2.js`). Chaque exercice contient énoncé (`intro`, `parts`), correction (`sol`) et indices de l'app (`aide`) ; les nombres sont calculés dans le code (`eilib.js`).
- `build_ei.js` (énoncés, 4 thèmes) ; `build_ei_corr.js` (corrections manuscrites + `frame.py`) ; `ei_figs.js` (figures SVG).
- Cours : `cours_content.js`, `cours1.js` (version illustrée), `cours2.js` (version cahier), `build_cours.js`. Résumés : `build_resume.js`.
- Réglage des pages : `make.js`/`make2.js` (énoncés), `corr_only.js` (corrections), `mkcours.js`, `mkres2.js`.
- `gen_app.js` génère QCM, flashcards, essentiel, fiches méthode et aides de l'app à partir des séries.

## Leçon « Énergie thermique et transfert thermique » (1ère Bac SM) : `ethermique/`
- `lib.js` (constantes, formats, macros KaTeX), `engine.js` (pagination automatique : N pages exactes, remplies), `figs.js` (figures SVG).
- Séries : `app1/app2.js`, `trav1/trav2.js`, `ent1/ent2.js` ; énoncés et corrections : `node series.js app1,app2,…`.
- Cours : `cours_content.js` puis `node cours.js 1` (illustrée) ou `2` (cahier). Résumés : `node resume.js`.
- `gen_app.js` génère QCM, flashcards, essentiel, méthodes et aides. Simulation de l'app : `simCalo` dans `app.js`.
- Créer un dossier `out/` et un `node_modules` avec `katex`, `@fontsource/comic-relief` et `@fontsource/poppins`.

## Leçon « Rotation d'un solide autour d'un axe fixe » (1ère Bac SE) : `rotation-se/`
- Même moteur et mêmes commandes que `ethermique/` (`engine.js`, `series.js`, `cours.js`, `resume.js`, `gen_app.js`) ; figures dans `figs.js`, outils communs aux séries dans `h.js`.
- Contextes différents de ceux de la leçon SM et des contrôles SE. Simulation de l'app : `rot`, partagée avec la leçon SM.

## Leçon « Travail et puissance d'une force » (1ère Bac SE) : `travail-se/`
- Même moteur et mêmes commandes que `rotation-se/`. Pas de théorème de l'énergie cinétique (leçon suivante) : à vitesse constante, on utilise la somme des travaux nulle.
- Simulation de l'app : `trav` (`simTrav` dans `app.js`) : sol horizontal, plan incliné, couple en rotation.

## Leçon « Travail et puissance d'une force » (1ère Bac SM) : `travail-sm/`
- Même moteur et mêmes commandes que `travail-se/` ; figures supplémentaires dans `figs2.js`. Contextes et valeurs différents de ceux de la leçon SE.
- Pas de théorème de l'énergie cinétique ni de relation de la dynamique. Force ou moment variable : applications guidées, par découpage ou par aire sous la courbe.
- Simulation de l'app : `trav`, partagée avec la leçon SE.

## Leçon « Transfert d'énergie dans un circuit électrique » (1ère Bac SE) : `transfert-se/`
- Même moteur et mêmes commandes que `travail-se/` ; les schémas de circuits sont dans `figs.js` (`F.loop` en série, `F.par` en dérivation).
- Hors de cette leçon (leçon suivante « Comportement global d'un circuit ») : E, r, E′, r′ et loi de Pouillet. Le moteur est traité avec la résistance de son bobinage.
- Simulation de l'app : `joule` (`simJoule` dans `app.js`) : conducteur ohmique, installation domestique, ligne de transport.

## Leçon « Comportement global d'un circuit électrique » (1ère Bac SE) : `comportement-se/`
- Même moteur et mêmes commandes que `transfert-se/` ; `F.mod` dans `figs.js` dessine les modèles (E, r) et (E′, r′).
- Contenu : lois d'Ohm d'un générateur et d'un récepteur, bilans, rendements, loi de Pouillet, puissance maximale, associations, limites de fonctionnement.
- Simulation de l'app : `pouillet` (`simPouillet` dans `app.js`) : conducteur ohmique, moteur, série ou dérivation.

## Leçon « Champ magnétique » (1ère Bac SE) : `champmag-se/`
- Même moteur et mêmes commandes que `comportement-se/`. Dans `figs.js`, les lignes de champ (`F.spD`, `F.sp2`, `F.terre`) sont calculées ; aimants, aiguilles et vecteurs : `F.MAG`, `F.NDL`, `F.VC`.
- Hors de cette leçon (leçons suivantes) : champ d'un fil, d'une spire, d'un solénoïde, et loi de Laplace. Un courant n'intervient que qualitativement ou avec un champ donné.
- Simulation de l'app : `aimant` (`simAimant` dans `app.js`) : deux aimants, boussole déviée, champ terrestre.

## Leçons « Champ d'un courant » et « Loi de Laplace » (1ère Bac SE) : `magnetisme-se/`
- Moteur commun aux deux leçons, même organisation que `chimie-se/` : un dossier par leçon avec `conf.js`, les séries, le cours, le résumé et le contenu de l'app. Mêmes commandes (`L=<dossier> node series.js …`).
- `figs.js` : `F.filv`, `F.cer` (fil), `F.spire`, `F.sol` (solénoïde ; `i: 1` = courant vers le bas sur les spires visibles, champ vers la droite), `F.coupe` (lignes de champ calculées par les intégrales elliptiques), `F.OUT`, `F.IN` (⊙, ⊗).
- `h.js` : `Bf`, `Bb`, `Bs` calculent le champ d'un fil, d'une bobine plate, d'un solénoïde.
- Leçon 8 (`champcourant/`) : sans matériau magnétique et sans force de Laplace (leçon 9) ; simulation `courant` (`simCourant` dans `app.js`).
- Leçon 9 (`laplace/`) : loi de Laplace, équilibres, travail, haut-parleur, moteur, couplage électromécanique. L'aimant tournant devant une bobine reste qualitatif ; pas de dynamique (énergie cinétique seulement). Dans `figs.js`, `F.lap` calcule le sens de la force ; montages : `F.cas`, `F.rails`, `F.bal`, `F.pend`, `F.inc`, `F.cot`, `F.cadre`, `F.mot`, `F.bar`, `F.hp`. Simulation `laplace` (`simLaplace` dans `app.js`) : rails, tige suspendue, angle, moteur.

## Électrostatique (1ère Bac SM) : `electrostatique-sm/`
- Mêmes scripts que les autres leçons ; variable `L` = dossier de la leçon (dans le dépôt : `champelec`, `epelec`). Créer d'abord `<dossier>/out/`.
- `figs.js` : les spectres (`F.sp`) et les vecteurs champs (`F.dir`, `F.val`) sont calculés à partir des charges ; `F.plq` : plaques, `F.pen`/`F.pen2` : pendules, `F.eles` : électroscopes, `F.poly` : charges aux sommets d'un polygone.
- Leçon 7 (`champelec/`) : électrisation, loi de Coulomb, champ, superposition, spectres, champ uniforme. La relation entre E et la tension, le potentiel et le travail sont réservés à la leçon 8. Simulation `champe` (`simChampE` dans `app.js`) : deux charges, champ de deux charges, pendule, goutte.
- Leçon 8 (`epelec/`) : travail, potentiel, équipotentielles, énergie potentielle, conservation, électronvolt. Conventions : `U_AB = V_A − V_B`, axe x de la plaque − vers la plaque +. Figures `F.cd` (plaques verticales), `F.gs` (graphe avec ordonnées négatives), `F.pc` (points dans un champ), `F.dev` (faisceau dévié), `F.multi` (plaques successives). L'équation de la trajectoire n'est pas étudiée. Simulation `accel` (`simAccel` dans `app.js`).

## Chimie (1ère Bac SE) : `chimie-se/`
- `acidobase/fg.js`, `redox/fg.js` : figures propres à la leçon (transfert de proton, chaînes de couples, mélanges) ; `TAV` dans `h.js` fabrique les tableaux d'avancement selon la règle du professeur.
- Moteur commun à toutes les leçons de chimie (`lib`, `engine`, `svglib`, `figs`, `series`, `cours`, `resume`, `gen_app`) ; chaque leçon a son dossier (`importance/`, …) avec `conf.js` (titre, numéro, couleurs), les séries, le cours, le résumé et le contenu de l'app.
- Commandes : `L=<dossier> node series.js app1,trav1,ent1` ; `L=<dossier> node cours.js 12` ; `L=<dossier> node resume.js` ; `L=<dossier> node gen_app.js`. Créer d'abord `<dossier>/out/`.
- `figs.js` : verrerie, balance, étiquettes, seringue et manomètre, piston, ions hydratés, échelle de pH, cellule conductimétrique, graphes et histogrammes.
- Leçon 1 (`importance/`) volontairement légère : une seule série par niveau, pas de simulation.
- Leçon 2 (`grandeurs/`) : dossier complet ; simulation `etat` (`simEtat` dans `app.js` : seringue, récipient rigide, gaz parfait).
- Leçon 3 (`solutions/`) : dossier complet ; simulation `dissol` (`simDissol` dans `app.js`) : dissoudre, diluer, mélanger.
- Leçon 5 (`conductimetrie/`) : dossier complet ; simulation `cond` existante (`simCond`) réutilisée. Le long titre passe sur deux lignes (`wrap: 1` dans `conf.js`).
- 1ère Bac SM : sous-dossiers `sm-<clé>/` (mêmes scripts, `fil: 'sm'` dans `conf.js`) ; `sm-importance/` : leçon 1 (version légère) ; `sm-grandeurs/` : leçon 2 (dossier complet, simulation `etat` avec défis propres au SM) ; `sm-solutions/` : leçon 3 (dossier complet, simulation `dissol` avec défis propres au SM) ; `sm-acidobase/` : leçon 6 (dossier complet, simulation `proton` avec défis propres au SM) ; `sm-redox/` : leçon 7 (dossier complet, simulation `electron` avec défis propres au SM)
