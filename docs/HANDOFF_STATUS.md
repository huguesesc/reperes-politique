# Handoff status — opinion questionnaire increment

## Plain-language explanations · 29 November 2026

The default explanation and optional discussion were rewritten in French for each of the 90 scored questions. Question 2 in the short path uses a ten-seat example and explains what agreement with a partial or full proportional system means. Question identities, scored statements, positions, and answer ordering retain their previously published values.

## Current release candidate · 29 November 2026

The application now has separate comparison views for 11 parties and 11 campaign dossiers. The main bank has 155 eligible party positions and 81 eligible candidate positions. Three additional campaign mappings remain unresolved. The 90 original question identities and wording remain in place for existing responses. Programme-only comparisons use an explicit source register. The documentary appendix lists 102 party-review decisions.

The workshop adds 12 separately identified questions with 53 party positions and 31 campaign positions. The collective Green programme is attributed to Marine Tondelier only where the exact document is linked as part of her campaign programme. Each such notice includes the campaign attribution link. There are 47 research notes on sources and limits. Seven workshop questions have both directions documented among parties. [Field protocol](PILOT_FIELDWORK.md)

The item and pair audits under `research/2026-11-29/` can be regenerated with `node_modules/.bin/vite-node scripts/audit-coverage.ts`. They enumerate both actor scopes and the alternative published-plan view. The 30-question party path currently has two eligible pairs out of 55 and zero eligible pairs with a separating item. The 60- and 90-question paths have four and six eligible pairs with a separating item, respectively. The interface now offers targeted follow-up questions for the current selection and shows the consequences of changing one response only when the overall index is eligible. Human interviews and independent source validation remain open.

## Earlier questionnaire increment

**28 November 2026 · application 0.3.0 · corpus 0.3.0-preview**

The owner requested questions about underlying opinions and political reasoning, with enough concrete programme anchors for accurate comparison, and complete 30/60/90 paths. The original visual direction is retained. The broader results-page redesign remains a later task.

## Current implementation

- **90 original-to-this-project items across 30 issue families and five themes.** The short path has 15 principles, ten trade-offs and five applications. The medium path has 27 principles, 18 trade-offs and 15 applications. The full path has 30 of each kind. The 20 previously released statements are preserved verbatim; 70 questions are new.
- **Strict nested paths.** Each adds one angle per issue, with alternating themes. Users can extend or shorten a path without losing answers. Results only use the active path; export retains all responses with active flags.
- **Separate editorial bank and evidence.** `src/data/corpus.ts` combines `question-bank.json` with `corpus.json`. Never derive a tier from an ID suffix. Source mappings are separate from respondent opinions.
- **Family-balanced comparison.** Eligible item agreements are averaged within issues, then issues within themes, then themes. The same answered item intersection is used for all selected actors. Overall results require eight distinct common issues across three themes; up to three chosen themes may count double.
- **Direct and interpretive evidence distinguished.** Interpretive links explain a possible connection but remain unscored. The current documentary corpus contains 58 sources, 157 notices and 105 admissible positions; 14 new interpretive notices remain excluded.
- **Session v2.** Only unchanged known ID–statement pairs migrate from the released v1 shape. Old and rejected records are preserved; explicit reset removes the Repères records across paths.

## Verification and release

**73 automated tests passed**, covering the calculation, path scope, session safety and the real bank. TypeScript and production build passed. The browser traversed all 90 items through successive 30/60/90 journeys and verified reload, shortening/resumption, shared evidence, inactive-answer export, source explanations, keyboard selection, reset and responsive layouts. See [OPINION_VERIFICATION.md](OPINION_VERIFICATION.md) for exact checks and boundaries.

