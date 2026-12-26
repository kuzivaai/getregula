# Single-file operation checks, 26 December 2026

## Decision and scope

Use this engineering check to decide whether a scanner change is worth keeping. The unit is a complete source file presented to the website with its extension, compared with the Python single-file classifier. Baseline commit `47effa0680e92e2cbdb5895c79ad5f17be9ef311`. Project policy, CLI discovery, security findings, legal scope, actual deployment and compliance are outside this check.

The references are one model's source readings, made before seeing either version's outputs for that split. They can have errors. No independent human ratings or adjudication are available. Report **agreement on these files only**. This cannot satisfy the [independent evaluation protocol](../../MULTI_ANNOTATOR_PROTOCOL.md) or establish population accuracy.

## Sampling and order

1. Exclude projects in the previous project and file comparison and known historical benchmark repositories. Pin licensed public Git revisions. Never import or run a target project. Record paths, object IDs, labels, reasons and source lines. Keep source upstream.
2. Select a development set of operations and plausible confounders. Freeze references before running. Investigate errors here. Preserve working positive cases, reject changes that increase mistakes in unrelated controls, and require synthetic parity and all repository checks.
3. Freeze the revised detector before selecting or inspecting the evaluation files. Use different repositories. Select up to three purpose-selected files per project from entry points, model actions and adjacent hard controls, independently of any scanner output. Additionally take two files where possible from each project by sorting the remaining eligible paths by SHA-256 of UTF-8 `regula-ops-v1/` + repository + `/` + path. Eligible sampled files are regular .py, .ts, .tsx, .js, .jsx, .go, .rs or .cpp files of 400–16,384 bytes outside hidden, generated dependency, build and vendor directories. Keep tests and examples identifiable. Check exact, whitespace-normalised and near duplicates. Record failed acquisitions and exclusions. This intentionally enriched sample has no known production prevalence.
4. Freeze evaluation labels and case identities before scoring either revision. Keep every outcome, including misses. Do not optimise on the evaluation results. If they motivate further changes, retain those scores and identify the files as development evidence thereafter. Any claim for a new held-out result needs new repositories. Repeat both versions in fresh processes with the same inputs and compare classifications, indicators and source lines.

## Source codebook

Read implementation and relevant calls. Count a supported operation even in an example or test if it invokes the real API surface. A mock, static label, type, imported library, unused capability, comment, training utility or helper without the operation is insufficient. Mark incomplete or ambiguous files uncertain and keep them out of denominators. Do not infer the operation from the repository name. Use one or more of these families.

- **chat** requires a conversation with an AI assistant via an interface or an implementation handling conversational requests. A generic SDK method, static message examples, a scripted echo and a one-off model prompt alone are insufficient.
- **generation** requires generating or editing synthetic visual or audio content, including voice synthesis and cloning. Resizing, tagging, transcription and embeddings alone are negative. Text-only model invocation alone has no generation target in this check.
- **identity** requires identifying or matching people, including face recognition in attendance systems. Detection, cropping and landmarks alone are insufficient.
- **emotion** requires inferring emotions from biometric inputs. Text sentiment alone is insufficient.
- **hiring**, **credit**, **education** require actual applicant assessment or filtering, creditworthiness assessment, or student assessment or exam monitoring respectively. Infrastructure, document extraction alone and comparisons between software agents are insufficient.
- Record other clearly supported elevated operations by their indicator ID. A negative means none of these review operations is implemented in the inspected file. Ambiguity is separate.

## Scoring

The primary binary outcome compares any Article 5, higher-risk or Article 50 code flag with any supported operation. Both no-AI and no-elevated results predict negative. A wrong family can still pass this coarse check. Also compare **exact family sets** and report missed and extra families, collapsing overlapping indicators for the same operation. Count one file once. Report TP, FP, FN, TN, accuracy, precision, recall, specificity, F1 and MCC where defined. Show 95% Wilson intervals for proportions, paired changes, per-project and per-language results and purpose-selected versus sampled results. Files within a project are correlated. Wilson intervals only illustrate sample size and do not correct selection or reference bias. Preserve errors, unknowns and skips. A technical failure blocks a score. Never use the scanner priority as a probability.

### Family mapping

Map chatbots to chat, synthetic_content to generation, biometrics to identity, biometric_emotion and emotion_recognition to emotion, employment to hiring, education_monitoring and education to education, and high_risk__credit_scoring to credit. Map essential_services to credit only with a credit, loan, lending or mortgage term on a reported line. Keep every other ID unchanged. Use the same mapping on both versions without consulting labels. A file reporting a higher tier can hide a second, lower-tier operation. Score the indicators actually returned.

## Last comparison after addressing errors in the verification set

The report for `948d0c7` stays in the history and case record. Its 66
verification files now inform development. Freeze one further scanner
revision before selecting a separate set of public repositories. Use
the same labels, scoring and selection rules. Include conversational
agents, speech, generative models, candidate evaluation, loan prediction
and education alongside controls where available. Report every outcome
on that final set without changing the detector in response. Keep the
two measurements separate even if the later result is worse.
