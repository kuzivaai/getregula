#!/usr/bin/env python3
# regula-ignore
"""Regenerate or verify the ordered scanner rule tables, including regex bodies."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "scripts"))

import risk_patterns

SCANNER_JS = REPO / "site" / "assess" / "scanner.js"
TABLES = (
    "PROHIBITED_PATTERNS", "HIGH_RISK_PATTERNS", "LIMITED_RISK_PATTERNS",
    "AI_SECURITY_PATTERNS", "AI_INDICATORS", "GOVERNANCE_OBSERVATIONS",
    "BIAS_RISK_PATTERNS", "GPAI_TRAINING_PATTERNS", "OPERATION_METADATA", "TRANSPARENCY_METADATA",
)


def main(write=False) -> int:
    content = SCANNER_JS.read_text(encoding="utf-8")
    # Order matters too. The first matching group supplies the primary reason.
    start = content.index("// BEGIN generated rules\n") + len("// BEGIN generated rules\n")
    end = content.index("// END generated rules", start)
    tables = "".join(
        f"const {name} = {json.dumps(getattr(risk_patterns, name), indent=2)};\n\n"
        for name in TABLES
    )
    if tables != content[start:end]:
        if not write:
            print("Rule data differs. Run python3 tests/test_pattern_sync.py --write")
            return 1
        SCANNER_JS.write_text(content[:start] + tables + content[end:], encoding="utf-8")
    print("All browser rule tables match the ordered Python definitions.")
    return 0


if __name__ == "__main__":
    sys.exit(main(write=sys.argv[1:] == ["--write"]))


def test_scanner_js_in_sync_with_risk_patterns():
    """site/assess/scanner.js ordered pattern contents must match risk_patterns.py."""
    assert main() == 0, "scanner.js has drifted from risk_patterns.py — see stdout"


def test_complete_scanner_js_parity_gate_runs():
    """The required suite executes the Node gate, not merely its data-count check."""
    proc = subprocess.run(
        ["node", "tests/test_scanner_js.js"],
        cwd=REPO,
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert proc.returncode == 0, proc.stdout + proc.stderr
    assert "Runtime parity: 38/38 fixtures compared" in proc.stdout
    assert "including all 30 high-risk fixtures" in proc.stdout
