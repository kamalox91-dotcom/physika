# Contrôles 1ère Bac : six designs fixes

Ces six designs sont réservés aux contrôles de 1ère Bac et se réutilisent pour chaque nouveau contrôle (ils diffèrent de ceux de la 2ème Bac) :
1 Cahier (page blanche).

- `build.js` : thèmes `T[1..6]` et `META` (numéro, semestre, niveau, année, durée). `node build.js 1 2 …` donne `out/s1cX-mN.pdf`. Page 1 = chimie, page 2 = physique, remplissage automatique.
- `corr.js` : corrections manuscrites (`node corr.js 1 2 …`), cadre ajouté par `frame.py`.
- `m1.js` … `m6.js` : contenu du contrôle n°3 (énoncés, barème, figures, corrections). `node mN.js` affiche les valeurs calculées.
- `se.js` + `e1.js` … `e6.js` : contrôle n°3 de 1ère Bac SE (`node build.js e1 e2 …`, `node corr.js e1 …` ; PDF dans `out/se/`). `se.js` donne les métadonnées SE.
- `sm.js` + `f1.js` … `f6.js` : contrôle n°2 de 1ère Bac SM (`node build.js f1 …`, `node corr.js f1 …` ; PDF dans `out/sm2/`, à créer).
- `se2.js` + `h1.js` … `h6.js` : contrôle n°2 de 1ère Bac SE (`node build.js h1 …`, `node corr.js h1 …` ; PDF dans `out/se2/`, à créer).
- `sm1.js` + `i1.js` … `i6.js` : contrôle n°1 de 1ère Bac SM (`node build.js i1 …`, `node corr.js i1 …` ; PDF dans `out/sm1/`, à créer).
- `se1.js` + `j1.js` … `j6.js` : contrôle n°1 de 1ère Bac SE (`node build.js j1 …`, `node corr.js j1 …` ; PDF dans `out/se1/`, à créer).
- `lib.js` : nombres, graphes, pistes, tableau d'avancement.

Avant de lancer : créer `out/` et `out/se/`, installer katex et les polices @fontsource citées dans `build.js` et `corr.js`.
