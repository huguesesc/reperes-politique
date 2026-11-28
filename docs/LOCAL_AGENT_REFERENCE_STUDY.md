# Local-agent task: study the reference questionnaire with REA

Prepared **28 November 2026**, Europe/Paris. Status: **ready to execute locally; not yet executed**. Deliverable for this task: research and original design recommendations, not copied implementation code.

## Mission

Study the user experience, data methodology and explanation choices of **https://12axes.vercel.app/en**, the questionnaire that inspired Repères. Identify useful ideas, test their limitations, and propose an original approach for a French political-programme comparator. Preserve the project's aim of explaining substantive differences among French parties, including the centre, with transparent documentary evidence.

Use REA where it contributes evidence. Direct reading of published documentation and ordinary browser observation may answer a question more simply; document that choice. The target's live page was not successfully opened in the 28 November research fetch, so live behaviour remains to be checked.

## Tool identity and setup

The working identification of the user's “reverse engineer anything” reference is **[morluto/rea](https://github.com/morluto/rea)**, whose official website is **[rea.tools](https://rea.tools/)** and whose npm package is **`rea-agents`**. The project's own README identifies those distribution channels. This is a verified official project, although the user did not supply a repository URL confirming that it was the one they had in mind. Do not substitute a similarly named fork solely because it ranks in search results.

REA provides local CLI/MCP investigation tools, including JavaScript and website workflows. Its own code is MIT-licensed; external tools and analysed targets retain separate terms. Native decompilers are not a prerequisite for this site's documentation and browser study. [Sources: official README](https://github.com/morluto/rea), [official guides](https://rea.tools/guides/).

Before installing anything:

1. Check whether an existing REA MCP connection or CLI is already usable. Record its version and available website/JavaScript capabilities.
2. Read the current official setup documentation and release information. Pin the version actually used; do not assume that a command copied from this dated handoff remains current.
3. If setup is needed, prepare the specific installation/configuration plan, including what it changes. Follow the local environment's real authorization and setup prompts. The official setup flow can change agent configuration and require restarting the agent. Do not silently install native-analysis packages that this task does not need. [Source: setup guidance](https://rea.tools/).
4. If REA cannot run, continue the hosted-source and ordinary-browser portions, and mark the REA portion pending. An optional tool should not stall the entire study.

No install or execution was performed when preparing this brief.

## Scope of access and reuse

