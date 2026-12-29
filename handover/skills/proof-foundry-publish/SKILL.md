---
name: proof-foundry-publish
description: >-
  Use when a finished, verified release of The Proof Foundry is ready to go live
  and Alex Bucur has said "publish": packages the archive and publishes directly
  from your own computer using the vault GitHub token (backup branch, replace
  main, STATUS follow-up, live checks).
---
# The Proof Foundry: publish

Only after: (a) the full QA gate is green on **your own computer**, (b) the release is packaged (`python3 tools/package_release.py <ver> --out /workspace/tpf-backups` then `sha256sum -c`), (c) Alex has **explicitly** said to publish that release. Never push to `main` otherwise, never publish a partial milestone.

Publish **directly from your own computer** using the GitHub token stored in the vault as the environment secret `PROOF_FOUNDRY_GITHUB_TOKEN`, rather than calling Grok Build or a cloud coding agent, to save tokens. Pass it to git only through an ephemeral askpass script:

```bash
umask 077
printf '#!/bin/sh\ncase "$1" in Username*) echo x-access-token;; *) echo "$PROOF_FOUNDRY_GITHUB_TOKEN";; esac\n' > /tmp/pf-askpass.sh
chmod 700 /tmp/pf-askpass.sh
export GIT_ASKPASS=/tmp/pf-askpass.sh GIT_TERMINAL_PROMPT=0
```

1. Verify the packaged archive's SHA-256 (`sha256sum -c`).
2. Create and push `backup/main-<sha>` of the current live `main` before changing `main`.
3. Replace `main` with the verified archive keeping its root structure (no wrapper folder), commit, and push.
4. Make a follow-up commit marking `STATUS.md` Published (version and date) and push.
5. Delete the askpass script (`rm -f /tmp/pf-askpass.sh`) and confirm `.git/config` holds no token.
6. Verify the live site returns HTTP 200 and `sw.js` shows `tpf-v<ver>`.
7. Report to Alex briefly. **A clean report omits SHAs and hashes**; include them only if something failed.
8. Keep only the latest 2 backups (remote `backup/main-*` branches and local archives); ask Alex before your first prune.
9. Make sure `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `READ-ME-FIRST.md`, `docs/HANDOVER.md` and `docs/OWNER-RULES-LEDGER.md` already describe the new release inside the archive.

Full checklist: `handover/PUBLISH-PROMPT-TEMPLATE.md`.
