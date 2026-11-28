# Repères

**Vos idées, face aux programmes politiques français.**

Repères is an exploratory French political questionnaire. It connects concrete policy questions with documented proposals so respondents can inspect agreements, disagreements and the sources behind them. The project covers domestic policy, Europe and international affairs, with particular attention to explaining differences among parties around the centre.

Private repository: [huguesesc/reperes-politique](https://github.com/huguesesc/reperes-politique).

**Live private website: [Open Repères](https://reperes-politique-hugues.velvetprimrose8.chatgpt.site/).** Published on 28 November 2026. Access is protected by ChatGPT sign-in.

## Current stage

The owner authorized the website build on **28 November 2026**, after the initial documentation handoff. This repository now contains an original **React / Vite / TypeScript** implementation and its research background. The earlier instruction to prepare a handoff without the old prototype code describes the preceding stage; it does not prohibit this new implementation.

The first website baseline has **20 questions, five themes and 11 parties**. Respondents use five substantive answer levels, can skip separately, and compare **two to four actors**. The comparison uses the same answered, eligible questions for every selected actor. An overall index needs at least **eight common answers across three themes**. Local session storage, export and reset are part of the build.

The corpus is exploratory. Primary evidence has received targeted assistant review; **independent human validation has not been completed**. Coverage remains too limited for many comparisons, particularly among the centre and right. Missing, ambiguous and historical evidence does not become a neutral position or a fabricated score. See [the current corpus notes](docs/WEB_CORPUS_NOTES.md) for actual coverage and review boundaries.

Implementation, verification and deployment status are tracked in [HANDOFF_STATUS.md](docs/HANDOFF_STATUS.md). The new website passed 34 scoring/session tests, TypeScript checking, production builds and the recorded browser journeys. These checks validate software behavior within their scope, not the political representativeness of the corpus.

## Run locally

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To run the calculation/session checks and create the production build:

```sh
npm test
npm run build
```

The app reads `src/data/corpus.json`. The comparison and local session logic live in `src/domain/`. The [method document](docs/WEB_METHOD.md) explains the scale, evidence eligibility, topic weights, breadth rule and local persistence. Browser usability checks complement the automated checks; neither establishes political or scientific validity.

## Project guide

Start with [START_HERE.md](START_HERE.md). A [ready-to-paste prompt](NEXT_AGENT_PROMPT.md) is available for the next agent; repository working rules are in [AGENTS.md](AGENTS.md).

| Document | Purpose |
| --- | --- |
| [Current status](docs/HANDOFF_STATUS.md) | Implementation, verification, deployment and remaining work. |
| [Website method](docs/WEB_METHOD.md) | What the current comparison calculates and when a score is withheld. |
| [Website corpus notes](docs/WEB_CORPUS_NOTES.md) | Current questions, attribution, evidence coverage and editorial limits. |
| [Website design](docs/WEB_DESIGN.md) | Original visual direction and user experience decisions. |
| [Website verification](docs/WEB_VERIFICATION.md) | New automated and browser checks, corrections and verification limits. |
| [Bounded reference findings](docs/WEB_REFERENCE_FINDINGS.md) | Documented lessons from 12axes and original adaptations for Repères. |
| [Product background](docs/PRODUCT_BACKGROUND.md) | User goals and historical handoff context. |
| [Programme sources](docs/PROGRAMME_SOURCES.md) / [full register](docs/PROGRAMME_SOURCE_REGISTER.md) | The November research inventory, source dates, authors and locators. |
| [Source review backlog](docs/SOURCE_REVIEW_BACKLOG.md) | Specific research gaps and unresolved interpretations. |
| [Earlier methodology and lessons](docs/METHODOLOGY_AND_LESSONS.md) | Findings from the archived pilot, separate from current verification. |
| [12axes background](docs/INSPIRATION_12AXES.md) / [future full reference study](docs/LOCAL_AGENT_REFERENCE_STUDY.md) | Provenance, reuse boundaries and the deferred REA assignment. |
| [Earlier roadmap](docs/IMPLEMENTATION_ROADMAP.md) / [decision background](docs/DECISIONS_AND_OPEN_QUESTIONS.md) | Planning context; current implementation decisions are recorded in the website documents. |

## Dates and next contributions

The broader programme inventory was checked through **27 November 2026**: **23 research dossiers, 78 document records and 89 evidence links**, including chapters, announcements and indexes rather than 78 complete manifestos. The legacy prototype corpus was dated **13 November**. The new website and targeted source review began on **28 November**; that date does not imply that the entire inventory was rechecked.

Useful next contributions are targeted coverage improvements for the centre and right, independent review of question wording and source interpretations, methodological validation, and desktop/mobile/keyboard usability work. Keep actual authorship distinct across parties, candidates, parliamentary groups and coalitions. Preserve missing evidence and explain consequential changes to questions or scoring. The full REA study remains pending; no REA installation or execution is claimed.
