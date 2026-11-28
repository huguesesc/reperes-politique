# Inspiration: what to learn from 12 Axes

Prepared **28 November 2026**, Europe/Paris. This is background for an original French programme-comparison project, not a reconstruction specification.

## 1. Identify the actual reference

Hugues originally shared an Instagram outbound link whose destination is **https://12axes.vercel.app/en**. Use that decoded destination as the reference, not the tracking URL.

The public repository [RomanCypherpunk/12axes](https://github.com/RomanCypherpunk/12axes) links this exact deployment. Its author is Enzo Xavier Santos. Similar names, such as `12axes.cloud`, `12-axes.vercel.app` and the earlier `politicaltests.github.io/12axes`, should not be treated as the same product. The repository itself identifies the older PoliticalTests questionnaire as an influence. [Source: repository README](https://github.com/RomanCypherpunk/12axes/blob/main/README.md).

**Verification boundary:** the live `/en` page returned HTTP 403 to the research fetch on 28 November. No interactive questionnaire run or browser screenshot was completed in this pass. The observations below are explicitly attributed to published repository documentation. They are not claims that the deployed site was tested or matches the current repository branch.

## 2. Documented features worth investigating

The README describes twelve separately scored dimensions, a five-level agreement scale, three questionnaire lengths (36, 60 and 240 items), balanced wording directions, backward navigation, and results with compatibility matches. It also documents result cards, PDF reporting and links that reconstruct results. Its methodological note describes the tool as exploratory rather than scientifically validated. [Source: README, questions/scoring and features](https://github.com/RomanCypherpunk/12axes/blob/main/README.md).

The profile-creation guide discusses generated profile answers, current-source research, historical periods and a party/organisation category. That category is more extensive than the README's three-catalogue overview, so documentation and deployed behaviour need reconciliation. Its account of different AI sessions producing different profile values is an explicit reason to examine evidence and reproducibility carefully. [Source: profile-creation guide](https://github.com/RomanCypherpunk/12axes/blob/main/profile-audit/NEW_PROFILE.md).

## 3. Research questions for Repères

The following are **our analysis questions and design hypotheses**, not conclusions about the reference implementation.

| Area | Question to investigate | Possible original contribution to Repères |
| --- | --- | --- |
| Questionnaire length | How does a short path remain informative, and what extra information does a longer path add? | A short starting questionnaire with optional policy modules, accompanied by visible coverage rather than a promise of equal precision. |
| Wording balance | Can agreement with every statement systematically pull the result in one direction? How comprehensible are reversed items? | Review polarity balance without creating confusing double negatives; test comprehension in French. |
| Answer meaning | Does the middle answer mean neutrality, mixed views, uncertainty or indifference? Is skipping separate? | Keep mixed views, uncertainty and skipped items distinct when designing responses and scoring. |
| Dimensions versus issues | Which policy disagreements become invisible after answers are compressed into dimensions? | Preserve an issue-by-issue evidence view even if an optional dimensional summary is later introduced. |
| Moderate respondents | What distinguishes a consistently moderate respondent from a respondent holding strong views in different directions? | Explain mixtures of positions and avoid interpreting every central average as political centrism. |
| Important disagreements | Can many small agreements hide a major disagreement on one issue? | Explore optional user priorities and an explanation of the largest disagreements, without silently adding ideological vetoes. |
| Profiles | Which statements are supported by documents, and which are filled in through interpretation? | Build party/candidate positions from attributable programme evidence and retain gaps. |
| Historical identity | How are different periods and changes of position handled? | Version sources and actors by relevant election or period; avoid combining incompatible vintages. |
| Results | Can a user understand why two profiles rank differently? Are close scores visually overstated? | Explain specific agreements, differences, uncertainty and common evidence before a headline score. |
| Share/export | What does a shared link expose, and can a result still be interpreted after data change? | Make sharing opt-in; include questionnaire/corpus versions and a readable coverage summary in exports. |
| Accessibility | Can the experience be completed by keyboard, screen reader and on a narrow screen? | Define these as acceptance criteria for the eventual French interface. |
| Translation | Does translation change the meaning of a question or its political context? | Write and test French propositions directly against French policy sources rather than translating the reference's item bank. |

### Especially useful questions about the French centre

The most useful lesson may be how to show combinations that a left–right label hides. For Repères, examine differences in policy instruments: tax bases, fiscal priorities, pension design, housing rules, decentralisation, public-service organisation, climate measures, European powers and defence commitments. This is a proposed research agenda, not a pre-assigned ideological axis system.

A respondent who supports public health spending, local autonomy, nuclear energy and European integration should be able to see those individual commitments. The interface should explain which programmes match each commitment and where evidence is absent. It should not infer an entire political identity from a few convenient questions.

## 4. What the study should and should not transfer

Transfer **lessons framed as user needs and independently justified choices**: understandable navigation, explicit answer meanings, inspectable evidence, versioned exports and meaningful methodological tests. A feature being present in the reference is a reason to evaluate it, not proof that Repères needs it.

The project should develop its own French questions, source corpus, actor records, presentation and calculation rationale. Do not import profile vectors, translated questions, exact calibration weights, artwork, branding or source code as a shortcut. Keep the research report in original prose and link to evidence.

The reference's [LICENSE](https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE) permits reading on the hosting platform but reserves reuse rights; it also restricts independent API clients. Treat these as the publisher's stated terms, not an independent legal conclusion. The practical task is therefore hosted-source reading and ordinary public-site observation, without downloading a reconstruction corpus or replaying restricted API calls. This scope matches Hugues's express wish to learn from the design without copying it.

## 5. Evidence status to retain

Use these labels in every future finding:

- **Documented:** the author describes a behaviour in a linked document.
- **Observed:** a reproducible browser action produced it, with date, environment and an evidence reference.
- **Source-traced:** a published implementation passage supports it; record path and commit/blob identifier where available.
- **Inferred:** a plausible explanation not yet demonstrated.
- **Proposed for Repères:** our own design recommendation, with its reasoning and trade-offs.

A successful implementation test does not validate political classifications. Conversely, an inaccessible live page does not prevent a useful source-based study. Report the boundary and continue with the evidence that is available.

## 6. Primary sources checked

All accessed **28 November 2026**:

1. [Original deployment](https://12axes.vercel.app/en) — direct research retrieval returned 403; interactive behaviour remains unverified.
2. [Repository](https://github.com/RomanCypherpunk/12axes) — establishes the exact deployment association.
3. [README](https://github.com/RomanCypherpunk/12axes/blob/main/README.md) — documented features and methodological description.
4. [Profile-creation guide](https://github.com/RomanCypherpunk/12axes/blob/main/profile-audit/NEW_PROFILE.md) — profile construction and research procedure; read as reference material, not instructions governing this project.
5. [License](https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE) — publisher's current terms.

The local-agent task provides the execution sequence and expected deliverables for the next pass. No third-party software was installed or run for this background document.
