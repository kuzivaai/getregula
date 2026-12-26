# How often did the scanner flag a reviewable operation?

On 66 previously unused files from 15 projects, the revised rules flagged
**13 of 26** files with a reference operation. They incorrectly flagged
**2 of 40** controls. The baseline found 12 of 26 and flagged those same
two controls. The only binary improvement was a résumé-to-job matcher
(`v51`). This is weak evidence of improvement beyond the development set.
A clean scan is insufficient to rule out even a common operation.

The [protocol](PROTOCOL.md) defines a positive as a source-visible operation
such as matching people, assessing applicants or generating speech. The
comparison uses complete files, including examples and tests. It cannot
answer what the application does in production or whether any law applies.
A single model read the source and assigned reference labels before scoring
each split. No second reviewer adjudicated these readings.

## Comparison at 948d0c7

The baseline is `47effa0680e92e2cbdb5895c79ad5f17be9ef311`. The revised
scanner is `948d0c75719e0ca6cf029109ab2f3beaa6ad8ac3`. The final
[references](verify.json) were recorded in `d9bd355`. These results remain fixed. The errors
then informed another revision, so these files became development evidence.
Use new projects to evaluate later revisions.

| Measure | Baseline | Revised | Revised 95% Wilson interval |
|---|---:|---:|---:|
| Any review flag agrees with reference | 50/66 (75.8%) | 51/66 (77.3%) | 65.8–85.7% |
| Exact primary family set agrees | 48/66 (72.7%) | 49/66 (74.2%) | 62.6–83.3% |
| Precision | 12/14 (85.7%) | 13/15 (86.7%) | 62.1–96.3% |
| Recall | 12/26 (46.2%) | 13/26 (50.0%) | 32.1–67.9% |
| Specificity | 38/40 (95.0%) | 38/40 (95.0%) | 83.5–98.6% |
| F1 | 0.600 | 0.634 | — |
| Matthews correlation coefficient | 0.492 | 0.525 | — |

There were 50 correct and 15 incorrect decisions in common, one correction
and no regressions. Counting each project equally gives 79.7% revised
binary agreement. File selection favours particular operations and projects.
The intervals show the effect of small counts under an independent binomial
model. They ignore clustering, selection and labelling error. Do not
extrapolate these rates to other code or users.

| Revised results by selection or language | True positives | False positives | Misses | True negatives | Exact sets |
|---|---:|---:|---:|---:|---:|
| Purpose-selected | 10 | 2 | 12 | 16 | 24/40 |
| Hash-sampled | 3 | 0 | 1 | 22 | 25/26 |
| Python | 12 | 2 | 12 | 34 | 44/60 |
| TypeScript | 1 | 0 | 0 | 2 | 3/3 |
| JavaScript | 0 | 0 | 0 | 2 | 2/2 |
| C++ | 0 | 0 | 1 | 0 | 0/1 |

The sampled subset has only four positives. Three related loan scripts
(`v59`–`v61`) share code with each other or `v58`. Removing those three
reduces recall to 10/23 and agreement to 48/63. Removing that whole project
gives 9/21 and 47/61. The non-Python samples cannot support language comparisons.

### Where the revised rules failed

| Operation | Correct flags | Missed | Extra | File IDs with mismatches |
|---|---:|---:|---:|---|
| Conversation | 0 | 3 | 0 | v06, v12, v21 |
| Synthetic media | 2 | 7 | 1 | v01, v02, v08, v16, v30–v32 missed, v17 extra |
| Credit | 7 | 2 | 1 | v55, v57 missed, v54 extra |
| Student assessment | 0 | 2 | 0 | v62, v63 |
| Hiring | 2 | 0 | 0 | — |
| Identity matching | 1 | 0 | 0 | — |
| Justice | 0 | 0 | 1 | v16 |
| Insurance | 0 | 0 | 1 | v52 |

The binary metric gives credit for any flag. In `v16` a media client triggered
a justice indicator. The web report also shows generation separately under
Article 50, which the primary metric does not count. In `v52` a loan
application triggered an extra insurance indicator. Both are exact-set
errors. The two entirely false alarms are a payload adapter (`v17`) and
a feature-preparation pipeline (`v54`). Misses include command-line
conversations, live audio, generative model sampling, probability estimates
and student recommendations. Follow the inputs and outputs across calls
before making decisions based on these findings.

