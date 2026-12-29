#!/usr/bin/env bash
# One-shot setup of a fresh Linux box for The Proof Foundry (build, QA, art helpers).
# Run from the repo root:  bash tools/setup_fresh_box.sh      (then: . .venv/bin/activate)
set -euo pipefail
cd "$(dirname "$0")/.."
command -v python3 >/dev/null || { echo "python3 (3.11+; verified on 3.13) is required"; exit 1; }
command -v node >/dev/null    || { echo "node (>=20; verified on v24) is required"; exit 1; }
python3 -m venv .venv
. .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
pip install -r requirements-docs.txt      # optional: plan-doc generators and image helpers
python -m playwright install chromium     # headless browser for the stage suites (tools/test_stage_*.py)
# If Chromium then fails to launch for missing system libraries, run once as root:
#   python -m playwright install-deps chromium
echo "python: $(python -V)  node: $(node -v)  playwright: $(pip show playwright | sed -n 2p)"
echo "setup done. Next (QA gate, see docs/HANDOVER.md section 4):"
echo "  node tools/export_items.js && python3 tests/verify_math.py && node tools/check_tex.js tools/out-tex.json && node tools/check_tex.js tools/tex-assay.json"
echo "  python3 tools/test_stage_m15a.py && for n in 1 2 4; do python3 tools/test_stage_m\$n.py; done"