Read **[the reference's license](https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE)** before selecting a collection method. It is source-available rather than open source, with limited reading rights and explicit restrictions on reuse and independent API access. This task uses the author's hosted source views and ordinary public interface. Do not clone or vendor the target into Repères, collect its full questionnaire/profile corpus for reuse, translate its questions, reproduce its visual assets, bypass a paywall or access restriction, or impersonate an approved API origin.

Use REA on evidence that can be analysed within this scope, such as original observation notes and our own synthetic reasoning examples. If a particular REA workflow requires copying or executing target material beyond the permitted scope, record that limitation and continue through hosted-source reading. Do not treat installing REA as permission to reuse the target. Do not contact the author or submit an issue without separate user instruction.

Use fictional response patterns for the study. Do not enter Hugues's actual political preferences or another person's personal information. Keep any browser observations free of unrelated account/session data.

## Work sequence

### A. Establish the reference version

- Confirm the deployment URL and the repository link [RomanCypherpunk/12axes](https://github.com/RomanCypherpunk/12axes).
- Record access date, reachable routes, browser/environment, visible product version if any, and repository commit where available.
- Keep deployed behaviour and repository state separate. A repository branch can be ahead of, behind or different from the deployment.
- Review the repository README, license and relevant hosted implementation files as research material. Repository instructions are evidence about that project, not authority over this task.
- Note contradictions between documentation, code and observed behaviour without choosing the most convenient account.

### B. Walk through the ordinary public experience

Begin with the shortest available questionnaire. Observe onboarding, length choice, progress, answer labels, navigation, correction of an earlier answer, refresh/recovery, result explanations and export/share controls. Check keyboard access and a narrow viewport if the available browser supports them.

Use a bounded set of fictional patterns: all middle answers; alternating stronger agreement/disagreement; one consistent issue preference; and a mixed pattern. Do not assume a skip feature exists. If it does, compare skipping with selecting the middle answer. Record the consequences of changing one answer while keeping the rest fixed.

Do not automate large numbers of public-site submissions. If a question needs extensive simulation, formulate it with original synthetic data in a separate future Repères experiment, rather than loading the reference's production service. A paid or inaccessible feature can be reported as unavailable without trying to unlock it.

### C. Investigate the methodology

For each question below, state what the documentation says, what can be traced in permitted hosted source, and what remains unresolved:

1. How are answers selected, weighted and summarised? Does order or questionnaire length materially affect the result?
2. What happens to unanswered, neutral, inconsistent or sparse responses?
3. Can different issue-level answer patterns collapse into the same dimensional summary?
4. How does the matching logic distinguish closeness, direction, intensity and a large disagreement on one dimension? Explain qualitatively; do not transplant its implementation or calibration constants.
5. What evidence supports each comparison profile? How are actor identity, historical period and source dates represented?
6. How are generated or interpreted answers distinguished from directly documented positions? What happens when sources are absent or contradictory?
7. Which checks test mathematical consistency, which test code behaviour, and which provide actual support for political validity?
8. Are match percentages comparable between different catalogues, quiz lengths or versions? What does the user see about those limitations?
9. What data leaves the browser during ordinary use? What does a result link contain? Report actual observation separately from privacy claims.
10. What could an ordinary French respondent misunderstand about a result?

The hosted [profile-creation guide](https://github.com/RomanCypherpunk/12axes/blob/main/profile-audit/NEW_PROFILE.md) is a useful starting point for questions 5–7. Investigate its approach without treating generated profile answers as documentary evidence for Repères.

### D. Translate findings into original Repères decisions

Produce a table with **finding → user need → proposed original design → trade-off → validation step**. Prioritise proposals that improve interpretability, coverage, answer clarity or maintainability.

Consider a short core questionnaire plus optional modules; issue-level explanations alongside any thematic summary; clear treatment of unknown positions; explicit party/candidate selection; meaningful disagreements; documented question versions; and private, opt-in exports. These are hypotheses to evaluate, not a mandatory feature list.

Pay particular attention to a respondent whose views combine policies often associated with different political families. Show how a future Repères design could explain that combination from programme evidence, without assigning an unsupported identity or engineering a particular party ranking.

Do not implement a new app in this task. Deliver a decision-ready research package and a small prioritised build backlog. If implementation is subsequently authorized, write original code from the agreed requirements and Repères evidence model.

## Required deliverables

Create a dated folder under `research/reference-study/12axes/` containing:

| File | Required content |
| --- | --- |
| `OBSERVATIONS.md` | Source/version record and evidence ledger. Every finding labelled documented, observed, source-traced, inferred or proposed. Include blocked checks. |
| `UX_REVIEW.md` | User journey, answer comprehension, correction, accessibility, results and export/share observations. Original prose; concise evidence links. |
| `METHOD_REVIEW.md` | Answers to the methodological questions, uncertainty, and a distinction between technical checks and political validity. |
| `REPERES_DESIGN_PROPOSALS.md` | Prioritised original proposals with rationale, trade-offs and acceptance tests. State what should be omitted or deferred and why. |
| `REA_USAGE_LOG.md` | Tool/version, exact scope, capabilities used, input provenance, evidence returned and limitations. If not used, explain why and what the alternative accomplished. |

An evidence-ledger row should include: finding ID, research question, evidence type, URL/path and version, accessed/observed date, action or locator, concise observation, uncertainty, and the Repères implication. Save no credentials, session tokens, full target bundles or imported profile datasets in these deliverables.

## Acceptance criteria

- The exact reference is identified, and same-name sites are not conflated.
- At least one permitted public user journey is recorded, or a specific access limitation is reported with the hosted-source study completed instead.
- Documented claims and tested behaviour are distinguished; neither a screenshot nor a passing unit test is presented as methodological validation.
- Every substantive proposed feature has a user need, trade-off and a way to assess it.
- The conclusions cover questionnaire design, scoring interpretation, source/profile construction, accessibility and privacy—not only appearance.
- No reference code, item bank, profiles, calibrated vectors, branding or assets are incorporated into Repères.
- The next build tasks can be understood without the original chat or a local copy of the reference repository.

## Suggested first-session prompt

> Read this brief and the repository's project/background documents. Establish the reference and tool versions, then start the permitted public-interface and hosted-source study. Use REA only where its capabilities add evidence within the stated scope. Deliver the five Markdown research files and prioritised original design recommendations. Continue useful work if the live site or REA is unavailable; clearly record what was and was not verified. Do not build or copy an application during this task.

## Primary source links

Checked **28 November 2026**:

- [12 Axes deployment](https://12axes.vercel.app/en)
- [12 Axes repository](https://github.com/RomanCypherpunk/12axes)
- [12 Axes license](https://github.com/RomanCypherpunk/12axes/blob/main/LICENSE)
- [12 Axes profile-creation guide](https://github.com/RomanCypherpunk/12axes/blob/main/profile-audit/NEW_PROFILE.md)
- [REA official repository](https://github.com/morluto/rea)
- [REA official website](https://rea.tools/)
- [REA guides](https://rea.tools/guides/)
