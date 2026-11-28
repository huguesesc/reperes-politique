# Repères — ligne éditoriale du questionnaire

Version `0.3.0-preview`, rédigée le 28 novembre 2026 à partir de la demande du propriétaire : interroger davantage les opinions et les raisonnements politiques, tout en conservant des liens vérifiables avec les programmes. Le texte des questions se trouve dans [question-bank.json](../src/data/question-bank.json). Le calcul est décrit dans [OPINION_METHOD.md](OPINION_METHOD.md) et les rattachements documentaires dans [OPINION_EVIDENCE.md](OPINION_EVIDENCE.md).

## Intention

Le parcours court commence principalement par des priorités, des principes et des arbitrages. Il cherche à faire exprimer une opinion avant de faire reconnaître une mesure emblématique. Les formulations ne désignent aucun parti et n'attribuent aucune étiquette idéologique à la personne.

Les applications concrètes restent nécessaires : elles donnent un objet précis à certaines réponses et permettent des rapprochements documentaires moins dépendants d'une interprétation. La longueur du parcours n'est donc pas une échelle allant d'une opinion abstraite à une opinion supposée plus valable. Chaque longueur explore les mêmes enjeux avec un degré de détail différent.

Les 70 questions ajoutées sont des formulations originales pour Repères. Les 20 formulations de la première version sont conservées exactement. Aucun texte de question, profil idéologique ou vecteur de 12axes n'est repris ; les observations et limites de cette inspiration sont séparées dans [WEB_REFERENCE_FINDINGS.md](WEB_REFERENCE_FINDINGS.md).

## Architecture des trois parcours

La banque réunit **90 questions, cinq thèmes et 30 familles d'enjeux**. Chaque thème contient six familles. Chaque famille possède trois angles : un principe, un arbitrage et une application. Leur ordre varie ; le type d'une question et son palier sont deux informations distinctes.

| Parcours complet | Principes | Arbitrages | Applications | Questions par thème |
| --- | ---: | ---: | ---: | ---: |
| 30 questions | 15 | 10 | 5 | 6 |
| 60 questions | 27 | 18 | 15 | 12 |
| 90 questions | 30 | 30 | 30 | 18 |

Chaque ajout de 30 questions apporte exactement un angle supplémentaire par famille. Les thèmes alternent dans l'ordre économie, démocratie, écologie, société et international. Le parcours 30 est le début exact du parcours 60, lui-même le début exact du parcours 90.

Le palier 60 ajoute dix applications déjà documentées, soit deux par thème. Ce choix évite de réserver presque toutes les propositions concrètes au parcours le plus long : le parcours intermédiaire conserve 45 questions de principe ou d'arbitrage et dispose de 15 applications. L'ajout final complète les autres angles, sans prétendre être uniformément plus technique.

Les identifiants sont **opaques et stables**. Le champ `tier` détermine le palier. Certains identifiants créés avec un suffixe `_60` appartiennent finalement au palier 90 après rééquilibrage éditorial ; le logiciel ne doit pas déduire le parcours de ce suffixe.

## Couverture des enjeux

| Thème | Six familles |
| --- | --- |
| Économie | Patrimoine et redistribution ; revenus du travail ; travail et retraite ; entreprise et intérêt collectif ; services publics et marché ; dépense et dette publiques |
| Démocratie | Représentation politique ; équilibre des pouvoirs ; participation citoyenne ; pouvoirs et territoires ; expertise et décision ; majorité et droits |
| Écologie | Choix énergétiques ; agriculture et précaution ; mobilités ; organisation de la transition ; production et consommation ; répartition de l'effort écologique |
| Société | Migration et appartenance ; accès aux droits sociaux ; autonomie et fin de vie ; engagement et obligations ; sécurité et libertés ; égalité et discriminations |
| International | Solidarité financière européenne ; autonomie et alliances ; solidarité internationale ; commerce et protection ; intégration européenne ; principes et intérêts diplomatiques |

