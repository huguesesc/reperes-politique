# Repères — parcours d’opinion et comparaison par enjeux

Cette note décrit la méthode du corpus `0.3.0-preview`. Elle complète [WEB_METHOD.md](WEB_METHOD.md) pour les parcours de 30, 60 et 90 questions. En cas de différence, les règles décrites ici et dans `src/domain` définissent le comportement de cette version.

## Ce que mesure le questionnaire

Repères recueille l’accord avec des propositions politiques. Les questions abordent les raisons qui peuvent conduire à un choix public, les arbitrages entre objectifs et certaines applications concrètes. Une personne peut soutenir un principe et refuser un instrument particulier : les réponses sont conservées séparément, sans considérer cette différence comme une erreur.

Le résultat éventuel mesure la proximité entre ces réponses et des positions documentées sur les mêmes propositions. Il ne mesure ni l’identité politique, ni une probabilité de vote, ni la qualité d’un programme. Un indice de 70 signifie 70 sur l’échelle d’accord définie ci-dessous ; ce n’est pas « 70 % de chances » d’appartenir à un courant ou de voter pour un acteur.

La structure et les seuils sont des choix éditoriaux explicites. Le questionnaire n’a pas encore fait l’objet d’une validation psychométrique, d’une étude de reproductibilité ni d’une estimation empirique des erreurs de mesure. Le nombre de questions et la précision arithmétique du résultat ne constituent pas une telle validation.

## Trois parcours imbriqués

| Parcours | Questions | Durée indicative | Rôle |
| --- | ---: | --- | --- |
| L’essentiel | 30 | 10–15 min | Un premier angle sur chacun des 30 enjeux |
| Approfondir | 60 | 20–25 min | Un deuxième angle sur chacun des mêmes enjeux |
| Explorer en détail | 90 | 30–40 min | Un troisième angle sur chacun des mêmes enjeux |

Les durées sont des estimations éditoriales, à ajuster après des essais utilisateurs. Elles ne sont pas présentées comme des durées observées.

La banque contient cinq thèmes et six familles de questions par thème, soit 30 enjeux. Chaque famille possède une question ajoutée au palier 30, une au palier 60 et une au palier 90. Les 30 premières questions forment donc le début du parcours 60 ; les 60 premières forment le début du parcours 90. Les thèmes sont entrelacés dans chaque palier.

Une question possède un identifiant stable, un thème, une famille, un palier et un type :

- `principle` : un principe général ou une logique politique ;
- `tradeoff` : un arbitrage entre objectifs ou conséquences ;
- `application` : un choix public concret permettant notamment un rattachement précis aux sources.

Le type décrit la formulation, et le palier décrit sa place dans le parcours. Ces deux informations ne sont pas interchangeables : le parcours court doit déjà permettre un équilibre entre principes, arbitrages et propositions suffisamment précises pour être documentées.

Les fonctions de sélection gardent l’ordre de la banque et retiennent les questions dont le palier ne dépasse pas la taille choisie. Les anciens jeux de test sans palier restent entièrement inclus. Les positions utilisées pour calculer un résultat sont filtrées sur ce même ensemble de questions.

## Distinguer un lien documenté d’une interprétation

Une source portant sur une mesure précise ne prouve pas automatiquement l’adhésion à tous les principes que cette mesure pourrait illustrer. Par exemple, soutenir un dispositif public particulier ne suffit pas à établir une préférence générale pour toute intervention publique. Le lien entre une proposition du questionnaire et une position doit être évalué pour cette proposition exacte.

Le champ `mappingKind` distingue deux cas :

- `direct` : la source établit une position sur la proposition ; elle peut entrer dans le calcul si elle respecte aussi les critères d’admissibilité ;
- `interpretive` : le lien dépend d’une généralisation ou d’une déduction. Le rapprochement peut être expliqué dans les données, mais il est exclu de tout calcul numérique.

Pour la compatibilité avec les anciennes fiches, l’absence de `mappingKind` conserve leur comportement antérieur. Les nouvelles fiches doivent renseigner ce champ et expliciter leur raisonnement dans `rationale`. Ce champ n’est pas un substitut à une source et ne rend pas une interprétation admissible par lui-même.

Une position n’est admissible que si elle est unique pour le couple acteur–question, `supported`, `assistant-reviewed`, de valeur `-1` ou `1`, avec un résumé, un repère dans le document et au moins une source identifiable. Chaque référence doit résoudre une source unique munie d’une URL HTTP ou HTTPS sans identifiants. La question et l’acteur doivent exister. Quand le registre des familles est présent, la famille déclarée doit être unique et appartenir au même thème que la question.

