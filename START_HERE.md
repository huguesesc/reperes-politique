# Start here — Repères handoff

This repository contains **research and Markdown briefs**, not the earlier application. The owner asked for a GitHub handoff that a local agent can use to make informed product and implementation choices.

## Read in this order

1. [Working rules](AGENTS.md) and [product background](docs/PRODUCT_BACKGROUND.md).
2. [Handoff status](docs/HANDOFF_STATUS.md) and [decisions/open questions](docs/DECISIONS_AND_OPEN_QUESTIONS.md).
3. [Programme-source overview](docs/PROGRAMME_SOURCES.md), then the specific records needed from the [full register](docs/PROGRAMME_SOURCE_REGISTER.md).
4. [Methodological lessons](docs/METHODOLOGY_AND_LESSONS.md), especially the distinction between available evidence and comparable coverage.
5. [Reference background](docs/INSPIRATION_12AXES.md) and the [local-agent reference-study assignment](docs/LOCAL_AGENT_REFERENCE_STUDY.md).

## First work session

Establish the actual local workspace, available agent/browser tooling and current repository branch. Create a feature worktree. There is no app to install or run in this repository.

Carry out the reference study with clearly identified versions and synthetic responses. Preserve a distinction between repository-documented features and behaviour actually observed in the live app. Prioritise a small set of useful questions about user flow, explanation, scoring and uncertainty. Stop expanding the investigation when the brief's evidence and deliverables are sufficient.

Deliver original recommendations for Repères, grounded in both the reference study and the programme evidence. The [implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md) defines a subsequent bounded increment; it is not a requirement to recreate the reference.

## What the dates mean

The source inventory was researched on **27 November 2026**. The legacy prototype corpus was dated **13 November**. This documentation handoff was prepared on **28 November**. Recheck time-sensitive sources you actually use when work resumes; do not silently present the whole inventory as freshly verified.

## How to hand this to another agent

Give the agent this repository and the text in [NEXT_AGENT_PROMPT.md](NEXT_AGENT_PROMPT.md). The documentation is self-contained; no earlier chat, expired scratch path or old build archive is required to start.
