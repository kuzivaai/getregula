# Regula — site facts (auto-generated)

*Canonical source of truth for every numeric claim on the landing pages. Regenerate by running `python3 scripts/site_facts.py`.*

Generated: `2026-12-26T20:35:11.186437+00:00`

## Top-line counts

| Claim | Count | Source file |
|---|---|---|
| CLI commands | **62** | `scripts/cli.py` |
| Detection patterns (historical bucket) | **482** | see breakdown below |
| Detection patterns (grand total, inclusive) | **1023** | see breakdown below |
| Tiered risk pattern groups | 59 | `scripts/risk_patterns.py` |
| Framework identifiers with selected references | **13** | `references/framework_crosswalk.yaml` + EU AI Act |
| Programming languages | 8 | `scripts/ast_engine.py` |
| Test functions (all files) | 2885 | `tests/test_*.py` |

## Detection pattern breakdown

The published tier count covers standalone expressions. A compound rule needs all its signals. Only the inclusive grand total counts its component expressions, without counting the groups again.

| Category | Source | Count |
|---|---|---|
| Standalone tier expressions (including governance) | `risk_patterns.py` | 423 |
| Compound groups | `risk_patterns.py` | 109 |
| Component expressions in those groups | `risk_patterns.py` | 295 |
| Credential detectors | `credential_check.py` | 17 |
| OWASP Agentic categories | `agent_monitor.py` | 10 |
| **Composite (tier + cred + agentic)** | composite | **450** |
| AI_INDICATORS (libraries, model files, API endpoints, ML patterns, domain keywords) | `risk_patterns.py` | 215 |
| GPAI training code detectors | `risk_patterns.py` | 17 |
| Architecture detectors | `code_analysis.py` | 38 |
| Data source detectors | `code_analysis.py` | 10 |
| Logging detectors | `code_analysis.py` | 4 |
| Oversight detectors | `code_analysis.py` | 4 |
| **Grand total (inclusive)** | across 4 files | **1023** |
| **Historical 330 bucket** | tiered + arch + cred + oversight | **482** |

## Honesty notes

- If a landing page cites a different number, either the page is stale or this generator is stale. Fix whichever is wrong.
- The landing page risk pattern count must match tier_regexes. If the actual count drifts, update the landing page.
- The `historical_330_bucket` includes additional detectors from code_analysis.py. Both numbers are documented above so any auditor can verify.
