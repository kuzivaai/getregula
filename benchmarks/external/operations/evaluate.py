#!/usr/bin/env python3
"""Measure an explicitly chosen Regula revision against pinned operations.

Only the trusted scanner checkout is executable. Upstream files go through
stdin as data. The default is offline. Never put the cache in the checkout.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.parse
import urllib.request

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
MAX_BYTES = 512_000
TIERS = dict(prohibited="article_5_pattern", high_risk="annex_iii_pattern",
             limited_risk="article_50_pattern", minimal_risk="no_elevated_pattern",
             not_ai="no_ai_pattern")
FAMILIES = dict(chatbots="chat", synthetic_content="generation",
                biometrics="identity", biometric_emotion="emotion",
                emotion_recognition="emotion", employment="hiring",
                education_monitoring="education", education="education",
                high_risk__credit_scoring="credit")
BROWSER = """
const fs = require("node:fs");
const {scanCode} = require(process.argv[1]);
const data = JSON.parse(fs.readFileSync(0,"utf8"));
const out = data.map(([source, path]) => {
  const {language, classification: c, additional} = scanCode(source, path);
  return [language, c.detector_class, c.indicators_matched, c.match_lines, additional || []];
});
process.stdout.write(JSON.stringify(out));
"""


def source(row, cache, fetch):
    digest = row["hash"]
    repo, sha, path = row["repo"], row["sha"], row["path"]
    if (not re.fullmatch("[0-9a-f]{64}", digest)
            or not re.fullmatch(r"[\w.-]+/[\w.-]+", repo, re.ASCII)
            or not re.fullmatch("[0-9a-f]{40}", sha)
            or {"", ".", ".."}.intersection((repo + "/" + path).split("/"))):
        raise ValueError(row["id"])
    file = cache / digest
    if file.is_symlink():
        raise ValueError("Unexpected symlink")
    if not file.exists() and fetch:
        url = f"https://raw.githubusercontent.com/{repo}/{sha}/{urllib.parse.quote(path)}"
        with urllib.request.urlopen(url, timeout=30) as response:
            raw = response.read(MAX_BYTES + 1)
    else:
        with file.open("rb") as handle:
            raw = handle.read(MAX_BYTES + 1)
    if (not 0 < len(raw) <= MAX_BYTES or b"\0" in raw
            or hashlib.sha256(raw).hexdigest() != digest
            or hashlib.sha1(b"blob %d\0" % len(raw) + raw).hexdigest() != row["blob"]):
        raise ValueError(f"Unexpected content for {row['id']}")
    text = raw.decode("utf-8")
    if not text.strip() or not all(1 <= i <= len(text.splitlines()) for i in row["anchors"]):
        raise ValueError(f"Invalid source anchors for {row['id']}")
    if not file.exists():
        with file.open("xb") as output:
            output.write(raw)
    return text


def families(ids, lines, text):
    result = set()
    for signal in ids:
        if signal == "essential_services":
            evidence = text.split("\n")
            if any(re.search("credit|loan|lending|mortgage", evidence[n-1], re.I) for n in lines):
                result.add("credit")
                continue
        result.add(FAMILIES.get(signal, signal))
    return sorted(result)


def ratio(n, d):
    return round(n / d, 6) if d else None


def wilson(n, d):
    if not d:
        return None
    p = n / d
    z = 1.959963984540054
    mid = p + z*z/(2*d)
    gap = z*math.sqrt((p*(1-p) + z*z/(4*d))/d)
    return [round((mid + sign*gap) / (1+z*z/d), 6) for sign in (-1, 1)]


def stats(cases, family=None):
    keys = ("tp", "fp", "fn", "tn")
    counts = dict.fromkeys(keys, 0)
    exact = n = 0
    for c in cases:
        if c["expected"] is None:
            continue
        n += 1
        truth, pred = c["expected"], c["observed"]
        actual = bool(truth) if family is None else family in truth
        flag = bool(pred) if family is None else family in pred
        counts[("t" if actual == flag else "f") + ("p" if flag else "n")] += 1
        exact += truth == pred
    tp, fp, fn, tn = (counts[k] for k in keys)
    metrics = {"accuracy": (tp+tn, n), "precision": (tp, tp+fp), "recall": (tp, tp+fn),
               "specificity": (tn, tn+fp)}
    if family is None:
        metrics["exact"] = (exact, n)
        counts["exact_hits"] = exact
    counts.update(n=n, unknown=len(cases)-n, f1=ratio(2*tp, 2*tp+fp+fn),
                  mcc=ratio(tp*tn - fp*fn, math.sqrt((tp+fp)*(tp+fn)*(tn+fp)*(tn+fn))))
    counts.update({k: ratio(*v) for k, v in metrics.items()})
    counts["wilson95"] = {k: wilson(*v) for k, v in metrics.items()}
    return counts


def report(cases):
    result = {"overall": stats(cases), "cases": cases}
    for key in ("group", "lang", "repo"):
        result[key] = {v: stats([c for c in cases if c[key] == v]) for v in sorted({c[key] for c in cases})}
    all_labels = {label for c in cases for label in (c["expected"] or []) + c["observed"]}
    result["family"] = {k: stats(cases, k) for k in sorted(all_labels)}
    projects = [s for s in result["repo"].values() if s["n"]]
    result["mean_project_accuracy"] = ratio(sum((s["tp"] + s["tn"]) / s["n"] for s in projects), len(projects))
    return result


def evaluate(root, rows, cache, fetch):
    os.environ["REGULA_POLICY"] = str(root / "configs/regula-policy.yaml")
    sys.path.insert(0, str(root / "scripts"))
    from classify_risk import classify

    data = [(source(r, cache, fetch), r["path"]) for r in rows]
    js = subprocess.run(["node", "-e", BROWSER, str(root / "site/assess/scanner.js")],
                        input=json.dumps(data), text=True, capture_output=True, timeout=240, check=True)
    results = []
    for row, (text, _), prediction in zip(rows, data, json.loads(js.stdout), strict=True):
        lang, tier, ids, lines, extra = prediction
        py = classify(text, lang)
        if [TIERS[py.tier.value], py.indicators_matched, py.match_lines] != [tier, ids, lines]:
            raise ValueError(f"Runtime disagreement for {row['id']}: "
                             f"{prediction[:4]} vs {py.tier.value, py.indicators_matched, py.match_lines}")
        if bool(ids) != (tier in {"article_5_pattern", "annex_iii_pattern", "article_50_pattern"}):
            raise ValueError(f"Inconsistent prediction for {row['id']}")
        results.append(dict(id=row["id"], repo=row["repo"], group=row["group"], lang=lang,
                            expected=row["expected"], observed=families(ids, lines, text),
                            detector=tier, indicators=ids, lines=lines, additional=extra))
    return report(results)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root", type=Path, default=ROOT, help="Trusted Regula checkout")
    p.add_argument("--cache", type=Path, required=True)
    p.add_argument("--fetch", action="store_true", help="Download missing public files from GitHub")
    p.add_argument("--split", choices=["dev", "test", "reserve", "confirm", "audit", "verify", "holdout"], required=True)
    opts = p.parse_args()
    cache = opts.cache.resolve()
    if cache.is_relative_to(ROOT) or cache.is_relative_to(opts.root.resolve()):
        p.error("Use a source cache outside the repository")
    cache.mkdir(exist_ok=True, parents=True)
    rows = json.loads((HERE / f"{opts.split}.json").read_text(encoding="utf-8"))
    if not rows or any(len({r[k] for r in rows}) != len(rows) for k in ("hash", "id")):
        raise ValueError("Empty or repeated cases")
    result = evaluate(opts.root.resolve(), rows, cache, opts.fetch)
    print(json.dumps(result, sort_keys=True, indent=2))


if __name__ == "__main__":
    main()