Une famille rapproche des questions sur un enjeu ; elle ne constitue pas un axe psychologique validé. Des réponses différentes à ses trois angles peuvent être cohérentes. Par exemple, souhaiter davantage de participation citoyenne n'oblige pas à soutenir toute forme de référendum. Aucune pénalité d'« incohérence » n'est prévue.

La méthode moyenne les réponses admissibles au sein d'une famille avant de comparer les familles puis les thèmes. Ajouter des questions sur un enjeu ne multiplie donc pas automatiquement son poids. Les conditions exactes d'admissibilité et de couverture figurent dans la note de méthode.

## Continuité avec les 20 questions publiées

Les 20 anciens couples identifiant–proposition sont conservés exactement pour permettre la reprise des réponses connues et garder le sens des preuves existantes. La migration vérifie ces couples dans [legacy.ts](../src/domain/legacy.ts). Les répartir autrement entre parcours ne change pas leur signification.

| Palier d'ajout | Questions de la première version conservées |
| --- | --- |
| 30 | `E04`, `I01`, `C01`, `S03`, `F01` |
| 60 | `E01`, `E02`, `I03`, `I04`, `C02`, `C04`, `S01`, `S02`, `F02`, `F04` |
| 90 | `E03`, `I02`, `C03`, `S04`, `F03` |

Les cinq premières applications portent sur les contreparties environnementales des aides aux entreprises, la proportionnelle, les nouveaux réacteurs nucléaires, l'aide active à mourir et l'emprunt européen commun. Elles restent volontairement précises. Leurs formulations peuvent rappeler des débats connus ; l'objectif est de réduire cette reconnaissance à l'échelle du parcours, sans promettre de la supprimer.

## Passer d'une mesure à un raisonnement

| Question de principe ou d'arbitrage | Application liée | Distinction à conserver |
| --- | --- | --- |
| Réduire les écarts de patrimoine par la fiscalité | Rétablir un impôt sur la fortune incluant le patrimoine financier | Plusieurs instruments peuvent poursuivre un même objectif ; soutenir cet impôt ne prouve pas à lui seul la priorité générale. |
| Utiliser les gains de productivité en priorité pour travailler moins au cours de la vie | Fixer l'âge légal de la retraite à 60 ans | L'âge proposé ne suffit pas à établir une justification fondée sur la productivité et le temps libéré. |
| Donner la priorité au bilan carbone dans le choix de l'électricité | Construire de nouveaux réacteurs nucléaires | L'instrument peut être défendu pour plusieurs motifs ; il ne démontre pas à lui seul l'ordre des critères. |
| Donner aux citoyens un pouvoir entre les élections | Créer un référendum d'initiative citoyenne national | Le principe ne détermine pas automatiquement une procédure particulière. |

Les champs `context` et `tradeoff` précisent ce qui est demandé et les tensions possibles. Ils ne doivent ni annoncer une bonne réponse, ni établir la faisabilité juridique ou budgétaire d'une proposition. `sourceHint` décrit le critère éditorial à rechercher dans une source ; ce n'est pas une preuve de position et ce n'est pas une position de parti.

Un lien direct exige un appui sur la proposition effectivement posée, y compris sa priorité, sa condition ou son coût accepté. Une source défendant une hausse des salaires ne prouve pas automatiquement que cette hausse doit primer sur le coût du travail. Un accord avec une partie de l'énoncé ne suffit pas.

Un arbitrage peut néanmoins être documenté directement si la source assume cet arbitrage complet. Il faut distinguer une condition inscrite dans la question, que la source accepte, d'une position documentaire conditionnelle qui ne permet pas de trancher la question telle qu'elle est posée. Les rapprochements interprétatifs peuvent être explicités, mais restent exclus du calcul. Les lacunes de couverture doivent rester visibles.

## Choix de formulation et limites

