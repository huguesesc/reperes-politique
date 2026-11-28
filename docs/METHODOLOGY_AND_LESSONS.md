# Repères — methodology and lessons from the earlier pilot

Prepared **28 November 2026**. Historical counts and coding examples below refer to the **13 November 2026 corpus, version 0.1.0**, unless another date is stated. This is a methodological handoff, not executable application code or a new scoring dataset.

## 1. What the comparison is intended to measure

Repères compares a person's answers to defined policy propositions with documented positions on those same propositions. A proximity result is conditional on the questions, actors, sources and weighting rule used. It is not a complete political identity, a probability of voting for a party or an assessment of programme quality.

The pilot's twenty questions were a convenience sample used to test source collection and comparison. Its five themes were organisational categories, not validated psychological or ideological dimensions. Equal numbers of questions in each theme did not demonstrate representativeness.

A future agent can change the questionnaire, answer scale, theme structure and comparison method. It should explain the new choice and its consequences, retain stable version information, and avoid choosing a rule simply because it produces a desirable ranking.

## 2. Preserve the distinction between evidence and inference

The basic evidence unit is a specific document passage connected to a precisely worded proposition. Store or document the actor, source title and URL, publisher, source status, relevant dates, page or section locator, concise original paraphrase, proposed interpretation and material conditions.

| Question | Recommended treatment |
| --- | --- |
| Who made the proposal? | Distinguish party, candidate, parliamentary group, coalition and individual contributor. |
| Is it available publicly? | Record that fact separately from whether it was formally adopted or remains current. |
| Does it answer this item? | Read the actual proposal and its conditions; do not infer an answer from a broad political label. |
| Is a candidate proposal also a party position? | Retain the candidate identity and cite explicit party ownership or endorsement before transferring the position. A generic link can establish provenance without endorsing every linked measure. |
| Does a missing source imply moderation or opposition? | No. Record missing evidence or an unresolved interpretation. |
| Is every official position subject to a membership vote? | No. A clearly attributable published party position can be evidence without such a vote; describe the authority actually established. |
| Are party diagnoses independently verified facts? | No. Programme material establishes what the actor proposes or claims. Separate factual context and feasibility assessment if those are added later. |

Use publications and update dates at their real precision. A printed date, an adoption vote, a campaign event, a first online publication, an update and a retrieval are distinct events. A date embedded in a URL is insufficient evidence of publication. A live page remaining at the same address does not prove that its text is unchanged.

These source distinctions are developed in the programme-source background and register. That research was checked on **27 November**, not freshly reverified by this methodology document on 28 November.

## 3. Position states and review status

The pilot used the following interpretation states. They are a useful starting vocabulary, not a requirement to reproduce a particular data schema.

| Interpretation | Meaning | Pilot treatment |
| --- | --- | --- |
| Support | The document explicitly supports the proposition as defined. | Included if authorship, source status and other eligibility conditions were satisfied. |
| Oppose | The document rejects the proposition, or gives a directly incompatible rule under the item's coding guide. | Included under the same conditions. |
| Conditional | A material limitation changes whether the actor supports the question as worded. | Visible in the evidence table; excluded from numerical comparison. |
| Unclear or conflicting | Examined evidence is too ambiguous, attribution is unresolved, or relevant documents conflict. | Visible with an explanation; excluded from numerical comparison. |
| Not documented | No usable position has yet been established for this item. | A gap, not a neutral answer. |

Not every condition prevents comparison. A proposal for full proportional representation supports an item asking for at least some proportional representation. A retirement age of 60 for a restricted group does not establish support for a general legal age of 60. The scope must be handled symmetrically for every actor.

Assistant source checking and independent human review are different states. The pilot allowed assistant-checked interpretations in explicitly exploratory results. It did not claim independent human validation. A second assistant pass or passing software test does not change that status.

Do not turn this distinction into a requirement to stop all development until every line has two human reviews. Complete clearly supported cases, expose limitations, and prioritise human attention on ambiguous items, contradictions, actor transfers and decisions that materially affect results. Before presenting a release as independently reviewed, document who reviewed what, when, against which source version, and how disagreements were resolved. No information about reviewers' own political preferences is required.

## 4. The pilot's calculation, and the choices it leaves open

### Recorded calculation

The respondent could favour a proposition, oppose it, give a mixed answer, or skip it. Eligible actor positions were support or oppose. On an eligible item, an exact endpoint agreement contributed **100**, an endpoint disagreement **0**, and a mixed response **50** against either actor position. Skipped and unanswered items contributed nothing.

