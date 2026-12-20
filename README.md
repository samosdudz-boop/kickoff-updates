# kickoff-updates

Fichiers publics lus par Kickoff pour se mettre à jour. Pas de code source ici.

- `manifest.json`: version, notes, annonces, items bloqués, et pour chaque fichier son URL, son SHA-256 et sa taille. Kickoff le lit à chaque lancement.
- `Kickoff-<version>.exe`: la dernière version, un nom par version pour que le cache de GitHub ne serve jamais un ancien exe. Kickoff la télécharge, vérifie l'empreinte, se remplace et redémarre.
- `items.json`, `keys.txt`: base d'items et clés, rechargées à chaud.

## Publier une annonce ou bloquer un item
1. Dans Kickoff: **Admin → Publish**, écris l'annonce ou l'ID de l'item, puis **Copy manifest JSON**.
2. **Edit on GitHub** (ou ouvre `manifest.json` ici, crayon ✏️), sélectionne tout, colle, **Commit changes**.
3. Tout le monde la reçoit au prochain lancement (GitHub peut mettre ~5 min à servir la nouvelle version).

Ne modifie pas les champs `exe`, `items` et `keys` à la main: un fichier dont l'empreinte ne correspond pas est refusé.