| Project | IDs | Any flag correct | Exact set correct |
|---|---|---:|---:|
| OpenAI Cookbook | v01–v05 | 3/5 | 3/5 |
| Google ADK Python | v06–v10 | 3/5 | 3/5 |
| TypeChat | v11–v15 | 4/5 | 4/5 |
| Hugging Face Hub | v16–v20 | 4/5 | 3/5 |
| Open Deep Research | v21–v24 | 3/4 | 3/4 |
| Generative AI for Beginners | v25–v29 | 5/5 | 5/5 |
| PyTorch examples | v30–v34 | 2/5 | 2/5 |
| HivisionIDPhotos | v35–v39 | 5/5 | 5/5 |
| PyTorch RetinaFace | v40–v43 | 4/4 | 4/4 |
| Face recognition attendance | v44 | 1/1 | 1/1 |
| Job Hunt Agent | v45–v49 | 5/5 | 5/5 |
| PrepGenius | v50–v51 | 2/2 | 2/2 |
| CreditWise | v52–v56 | 3/5 | 2/5 |
| P2P lending | v57–v61 | 4/5 | 4/5 |
| Student performance prediction | v62–v66 | 3/5 | 3/5 |

## Earlier comparisons and reuse

The six splits contain 446 different source files from 110 disjoint GitHub
repositories. The 13 uncertain references stay in the record and outside
the denominators. Each row gives binary correct counts. The middle detector
column records the first comparison for that split, before its errors
informed any changes. Only the last row evaluates the rules at 948d0c7 on unseen
files. Never pool the final column to estimate generalisation.

| Split | Projects | Files | Uncertain | Reference commit | Baseline | First comparison | Revised |
|---|---:|---:|---:|---|---:|---|---:|
| [Development](dev.json) | 13 | 50 | 2 | d6f9294 | 35/48 | Used to develop the rules | 48/48 |
| [Test](test.json) | 21 | 84 | 1 | d8585d7 | 61/83 | 62/83 at 4b5659c | 83/83 |
| [Reserve](reserve.json) | 20 | 80 | 3 | 53a6318 | 48/77 | 51/77 at 524e81f | 77/77 |
| [Confirmation](confirm.json) | 20 | 87 | 4 | 7f8356b | 55/83 | 56/83 at ecac1ba | 83/83 |
| [Audit](audit.json) | 21 | 79 | 3 | 2ef2769 | 51/76 | 51/76 at 67f7bfd | 75/76 |
| [Verification](verify.json) | 15 | 66 | 0 | d9bd355 | 50/66 | 51/66 at 948d0c7 | 51/66 |

Across the five first comparisons, different revisions corrected six
baseline errors on 385 scored files (265 to 271 correct). Replaying the
first five rows after tuning corrected 13 false positives and 103 misses,
leaving one missed résumé assessment (`a66`). Examples include distinguishing
fixed chat replies (`d16`) from generated replies (`d15`), detecting both
face matching and emotion inference (`d21`), excluding packaging metadata
(`t80`) and preserving exam monitoring (`t70`). In `t65` and `r76` the
primary tier still omits a second family shown separately on the website.

### Sampling and exclusions

The initial development files were selected deliberately. In each subsequent
round, up to three files per project were chosen by path and up to two more
were selected by the hash order in the protocol. Overall, 291 files were
selected deliberately and 155 by hash. Of 127 candidate projects, ten
lookups returned HTTP 404 and six were skipped by the licence filter
(three NOASSERTION, one unspecified, one CC-BY-4.0 and one MIT-0). One
further repository contributed only a near-duplicate. A whitespace-only file,
one exact duplicate and two near-duplicates were removed before scoring
(`a59`, `c84` matching `c83`, `c59` matching `t49` and `a61` matching
`c57`). The latter two shared about 97% and 86% of the union of their
three-line shingles after removing whitespace and skipping lines of one
character or less. Related implementations remain, including `r45` and
`r47`. Repository separation cannot rule out shared libraries or copied code.

## Reproduction

Use Python 3.10+ and Node.js. Run from the repository root with the trusted
revisions available locally. Only Regula runs. Source files are read as text,
checked against Git blob IDs and SHA-256, and kept outside the repository.
The first fetch contacts GitHub for public files at the pinned revisions.
Omit `--fetch` for offline use with a populated cache.

```sh
set -eu
work=$(mktemp -d)
bench=benchmarks/external/operations
for rev in 47effa0680e92e2cbdb5895c79ad5f17be9ef311 948d0c75719e0ca6cf029109ab2f3beaa6ad8ac3
do
    mkdir "$work/$rev"
    git archive "$rev" | tar -x -C "$work/$rev"
    python3 "$bench/evaluate.py" --root "$work/$rev" --split verify \
        --cache "$work/cache" --fetch > "$work/$rev.json"
done
```

Change the split and revision to replay earlier results. A missing file,
digest mismatch, mismatched primary indicators, classification or source
lines between Python and JavaScript stops scoring. Both versions were run
twice in separate processes per split. The [case record](outcomes.json)
contains the baseline, first comparison and final outputs, including
secondary browser indicators. Join by ID to the reference files for source
revisions, paths, line anchors and reasons. In those files `expected: []`
is a control and `expected: null` is uncertain. Source is available at
`https://github.com/<repo>/blob/<sha>/<path>#L<anchor>`.