The calculation used the **same eligible, answered items for every actor in the selected comparison**. It averaged agreement within each represented theme, then averaged themes. Themes had equal default weight; respondents could double the weight of up to three priorities. The previous selector allowed two to four parties.

An overall score required at least **eight common questions in three themes**. This was a prototype guard against very sparse results, not a validated scientific threshold. Limited theme details and the evidence matrix could remain useful when no overall score was produced.

### Consequences the next design must explain

- “Mixed” was a scoring midpoint, while “skip” was absence of a substantive answer. Users may interpret these labels differently; test that distinction.
- The score was a weighted descriptive index, not literally the percentage of all a party's proposals that a person agrees with.
- Adding or removing an actor could change the common question set and therefore change other actors' scores.
- Results based on different sets of questions were not directly interchangeable.
- Theme averaging reduced the dominance of themes containing more common questions. It did not establish that the theme definitions or weights were correct.
- Selecting questions and defining eligible interpretations could influence results as much as changing the arithmetic.

### Decisions to examine, not silently inherit

| Decision | Useful investigation |
| --- | --- |
| Answer scale | Does an agree/disagree scale with more levels help, or create false precision? How should uncertainty and conditions be expressed? |
| Numerical midpoint | Would a respondent who is uncertain expect the same contribution as someone endorsing a compromise? |
| Common comparison set | How can the interface make the shared evidence base visible? If another method is proposed, how does it avoid rewarding missing evidence? |
| Coverage requirement | What substantive breadth should justify an aggregate result? Establish a reason before looking for a preferred ranking. |
| Theme weights | Are equal defaults understandable? How should user priorities be explained and constrained? |
| Axes or dimensions | What concepts would an axis represent, how would items map to it, and which interpretation checks would be needed? |
| Overall ordering | Would a set of explained agreements and disagreements be more useful than a ranked list for some comparisons? |

These investigations can use fictitious answer profiles and small examples. They do not require collecting real political preferences to begin.

## 5. What coverage actually showed

The historical corpus contained **54 sources, 108 documented actor–question positions and 76 eligible positions**, covering 20 questions and 11 parties. Eligibility here describes compatibility with that pilot's rules, not the quality of a party's programme or its ideological consistency.

| Party | Documented positions | Eligible positions | Documented but excluded | Not documented |
| --- | ---: | ---: | ---: | ---: |
| Renaissance | 5 | 4 | 1 | 15 |
| MoDem | 9 | 2 | 7 | 11 |
| Horizons | 5 | 1 | 4 | 15 |
| UDI | 4 | 2 | 2 | 16 |
| Place publique | 12 | 8 | 4 | 8 |
| PS | 14 | 12 | 2 | 6 |
| LR | 6 | 3 | 3 | 14 |
| Les Écologistes | 16 | 13 | 3 | 4 |
| PCF | 8 | 8 | 0 | 12 |
| LFI | 17 | 14 | 3 | 3 |
| RN | 12 | 9 | 3 | 8 |

Assuming every question was answered, **five of 55 possible pairs** met the common-evidence rule:

| Pair | Common eligible questions | Themes |
| --- | ---: | ---: |
| PS / Les Écologistes | 11 | 5 |
| PS / LFI | 9 | 5 |
| Les Écologistes / LFI | 9 | 5 |
| Les Écologistes / RN | 8 | 4 |
| PCF / LFI | 8 | 5 |

No pair entirely within the centre research-priority set passed. Skips and larger selections could reduce intersections further. These counts diagnose the pilot's evidence and question coverage; they do not demonstrate that parties outside the listed pairs lack policy positions.

For every gap in the next iteration, distinguish **missing source**, **unresolved authorship**, **ambiguous proposal**, **poorly adapted question**, and **policy domain absent from the bank**. Each calls for a different next action. Target research where it will resolve a specific gap, and avoid repeating broad searches without a reason.

## 6. Historical twenty-question bank

The French statements below are preserved from the earlier pilot for analysis. They are **not a validated final questionnaire**, a description of current law, or current party-position claims. The new agent should review wording, legal context, sources and coverage before reusing them. The coding boundary records a useful distinction, not a fresh score.

