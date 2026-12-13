---
name: proof-foundry-publish
description: >-
  Use when a finished, verified release of The Proof Foundry is ready to go live
  and Alex Bucur has said "publish": packages the archive and hands a fresh cloud
  coding run the exact publish prompt (backup branch, replace main, STATUS
  follow-up, live checks).
---
# The Proof Foundry: publish

Only after: (a) the full QA gate is green on **your own computer**, (b) the release is packaged (`python3 tools/package_release.py <ver> --out <dir>` then `sha256sum -c`), (c) Alex has **explicitly** said to publish that release. Never push to `main` otherwise, never publish a partial milestone.

1. Start a **fresh, focused** cloud coding run (a cloud agent is used ONLY to publish). Attach `site-v<ver>.tar.gz` and its `.sha256`.
2. Paste the prompt from `handover/PUBLISH-PROMPT-TEMPLATE.md` (in the repo), version filled in. It makes the agent: verify the SHA-256; create and push `backup/main-<sha>`; replace main with the archive keeping its structure; commit and push; make a follow-up `STATUS.md` commit; check live HTTP 200 and the `sw.js` cache version `tpf-v<ver>`.
3. Report to Alex briefly. **A clean report omits SHAs and hashes**; include them only if something failed.
4. Keep the previous 1–2 backups (archives and backup branches); ask Alex before the first prune.
5. Make sure `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `READ-ME-FIRST.md`, `docs/HANDOVER.md` and `docs/OWNER-RULES-LEDGER.md` already describe the new release inside the archive.
