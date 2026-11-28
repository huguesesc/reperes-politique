# Start here — Repères

Repères has moved from its **28 November 2026 documentation handoff** into an authorized website build. The current implementation uses React, Vite and TypeScript. The historical handoff and programme research remain available to explain its purpose, source choices and limits.

## Start the app

Read [AGENTS.md](AGENTS.md), inspect the current branch and working tree, and preserve other contributors' changes. Use a feature branch or worktree for further work.

```sh
npm install
npm run dev
```

Open Vite's printed local address. The checks are:

```sh
npm test
npm run build
```

Do not inherit a verification result from the archived prototype. Record what you actually run against the current code, including browser checks. The [current status](docs/HANDOFF_STATUS.md) records the successful private deployment and exact release identifiers; [WEB_VERIFICATION](docs/WEB_VERIFICATION.md) distinguishes preview interaction checks from the production sign-in gate.

## Read in this order

1. [Current status](docs/HANDOFF_STATUS.md), [website method](docs/WEB_METHOD.md) and [website corpus notes](docs/WEB_CORPUS_NOTES.md).
2. [Product background](docs/PRODUCT_BACKGROUND.md) for the user's goals, then [website design](docs/WEB_DESIGN.md) for the current interface direction.
3. [Programme-source overview](docs/PROGRAMME_SOURCES.md), the relevant records in the [full register](docs/PROGRAMME_SOURCE_REGISTER.md), and the [source review backlog](docs/SOURCE_REVIEW_BACKLOG.md).
4. [Bounded reference findings](docs/WEB_REFERENCE_FINDINGS.md) and [inspiration background](docs/INSPIRATION_12AXES.md). The [full REA study](docs/LOCAL_AGENT_REFERENCE_STUDY.md) remains a separate, deferred assignment.
5. [Earlier methodological lessons](docs/METHODOLOGY_AND_LESSONS.md), [decision background](docs/DECISIONS_AND_OPEN_QUESTIONS.md) and [original roadmap](docs/IMPLEMENTATION_ROADMAP.md) when their historical rationale is relevant.

Some earlier briefs describe the repository before the website was authorized. Their dated research remains useful; use the current status and website documents for the active implementation baseline.

## Understand the current baseline

- **20 questions, five themes, 11 parties.** These are a bounded editorial sample, not an exhaustive inventory of French politics.
- **Five substantive answers and a separate skip.** A mixed opinion contributes a middle value; uncertainty, skipping and unanswered questions do not.
- **Two to four selected actors, one common evidence set.** Every actor in a comparison is evaluated on the same answered questions with eligible evidence for all selected actors.
- **At least eight common questions across three themes for an overall index.** Keep source explanations and coverage useful when the index is unavailable. Do not loosen the rule merely to produce more scores.
- **Local responses, export and reset.** Preserve version checks and device-local session handling. Use synthetic responses for development and demonstrations.
- **Assistant review is not human validation.** Preserve source author, document vintage, locator and review status. Historical, ambiguous, conditional or missing evidence must stay visibly distinct from usable positions.

Start with `src/data/corpus.json` for the data and `src/domain/` for comparison and session logic. The website method and corpus notes describe the current contract in readable form. Do not silently import old prototype code, scoring results or verification claims.

## Next useful work

Choose one concrete improvement from the current status rather than restarting the project. Prioritize evidence and question coverage for the centre and right: the initial question bank still prevents many of the comparisons central to the project's purpose. Inspect the actual source author before promoting a candidate's, elected official's or parliamentary group's proposal into a party position.

Prepare independent editorial review of wording and interpretations. Keep methodological work separate from software verification: a correct calculation cannot establish whether the items fairly represent a programme or measure a stable construct. Test respondent comprehension of mixed answers, missing scores, changing actor sets and topic priorities, including on mobile and with a keyboard.

The full reference study can inform a later increment. No REA installation or execution has occurred in the bounded documentary review. If that assignment resumes, record the actual tool version and distinguish source documentation from behaviour observed with synthetic answers. Apply the reference's reuse restrictions; develop Repères' own questions, implementation and presentation.

## Dates and handoff

The programme inventory has a **27 November 2026** research cutoff. The legacy corpus is dated **13 November**. The original Markdown handoff and new website work are dated **28 November**. Targeted rechecks are listed in the current corpus notes; a new application version does not refresh every source date.

Give the next agent this repository and [NEXT_AGENT_PROMPT.md](NEXT_AGENT_PROMPT.md). Earlier chat, expired scratch paths and the old build archive are not required to continue.
