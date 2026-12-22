# PhysiKa – règles pour toute session

## Synchronisation avec `main` (obligatoire)
Plusieurs sessions peuvent travailler sur ce dépôt. Pour ne jamais écraser le travail d'une autre session :

1. Au début de la session : `git fetch origin main` puis fusionner `origin/main` dans la branche de travail (`git merge origin/main`).
2. Juste avant tout merge dans `main` : refaire `git fetch origin main` et fusionner `origin/main` dans la branche de travail, résoudre les conflits en gardant les DEUX côtés, puis seulement fusionner dans `main`.
3. Ne jamais forcer (`--force`) sur `main`.
4. Après la fusion, vérifier que `data.js`, `qcm.js`, `extras.js` et `app.js` contiennent encore les leçons existantes (ex. `'1bac/sm/einterne'`, `'1bac/se/epp'`) et que `node --check` passe.
5. Fusionner dans `main` seulement sur demande explicite du professeur.
