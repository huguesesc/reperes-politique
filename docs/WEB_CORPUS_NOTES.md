# Notes du corpus web exploratoire

> **First website release (v0.2), retained as history.** The current v0.3 corpus is recorded in [OPINION_EVIDENCE.md](OPINION_EVIDENCE.md); see [HANDOFF_STATUS.md](HANDOFF_STATUS.md) for the release in use.


Version : `0.2.0-preview`  
Dernière vérification ciblée : **28 novembre 2026**  
Fichier consommé par le site : `src/data/corpus.json`

## Périmètre et provenance

Cette version contient **20 questions originales**, réparties en cinq thèmes, **11 partis**, **54 références documentaires** et **108 notices de position**. Elle reprend notre propre banque expérimentale du 13 novembre 2026, puis relit les passages des sources primaires utiles au site. Aucun questionnaire, code ou barème de 12axes n’a été copié.

Le lot n’est ni un inventaire exhaustif des propositions françaises ni un comparateur définitif des programmes présidentiels de 2027. Les dates et les catégories documentaires restent visibles : programme, projet collectif, manifeste, convention thématique, communiqué, parole d’un responsable ou source secondaire. Les 11 partis correspondent au périmètre du pilote ; leur inclusion ne constitue pas une liste exhaustive des acteurs politiques.

**35 références ont été rouvertes avec succès le 28 novembre. 69 notices disposent d’une position explicite relue et utilisable dans le calcul.** Trois notices supplémentaires ont été relues mais restent ambiguës ou conditionnelles. Les 36 autres conservent le statut `historical`, dont sept anciennes positions aux extrémités. Un document accessible aujourd’hui ne signifie pas que toutes ses anciennes interprétations ont été relues.

`checkedAt` indique la date de consultation, jamais la date de publication. `documentDate` conserve la précision connue : par exemple `2026-07` pour le programme écologiste, et `null` quand la date exacte du document n’est pas établie. Le site ne doit pas convertir une date inconnue en date de mise à jour du corpus.

## Décisions de codage

- `value: 1` indique un soutien explicite à la proposition ; `value: -1`, une opposition explicite.
- `status: supported` qualifie **la solidité du rattachement à la source**, et peut donc accompagner `-1`. Il ne signifie pas automatiquement un soutien politique.
- `conditional` et `unclear` ont une valeur `null`. Aucun zéro artificiel ne remplace une absence ou une ambiguïté.
- Un couple parti-question absent signifie « non documenté dans ce lot », jamais « neutre ».
- Seuls les couples uniques `assistant-reviewed` + `supported` + extrémité `-1` ou `1`, avec références et repère textuel, sont admissibles. Les autres notices restent consultables mais ne modifient aucun résultat.
- `assistant-reviewed` décrit une relecture par un assistant. **Il n’y a eu ni validation humaine indépendante ni double codage inter-évaluateurs.**

Les seuils, montants et conditions utiles figurent dans les notices. Une proposition plus large peut répondre à une question plus étroite : régulariser les travailleurs sans papiers inclut les métiers en tension. En revanche, faciliter une démarche administrative ne prouve pas l’élargissement d’un droit ; subventionner une technologie verte ne suffit pas à établir une condition écologique générale sur les aides.

### Question F03 : objectif explicite, base de comparaison stable

L’ancienne question demandait d’« augmenter l’aide publique au développement » sans préciser l’année de référence. Elle traitait de façon différente des textes visant le même objectif. La nouvelle proposition est : **« Faut-il consacrer 0,7 % du revenu national brut à l’aide publique au développement ? »**

Les engagements explicites de LFI, PS, Place publique et des Écologistes répondent désormais à ce seuil. Le texte écologiste utilise le terme « PNB », signalé dans sa notice. La baisse de crédits figurant dans l’ancien contre-budget RN ne permet pas de déduire une position sur ce seuil : cette notice est donc `unclear`, `value: null`, et reste historique. Il s’agit d’une modification du contenu de la question, documentée ici, pas d’un ajustement des seuils de publication des scores.

### Attribution des propositions

