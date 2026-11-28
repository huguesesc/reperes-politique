# Repères website: comparison and local session method

> **First website release (v0.2), retained as history.** The current v0.3 method is recorded in [OPINION_METHOD.md](OPINION_METHOD.md); see [HANDOFF_STATUS.md](HANDOFF_STATUS.md) for the release in use.


Implemented on **28 November 2026** following the owner's request to build the website. This document describes the new original implementation, not the archived prototype or the reference questionnaire.

## What the result means

The result is a descriptive agreement index on a stated set of policy propositions. It is not a probability of voting for an actor, a complete ideological classification, a measure of programme quality, or a claim that the questionnaire is a validated scientific instrument.

The source corpus remains editorial evidence. Software tests verify calculations and data handling; they cannot establish the correctness of a political interpretation or substitute for human editorial review. Actor, source author, publication vintage and review status remain visible in the corpus and source explanations.

## Five answers, with a separate skip

Respondents can select values `-1`, `-0.5`, `0`, `0.5` and `1`, from strong disagreement to strong agreement. The middle answer is a substantive mixed position. A skipped item is stored as `null`; an unanswered item has no answer key. Neither skipped nor unanswered items contribute to any score.

The five-level answer scale is a new exploratory choice. It gives respondents more room than the earlier pilot's three substantive options, without claiming to measure attitude intensity precisely. The UI must explain the midpoint and offer skipping as a distinct action.

## Eligible actor evidence

A position can contribute only when all of the following hold:

- It belongs to a known actor and a known question with a known topic.
- Exactly one position record exists for that actor–question pair; duplicate records are treated as unresolved.
- It is marked `supported`, with `assistant-reviewed` review status.
- Its value is an explicit endpoint, `-1` or `1`.
- It has a nonempty interpretation, a locator and at least one existing source reference.
- Referenced source IDs are unique in the source register and point to HTTP(S) URLs without embedded credentials.

The label `supported` means that the interpretation is supported by evidence; the value distinguishes support for the proposition (`1`) from opposition (`-1`). Conditional, unclear, historical and midpoint actor records are excluded. A missing record is an evidence gap, never a neutral position or implicit opposition.

## A common comparison base

The respondent chooses two to four actors. The calculation first identifies the questions with eligible evidence for **every** selected actor, then retains only the questions the respondent answered substantively. Every displayed aggregate in that comparison uses this same set.

The report exposes both the potentially available common set and the answered common set. It also reports each actor's individually available coverage, so a small common intersection cannot be mistaken for an absence of proposals in the actor's full programme.

Selecting another actor can change the common set and therefore change previously displayed scores. Scores from different comparison sets are not automatically interchangeable. The UI should keep the common count, topic breadth and source evidence near the result.

## Calculation and priorities

For a respondent answer `a` and eligible actor endpoint `p`, item agreement is:

`100 × (1 − |a − p| / 2)`

Exact endpoint agreement gives 100, the opposite endpoint gives 0, the mixed answer gives 50 against either endpoint, and the intermediate answers give 25 or 75 depending on direction.

The calculation averages item agreement **within each represented topic**, then averages those topic means. Each topic has a default weight of 1. The respondent can mark up to three priority topics, each with weight 2. Topics without common answered items contribute no weight. This avoids making a topic count more merely because it contains more usable questions.

The engine retains full numeric precision. Rounding for presentation must not change the underlying comparison or create unsupported claims of statistical precision.

## Breadth gate

An overall index requires at least **eight common answered questions in three topics**, with a valid selection of two to four known actors. Otherwise the aggregate is `null` and the report includes a French explanation. Item evidence and topic summaries remain available for inspection, with their counts.

The eight-question/three-topic rule preserves the pilot's explicit breadth guard. It is a product rule, not an empirically validated threshold. It has not been weakened to force a comparison or a desired political ranking. A later revision should record its rationale before examining which actors benefit.

## Local storage and export

The session contains the corpus version, schema version, answers, selected actors, priority topics, current question index and update timestamp. It is saved under `reperes.session.v1` on the respondent's device. No network request is part of the scoring, save, reset or export functions.

Restoration rejects a different corpus or schema version, unknown IDs, invalid answer values, repeated actor or priority IDs, unexpected fields, poisoned object keys and an out-of-range question index. Invalid or inaccessible storage does not crash the questionnaire; the interface can continue in memory and explain that local saving is unavailable.

Reset removes only the Repères session key. It does not clear unrelated browser data. The export is generated locally and includes the answers, question wording, corpus dates and method version so that the record remains interpretable later.

Local storage is not encrypted storage. The product should describe it accurately as browser-local persistence and avoid suggesting that it is inaccessible to someone with access to that browser profile.

## Verification scope

`src/domain/scoring.test.ts` uses explicitly fictitious actors, questions and a reserved example-domain URL. It checks endpoint and intermediate scores, mixed answers versus skips, the common intersection, missing and excluded evidence, duplicate interpretations, topic breadth, weights, selection order, invalid state, local persistence and reset/export behaviour.

Passing these tests is a software result. The concrete run outcome belongs in the final verification record after execution; this document does not pre-claim a test pass or a browser check. The political corpus requires its own integrity and editorial review.

## Project sources

- [Methodological lessons](METHODOLOGY_AND_LESSONS.md): prior calculation and explicit limitations.
- [Implementation roadmap](IMPLEMENTATION_ROADMAP.md): source-backed comparison, local responses and original implementation.
- [Programme-source background](PROGRAMME_SOURCES.md): attribution, dates and source states.

The implementation choices above are original project decisions, not copied 12axes code, question vectors or ideology profiles.
