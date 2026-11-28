# Website verification — 28 November 2026

> **First website release (v0.2), retained as history.** The current v0.3 verification is recorded in [OPINION_VERIFICATION.md](OPINION_VERIFICATION.md); see [HANDOFF_STATUS.md](HANDOFF_STATUS.md) for the release in use.


This records checks of the new original website. It does not reuse test claims from the archived prototype.

## Automated checks

- `npm test`: **34 tests passed** in `src/domain/scoring.test.ts`.
- TypeScript checking and the Vite production build passed.
- Corpus validation: 20 unique questions, five themes, 11 parties, 54 source references and 108 unique party–question records. Every referenced party, question and source exists; source URLs use HTTPS.
- The corpus exposes 69 supported, assistant-reviewed numerical positions. Historical, conditional and unclear notices remain excluded.

## Browser checks

The managed preview was exercised through the cloud browser with **synthetic answers only**.

| Journey or property | Observed result |
| --- | --- |
| Complete questionnaire | Traversed all 20 propositions using the five response levels and an explicit skip. |
| Restore after reload | Reload on question 7 preserved six visited questions, including the skipped response. |
| Neutral versus skip | The completed result showed 19 expressed responses and one skipped question. |
| Empty party selection | No initial party preference; a selection prompt and no index. |
| Shared-evidence comparison | LFI/PS used the same ten questions across five themes. With the synthetic answer set, both rounded to 66/100. This is a test example, not a political finding. |
| Priorities | Selecting ecology changed both test indices to 59/100; choosing three priorities disabled the remaining unselected priorities. |
| Insufficient overlap | Adding LR and Renaissance left no common eligible questions and suppressed every overall index. |
| Selection limit | With four selected parties, a fifth unselected party was disabled. |
| Evidence detail | Opened an LFI nuclear-energy notice and observed its opposition, eligibility, locator, source publishers, document dates and consultation dates. |
| Programme search | Combined actor and theme filters with accent-insensitive `nucleaire`; one matching proposition was shown. |
| Export | Download completed; parsed JSON contained application, corpus and method versions, 20 answer entries, one null skip, two actors, one priority and all 20 question texts. |
| Reset | Cancel kept the session; confirming reset returned a fresh start. No real respondent data was used. |
| Cleared selection regression | In an otherwise empty session, selected then cleared the last party and priority. Reload retained zero selections and zero priorities. |
| Empty-selection evidence message | Expanded question correctly asks for two parties before a common comparison exists. |
| Responsive layout | Exercised 390, 768 and 1440 CSS-pixel iframe viewports; no horizontal content overflow in the measured pages. |
| Mobile next-question navigation | Next heading measured at approximately zero pixels from the viewport top after the correction, instead of remaining above the viewport. |
| Browser errors | No app-origin warnings or errors observed in the captured log window. The browser extension emitted unrelated metadata errors. |

The cloud API did not offer viewport resizing, so responsive checks used a temporary local iframe harness. It was removed before packaging. This is not a physical-device, Safari or independent accessibility audit. Native semantic inputs, labelled controls, focus styles, reduced-motion support, a skip link and a modal dialog are implemented; additional assistive-technology testing remains useful.

## Defects corrected before delivery

1. Clearing the last party/priority in an otherwise empty session could leave the previous stored value behind. The empty transition now clears the Repères storage key.
2. A mobile next/previous action could leave the question heading above the visible viewport. Navigation now brings the new heading into view.
3. Hidden desktop line breaks concatenated words on mobile. Explicit spaces now preserve readable text.
4. A question-level inclusion note assumed a valid party selection. It now explains the missing selection when fewer than two parties are chosen.

## Interpretation limits

Passing software checks does not validate political coding, question representativeness or the scientific meaning of the score. The corpus was reviewed by assistants, without independent human validation. See [WEB_CORPUS_NOTES](WEB_CORPUS_NOTES.md) for coverage, historical records, attribution and retrieval failures, and [WEB_METHOD](WEB_METHOD.md) for the exact calculation.

Private deployment returned `succeeded`; the live URL was opened and displayed the expected ChatGPT sign-in gate. The browser did not authenticate through the production gate, so the full interactive checks above describe the managed preview. GitHub application source and deployed source were verified to have identical Git trees. Exact commits, version and deployment identifiers are recorded in [HANDOFF_STATUS](HANDOFF_STATUS.md).