L’[annonce officielle LFI du 2 novembre](https://lafranceinsoumise.fr/2026/11/02/avenir-en-commun-nouvelle-france/) revendique L’Avenir en commun comme programme de gouvernement du mouvement ; la [page du plan santé](https://melenchon2027.fr/programme/plans-thematiques/sante/) précise son élaboration par les groupes thématiques et parlementaires LFI. Cela permet une attribution collective malgré l’hébergement sur le site du candidat.

Le [projet PS](https://parti-socialiste.fr/actualites/le-projet-socialiste-adopte/) est annoncé adopté le 2 juillet 2026 après le vote de la veille. Les cinq chapitres sont des pages non datées individuellement. Le [projet Place publique](https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf) demeure explicitement un premier acte, pas un programme présidentiel définitif.

Les propositions personnelles de Philippe ne sont pas transférées à Horizons. Les contributions MoDem ne sont pas assimilées à un programme adopté. Les déclarations de Bayrou au congrès et du porte-parole Millienne restent précisément attribuées à ces prises de parole dans leurs références, avec leurs dates ; leur portée est moins large que celle d’un programme adopté. Un texte signé par un élu UDI, une opinion personnelle sur la fin de vie ou un article secondaire ne suffisent pas à créer une position collective supplémentaire.

## Couverture effectivement calculable

Les nombres ci-dessous décrivent le corpus, pas les convictions, la cohérence ou l’activité des partis. Tous les thèmes ne sont pas également documentés.

| Parti | Questions admissibles | Thèmes couverts |
|---|---:|---:|
| Renaissance | 4 / 20 | 3 / 5 |
| Mouvement démocrate | 2 / 20 | 2 / 5 |
| Horizons | 1 / 20 | 1 / 5 |
| Union des démocrates et indépendants | 2 / 20 | 1 / 5 |
| Place publique | 8 / 20 | 4 / 5 |
| Parti socialiste | 12 / 20 | 5 / 5 |
| Les Républicains | 2 / 20 | 2 / 5 |
| Les Écologistes | 13 / 20 | 5 / 5 |
| Parti communiste français | 8 / 20 | 5 / 5 |
| La France insoumise | 15 / 20 | 5 / 5 |
| Rassemblement national | 2 / 20 | 2 / 5 |

Le seuil de huit questions communes sur trois thèmes ne produit actuellement que les comparaisons suivantes, avant toute question passée ou non répondue par l’utilisateur :

| Première formation | Deuxième formation | Questions communes | Thèmes |
|---|---|---:|---:|
| PS | Les Écologistes | 11 | 5 |
| PS | LFI | 10 | 5 |
| Les Écologistes | LFI | 10 | 5 |
| PCF | LFI | 8 | 5 |

La comparaison doit recalculer ces ensembles après les réponses de la personne et employer **le même ensemble de questions pour les deux partis**. Des pourcentages calculés chacun sur un sous-ensemble différent ne forment pas un classement comparable. Les cinq formations disposant d’au moins huit positions ne partagent pas toutes huit questions entre elles. Le site doit conserver ce cas et l’expliquer.

## Limites et corrections documentaires

1. **RN :** les programmes de 2024 n’ont pas pu être récupérés à nouveau dans cette passe (erreur de récupération ou limite de taille du PDF). Leurs six anciennes positions directement codées restent historiques. Les pétitions officielles sur la proportionnelle et le Mercosur ont été relues et sont utilisables. Le contre-budget **2026**, daté d’octobre 2025, est distinct du contre-budget **2027** repéré par la recherche précédente. Une page d’accueil changeante ne prouve pas l’adhésion actuelle à l’ancien millésime.
2. **LR :** le PDF officiel sur l’électricité dépasse la limite de récupération de cette passe. Sa notice nucléaire reste historique. La décision du bureau politique sur la proportionnelle et le texte officiel sur les véhicules en 2035 ont été relus. Aucun refus de retraite à 60 ans n’est déduit automatiquement d’une opinion personnelle.
3. **Horizons :** le manifeste officiel a pu être relu cette fois. Il défend le cadre de la Ve République. Le texte sur la décentralisation ne précise pas suffisamment de transfert de compétences. L’ancien résumé présentant le service proposé par Philippe comme volontaire a été corrigé : le dossier du 27 novembre signalait un service national obligatoire avec option civile, distinct d’un service militaire obligatoire ; aucune position de parti n’en est tirée.
4. **Les Écologistes :** le programme de juillet 2026 a été relu aux passages utiles. Les livrets de novembre, inventoriés dans les documents de recherche, ne sont pas encore intégrés dans cette table. Les retraites à 60 ans et la régularisation restent conditionnelles dans ce lot.
5. **PCF :** les notices distinguent la résolution de mai, le texte du congrès de juillet et le communiqué agricole. La hausse immédiate du SMIC est de 5 %, avec une trajectoire vers 2 200 € brut ; le montant cible ne doit pas être présenté comme la hausse immédiate.
6. **Couverture :** les vingt questions sont un premier échantillon éditorial. Elles ne constituent pas une échelle psychométrique validée. Plusieurs questions n’ont aucun ou très peu de partis actuellement scorables ; elles peuvent nourrir le profil de réponses mais pas des positions inventées.

## Références effectivement rouvertes

Les URL complètes, éditeurs, dates et repères sont conservés dans le JSON. Les identifiants suivants ont une consultation confirmée au 28 novembre ; cela n’étend pas automatiquement la validité de tous les codages associés :

- `eelv-project-2026`
- `horizons-manifeste`
- `lfi-2026-endorsement`
- `lfi-2027-ecology1`
- `lfi-2027-ecology2`
- `lfi-2027-ecology3`
- `lfi-2027-economy2`
- `lfi-2027-health-attribution`
- `lfi-2027-health-plan`
- `lfi-2027-institutions1`
- `lfi-2027-social1`
- `lfi-2027-social2`
- `lfi-2027-world1`
- `lfi-2027-world2`
- `lfi-2027-world3`
- `lr-energie-2025`
- `lr-proportionnelle-2025`
- `modem-bayrou-congres-2024`
- `modem-millienne-immigration-2023`
- `pcf-agriculture-2026`
- `pcf-congress-2026`
- `pcf-council-2026-05`
- `pp-acte1`
- `ps-2026-adoption`
- `ps-mercosur-2025`
- `ps-project-libres`
- `ps-project-monde`
- `ps-project-nature`
- `ps-project-securites`
- `ps-project-societe`
- `re-convention-economie-2025`
- `rn-mercosur`
- `rn-proportionnelle`
- `udi-federalisme-2025`
- `udi-proportionnelle-2025`

## Suite recommandée

Reprendre en priorité le registre et le backlog existants : acquisition accessible des PDF RN et LR, lecture du contre-budget RN 2027 avec son auteur parlementaire, clarification des textes MoDem adoptés ou contributifs, compléments des partis du centre, puis relecture contradictoire des formulations et des positions. Une nouvelle question peut être préférable à forcer une proposition complexe dans un oui/non. Toute modification doit versionner le corpus et préciser les positions devenues incompatibles avec l’ancienne formulation.

Le corpus ne contient ni texte intégral de programme ni copie d’un questionnaire tiers. Les résumés sont courts ; les liens renvoient vers les sources originales. Les données de réponses doivent rester locales selon l’implémentation du site, sans collecte politique implicite.