Cette validation de structure ne certifie pas que la source contient effectivement la position : cette responsabilité reste éditoriale. `assistant-reviewed` décrit la revue effectuée par l’assistant ; il ne signifie pas qu’un humain ou une institution indépendante a validé la fiche. Les fiches conditionnelles, ambiguës, historiques, interprétatives, manquantes ou contradictoires par duplication sont exclues du calcul. Une absence de donnée n’est jamais transformée en position neutre.

## Échelle des réponses et accord par question

| Réponse | Valeur |
| --- | ---: |
| Pas du tout d’accord | −1 |
| Plutôt pas d’accord | −0,5 |
| Partagé·e | 0 |
| Plutôt d’accord | +0,5 |
| Tout à fait d’accord | +1 |

« Passer » vaut `null`. Une clé absente signifie que la question n’a pas encore été visitée. Ces deux états sont distincts d’une réponse `0`. Une question passée ne contribue à aucun score, mais elle compte comme visitée pour la reprise du parcours.

Pour une réponse personnelle \(a\) et une position admissible \(p\), l’accord par question est :

\[
g(a,p)=100\left(1-\frac{|a-p|}{2}\right).
\]

Ainsi, une réponse `+1` face à une position `+1` donne 100 ; une réponse `+0,5` donne 75 ; une réponse `0` donne 50 ; une réponse `−1` donne 0. Une réponse neutre donne donc 50 face à chacune des deux positions admissibles. Un questionnaire entièrement neutre produit des scores égaux à 50 lorsque le seuil de comparaison est atteint ; il ne crée pas de préférence pour un acteur supposé centriste.

## Une base commune aux acteurs comparés

Une comparaison porte sur deux à quatre acteurs. Pour chaque question du parcours actif, le moteur vérifie que **tous** les acteurs sélectionnés disposent d’une position admissible et que la personne a fourni une réponse numérique. Seule cette intersection commune entre dans les résultats de chaque acteur.

Si un acteur dispose d’une position sur une question que les autres ne documentent pas, cette question peut apparaître dans sa couverture individuelle, mais elle ne lui donne aucun point supplémentaire dans la comparaison commune. La couverture est publiée séparément : nombre de questions documentées, admissibles, manquantes ou exclues, nombre de familles et de thèmes couverts.

Changer d’acteurs, répondre à une nouvelle question ou changer de parcours peut modifier l’intersection. Les indices obtenus sur des bases différentes ne doivent donc pas être interprétés comme une évolution des opinions de la personne ou des acteurs. Le résultat expose les identifiants des questions et des familles effectivement utilisées.

## Éviter de surpondérer les enjeux répétés

Ajouter deux angles sur une même question politique ne doit pas donner à cet enjeu trois fois plus de poids qu’à un autre. Le calcul suit trois étapes :

1. **Dans une famille**, moyenne simple des accords sur les questions admissibles et répondues de cette famille.
2. **Dans un thème**, moyenne simple des moyennes des familles représentées.
3. **Entre les thèmes**, moyenne pondérée des scores thématiques. Chaque thème représenté pèse 1 ; un thème explicitement marqué prioritaire pèse 2. La personne peut choisir au maximum trois priorités.

Si \(Q_f\) contient les questions communes d’une famille \(f\), si \(F_t\) contient les familles communes d’un thème \(t\), et si \(T\) contient les thèmes représentés :

\[
G_f=\frac{1}{|Q_f|}\sum_{q\in Q_f}g(a_q,p_q),
\qquad
G_t=\frac{1}{|F_t|}\sum_{f\in F_t}G_f,
\qquad
G=\frac{\sum_{t\in T}w_tG_t}{\sum_{t\in T}w_t}.
\]

Les familles et thèmes sans données communes ne reçoivent aucun score fictif et n’entrent pas dans les dénominateurs. Une priorité sur un thème absent ne crée pas de donnée. Les poids sont communs à tous les acteurs comparés.

Exemple : si un thème comporte six familles, une famille documentée sur trois questions représente toujours un sixième du thème, comme une autre famille documentée sur une question. Ses trois réponses précisent sa moyenne interne. Répéter un même accord sur les trois angles ne modifie pas son influence ; des réponses différentes peuvent modifier sa moyenne.

Les résultats conservent le nombre brut de questions, le nombre de familles et le détail de chaque famille. Les divergences entre angles restent observables dans les réponses ; le calcul ne les transforme pas en diagnostic sur la personne.

## Conditions d’affichage de l’indice global

L’indice global exige au minimum **huit familles distinctes répondues et documentées en commun, dans au moins trois thèmes**. Quinze questions provenant de cinq familles ne franchissent pas ce seuil. Les trois parcours partagent cette règle.

Les détails disponibles peuvent être consultés avant d’atteindre ce seuil, mais l’indice global vaut `null` et une raison en français explique la limite : sélection invalide, aucune réponse numérique, aucune preuve commune, trop peu de familles ou trop peu de thèmes.

