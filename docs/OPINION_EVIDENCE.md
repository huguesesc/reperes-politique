# Repères — preuves des questions d’opinion

**Corpus `0.3.0-preview` — contrôle documentaire du 28 novembre 2026.**

Cette note complète [OPINION_METHOD.md](OPINION_METHOD.md) et remplace les chiffres de couverture de la première version décrite dans [WEB_CORPUS_NOTES.md](WEB_CORPUS_NOTES.md). La banque éditoriale est dans `src/data/question-bank.json` ; les acteurs, sources et rattachements sont dans `src/data/corpus.json`. Une question peut recueillir une opinion sans disposer, à ce stade, de suffisamment de preuves pour contribuer à une comparaison de partis.

## Périmètre de cette passe

Le corpus contient **58 sources et 157 notices acteur–question**. Les 49 nouvelles notices comprennent **35 rattachements directs** et **14 rapprochements interprétatifs exclus du calcul**. Parmi les 108 notices antérieures, une seule a changé : la proportionnelle pour le MoDem, réexaminée à partir d’une page nationale explicite. Les 107 autres sont conservées à l’identique, y compris leurs restrictions et leurs statuts historiques.

Au total, **105 notices sont admissibles**. Les 35 notices historiques et 17 autres notices non admissibles restent visibles dans les données. Ces 17 comprennent les 14 rapprochements interprétatifs nouveaux. Une opposition explicite peut être admissible ; `supported` décrit la qualité du rattachement et ne signifie pas nécessairement un soutien politique à l’énoncé.

Il s’agit d’un élargissement borné du corpus, relu par un assistant. Il n’y a pas eu de validation humaine indépendante, de double codage ni de validation psychométrique. Les partis possédant peu de positions admissibles ne sont pas présentés comme neutres, incohérents ou moins intéressés par les sujets concernés.

## Ce qui constitue une preuve

La lecture porte sur **l’énoncé, son contexte et son `sourceHint`**, pas seulement sur son titre. Une proposition sur les besoins de main-d’œuvre ne répond pas nécessairement à une question qui en fait le premier objectif de la politique migratoire. Une préférence pour une taxe particulière ne répond pas nécessairement à un arbitrage sur le niveau global des prélèvements.

Chaque nouvelle notice comporte un `mappingKind`, un résumé original bref, un repère dans la source et un `rationale` :

- **`direct`** : le passage établit la position sur la proposition effectivement posée. Les conditions d’admissibilité ordinaires s’appliquent aussi.
- **`interpretive`** : le rapprochement exige une généralisation, laisse une priorité non tranchée ou repose sur une mesure plus étroite. La valeur est `null`, le statut `conditional`, et aucun score ne doit en être tiré.

Une même famille comprend plusieurs angles ; aucun score n’a été copié automatiquement d’une application vers ses principes ou arbitrages voisins. Lorsqu’une source contient aussi une justification générale explicite, cette justification possède son propre repère. Des réponses différentes aux trois angles ne constituent pas une erreur du répondant.

### Arbitrages conservés comme interprétations

Les notices documentent notamment les distinctions suivantes :

- Une demande de référendum sur un sujet précis n’établit pas à elle seule un pouvoir citoyen national continu.
- Associer les citoyens au débat ne précise pas nécessairement un effet sur la décision ou un droit de déclenchement.
- Des recettes fiscales accrues peuvent provenir de plusieurs mécanismes ; elles ne prouvent pas automatiquement une hausse du niveau global des prélèvements.
- Un appel à une Europe plus forte ne prouve pas sans autre contenu une extension des décisions ou compétences communes.
- Un exécutif fort ne tranche pas toutes les réformes du contrôle parlementaire ; une référence à la science ne donne pas automatiquement priorité aux experts sur la majorité.
- Le rejet d’une décroissance ne répond pas exactement à l’acceptation d’un simple ralentissement de croissance.

Ces distinctions ont conduit à retirer du calcul plusieurs codages initialement envisagés. Les détails sont conservés dans les notices, sans reconstruire un score à partir d’une impression générale sur le parti.

## Sources ajoutées et correction d’attribution