| ID | Theme | Historical question | Coding boundary / design issue |
| --- | --- | --- | --- |
| E01 | Economy | Faut-il rétablir un impôt sur la fortune incluant le patrimoine financier ? | Includes financial wealth; not necessarily identical restoration of the former ISF. Thresholds and rates need separate treatment. General tax-cut rhetoric is not explicit opposition. |
| E02 | Economy | Faut-il augmenter le SMIC au-delà de son indexation automatique ? | Discretionary increase differs from automatic indexation and from increasing take-home pay by reducing contributions. |
| E03 | Economy | Faut-il fixer l'âge légal de départ à la retraite à 60 ans ? | General legal age differs from contribution duration, full-rate age, pension amount and restricted early-retirement routes. |
| E04 | Economy | Faut-il conditionner les aides publiques aux entreprises à des objectifs environnementaux ? | A binding environmental condition differs from green funding or general encouragement. Define which aid and measurable conditions if needed. |
| I01 | Institutions | Faut-il introduire au moins une part de proportionnelle aux élections législatives ? | Partial and full proportional representation both fit; electoral thresholds, bonuses and constituencies are separate choices. |
| I02 | Institutions | Faut-il remplacer les institutions de la Ve République par une VIe République ? | The institutional label may hide different substantive reforms. Consider replacing it with concrete rules on executive/parliamentary power. |
| I03 | Institutions | Faut-il créer un référendum d'initiative citoyenne au niveau national ? | Citizen initiation differs from an executive or parliamentary referendum. Thresholds and permitted subjects matter. |
| I04 | Institutions | Faut-il transférer davantage de compétences aux collectivités territoriales ? | Decentralisation differs from reorganising central-state services locally. “More” needs a reference; specify competence, level and financing where possible. |
| C01 | Ecology | Faut-il construire de nouveaux réacteurs nucléaires en France ? | New construction differs from extending existing reactors. This question alone does not measure climate ambition or rejection of renewables. |
| C02 | Ecology | Faut-il interdire le glyphosate ? | Specific ban differs from a general pesticide-reduction goal. Preserve timing, exemptions and transition conditions. |
| C03 | Ecology | Faut-il mettre fin aux ventes de voitures neuves à essence et diesel à partir de 2035 ? | New sales differ from use or resale of existing cars. Check current legal context and treatment of synthetic fuels. |
| C04 | Ecology | Faut-il instaurer une planification écologique nationale ? | A broad label risks inconsistent interpretations. Define the intended cross-sector coordination, instruments and authority. |
| S01 | Society | Faut-il régulariser les travailleurs sans titre de séjour dans les métiers en tension ? | Regularisation of existing workers differs from future labour immigration. Administrative simplification may not create a new substantive entitlement. |
| S02 | Society | Faut-il réserver certaines prestations sociales aux seuls citoyens français ? | Nationality differs from residence or prior contributions. Specify benefits if their scope changes the response. |
| S03 | Society | Faut-il autoriser une aide active à mourir sous conditions ? | Distinguish active assistance from stopping treatment and palliative care. A party's free vote is not a single collective position. Review the stated conditions. |
| S04 | Society | Faut-il rétablir un service militaire obligatoire ? | Military compulsion differs from civic service, voluntary service and national service offering a civilian option. |
| F01 | International | Faut-il financer des investissements européens par un emprunt commun de l'Union européenne ? | Joint borrowing differs from raising the EU budget or supporting a stronger Europe. Purposes, amounts and repayment remain distinct. |
| F02 | International | Faut-il sortir la France du commandement militaire intégré de l'OTAN ? | Integrated command differs from alliance membership. European defence autonomy alone does not establish withdrawal. |
| F03 | International | Faut-il augmenter l'aide publique au développement ? | Specify a meaningful baseline or target. General support for cooperation does not establish a budget increase. |
| F04 | International | Faut-il s'opposer à l'accord de libre-échange entre l'Union européenne et le Mercosur ? | Specify the relevant agreement/version and date. Opposition to a particular version may differ from conditional acceptance after amendments. |

This bank underrepresents several concrete choices that may distinguish the centre: housing instruments, healthcare access, school organisation, tax bases, employment incentives, public-service management, local finances and European competences. That is a hypothesis for the next coverage study, not a finding that any named actor has a particular answer.

## 7. Coding lessons to retain

The following are **historical editorial decisions**, not newly verified party positions. They show how wording and source status affected the pilot.

