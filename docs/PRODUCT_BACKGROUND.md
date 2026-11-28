# Repères — product background

> **Update, 28 November 2026:** Hugues subsequently authorized building the website. The original React/Vite/TypeScript implementation is documented in [README](../README.md), [WEB_METHOD](WEB_METHOD.md) and [WEB_CORPUS_NOTES](WEB_CORPUS_NOTES.md). References below to a documentation-only delivery describe the preceding handoff, not the current implementation scope.

Prepared **28 November 2026**. This document explains the project for a future local agent. It belongs to a documentation handoff; the earlier application's code and Git history are outside this repository.

## 1. The user's goal

Hugues wants a French political questionnaire that helps people understand how their expressed policy preferences relate to published political programmes. The original reference is [12axes](https://12axes.vercel.app/en). The proposed French adaptation should cover both domestic affairs and France's European and international environment.

The distinguishing idea is to connect each comparison to actual programme material. A respondent should be able to move from an answer, to an agreement or disagreement, to the proposal and source that explain it. The user particularly wants to make differences among parties around the centre easier to understand. That is a research and product priority, not a conclusion that those parties form one homogeneous ideology or that the user supports any of them.

The user initially identified **La France insoumise (LFI)** as a programme to start with. The scope subsequently expanded across eleven parties, with additional candidate and party material collected in the November research refresh.

The latest instruction is to prepare a **GitHub-based background and agent handoff**, leaving out prototype code and including a future task to study the reference questionnaire with a reverse-engineering aid. The purpose of that study is to learn from useful product and methodological ideas, with attribution, and then make our own design decisions. The dedicated study brief is `LOCAL_AGENT_REFERENCE_STUDY.md`; verified observations and open questions belong in `INSPIRATION_12AXES.md`.

## 2. Requirements, earlier choices and open decisions

| Status | Item | Meaning for the receiving agent |
| --- | --- | --- |
| User goal | French political questionnaire grounded in programmes | Keep the relationship between question, programme proposal and comparison visible. |
| User goal | Domestic, European and international policy | Do not let readily available domestic proposals crowd out external affairs. |
| User goal | Explain differences around the centre | Research those parties' own policy instruments and the broader political alternatives needed to interpret them. |
| User goal | Learn from the reference questionnaire | Study experience, wording, presentation and any publicly documented methodology; distinguish observations from hypotheses. |
| Current handoff scope | Markdown background and future-agent tasks | Treat this repository as a specification and research starting point, not an already runnable app. |
| Carry-forward project rule | Private repository and local questionnaire responses | Keep the repository private unless the owner changes its audience; design response storage on the respondent's device with export/reset. |
| Earlier prototype choice | Twenty questions, five themes, three substantive answer options | Useful prior experiment, open to revision after the question and reference studies. |
| Earlier prototype choice | Compare two to four parties; theme priorities; coverage gate | Preserve its rationale while evaluating alternatives. The exact limits are not user-mandated constants. |
| Open product decision | Parties, candidates or separate comparison modes | Programme authors differ. Establish visible actor identities before offering a broader comparison. |
| Open product decision | Axes, dimensions, questionnaire length and result visualisation | Derive these from the chosen concepts and evidence. The inspiration's name does not establish the right number of dimensions for Repères. |
| Open product decision | Technology stack and implementation sequence | The previous stack is historical context, not a dependency of this documentation repository. |

## 3. What a useful respondent experience should achieve

The intended journey begins with a clear statement of what the questionnaire compares, its reference date and approximate length. A respondent then answers concrete policy propositions, can skip an item, can revisit an answer, and understands what an intermediate answer means.

The comparison should help the respondent identify substantive agreements and disagreements. A headline result, if provided, needs the underlying coverage and source details close enough to inspect. Missing evidence must remain distinguishable from an actor's deliberate middle position or a respondent's mixed view.

The useful output is an explanation that survives inspection: which items matter, which conditions change the interpretation, and which areas are still undocumented. It should also explain why changing the comparison set or priorities can change a result. The product should not require users to understand the storage schema or scoring implementation to make sense of those effects.

The project has no specified preferred party ranking. An answer profile describes responses to the presented questions; a result should not claim to diagnose someone's complete political identity, predict their vote or assess the quality of a party's programme.

## 4. Work already completed, and what its status means

| Date / artefact | Recorded outcome | Current relevance |
| --- | --- | --- |
| Prototype corpus, **13 November 2026**, version 0.1.0 | Twenty questions, five themes, eleven parties, 54 sources, 108 documented positions and 76 positions eligible under the prototype's rules. | A bounded experiment and source of lessons; not a current, exhaustive or independently human-validated political dataset. |
| Programme refresh, **27 November 2026** | Twenty-three research dossiers, 78 document records and 89 evidence links. Records include programmes, chapters, hubs and announcements. | Research inputs preserved in the programme-source documents. The refresh was not integrated into the earlier scoring corpus. |
| Prototype verification, **27 November 2026** | 32 unit tests and six DOM interaction tests passed; structural validation, TypeScript and the production build passed. | These results concern the archived implementation. They do not establish political validity or a working app in this repository. |
| Browser verification | Real-browser and visual checks were still outstanding. | A new implementation needs actual desktop/mobile and accessibility checks; do not inherit an unobserved pass. |
| Documentation handoff, **28 November 2026** | Product, methodology, sources, inspiration and future local-agent work are consolidated in this handoff. | This is the receiving agent's starting specification. Preserve the distinct dates above. |

The previous prototype included navigation, skipping, local session recovery, evidence dialogs, a source explorer, priorities, exports and reset. These features provide a useful checklist for a new design. They are recorded prior behaviours, not claims that those components are present here.

## 5. The central problem learned from the pilot

The prototype did not yet meet its main centre-comparison objective. With an answer to every question, only **five of 55 possible two-party pairs** met its rule of eight common questions across at least three themes. No pair made entirely of the centre research-priority set met the rule. Individual eligible coverage was especially low for Renaissance, MoDem, Horizons and UDI. The detailed historical counts are in `METHODOLOGY_AND_LESSONS.md`.

The lesson is not that these actors have no proposals. The initial question selection and source collection were too narrow to establish a substantial comparison. The later inventory supplies more material, including candidate programmes, thematic party publications and parliamentary proposals, but those authors cannot be silently collapsed into one party identity.

The next useful increment therefore combines better evidence with better questions. More visual polish alone will not resolve this gap. Nor would reducing the coverage rule merely to make a numerical result appear.

## 6. Product directions worth investigating

| Direction | Question to answer before adopting it | Evidence or output that would help |
| --- | --- | --- |
| A short and an extended path | Can a short questionnaire still explain its limited coverage honestly? | Two proposed item sets with topic/actor coverage and a clear completion-time estimate. |
| Policy themes or ideological axes | Are the dimensions interpretable and supported by the items, rather than attractive labels? | Construct definitions, item mapping and examples of ambiguous cases. |
| Mixed answers and uncertainty | Do respondents use “mixed” to mean compromise, uncertainty, or disagreement with the wording? | Brief comprehension observations and revised answer labels. |
| Importance weighting | Can users express priorities without obscuring the underlying agreements? | A simple explanation and a before/after example using fictitious responses. |
| Candidate and party identities | Would separate modes or a clearly labelled common selector be easier to understand? | A small information architecture proposal with attribution examples. |
| Source explanations | How much detail helps at the moment of comparison? | A concise explanation plus an expandable evidence view, tested on a difficult conditional proposal. |
| Result presentation | Can users understand coverage, differences and limitations without reading a methodology paper? | Alternative result sketches and an explanation of what each visual encodes. |
| Updates | How should users learn that a programme, question or interpretation changed? | Version labels, a concise change log and a rule for old answers. |

These are proposed study questions. No feature in this table is asserted to exist in 12axes; use the dedicated reference study to establish that separately.

## 7. A useful first implementation increment

The future agent should deliver a small, reviewable slice rather than wait for a complete national inventory or a final scientific instrument. Start from documents with clear authorship and directly interpretable proposals. Prepare a modest set of well-worded questions across domestic and external policy, show source details, and display missing evidence honestly.

A draft working bank of **roughly 40–60 propositions** is a proposal for exploring coverage, not a requirement to ask every user 60 questions. It may be more efficient to draft and review the bank in batches. The live questionnaire can remain shorter if its scope and limits are explained.

Each batch should leave something inspectable: a question set, a source-to-question map, a recorded coding decision, or a working interface slice. Target additional research at the gaps that block a useful comparison. A missing source for one actor should not halt progress on all other clear cases.

Before calling a release independently reviewed, complete and record the relevant human review. Earlier exploratory work can still be usable if its actual status is clear. The delivery standard is an honest, coherent increment, not an unsupported claim of completeness.

## 8. How this document is sourced

The product goal and latest repository scope come from the user's instructions in this project. Historical implementation facts come from the legacy materials listed below. The new product directions and sequencing are recommendations, not externally established findings.

The following are **legacy archive references, not paths expected to exist in this Markdown-only repository**:

| Legacy record | What was used |
| --- | --- |
| `README.md`, prototype 0.1.0 | Features, scope, storage approach and known limits. |
| `docs/COVERAGE.md`, corpus dated 13 November | Counts and common-evidence intersections. |
| `docs/ROADMAP.md` | Source audit, centre coverage, question design and review work. |
| `docs/handoff/2026-11-27/VERIFICATION.md` | Recorded technical checks and outstanding browser checks. |
| `docs/handoff/2026-11-27/programme-inventory.json` | Research inventory counts and distinct research date. |

The archived implementation was identified by commit `221b8afb173620fdcff3933675222360361d9ec0`; the later archive documentation commit was `722c46ad7a01f406ee44b35fe759948dd7fe5bcb`. These are historical provenance identifiers, not commits promised to exist in the new repository. No application code or old Git history is needed to read this document.
