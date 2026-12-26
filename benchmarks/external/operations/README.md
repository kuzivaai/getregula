# Regula scanner evaluation on unseen project files

**The revised scanner missed 25 of 34 files containing reviewable
operations.** It flagged five of 37 controls. There is little evidence
of a general improvement. An unflagged file needs manual review, including
the code that calls it and the code it calls.

This is a comparison of single-file review indicators against one model's
reading of public source. It measures neither compliance nor the legal risk
of the projects. The [protocol](PROTOCOL.md) defines a positive operation,
exclusions and scoring. See the [pinned sources and reasons](holdout.json),
[per-file results](release.json) and [earlier measurements](CHECKPOINT.md).
Every reference includes a repository, revision, source path and line numbers.
To inspect the source, use `https://github.com/<repo>/blob/<sha>/<path>#L<anchor>`.

## Final test on 17 new repositories

The baseline was `47effa0680e92e2cbdb5895c79ad5f17be9ef311`.
The revised detector was frozen at `0ff58981a4e5fa1fe6aaaf319a51332691f12af1`
before selecting these repositories. The 74 reference labels were committed
in `b8f24db` before scoring either version. Three ambiguous files
(`h06`, `h47`, `h62`) were excluded from denominators in advance. The results
below use the 71 remaining files. No detector changes followed this test.

| File-level result | Baseline | Revised | Revised 95% Wilson interval |
|---|---:|---:|---:|
| Correct presence or absence of a flag | 40/71 (56.3%) | 41/71 (57.7%) | 46.2–68.5% |
| Correct set of primary indicator families | 40/71 (56.3%) | 40/71 (56.3%) | 44.8–67.3% |
| Precision | 8/13 (61.5%) | 9/14 (64.3%) | 38.8–83.7% |
| Recall | 8/34 (23.5%) | 9/34 (26.5%) | 14.6–43.1% |
| Specificity | 32/37 (86.5%) | 32/37 (86.5%) | 72.0–94.1% |
| F1 | 0.340 | 0.375 | — |
| Matthews correlation coefficient | 0.129 | 0.163 | — |

The revised rules gained two binary matches and lost one. Both versions
got 39 files right and 29 wrong in common. Always predicting no flag would
score 37/71 and detect none of the reviewable files. Weighting projects
equally gives 57.4% baseline and 58.5% revised agreement. These are small,
purposefully selected, correlated samples. The intervals describe sampling
uncertainty under a binomial model only. They cannot account for selection
bias, project clustering or possible labelling mistakes. The rates should
not be assumed to hold on other projects.

- `h21` now detects speech generation in Transformers.js.
- `h53` now flags spoken output. It still misses the loan eligibility decision,
  so this binary improvement does not improve exact family agreement.
- `h36` lost a matching flag. The old evidence was only an import on line 8.
  The application actually calls an identity helper on lines 69 and 92.
  The new rules find the operation inside the helper in `h37` and miss
  the calling file. Each file is scored separately.

### Remaining errors

| Family | Correct flags | Missed | Extra | Files with errors |
|---|---:|---:|---:|---|
| Conversation | 0 | 3 | 0 | h01, h02, h08 |
| Media generation | 2 | 7 | 0 | h16–h18, h26–h28, h30 |
| Identity | 1 | 2 | 0 | h36, h38 |
| Hiring | 2 | 4 | 1 | h43–h46 missed, h52 extra |
| Credit | 1 | 3 | 3 | h53, h54, h57 missed, h56, h58, h59 extra |
| Education | 3 | 7 | 0 | h60, h65–h67, h70, h73, h74 |
| Justice | 0 | 0 | 1 | h23 extra |

False positives include decoded sentences in speech recognition (`h23`),
an instruction **against** ranking candidates (`h52`) and loan data
preparation, validation and schema declarations (`h56`, `h58`, `h59`).
False negatives include agent sessions, image generators, speech synthesis,
candidate scoring, invigilation and remote calls. Real data flow and the
meaning of negation cannot reliably be recovered by matching words.
The checks are most useful for locating lines to inspect. Reviewers should
trace who supplies inputs, which model runs and how a result changes
the action taken. Code alone cannot determine intended purpose or exceptions
under [Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj),
including Articles 3, 5, 6 and 50 and Annex III.

### Sampling and breakdown