Ce seuil est une règle de prudence éditoriale, pas un seuil statistique validé. Un indice admissible peut encore reposer sur une couverture étroite : les compteurs et la composition de l’intersection doivent accompagner sa lecture.

Pour les anciens jeux de données sans famille, l’identifiant de question sert de famille. La formule et le seuil retrouvent alors le comportement précédent : huit questions distinctes dans trois thèmes, avec une moyenne par thème. Le nom exporté `MIN_COMMON_QUESTIONS` reste disponible pour compatibilité, mais la règle de référence est désormais `MIN_COMMON_FAMILIES`.

## Reprise, changement de longueur et anciennes réponses

La session version 2 contient la taille du questionnaire et **toutes** les réponses connues de la banque, y compris celles qui se situent hors du parcours actif. Réduire un parcours ne supprime aucune réponse. Le score utilise uniquement les questions du parcours actif. Agrandir le parcours reprend à la première question dont la clé de réponse est absente ; les questions passées volontairement ne sont pas redemandées automatiquement. Si toutes les questions sont visitées, le helper renvoie l’indice 0 et l’interface peut proposer les résultats ou la relecture.

La validation d’une session utilise la banque complète pour contrôler les identifiants de réponse et le parcours actif pour contrôler l’indice de navigation. Une session dont l’indice est 45 peut être valide en 60 questions et invalide en 30 questions ; la fonction de changement de taille rétablit un indice approprié.

La migration de la session version 1 est volontairement limitée au corpus publié `0.2.0-preview` et à sa structure connue. Les 20 identifiants et textes de proposition publiés sont figés dans `src/domain/legacy.ts`. Une réponse ne migre que si **l’identifiant et le texte de proposition sont inchangés** dans la nouvelle banque. Changer le sens d’une question tout en gardant son identifiant ne doit jamais lui attribuer une ancienne réponse. Les sélections d’acteurs et de priorités valides sont conservées ; le parcours par défaut devient 30 questions.

Lire une session ne modifie pas le stockage. La clé ancienne `reperes.session.v1` est conservée après la migration et l’écriture de la nouvelle clé `reperes.session.v2`. Une valeur v2 invalide ou incompatible prend le pas sur une ancienne session et n’est pas effacée au simple chargement de l’application. Avant une nouvelle sauvegarde volontaire, elle est conservée telle quelle dans `reperes.session.recovery.v2`. Si une autre sauvegarde de récupération occupe déjà cette clé ou si sa copie échoue, l’écriture refuse d’écraser l’original.

La commande de remise à zéro explicite supprime les trois clés propres à Repères, sans supprimer les autres données du navigateur. Une erreur d’accès ou de quota est signalée par les fonctions de persistance ; elle ne justifie pas de prétendre que les données ont été enregistrées ou effacées.

## Export transparent

L’export JSON porte la méthode `common-evidence-family-v2`. Il inclut la version et les métadonnées du corpus, la taille active, les identifiants des questions actives, la session complète, l’échelle de réponse et les métadonnées de chaque question : texte, thème, famille, type et palier.

Chaque réponse conservée possède un indicateur `active`. Une personne ayant répondu à 90 questions puis choisi le parcours 30 peut donc récupérer toutes ses réponses tout en identifiant celles qui contribuent au parcours courant. Le fichier contient des opinions politiques : son partage relève du choix de la personne. L’export n’entraîne aucun envoi automatique.

## Repères pour l’implémentation et la vérification

| Fichier | Responsabilité |
| --- | --- |
| `src/domain/types.ts` | Contrats du corpus, de la session et des résultats |
| `src/domain/questionnaire.ts` | Profils, périmètres imbriqués et changement de taille |
| `src/domain/scoring.ts` | Admissibilité, intersection commune et moyenne par familles |
| `src/domain/session.ts` | Validation, persistance, migration et export |
| `src/domain/legacy.ts` | Identifiants et textes publiés autorisant une migration |
| `src/domain/scoring.test.ts` | Garanties historiques du calcul et de la persistance |
| `src/domain/questionnaire.test.ts` | Parcours 30/60/90, familles, liens interprétatifs et migration |

Les tests utilisent des acteurs et positions fictifs ; ils vérifient le comportement du moteur, pas la véracité du codage politique réel. Les risques couverts comprennent le poids indu de questions répétées, les réponses neutres et passées, la conservation des réponses hors parcours, le changement de taille, les limites de navigation, l’exclusion des liens interprétatifs, la migration des seuls textes inchangés et la préservation des sessions rejetées. La cohérence éditoriale de la banque et la fidélité des sources nécessitent une vérification séparée.

Les suites prévues sont des essais de compréhension, une revue éditoriale indépendante et pluraliste, la vérification des rattachements aux programmes, puis l’étude des effets de formulation et de la stabilité des réponses. Elles doivent précéder toute prétention à une mesure validée de l’ensemble des opinions politiques françaises.