**Published successfully as Site version 2** at [Open Repères](https://reperes-politique-hugues.velvetprimrose8.chatgpt.site). The existing owner-private audience is preserved: one allowed owner, no groups and no editors. The matching source is published to private GitHub `main` and `feat/opinion-questionnaires`.

### v0.3 release provenance

- Site source commit: `501bddef70c7a75aef530acfbb9899b59c6eb6fd`.
- GitHub application commit: [`fb0fcad`](https://github.com/huguesesc/reperes-politique/commit/fb0fcad38ce6be65d1cad95e98c21cdc3ccc6027).
- Verified identical release tree: `6b7de5c09f4c13658e127cfc69be5984277baf36`.
- Site version: `appgprj_6b0b1253c40081918b8d6eef72bb784a~appgver_6dc37f62b9ac81919c62ebed99413384` (version 2).
- Successful deployment: `appgdep_6b0b560f0fb4819182af8ab100c8207a`.
- Site project: `appgprj_6b0b1253c40081918b8d6eef72bb784a`.

The terminal deployment status is `succeeded`; the saved version records the exact source commit above. Browser journeys were performed in the managed preview, not in an authenticated production session. This delivery record is a documentation-only update after the application release; the older v0.2 record below is retained as history. The Site source and GitHub have different commit histories, so the identical tree hash establishes matching application source at release.

## Essential limits and next work

The 30/60/90 paths contain respectively **18/33/38 questions with at least one admissible actor position**. Before skips, only **1/4/7 party pairs** respectively meet the common breadth rule. These gaps are visible and particularly affect the centre/right comparisons central to the product. More questions do not establish more precise or comprehensive matching.

The next useful increment is targeted, attributable evidence for the general principles and trade-offs, especially for centre and right actors, together with pluralistic human review of wording and mappings. Do not copy a narrow policy stance into an adjacent opinion question or reduce the threshold to produce rankings. The results redesign can then explain the respondent's priorities, qualified agreements and missing evidence more clearly. It must not diagnose political identity from unsupported axes.

No independent human review, psychometric validation or physical-device accessibility audit is claimed. The full REA reference study remains pending. The background inventory retains its original research cutoff.

## Current documents

| Document | Purpose |
| --- | --- |
| [QUESTIONNAIRE_EDITORIAL.md](QUESTIONNAIRE_EDITORIAL.md) | The 30/60/90 balance, issue families, original wording and legacy continuity. |
| [OPINION_METHOD.md](OPINION_METHOD.md) | Shared evidence, family weights, breadth gate, sessions and export. |
| [OPINION_EVIDENCE.md](OPINION_EVIDENCE.md) | Exact actor/path coverage, reviewed sources, interpretation rules and gaps. |
| [OPINION_VERIFICATION.md](OPINION_VERIFICATION.md) | Tests and browser observations for this increment. |

The following material records the first website release and earlier handoff. Use the section above for the current implementation contract.

---

# First website release record — v0.2

## Historical stage: original website implementation

The owner authorized building the website after the initial GitHub documentation handoff. This branch now contains an original **React / Vite / TypeScript** implementation, a website corpus, comparison/session logic and the retained background research. The earlier request to exclude the old prototype code applied to the handoff stage; its archive and Git history remain separate.

Repository: [huguesesc/reperes-politique](https://github.com/huguesesc/reperes-politique), private, created on **28 November 2026**, default branch `main`.

| Area | Recorded status at this checkpoint |
| --- | --- |
| Website build | Original application complete and privately published. Current method, corpus and design decisions are recorded in the website documents. |
| Local commands | `npm install`, `npm run dev`, `npm test`, `npm run build`. Dependencies installed, preview exercised and production build passed. |
| New automated verification | 34 scoring/session tests passed; TypeScript and Vite build passed. See [WEB_VERIFICATION](WEB_VERIFICATION.md). |
| New browser/visual verification | Full synthetic 20-question journey, reload recovery, weighting, evidence limits, filters, export, reset and responsive layouts verified. Concrete defects corrected and rechecked. See [WEB_VERIFICATION](WEB_VERIFICATION.md). |
| Private Site | [Live Repères website](https://reperes-politique-hugues.velvetprimrose8.chatgpt.site/). Deployment returned `succeeded` on 28 November 2026. The production URL presents the expected ChatGPT sign-in gate. |
| GitHub delivery of the website | Application commit [`5d5dc22`](https://github.com/huguesesc/reperes-politique/commit/5d5dc224dd1c72de4f7c12406f1e26e9df47cc2f) published to `main` and `feat/original-web-app`. Its tree exactly matches the deployed source tree. This subsequent documentation update records the delivery outcome. |
| Independent human editorial review | Not completed. Current source review is attributed to an assistant. |
| Full REA reference study | Pending; no installation or execution claimed. A bounded documentary review is complete. |

The complete interactive journey was verified in the managed preview. Production publication is confirmed by the terminal deployment result and the live private access gate; the browser did not authenticate through that gate or repeat the questionnaire in production.

### Release provenance

- Site project: `appgprj_6b0b1253c40081918b8d6eef72bb784a`.
- Deployed Site source commit: `d16c4564a631258029bdbca40fbcdf89c3b49cdd`.
- GitHub application commit: `5d5dc224dd1c72de4f7c12406f1e26e9df47cc2f`.
- Verified common Git tree: `222dfd2e5733a71d2483e9c06fdfc7d27114e748`.
- Site version: `appgprj_6b0b1253c40081918b8d6eef72bb784a~appgver_045cb5c84f288191bd5e841dfe7ff963`.
- Successful deployment: `appgdep_6b0b18d762348191b56e1324eb943ee2`.

The Site source repository and the user-facing GitHub repository have different commit histories. The shared tree hash verifies identical source content at release. Later handoff status changes are documentation-only.

## First-release product and method baseline

The first website has **20 questions in five themes and 11 parties**. It uses five substantive answer levels, separate skipping, navigation, local response persistence, export and reset. Respondents choose **two to four actors** and may prioritize themes.

Every actor in a comparison uses the same set of answered questions for which all selected actors have eligible evidence. An overall agreement index requires **at least eight common answered questions across three themes**. The result describes agreement on that set of propositions, not political identity, voting probability or programme quality. With insufficient coverage, the website should still explain the gap and expose the available evidence.

The current corpus, `0.2.0-preview`, is stored in `src/data/corpus.json`. It contains 54 documentary references and 108 position records. The [corpus notes](WEB_CORPUS_NOTES.md) record the targeted 28 November rechecks, the 69 currently eligible positions and the remaining historical or unresolved material. They also record the common coverage limits: many comparisons, particularly among centre and right parties, cannot yet produce an overall index. These counts concern evidence in this questionnaire, not the parties' full policy output.

Current implementation references:

- [Website method](WEB_METHOD.md): scale, eligibility, common intersection, weighting, breadth gate and session handling.
- [Website corpus notes](WEB_CORPUS_NOTES.md): attribution, specific coding decisions, coverage and follow-up research.
- [Website design](WEB_DESIGN.md): original interface direction and interaction contract.
- [Website verification](WEB_VERIFICATION.md): observed checks, corrected defects and testing limits.
- [Bounded reference findings](WEB_REFERENCE_FINDINGS.md): public documentary evidence, original design adaptations and observation limits.

## Research retained and review boundaries

The broader programme inventory was checked through **27 November 2026**. Its register preserves **23 research dossiers, 78 document records and 89 evidence links**, including programmes, thematic chapters, hubs and announcements. These are not 78 complete manifestos. Related party, candidate and parliamentary material may appear in one research dossier; that grouping does not authorize combining authors into one scoring identity.

The new website corpus has targeted review of relevant primary sources. `assistant-reviewed` describes assistant checking, not independent human validation, double coding or scientific validation of the questionnaire. The access date does not replace the publication date, and a re-opened document does not automatically refresh every associated interpretation. Conditional, ambiguous, historical and missing positions remain distinct from eligible evidence.

The bounded reference review read public hosted documentation and licence material. It did not reproduce the reference's implementation or data. The live `/en` page could not be inspected through the research fetch, so no completed interactive journey is claimed. The full [local-agent study](LOCAL_AGENT_REFERENCE_STUDY.md), including any justified REA use, is still pending.

## Next contribution roadmap

1. **Improve centre/right coverage.** Use the source register and current corpus gaps to identify attributable proposals and useful questions. Recover and review inaccessible primary documents, preserve RN budget vintage, distinguish MoDem contributions from adopted positions, and keep Philippe's personal proposals separate from Horizons. Do not force complex proposals into unsupported binary positions.
2. **Arrange independent editorial review.** Review question wording, source-to-position interpretations, authorship and conditional proposals. Record disagreements and resolution rather than labelling the whole corpus human-validated.
3. **Validate the method.** Assess topic balance, the editorial question sample, response comprehension, weighting and the coverage rule. Software invariants and political validity are separate questions. Explain consequential changes before using them in published comparisons.
4. **Test usability.** Check mobile and desktop layout, keyboard/focus behaviour, answer recovery, source inspection, exports and reset. Observe whether people understand mixed opinions, skipping, missing scores and results changing with the selected actors.
5. **Extend the reference study when useful.** Follow its bounded brief, record actual versions and observations, and develop original Repères decisions. This research is not a prerequisite for continuing the already authorized website work.

## Historical handoff and archived prototype

The first GitHub handoff on **28 November** consisted of 14 Markdown files. It intentionally excluded the old application's code, dependencies, compiled output, executable tests, JSON corpus, Git bundle and implementation history. The subsequent website authorization changed the active scope; that original inventory is a historical description.

The previous prototype remains in the separately saved `reperes-handoff-2026-11-27.zip` archive. It is not required to run or continue this repository.

Its corpus was version `0.1.0`, dated **13 November 2026**: 11 parties, 20 questions, 54 sources, 108 position records and 76 positions eligible under its rules. Only five of 55 party pairs met its common-evidence threshold with every question answered; no pair entirely within the centre research-priority set passed. Those historical counts must not be substituted for the new corpus's coverage.

Checks rerun on **27 November** passed 32 Node tests, six JSDOM interaction tests, corpus validation, TypeScript and the production build. Real-browser/visual testing remained outstanding. These are archived observations, **not verification of this website**.

The previous local implementation commit was `221b8afb173620fdcff3933675222360361d9ec0`; the archive research/handoff commit was `722c46ad7a01f406ee44b35fe759948dd7fe5bcb`. They identify the separate legacy archive and are not commits expected in this repository's history.

### Programme evidence review branch, 28 November 2026

The [evidence review](EVIDENCE_REVIEW_2026-11-28.md) and its [machine-readable register](../research/2026-11-28/evidence.json) contain 111 new readings. The application corpus on this branch adds directly supported positions from collective programmes. Supplementary sources remain available for editorial selection. The site publication recorded above predates this research revision.

### Party attribution decisions, 29 November 2026

The [source decisions and coverage](PARTY_SOURCE_REVIEW_2026-11-29.md) supersede the provisional source choices in this draft. The reviewed corpus has 155 direct positions across the eleven parties. Publication of the live site remains at the earlier version.