The protocol specifies up to three deliberate files and two hash-sampled
controls or operations per project. Of 19 candidate projects, one lookup
returned HTTP 404 and one project was already in the historical benchmark.
Both were excluded before scoring. The retained sample has 47 deliberate
and 27 hash-sampled files. None duplicated an earlier retained file by
digest or whitespace-normalised content. `h26` and `h30` share about 56%
of the union of three-line shingles but use different training objectives.
Excluding `h30` raises agreement to 41/70. The languages below are source
languages. Running the same examples in three website languages does not
triple the sample size.

| Revised results | True positives | False positives | Misses | True negatives | Correct family sets |
|---|---:|---:|---:|---:|---:|
| Deliberate | 9 | 2 | 21 | 13 | 21/45 |
| Hash-sampled | 0 | 3 | 4 | 19 | 19/26 |
| Python | 8 | 4 | 20 | 22 | 29/54 |
| TypeScript | 0 | 0 | 3 | 6 | 6/9 |
| JavaScript | 1 | 1 | 2 | 3 | 4/7 |
| C++ | 0 | 0 | 0 | 1 | 1/1 |

| Project | IDs | Correct flag decisions | Correct family sets |
|---|---|---:|---:|
| OpenAI Agents JS | h01–h05 | 3/5 | 3/5 |
| Gemini Live API web console | h06–h10 | 3/4 | 3/4 |
| Whisper | h11–h15 | 5/5 | 5/5 |
| Piper | h16–h20 | 2/5 | 2/5 |
| Transformers.js | h21–h25 | 4/5 | 4/5 |
| PyTorch-GAN | h26–h30 | 1/5 | 1/5 |
| Torchvision | h31–h35 | 5/5 | 5/5 |
| Face attendance | h36–h37 | 1/2 | 1/2 |
| Automated attendance using CNN | h38–h42 | 4/5 | 4/5 |
| AI StaffFilter | h43–h47 | 0/4 | 0/4 |
| Semantic résumé ranking | h48–h52 | 4/5 | 4/5 |
| Loan eligibility | h53–h54 | 1/2 | 0/2 |
| Loan eligibility and risk scoring | h55–h59 | 1/5 | 1/5 |
| Eyes on You | h60–h64 | 3/4 | 3/4 |
| Invigilator | h65–h68 | 1/4 | 1/4 |
| Students Grade Prediction | h69 | 1/1 | 1/1 |
| GradePredictor | h70–h74 | 2/5 | 2/5 |

## Development results and limitations

Across all rounds, 520 files from 127 repositories were retained.
The earlier 446 files informed development. They cannot support an
independent estimate of accuracy. In particular, a previous revision
scored 51/66 on the [verification split](verify.json), against 50/66
at baseline. The 65/66 replay after corrections shows fit to known cases.
Across the six earlier splits, 13 uncertain files were excluded. On the
433 remaining development files the revised detector corrected 15 false
positives and 116 misses from baseline. It still missed a résumé score
(`a66`) and a prediction explanation (`v55`). In `t65` and `r76` secondary
Article 50 indicators appear separately on the website.

Corrections include distinguishing sentence similarity from sentencing
(`v16`), media adapter metadata from actual generation (`v17`), and loan
underwriting from insurance (`v52`). They cover specific combinations of
model calls and inputs. The independent errors above show why matching
more combinations does not guarantee generalisation.

## Reproduce

Use Python 3.10+ and Node.js from a trusted Regula checkout with the
revisions available locally. The optional first fetch contacts GitHub
for pinned public files. Omit `--fetch` with a populated cache.
No upstream project is executed. The evaluator checks source digests,
Git blobs and primary scanner agreement across Python and JavaScript.
Each score was reproduced twice in fresh processes. To replay earlier
splits, replace `holdout` with the appropriate split name. Per-case detector
classes, indicators and source lines can be compared to [release.json](release.json).
Earlier results and exclusions are preserved in [CHECKPOINT.md](CHECKPOINT.md).

```sh
set -eu
work=$(mktemp -d)
bench=benchmarks/external/operations
for rev in 47effa0680e92e2cbdb5895c79ad5f17be9ef311 0ff58981a4e5fa1fe6aaaf319a51332691f12af1
do
    mkdir "$work/$rev"
    git archive "$rev" | tar -x -C "$work/$rev"
    python3 "$bench/evaluate.py" --root "$work/$rev" --split holdout \
        --cache "$work/cache" --fetch > "$work/$rev.json"
done
```