| Source ajoutée | Nature et date | Portée retenue |
|---|---|---|
| [Priorités MoDem : démocratie](https://www.mouvementdemocrate.fr/renover-notre-democratie-7927) | Page collective actuellement publiée ; date propre inconnue | Positions explicitement énoncées par le parti ; le livret de contributions lié reste distinct. |
| [Priorités MoDem : Europe](https://www.mouvementdemocrate.fr/renforcer-lunion-europeenne-7923) | Page collective actuellement publiée ; date propre inconnue | Complète la justification des décisions communes. |
| [Charte Renaissance](https://utilisateur.parti-renaissance.fr/assets/corpus-des-valeurs-parti-renaissance.pdf?mime_type=application/pdf) | Charte datée du 27 août 2022, encore reprise sur le site officiel | Principes fondateurs ; les rapprochements non suffisamment explicites restent interprétatifs. |
| [Position migratoire RN](https://rassemblementnational.fr/petition/stop-au-chaos-migratoire) | Texte politique national sur une page de pétition ; date propre inconnue | Positions de ce texte, distinctes des programmes de 2024 et d’un éventuel programme final de 2027. |

### MoDem, question `I01`

La notice précédente reposait sur `modem-congres-2024`, un livret de contributions dont l’adoption collective n’était pas établie. Elle était donc historique et non admissible. La nouvelle page collective [Démocratie](https://www.mouvementdemocrate.fr/renover-notre-democratie-7927) affirme explicitement le choix de la proportionnelle pour élire les députés. Elle suffit à la proposition minimale posée par `I01`, sans fixer une formule particulière.

La notice devient `supported`, `assistant-reviewed`, `mappingKind: direct`, `value: 1`. La référence historique `modem-congres-2024` reste au registre des sources et demeure la source des autres anciennes notices concernées. Aucun autre codage historique n’a été promu automatiquement. Il n’existe qu’une ligne par couple acteur–question.

### Continuité des attributions

L’attribution collective de L’Avenir en commun reste rattachée à `lfi-2026-endorsement`. L’adoption du projet PS reste documentée par `ps-2026-adoption`. Place publique demeure un premier acte de projet. Les candidats, les groupes parlementaires, les contributions individuelles et les partis restent distingués. Les propositions de Philippe ne deviennent pas des positions d’Horizons du seul fait de leur proximité politique.

`checkedAt` est une date de consultation. `documentDate` conserve sa précision propre ou `null`. La date d’un fichier proposé au téléchargement sur une page ne devient pas la date de cette page. Les repères « PDF p. » sont comptés à partir de la première page du fichier ; les titres de section complètent les repères HTML.

## Couverture des trois parcours

Les nombres suivants portent sur le contenu disponible avant les réponses du visiteur. Ils ne mesurent pas la qualité d’un parti ni la précision scientifique du questionnaire.

| Parcours | Notices présentes | Notices admissibles | Nouveaux liens directs | Nouveaux liens interprétatifs | Questions avec au moins une preuve admissible |
|---|---:|---:|---:|---:|---:|
| 30 | 76 | 52 | 28 | 14 | 18 / 30 |
| 60 | 134 | 93 | 34 | 14 | 33 / 60 |
| 90 | 157 | 105 | 35 | 14 | 38 / 90 |

Les colonnes des nouveaux liens comptent uniquement les 49 ajouts ; la correction MoDem `I01` appartient à l’ancien lot. Les notices admissibles incluent ce réexamen. L’absence de `mappingKind` sur les anciennes notices conserve leur comportement antérieur.

La sélection repose sur `tier`, jamais sur un suffixe d’identifiant. Dix applications héritées ont été placées au palier 60 pour conserver des points d’appui concrets dans le parcours moyen ; les autres angles de leurs familles sont au palier 90. Leurs identifiants et leurs énoncés restent stables.

### Couverture individuelle

Chaque cellule indique **questions admissibles / familles distinctes**. Les thèmes couverts au parcours complet figurent dans la dernière colonne.

| Acteur | Parcours 30 | Parcours 60 | Parcours 90 | Thèmes à 90 |
|---|---:|---:|---:|---:|
| Renaissance | 3 / 3 | 5 / 4 | 5 / 4 | 3 / 5 |
| Mouvement démocrate | 4 / 4 | 6 / 5 | 6 / 5 | 4 / 5 |
| Horizons | 0 / 0 | 0 / 0 | 1 / 1 | 1 / 5 |
| Union des démocrates et indépendants | 2 / 2 | 3 / 2 | 3 / 2 | 1 / 5 |
| Place publique | 6 / 6 | 12 / 10 | 13 / 11 | 5 / 5 |
| Parti socialiste | 10 / 10 | 16 / 13 | 18 / 15 | 5 / 5 |
| Les Républicains | 1 / 1 | 1 / 1 | 2 / 2 | 2 / 5 |
| Les Écologistes | 11 / 11 | 18 / 15 | 20 / 16 | 5 / 5 |
| Parti communiste français | 2 / 2 | 7 / 7 | 8 / 8 | 5 / 5 |
| La France insoumise | 11 / 11 | 22 / 17 | 25 / 18 | 5 / 5 |
| Rassemblement national | 2 / 2 | 3 / 3 | 4 / 3 | 3 / 5 |

Un acteur peut avoir une couverture individuelle élevée et ne partager que peu de questions avec un autre. Un résultat commun exige les **mêmes questions documentées et répondues** pour tous les acteurs sélectionnés, puis au moins huit familles et trois thèmes. Les comptes individuels ne franchissent pas ce seuil à eux seuls. Une famille répétée conserve le poids d’une famille.

### Paires potentiellement comparables

Ces paires atteignent le seuil sur les preuves disponibles avant les réponses. Passer des questions peut empêcher ensuite l’affichage d’un indice. Ajouter un troisième acteur peut aussi réduire l’intersection. Il ne s’agit pas d’un classement politique.

| Parcours | Paire | Questions communes | Familles communes | Thèmes communs |
|---|---|---:|---:|---:|
| 30 | ps / eelv | 8 | 8 | 5 |
| 60 | pp / eelv | 9 | 8 | 4 |
| 60 | ps / eelv | 14 | 12 | 5 |
| 60 | ps / lfi | 12 | 9 | 5 |
| 60 | eelv / lfi | 12 | 10 | 5 |
| 90 | pp / ps | 9 | 8 | 3 |
| 90 | pp / eelv | 10 | 9 | 4 |
| 90 | pp / lfi | 9 | 8 | 4 |
| 90 | ps / eelv | 15 | 13 | 5 |
| 90 | ps / lfi | 14 | 11 | 5 |
| 90 | eelv / lfi | 13 | 11 | 5 |
| 90 | pcf / lfi | 8 | 8 | 5 |

Le parcours court ne suffit actuellement qu’à une seule paire. Cela doit rester visible dans l’interface : le nombre de questions ne doit pas être présenté comme une garantie de comparaison avec tous les partis. Les parcours plus longs enrichissent les réponses personnelles et les points d’appui documentés, sans rendre artificiellement comparables tous les acteurs.

## Lacunes explicites du premier parcours

Douze questions du parcours 30 ne disposent encore d’aucune position admissible. Certaines ont un rapprochement interprétatif ; les autres restent entièrement sans codage. Aucune réponse du visiteur à ces questions n’est transformée en position supposée d’un parti.

| Thème | Questions à documenter |
|---|---|
| Économie | `E_WAGES_30`, `E_SERVICES_30`, `E_BUDGET_30` |
| Démocratie | `D_EXPERTISE_30`, `D_RIGHTS_30` |
| Écologie | `C_AGRI_30`, `C_COSTS_30` |
| Société | `S_MIGRATION_30`, `S_SECURITY_30`, `S_EQUALITY_30` |
| International | `F_AID_30`, `F_TRADE_30` |

La prochaine revue doit rechercher des arguments qui répondent réellement aux priorités et conditions formulées, sur un éventail équilibré de partis. Elle ne doit pas choisir des positions pour atteindre le seuil d’affichage. Si un énoncé reste difficile à coder après recherche, il faut décider ouvertement s’il recueille une opinion exploratoire ou s’il mérite une révision éditoriale ; cette décision doit précéder tout nouveau calcul.

## Accès et limites documentaires

Les quatre nouvelles références ont été ouvertes sur leurs domaines primaires. Les textes existants utiles aux ajouts ont été relus sous forme HTML ou PDF, aux passages indiqués dans les notices. Les résumés sont des paraphrases brèves ; aucun programme intégral n’est redistribué. Les pages actives peuvent changer : ce contrôle ne constitue pas un archivage immuable ni une revue de chaque proposition des documents consultés.

Les limites de récupération antérieures restent décrites dans [WEB_CORPUS_NOTES.md](WEB_CORPUS_NOTES.md), notamment pour certains PDF RN de 2024 et le document LR sur l’électricité. Cette passe ne prétend pas avoir résolu ces accès ni réactualisé automatiquement leurs codages. Les notices historiques correspondantes sont conservées. Les nouvelles preuves RN proviennent d’un texte distinct.

La couverture demeure asymétrique. Le manifeste d’Horizons offre plusieurs rapprochements possibles, mais ne tranche pas les formulations exactes et leurs clauses de priorité : les cinq nouveaux liens correspondants restent interprétatifs. Il faut conserver cette limite plutôt que transférer les positions d’un candidat ou d’une contribution à l’ensemble du parti. Les projets plus volumineux ne disposent pas automatiquement d’une meilleure qualité de preuve ; ils fournissent seulement davantage de passages possibles à examiner.

## Vérifications effectuées

Les contrôles sur les fichiers finaux ont vérifié les 90 identifiants de questions, l’unicité des couples acteur–question, la résolution des sources et acteurs, la présence d’un repère et d’une justification pour chaque ajout, les valeurs nulles des interprétations, ainsi que la conservation des 107 anciennes notices non modifiées. Les comptes de cette note ont été recalculés sur les paliers finaux 30/60/90.

Ces contrôles valident la structure et les comptes du corpus. Les tests du moteur, du parcours utilisateur et de la migration des réponses relèvent de la validation applicative décrite séparément. Aucun test technique ne certifie à lui seul une interprétation politique.
