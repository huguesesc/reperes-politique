# Repères

**Vos idées, face aux programmes politiques français.**

Repères is an exploratory French political questionnaire. It asks about the principles, tradeoffs and public choices behind political opinions, then connects answers with attributable programme evidence. The aim is to explain agreement and disagreement without making every question an immediately recognisable party proposal. Domestic policy, Europe and international affairs all belong in the picture, with particular attention to differences among parties around the centre.

Private repository: [huguesesc/reperes-politique](https://github.com/huguesesc/reperes-politique).

Private Site: [Open Repères](https://reperes-politique-hugues.velvetprimrose8.chatgpt.site/). Access is protected by ChatGPT sign-in. **See [HANDOFF_STATUS.md](docs/HANDOFF_STATUS.md) for the release actually published, its identifiers and the checks performed.** The Site address alone does not establish that the working branch has been deployed.

## Current direction: opinions first, traceable comparisons

The owner authorized the original **React / Vite / TypeScript** website on **28 November 2026**, then requested broader opinion questions and nested 30, 60 and 90 question versions. The `0.3.0-preview` revision develops that direction. The earlier documentation-only handoff and first 20-question website describe previous stages.

The new bank groups **90 questions into 30 issue families across five themes**. Each family has one question at each addition tier, so the longer versions extend the shorter versions without starting over. The 30-question core contains **15 principles, 10 tradeoffs and 5 applications**. Question type and addition tier are separate: even the shortest version balances underlying logic with sufficiently precise choices that can be connected to sources.

| Path | Questions | Indicative duration |
| --- | ---: | --- |
| L’essentiel | 30 | 10–15 min |
| Approfondir | 60 | 20–25 min |
| Explorer en détail | 90 | 30–40 min |

These durations are editorial estimates, pending user testing. Respondents choose among five substantive answers or skip separately. Changing length preserves all answers; only the selected path enters its comparison.

Two to four selected actors are compared on the **same answered questions with eligible evidence for every actor**. Agreement is averaged within issue families, then within themes, then across themes. This prevents repeated angles on one issue from multiplying its weight. An overall index requires **eight distinct common answered families across at least three themes**. Up to three respondent-selected theme priorities receive double weight.

Programme evidence can support a direct position on a question or suggest an interpretive connection. **Interpretive connections are excluded from numerical scoring.** Missing, ambiguous, conditional and historical evidence does not become a neutral position. A concrete policy proposal cannot automatically establish every broader principle that might motivate it.

The corpus remains exploratory. Assistant source review is **not independent human validation**, and the question bank has not been psychometrically validated. Coverage can still prevent comparisons, including among parties around the centre. The user identified the results page as a later improvement: this revision prioritizes question design, path length, evidence and answer continuity while preserving a future results redesign.

## Run locally

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Run the automated checks and production build with:

```sh
npm test
npm run build
```

The app consumes the composed corpus exported by **`src/data/corpus.ts`**:

- `src/data/question-bank.json` owns the original question wording, families, types and addition tiers.
- `src/data/corpus.json` owns the documentary evidence, actors, sources and position records.
- `src/domain/` owns questionnaire selection, comparison, session validation and export.

Session schema 2 stores the selected length and every retained answer. The known v1 session can migrate only where the old question ID and statement are unchanged. Loading invalid or incompatible data does not erase it; reset is explicit. Persistence validates the full bank, while scoring uses the active subset. The [opinion method](docs/OPINION_METHOD.md) documents this distinction and the exact calculation.

## Project guide

Start with [START_HERE.md](START_HERE.md). A [ready-to-paste prompt](NEXT_AGENT_PROMPT.md) is available for the next agent; working rules are in [AGENTS.md](AGENTS.md).

| Document | Purpose |
| --- | --- |
| [Current status](docs/HANDOFF_STATUS.md) | Authoritative release, testing, deployment and remaining-work record. |
| [Questionnaire editorial brief](docs/QUESTIONNAIRE_EDITORIAL.md) | The 30 families, wording choices, core balance and paths. |
| [Opinion method](docs/OPINION_METHOD.md) | Direct evidence, family weighting, shared intersection, breadth gate and session v2. |
| [Opinion evidence](docs/OPINION_EVIDENCE.md) | Source-to-question mappings, interpretive limits and coverage gaps. |
| [Opinion verification](docs/OPINION_VERIFICATION.md) | Designated verification record for this revision; consult current status for completed checks. |
| [First website method](docs/WEB_METHOD.md) / [corpus notes](docs/WEB_CORPUS_NOTES.md) | Historical `0.2.0-preview` baseline and its documentary decisions. |
| [First website design](docs/WEB_DESIGN.md) / [verification](docs/WEB_VERIFICATION.md) | The first interface and the checks recorded for that release. |
| [Bounded reference findings](docs/WEB_REFERENCE_FINDINGS.md) | Lessons from 12axes and original adaptations for Repères. |
| [Product background](docs/PRODUCT_BACKGROUND.md) | User goals and historical handoff context. |
| [Programme sources](docs/PROGRAMME_SOURCES.md) / [full register](docs/PROGRAMME_SOURCE_REGISTER.md) | November research inventory, source dates, authors and locators. |
| [Source review backlog](docs/SOURCE_REVIEW_BACKLOG.md) | Research gaps and unresolved interpretations. |
| [Earlier methodology and lessons](docs/METHODOLOGY_AND_LESSONS.md) | Archived pilot findings, separate from current verification. |
| [12axes background](docs/INSPIRATION_12AXES.md) / [future reference study](docs/LOCAL_AGENT_REFERENCE_STUDY.md) | Provenance, reuse boundaries and the deferred REA assignment. |
| [Earlier roadmap](docs/IMPLEMENTATION_ROADMAP.md) / [decision background](docs/DECISIONS_AND_OPEN_QUESTIONS.md) | Historical planning context. |

No test count or browser result from the first website should be used as evidence for this revision. [HANDOFF_STATUS.md](docs/HANDOFF_STATUS.md) records the final verification and delivery facts; the opinion verification document is the designated detailed record for this increment.

## Dates and next contributions

The broader programme inventory was checked through **27 November 2026**: **23 research dossiers, 78 document records and 89 evidence links**, including chapters, announcements and indexes rather than 78 complete manifestos. The legacy prototype corpus was dated **13 November**. The first website and this opinion-focused revision began on **28 November**. Targeted rechecks do not refresh every source in the inventory.

Useful next contributions are independent wording and evidence review, source coverage that fairly supports the broader opinion questions, comprehension and usability studies, and the later results-page redesign. Preserve actual authorship across parties, candidates, parliamentary groups and coalitions. Explain changes that affect score interpretation or old-answer compatibility. The full REA study remains pending; no installation or execution is claimed.
