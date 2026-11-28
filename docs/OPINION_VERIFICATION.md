# Repères v0.3 — verification

## Plain-language revision · 29 November 2026

Compared the question bank with the preceding deployed commit. All 90 records changed only their context and tradeoff fields. All 84 tests and the production build passed. In the browser, the 30-question path displayed the ten-seat explanation for question 2 before answering, and its disclosure opened the example of a party finishing second in several districts. This was an editorial and functional check; reader interviews are still pending.

## Workshop and comparison increment · 29 November 2026

The final build passed TypeScript and Vite. All 84 automated tests passed across five files. New checks cover the real-score sensitivity calculation against full re-scoring, eligibility gates, the published-plan filter, workshop corpus attribution and uniqueness, neutral answers, skips, export privacy, and selection-specific follow-up questions.

A browser walkthrough exercised the home link, the complete 12-item workshop, source views for both parties and campaigns, the export control and reset. A separate synthetic main-questionnaire session selected LFI and PS, verified the partial-coverage consensus message, followed the documented retirement disagreement into the 90-question path, answered it, and verified that it then appeared as a difference on the results page. No real respondent data or comprehension statistics were collected.

## Earlier questionnaire increment

Recorded on 28 November 2026 for the opinion questionnaire increment. The earlier 20-question release is documented separately in [WEB_VERIFICATION.md](WEB_VERIFICATION.md). Release identifiers and actual publication status belong in [HANDOFF_STATUS.md](HANDOFF_STATUS.md).

## Automated checks

`npm test` passed **73 tests in three files** against the completed 90-question bank and updated evidence:

| Area | Checks | Scope |
| --- | ---: | --- |
| Existing scoring and session contracts | 37 | Eligible shared evidence, neutral/skip distinction, actor selection, priorities, exclusions and malformed sessions. |
| Questionnaire paths, family weighting and migration | 27 | Nested scope, retained inactive answers, distinct-family gate, repeated-question weight invariance, interpretive exclusion, safe v1 migration, recovery and export. |
| Actual editorial data | 9 | 90 unique items, 30 families, one item per family/tier/kind, equal theme coverage, 15/10/5 short-path balance, 27/18/15 medium-path balance, nested prefixes, source resolution and exact preservation of the 20 legacy statements. |

TypeScript checking and the Vite production build passed through the standard Site build helper. The temporary responsive testing page was removed before the final production build. No new dependency was added for this increment.

## Browser journeys

The managed local preview was exercised with synthetic responses through the actual controls. These responses are not the owner's political opinions.

| Check | Observed outcome |
| --- | --- |
| Profile selector | 30/60/90 radio choices update the path and per-theme question counts. Arrow keys changed the selected radio with visible focus. |
| Complete questionnaire | All 90 items traversed in order: first the 30 path, then its 60 extension, then its 90 extension. Five substantive answer levels and one explicit skip were used. |
| Answer gate | The first next button was disabled until a response was chosen. Skip counted as visited without becoming a numerical answer. |
| Reload | Reloading at question 11 of 30 restored the question and ten visited items. |
| Extend to 60 | Completing 30 and choosing the extension resumed at question 31, with the first 30 answers retained. |
| Shorten and resume | After 40 visited items, switching to 30 displayed 30/30 and ten saved answers outside that path. Results used only the short scope. Extending again resumed at question 41 of 60. |
| Extend to 90 | Completing 60 and choosing the extension resumed at question 61, with 60 visited items retained. |
| Common basis and family count | In the synthetic LFI–PS selection, the short scope showed seven common issues and withheld the overall index; 60 showed 12 common items across nine issues; 90 showed 14 items across 11 issues. The same scope was used for both actors. These are software observations, not recommendations. |
| Export after shortening | With all 90 items visited and the active path returned to 30, the downloaded JSON contained 90 retained answer records, 30 active and 60 inactive, including exactly one skipped item. |
| Interpreted evidence | Filtering the source explorer to Renaissance and the citizen-participation item displayed the rationale, precise source reference and explicit exclusion from calculation. |
| Method page | The revised sections rendered, explaining the paths, separate evidence per question, shared basis, family weighting, migration and local storage. |
| Reset | Cancelling reset preserved responses. Confirming reset removed the synthetic answers from all paths; reload returned to a fresh 30-question start without retained-answer notices. |
| Application console | No application-origin warning/error appeared in the inspected browser logs. Browser-extension entries were excluded from this check. |

The 90-question export was also downloaded successfully before testing the shorter-path export. Exports were inspected locally. No political response telemetry or server-side response storage was introduced.

## Responsive and visual checks

The existing editorial design was retained. The landing page, new profile cards, mobile answer controls and tablet layout were inspected in screenshots. A temporary same-origin iframe harness gave the application real layout widths of 390, 768 and 1440 pixels. With the browser's classic scrollbar, the respective document viewports measured 375, 753 and 1425 pixels; document content width equalled viewport width at every size.

At the narrow size, the three profile choices remained readable and within the viewport. Question controls stayed within the page, and advancing moved focus and scroll to the next question heading. The tablet layout stacked the theme panel below the introduction. The normal desktop preview also retained the two-column landing design.

These are browser layout checks, not tests on physical phones, a complete accessibility audit, assistive-technology testing or validated completion-time measurements.

## Boundaries

The checks establish the recorded application behavior and structural data contracts. They do not validate neutrality, respondent comprehension, representativeness, scientific precision or every political interpretation. The question bank and evidence have received assistant review; independent human review remains outstanding.

Evidence coverage is materially incomplete, particularly for comparisons among centre and right parties. See [OPINION_EVIDENCE.md](OPINION_EVIDENCE.md) for exact per-path coverage. No threshold was reduced to create more rankings. The results page received only path, scope and method compatibility changes; the fuller analytical redesign remains a later task requested by the owner.

Publication completed successfully as Site version 2; the saved version records the exact deployed source commit, and its terminal deployment status is `succeeded`. The matching application tree was published to private GitHub. These receipts establish publication; the preview journeys are not an authenticated production test. Exact source, tree, GitHub and deployment identifiers are recorded in [HANDOFF_STATUS.md](HANDOFF_STATUS.md).

## Evidence review branch, 28 November 2026

The [document review and coverage table](EVIDENCE_REVIEW_2026-11-28.md) records the additional source readings and the four source-selection scenarios. Application validation for the data revision passed all 73 automated tests and the production build. These checks cover software behavior and data contracts. The new political mappings await independent editorial review.

### Verification on 29 November 2026

The editorial revision was checked for unique party/question keys, valid actor and question references, unique source IDs, linked public evidence, locators, explicit signed direction, and comparable family/theme coverage across all 55 pairs for each format. The local executor was unavailable for this revision. The earlier 73-test and production-build result applies to the 28 November snapshot.