| Historical case | Lesson |
| --- | --- |
| PS / wealth tax | An item about financial wealth is broader than exact reinstatement of a former tax. Preserve threshold and design differences rather than change the question implicitly. |
| PS / retirement age | Repealing one reform does not establish support for every alternative. Distinguish a general age of 62 from a question asking for 60. |
| Place publique / regularisation | Easier administrative procedures need not establish a new entitlement. The unresolved substantive scope matters more than whether a slogan appears verbatim. |
| MoDem / congress contributions | A published contribution can contain a clear proposal while its collective adoption remains unresolved. Preserve both facts. |
| RN / parliamentary budget | The pilot retained a group-authored document and separate party-promotion evidence. This relationship must be rechecked for another budget edition. |
| LFI / candidate-hosted programme | A party's explicit claim of programme ownership can establish attribution even when substantive pages are hosted on a candidate site. |
| Philippe / Horizons | Leadership and links alone do not establish that every candidate proposal is an adopted party position. Keep the candidate record usable under its actual author. |
| Renaissance / local powers | A limited experiment may support a broad “at least some additional powers” question. Display the limited scope; do not apply a stricter rule to one actor than another. |
| LFI / service | A conditional form of conscription or a programme containing military training cannot automatically be equated with compulsory military service. |

The 27 November research also identified a discrepancy between the saved Philippe defence summary and the current page. The former described voluntary service; the latter described compulsory national service with civilian or military options. Without an earlier snapshot, that discrepancy does not establish the date or existence of a policy reversal. It calls for a source/version audit and a careful application of S04. The source-register backlog carries the relevant document link.

## 8. A practical next cycle

1. **Establish a small working scope.** Choose the actors and policy domains for the next increment. Record whether each comparison is between parties, candidates or clearly labelled mixed actors.
2. **Draft and code clear cases first.** Use precise questions and directly attributable proposals. Record conditional and unresolved cases without converting them into middling scores.
3. **Inspect the gaps.** Check topic breadth and shared evidence. Research the missing cases that most constrain the intended comparison; revise questions that fit the source material poorly.
4. **Review understanding and important ambiguities.** Ask a small number of readers to explain questions and results in their own words. Prioritise retirement, institutional labels, immigration conditions, service obligations and ambiguous answer labels.
5. **Deliver an inspectable increment.** A source table, questionnaire draft or working comparison slice should remain useful even while some other actors or items are pending.
6. **Evaluate sensitivity.** With fictitious answers, vary the chosen actors, priorities and plausible interpretation decisions. Explain material changes; do not seek a predetermined winner.

A 40–60-item working bank can help discover better combinations of coverage, breadth and clarity. This is a suggested exploration range, not a release prerequisite or a requirement for the final questionnaire length. Meaningful revisions should produce a recorded decision and an updated version rather than an indefinite reopening of every settled question.

## 9. Verification and claims

The archived prototype's technical checks passed on 27 November: 32 unit tests, six DOM interaction tests, structural validation, type checking and production build. Real-browser execution and visual review were still outstanding. Technical success did not establish representative question selection, correct political interpretation, independent human review or predictive accuracy.

For a future implementation, check the functions that matter: identical evidence bases within a comparison, distinction between skipped and mixed answers, invalid-data handling, conditional exclusions, attribution, meaningful date/version handling and response reset/export. Browser checks should include keyboard interaction, focus, mobile layout, evidence dialogs and actual downloads. Define tests against these behaviours instead of merely reproducing implementation steps.

Keep actual achievements distinct in release notes: source collection, assistant coding, human review, software tests, browser observations and user comprehension are separate forms of evidence.

## 10. Legacy record provenance

The following are **references to the archived project**, not broken links into this new repository. The relevant substance has been carried into this document so the future agent can proceed without the old application files.

| Legacy record | Contribution to this handoff |
| --- | --- |
| `docs/EDITORIAL.md` | Question wording, actor attribution, eligibility, date handling and review distinctions. |
| `docs/CODING-DECISIONS.md` | Historical examples and symmetric application of coding rules. |
| `docs/COVERAGE.md` | Counts, eligible intersections and the centre-coverage limitation. |
| `docs/ROADMAP.md` | Proposed question-bank expansion, review and sensitivity work. |
| `src/data/questions.json` and `topics.json` | The historical twenty statements and five organisational themes. |
| `docs/handoff/2026-11-27/VERIFICATION.md` | Technical checks recorded on 27 November and outstanding browser work. |
| `docs/handoff/2026-11-27/PROGRAMME_RESEARCH.md` | Separation of the later research from the earlier scoring corpus, including the Philippe discrepancy. |

The implementation baseline was identified by commit `221b8afb173620fdcff3933675222360361d9ec0`; the later documentation archive by `722c46ad7a01f406ee44b35fe759948dd7fe5bcb`. These identifiers document origin. They do not imply that old commits or executable files are included in the new handoff repository.
