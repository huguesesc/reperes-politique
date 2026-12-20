# Vérifier la traçabilité du registre (hors ligne)

`node scripts/audit-source-provenance.mjs` produit un bilan agrégé sur stdout. Ajouter `--details` pour voir la catégorie de chaque identifiant et les erreurs structurelles. `node --test scripts/audit-source-provenance.checks.mjs` exécute les cas synthétiques. Ne modifie ni les données publiées ni les scores.

La jointure distingue le même **identifiant et URL**, un conflit de localisation pour un même identifiant, et un simple rapprochement par **URL identique** sans même identifiant. Ce dernier reste une piste pour relecture : il n'hérite ni de l'auteur, ni du rôle, ni de la décision d'une autre entrée. Plusieurs entrées du registre à la même adresse ne sont pas départagées automatiquement. Une absence dans ce registre n'établit pas l'absence de preuve ailleurs.

Le compteur des URL réutilisées entre identifiants est distinct du nombre de positions citant plusieurs de ces identifiants simultanément. Ni les URL différentes ni les références distinctes ne prouvent une corroboration indépendante. Le script ne fusionne ni domaines, miroirs, redirections, paramètres, fragments, dates ni variantes orthographiques ; il ne consulte pas le Web. Les erreurs de structure (identifiant dupliqué, lien invalide, référence non résolue, etc.) donnent un code de sortie 1 ; une piste éditoriale seule ne fait pas échouer la commande.
