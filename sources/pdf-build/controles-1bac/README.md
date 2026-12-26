# Contrôles 1ère Bac : six designs fixes

Ces six designs sont réservés aux contrôles de 1ère Bac et se réutilisent pour chaque nouveau contrôle (ils diffèrent de ceux de la 2ème Bac) :
1 Cahier Seyès · 2 Plan technique · 3 Ticket corail · 4 Barre verticale olive · 5 Géométrique · 6 Tableau noir.

- `build.js` : thèmes `T[1..6]` et `META` (numéro, semestre, niveau, année, durée). `node build.js 1 2 …` donne `out/s1cX-mN.pdf`. Page 1 = chimie, page 2 = physique, remplissage automatique.
- `corr.js` : corrections manuscrites (`node corr.js 1 2 …`), cadre ajouté par `frame.py`.
- `m1.js` … `m6.js` : contenu du contrôle n°3 (énoncés, barème, figures, corrections). `node mN.js` affiche les valeurs calculées.
- `se.js` + `e1.js` … `e6.js` : contrôle n°3 de 1ère Bac SE (`node build.js e1 e2 …`, `node corr.js e1 …` ; PDF dans `out/se/`). `se.js` donne les métadonnées SE.
- `lib.js` : nombres, graphes, pistes, tableau d'avancement.

Avant de lancer : créer `out/` et `out/se/`, installer katex et les polices @fontsource citées dans `build.js` et `corr.js`.
