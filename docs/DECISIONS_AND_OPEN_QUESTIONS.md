# Decisions and open questions

## Website implementation update — 28 November 2026

The owner subsequently requested the website build. Its first implementation uses React, Vite and TypeScript, with 20 original questions in five themes and the 11-party exploratory corpus. It compares two to four explicitly selected parties, preserves the shared-evidence 8-question/3-theme threshold, and keeps responses in the browser with export and reset. The source repository and Site remain private. These are the current implementation decisions, open to justified revision; statements below about undecided technology or missing implementation authorization describe the earlier handoff.

## Established by the user's request

- Build a French political questionnaire/programme comparator inspired by 12axes.
- Ground comparisons in parties' programmes and proposals, including domestic and external policy.
- Pay particular attention to helping people understand differences among parties around the centre, with wider political coverage.
- LFI was the first programme mentioned; the original typo was corrected to LFI.
- Prepare the project as a private GitHub handoff for another local agent.
- For this handoff, exclude the earlier prototype code and provide Markdown background and tasks.
- Prepare a future local-agent study using the Reverse Engineer Anything project, to learn from useful ideas in the reference rather than copy it.

## Earlier prototype choices, open to revision

The initial twenty questions, five themes, response scale, theme weights, eight-common-item/three-theme score threshold, party-only selector, React/Vite stack and local-session implementation were prototype decisions. They are evidence of prior work, not new requirements imposed on the next agent.

The methodological brief explains their operation and limitations. A replacement should preserve the useful guarantees, such as clear attribution and explicit uncertainty, while justifying changes that affect interpretation or response compatibility.

## Decisions the next agent can make through investigation

| Question | Useful next step |
| --- | --- |
| Which reference features help our actual purpose? | Compare candidate ideas against evidence visibility, question comprehension and programme coverage. |
| Which themes need more questions? | Use source availability and the desired domestic/international balance; audit the prior convenience sample. |
| How should results explain limited evidence? | Prototype a clear item/theme view and test comprehension with synthetic examples. |
| Should ideological axes be included? | Examine what they would add beyond source-backed programme agreement and how an original mapping could be justified. |
| What can be compared fairly now? | Calculate common coverage for a proposed actor set; show gaps instead of filling them. |
| Which technology is sufficient? | Choose after defining the first increment and checking the local execution environment. |

## Questions to raise only when they affect an imminent decision

- Is the initial public-facing comparison primarily between parties, presidential candidates, or a clearly labelled selection of both? Research may proceed with separate identities while this remains open.
- Does the owner want a particular release audience or deployment target? Keep the repository private in the meantime; no public launch is implied.
- Are human editorial reviewers available, and what can they review? Record assistant source checking honestly while preparing reviewable decisions.
- If local REA setup needs credentials, configuration changes or a component requiring approval, which supported local option should be used? Complete independent document research before asking for a necessary setup step.

These questions should not block reading sources, documenting the reference, identifying original design options, or preparing a bounded implementation proposal.