Le noyau évite les noms de partis, les étiquettes idéologiques, les paquets de mesures et les inversions mécaniques d'une même phrase. Les trois angles d'une famille portent autant que possible sur des décisions différentes : objectif, priorité entre conséquences, puis instrument ou cas d'application. L'équilibre ne repose pas sur l'ajout de négations pour faire varier artificiellement le sens des réponses.

Deux formulations du premier jet ont été précisées avant le gel des rattachements. `E_RETIRE_30` évoque désormais l'affectation prioritaire des gains de productivité, au lieu d'un souhait général de temps libre dans une société plus riche. `S_EQUALITY_30` demande explicitement l'avis sur des dispositifs réservés aux groupes discriminés, au lieu d'une approbation vague d'un traitement différent. Ces changements ont été coordonnés avec la rédaction des preuves ; ils ne modifient aucune ancienne question publiée.

Cette banque est une **proposition éditoriale**, sans validation psychométrique ni revue humaine indépendante achevée. Une répartition régulière ne garantit ni l'absence de biais de formulation ni une représentation exhaustive du débat français. Le nombre de questions n'établit pas non plus la précision de la mesure. La diversité des orientations, les effets de contexte, l'acquiescement et la compréhension des termes doivent faire l'objet d'essais.

La prochaine revue utile associera des lectures pluralistes et des essais de compréhension : faire reformuler les questions, repérer les énoncés trop consensuels ou ambigus, examiner les mots qui suggèrent une réponse, puis observer les durées et la fatigue sur chaque parcours. Les durées affichées restent des estimations éditoriales. Aucune durée réelle, fidélité des réponses ou égalité de couverture entre partis n'est affirmée ici.

## Vérification de cette banque

La vérification structurelle contrôle les 90 identifiants uniques, les 30 familles, les trois paliers par famille, les six questions par thème et par palier, l'alternance des thèmes, les préfixes 30/60/90, les champs requis, l'absence de propositions exactement dupliquées et la conservation exacte des 20 propositions publiées. Elle ne valide pas la neutralité des formulations ni la fidélité des preuves politiques.

Les résultats des tests de l'application et des parcours navigateur relèvent de [OPINION_VERIFICATION.md](OPINION_VERIFICATION.md) et du [statut de livraison](HANDOFF_STATUS.md). La présente note ne prétend ni avoir réalisé une revue humaine ni avoir publié la nouvelle version.

## Expliquer les questions en français courant

Le premier paragraphe doit permettre de répondre sans ouvrir de rubrique ni connaître le vocabulaire politique. Nommer les personnes concernées, expliquer le terme qui bloque la lecture et, si besoin, donner un exemple concret. Le volet « Comprendre les enjeux » explique pourquoi on pourrait hésiter. Vérifier que l’exemple aide à comprendre la question entière et que les deux réponses restent défendables.

Pour la question sur la proportionnelle, le calcul porte sur les dix sièges de l’exemple. Une réforme pourrait réserver une partie des sièges à ce calcul ou l’étendre à toute l’Assemblée. Le nombre exact dépendrait des règles choisies. [Élection des députés, Vie publique](https://www.vie-publique.fr/fiches/19585-elections-legislatives-comment-les-deputes-sont-ils-elus)

Quelques références pour les définitions des parcours longs figurent ci-dessous.

- [Salaire minimum, Service public](https://www.service-public.gouv.fr/particuliers/vosdroits/F2300)
- [Participation de la France au commandement intégré, OTAN](https://www.nato.int/en/about-us/nato-history/history-by-theme/my-country-and-nato/france-and-nato)
- [Revenu national brut, Insee](https://www.insee.fr/fr/metadonnees/definition/c2271)
- [Commerce entre l’Union européenne et le Mercosur, Conseil de l’Union européenne](https://www.consilium.europa.eu/fr/infographics/eu-mercosur-trade/)
