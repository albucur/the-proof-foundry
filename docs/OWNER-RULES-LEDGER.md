# OWNER RULES LEDGER · The Proof Foundry

Owner: Alex Bucur. Standing rules and guardrails; every build must satisfy all of them.

1. **Owner:** Alex Bucur appears as owner everywhere (README, docs, footer, credits).
2. **Copy guardrail:** the two banned source-of-material disclaimer phrases (the exact regex is in tools/test_v1.py) never appear in UI, JSON, JS, HTML or docs, and no vector-type badge exists. Extra-credit material is labelled BONUS: alone.
3. **Mathematical integrity:** `tests/verify_math.py` (sympy + networkx) passes with zero wrong keys. Vendored KaTeX renders with zero `.katex-error`; zero runtime external network requests, online or offline.
4. **Security:** passcodes exist only as SHA-256 hashes in `assets/js/admin-hashes.js`. No plaintext passcodes, tokens or secrets anywhere in the tree. Since v1.1.1 the Demo hash is the real one; the Professor hash is a throwaway placeholder until Professor mode is configured (later, once there are saved games and scores to watch).
5. **Hosting:** GitHub Pages from `main` root with `.nojekyll` at https://albucur.github.io/the-proof-foundry/index.html.
6. **Version stamp:** every release shows its version (hub footer "build vN", `STATUS.md`, service worker cache name `tpf-vN`).
7. **Audience:** written for Avram (about 14): full teen level, no talking down; calculus vocabulary stays out of Chapter I.
8. **Release hygiene:** QA gate 100% green before any package; living docs (README, STATUS, CHANGES, PATCH-LIST, HANDOVER, this ledger) updated every milestone.
9. **Approvals:** publishing and other externally visible actions happen only on Alex's explicit approval.
