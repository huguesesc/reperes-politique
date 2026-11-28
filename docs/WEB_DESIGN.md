# Repères website design

Implementation direction, 28 November 2026. Original UI concepts were generated for the home, questionnaire and results screens before implementation. They are design references, not programme evidence or production assets.

## Visual system

- Canvas: white `#ffffff`; text: navy `#17252c`; primary: deep teal `#174c50`.
- Secondary surface: pale grey `#f2f6f6`; rules: `#dce4e5`; restrained accent: coral `#cf785f`.
- Display type: Georgia/system serif, with italic emphasis on the home headline. UI and body: system sans, avoiding a remote font request.
- Main content width: approximately 1,180 px, with generous desktop margins. Header around 90 px tall. Desktop display headings 56–70 px; question headings around 42 px. Body 17 px, labels 14–15 px.
- Eight-pixel control corners, thin dividers, open lists, minimal shadows. Topic icons communicate the five areas of the questionnaire.
- Responsive layouts replace the two-column rail with a compact progress/navigation section. Buttons and answer options remain large enough for touch. No horizontal scrolling of page content.

## Screen and content contract

Home: original wordmark, three navigation links, the headline “Vos idées méritent plus qu’une étiquette.”, questionnaire and programme actions, local-response note, a dark five-topic panel, and three open explanation columns. No popularity claims, testimonials or invented outcome data.

Questionnaire: persistent topic progress, an explicit proposition, context and expandable trade-offs, five positions from strong disagreement to strong agreement, a separate skip action, previous/next navigation, and saved-session status. The corpus supplies wording; the generated concept does not override it.

Results: user-controlled selection of two to four parties, one shared evidence base, conditional numerical results, theme priorities, and expandable question-level evidence. Missing scores use a dash and a reason. Theme labels come from the actual corpus; generated concept inconsistencies are corrected.

Programmes: source explorer with party, topic and text filters; coverage and attribution visible alongside precise source details. Method: readable explanation of the calculation, limitations, editorial review and privacy.

## Deliberate implementation decisions

- Use React and CSS for every production graphic and control. Generated concept images are not shipped as application assets.
- No answer-derived values in URLs; no response telemetry or remote answer storage.
- The site does not diagnose an ideology or recommend a vote. Every party comparison remains tied to the actual selected propositions.
- A neutral answer is an expressed mixed position. Skipping is absence of a usable answer.
- Numerical theme details, when visible below the global threshold, are labelled as a limited subset.
- Validation evidence and remaining differences are recorded after browser review, rather than claimed in advance.

## Visual review

Browser review completed on 28 November 2026. The home, questionnaire and results concept images and actual browser captures were inspected with the image viewer.

| Reference point | Observed implementation | Decision |
| --- | --- | --- |
| White canvas, navy type, teal actions | Preserved across the three main screens. | Keep. |
| Serif wordmark and large editorial headline | Preserved; italic teal emphasis remains on “étiquette”. | Keep. |
| Home two-column hero and dark theme panel | Preserved on desktop; stacked at narrow widths. | Keep. |
| Three open explanatory columns | Preserved on desktop, stacked on mobile. | Keep. |
| Topic progress rail, five explicit answers, separate skip | Preserved; mobile rail becomes compact and answers become full-width rows. | Keep. |
| Results party rail, common-evidence notice and horizontal bars | Preserved; real scores appear only after the breadth gate. | Keep. |
| Default selected parties in the generated results concept | Replaced by an empty, alphabetically ordered user selection. | Avoid imposing a comparison set. |
| Generic topic labels in the generated question/results concepts | Replaced by the actual five corpus themes. | Keep the interface consistent with the data. |
| Privacy note and source/evidence detail | More explicit than the concept; no programme completeness or human review claim. | Necessary for interpretation. |

The cloud browser exposes no viewport-resize API. Desktop visual review used its available window; a temporary iframe harness exercised 390, 768 and 1440 CSS-pixel viewports using the real application and its media queries. The harness was removed before the production build. Content had no horizontal overflow in the measured views. This is responsive browser verification, not physical-device or Safari testing.

The mobile pass found and fixed concatenated words around hidden line breaks and question navigation that could leave the next heading off-screen. After the fix, the next question heading appeared at the top of the narrow viewport. Screenshots were temporary review artifacts, not production assets.
