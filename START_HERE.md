# Start here — Repères

Repères is an authorized **React / Vite / TypeScript** website. Following the first 20-question release, the owner requested questions about underlying political opinions and reasoning, with enough concrete applications to preserve accurate programme comparisons. The active `0.3.0-preview` direction is a 90-question bank offered as nested 30, 60 and 90 question paths. The results-page redesign is a later increment.

## Start the app

Read [AGENTS.md](AGENTS.md), inspect the active task, branch and working tree, and preserve other contributors’ changes. Use a feature branch or worktree for substantive work.

```sh
npm install
npm run dev
```

Open Vite’s printed local address. The automated and build checks are:

```sh
npm test
npm run build
```

Record the checks actually run against the current code. The first website’s test counts, browser journey and deployment do not verify this increment. [HANDOFF_STATUS.md](docs/HANDOFF_STATUS.md) is the source of truth for the released version, completed checks and publication identifiers. [OPINION_VERIFICATION.md](docs/OPINION_VERIFICATION.md) is the designated detailed verification record for this revision; do not assume its checks are complete before the status records them.

## Read in this order

1. [Current status](docs/HANDOFF_STATUS.md), [questionnaire editorial brief](docs/QUESTIONNAIRE_EDITORIAL.md), [opinion method](docs/OPINION_METHOD.md), [opinion evidence](docs/OPINION_EVIDENCE.md) and the [revision verification record](docs/OPINION_VERIFICATION.md).
2. [Product background](docs/PRODUCT_BACKGROUND.md) for the original goals, then [website design](docs/WEB_DESIGN.md) for the first interface. The latest user request and active revision documents take precedence over historical plans.
3. [Programme-source overview](docs/PROGRAMME_SOURCES.md), relevant records in the [full register](docs/PROGRAMME_SOURCE_REGISTER.md), and the [source review backlog](docs/SOURCE_REVIEW_BACKLOG.md).
4. [Bounded reference findings](docs/WEB_REFERENCE_FINDINGS.md) and [inspiration background](docs/INSPIRATION_12AXES.md). The [full REA study](docs/LOCAL_AGENT_REFERENCE_STUDY.md) remains a separate, deferred assignment.
5. [First website method](docs/WEB_METHOD.md), [first corpus notes](docs/WEB_CORPUS_NOTES.md), [earlier methodological lessons](docs/METHODOLOGY_AND_LESSONS.md), [decision background](docs/DECISIONS_AND_OPEN_QUESTIONS.md) and [original roadmap](docs/IMPLEMENTATION_ROADMAP.md) when their historical rationale is relevant.

Some earlier briefs describe the documentation-only handoff or the first website. Their research and decisions remain useful, but their 20-question structure and verification counts are historical.

## Understand the active contract

- **90 questions, 30 issue families, five themes.** Six families per theme and one item per family at each addition tier. The first 30 questions are a prefix of the 60-question path, which is a prefix of the full 90. The core mixes 15 principles, 10 tradeoffs and 5 applications.
- **Opinions with traceable links.** Wording should expose a political logic or meaningful tradeoff without advertising a party. Preserve enough specificity to support a documented mapping. An interpretive connection may be recorded, but it cannot contribute a numeric party position.
- **Five substantive answers and a separate skip.** A mixed answer has value 0. A skipped question has value `null`; an unanswered question has no answer key. Only substantive answers enter the score.
- **Two to four actors, one common evidence set.** Every actor is evaluated on the same active questions answered by the person and directly documented for all selected actors.
- **Issue-balanced scoring.** Average questions within each family, families within each theme, and then represented themes. Up to three explicit theme priorities receive double weight. Repeating an issue does not multiply its influence.
- **Eight common answered families across three themes.** This is the threshold for an overall index, not eight raw questions. Keep explanations and evidence useful when it is unmet; do not loosen the rule just to show a ranking.
- **Session v2 preserves continuity.** Switching lengths retains all bank answers, then scopes calculation to the selected path. An extension resumes at the first absent answer key; voluntary skips count as visited. Migrate known v1 data only for unchanged ID–statement pairs, preserve rejected data on load and keep reset explicit.
- **Review limits remain visible.** Assistant review does not mean independent human validation. Preserve source author, vintage, locator, mapping rationale and review status. Missing, ambiguous, conditional, historical and interpretive positions stay outside the numerical comparison.

## Work in the right data layer

The application imports **`src/data/corpus.ts`**, which composes two editorial inputs:

| File or directory | Responsibility |
| --- | --- |
| `src/data/question-bank.json` | Question wording, families, kinds and addition tiers. |
| `src/data/corpus.json` | Evidence metadata, actors, sources and position records. |
| `src/data/corpus.ts` | The full corpus consumed by the application and integrity checks. |
| `src/domain/questionnaire.ts` | Profile definitions, active subsets and path transitions. |
| `src/domain/scoring.ts` | Direct-evidence eligibility, shared intersection and family-balanced calculation. |
| `src/domain/session.ts` / `legacy.ts` | Session validation, migration, preservation and transparent export. |

Persistence and export receive the **full** corpus so that inactive answers remain valid. Scoring and active coverage receive the selected subset. A longer path adds questions; it does not erase or reinterpret earlier answers. If wording changes meaning, preserve version boundaries rather than silently reusing an old response.

## Next useful work

Choose one concrete gap from the status and revision documents. Prepare independent editorial review of wording, family assignments and direct mappings, including whether a broad principle really follows from the cited source. Improve attributable evidence around the centre and right without selecting questions to manufacture an attractive score or desired ranking.

Keep methodological work separate from software verification. A correct calculation cannot establish that the items fairly represent a programme or measure a stable construct. Test comprehension of principles and tradeoffs, mixed answers, skipping, changing path length, retained responses and incomplete evidence. Use synthetic responses in development and actual desktop, mobile and keyboard checks for changed interactions.

The user explicitly left a fuller **results-page redesign for later**. Record ideas for it, but avoid turning this questionnaire increment into an unrequested complete redesign. A later task can improve how agreement, coverage, issue detail and uncertainty are explained together.

The reference study can inform a further increment. No REA installation or execution is claimed in the bounded documentary review. If the assignment resumes, record actual versions and distinguish source documentation from observed behaviour. Apply the reuse boundaries and develop Repères’ own questions, implementation and presentation.

## Dates and handoff

The programme inventory has a **27 November 2026** research cutoff. The legacy prototype corpus is dated **13 November**. The original Markdown handoff, first website and opinion-focused revision began on **28 November**. Each source record retains its own dates; a new application version does not refresh the whole inventory.

Give the next agent this repository and [NEXT_AGENT_PROMPT.md](NEXT_AGENT_PROMPT.md). Earlier chat, expired scratch paths and the old build archive are not required to continue.
