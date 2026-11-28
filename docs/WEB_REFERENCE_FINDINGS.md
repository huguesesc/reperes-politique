# Reference findings for the first Repères website

Checked **28 November 2026**, Europe/Paris. This bounded review supports the user's new instruction to build the website. It supplements [the inspiration brief](INSPIRATION_12AXES.md); it does not claim completion of the full future [REA study](LOCAL_AGENT_REFERENCE_STUDY.md).

## Evidence and access

The [RomanCypherpunk/12axes repository](https://github.com/RomanCypherpunk/12axes) links the reference deployment, [12axes.vercel.app/en](https://12axes.vercel.app/en). The deployment returned **HTTP 403 to the research fetch** in this pass. No live questionnaire journey, mobile behaviour, keyboard behaviour or network/privacy behaviour was observed. That fetch result alone does not establish a bot-detection block or a failure for ordinary visitors.

Hosted documentation was read from `main` on the check date; no immutable commit was established in this bounded pass. Repository claims and deployed behaviour may differ. No REA software was installed or run. Hosted documentation supplied enough evidence for the original design decisions below; a later permitted live study can test the remaining questions.

The [licence](https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE), sections 2–3, permits hosted reading while restricting reuse and independent API clients. This records the publisher's stated terms, not an independent legal assessment. No reference code, questionnaire, profile vectors, calibration values, branding or assets were copied into Repères, and no reference API was called.

## Findings and original adaptations

Every reference claim below is **documented**, not behaviour verified in the live app. The Repères columns are **our proposals**, motivated by the [product brief](PRODUCT_BACKGROUND.md) and our earlier comparison lessons.

| Reference evidence | User need | Original Repères decision | Trade-off and acceptance check |
| --- | --- | --- | --- |
| The [README](https://github.com/RomanCypherpunk/12axes/blob/main/README.md), “Questions and scoring”, describes three lengths. | Know the effort before starting. | Start with our own bounded 20-question questionnaire and show progress by topic. | A shorter instrument leaves gaps. Display its scope and actual completed count; do not promise equal precision to a longer questionnaire. |
| The same section describes five agreement levels and a numerical midpoint. | Express strength without confusing uncertainty with a compromise. | Use five original French response labels, with a separate skip action. Explain the middle option as a substantive mixed view. | More choices require clearer copy. Check that a skipped response never behaves like a midpoint in scoring or export. |
| The README, “Features”, documents backward navigation. | Correct an answer without restarting. | Support previous-question navigation, topic navigation and a review of responses. | Saved answers can become stale. Reopening a question must display the exact selected response and permit correction. |
| The README describes separately reported dimensions. | See combinations that an overall label might obscure. | Keep a topic view and an issue-by-issue explanation. Do not infer ideological identity from the mean of unrelated answers. | Topic summaries simplify. Each summary must lead back to the underlying answers and documentary evidence. |
| The README, “Methodological note”, explicitly limits the instrument's scientific claims. | Understand what a proximity number means. | Call the output a comparison of expressed answers with documented proposals; avoid predicting a vote or diagnosing a political identity. | Explanations take space. Put one short sentence beside the result, with the full method one action away. |
| The [profile guide](https://github.com/RomanCypherpunk/12axes/blob/main/profile-audit/NEW_PROFILE.md), contemporary-person research section, reports differing AI-produced values between research sessions. | Inspect why an actor received a position. | Require an attributable passage, a source locator, a date and a concise coding explanation. Keep assistant review distinct from independent human review. | Source checking is work. Unknown, historical and materially conditional positions remain visible and excluded from a current score. |
| The README, matching section, distinguishes results across catalogues. | Avoid comparing unlike quantities. | Within a selected Repères comparison, compute every actor on exactly the same eligible answered questions. Show the shared coverage and represented topics. | Adding an actor can shrink the common set. Recalculate all results together and explain this effect; never reward missing evidence. |
| The README documents exports and reconstructable result links. | Keep useful results while controlling disclosure. | Provide an explicit local export containing answers, selected actors, priorities, corpus version and coverage. Keep responses on the device by default. | A downloaded file can contain political preferences. Export must be a deliberate action; do not put responses into the URL or transmit them for a share feature by default. |

The profile guide includes party/organisation material beyond the README's three-catalogue overview. This is a documentation-version question, not proof of a deployed fourth catalogue. Repères should use explicit party, candidate and parliamentary-group identities rather than resolving such ambiguity through a shared logo or familiar leader name.

## Suggested French copy

These are original writing proposals, not translations of the reference questionnaire.

- **Entry point:** “Vos idées, face aux programmes.”
- **Purpose:** “Répondez à des propositions concrètes et explorez vos accords et désaccords avec les programmes politiques français.”
- **Midpoint:** “Avis partagé”, with “Vous voyez des raisons d'être pour et contre.”
- **Skip:** “Je ne sais pas / passer”, with “Cette question ne sera pas utilisée dans votre comparaison.”
- **Evidence action:** “Comprendre cette position” or “Voir la source”.
- **Sparse comparison:** “Pas assez de points communs documentés pour calculer un score global. Vous pouvez quand même explorer les positions disponibles.”
- **Result meaning:** “Cette proximité porte sur les questions comparables de ce questionnaire. Elle ne résume pas toute votre pensée politique.”

Keep the first screen focused on the task and one clear starting action. Methodological qualifications belong near the relevant action or result; internal implementation vocabulary should stay in the documentation. Avoid a decorative ideological compass unless an original, justified mapping is developed.

## Build priorities and remaining verification

1. Complete the local questionnaire, correction, recovery, export and reset journey.
2. Show actor selection, same-evidence comparison, coverage and source details as one coherent results experience.
3. Check keyboard access, visible focus, accessible answer selection, narrow-screen layout and evidence-panel focus behaviour in Repères itself.
4. Test score boundaries, skipped versus mixed answers, missing/conditional/historical exclusion, actor-order invariance and priority weighting with synthetic fixtures.
5. Expand the corpus where precise questions and attributable documents can improve common coverage, particularly among centre actors. Do not lower the evidence rule merely to produce a ranking.

The full reference study, any REA execution, observed 12axes privacy behaviour and independent human editorial validation remain outstanding. They do not block an explicitly exploratory, original Repères increment with its actual evidence status displayed.
