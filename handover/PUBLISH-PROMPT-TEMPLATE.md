# Direct publish checklist (on your own computer)

*Updated 2026-12-29 · owner: Alex Bucur. Replaces the 2026-12-13 cloud-agent publish prompt: publishing is now done directly from your own computer. Do not call Grok Build or a cloud coding agent.*

Use ONLY after the release is built, fully tested and visually reviewed on your own computer, and after **Alex has explicitly said to publish that release** (rule 4 in `docs/WORKFLOW-RULES.md`).

1. Run the full QA gate (`docs/HANDOVER.md` §4); everything must pass.
2. Package: `python3 tools/gen_sw.py && python3 tools/package_release.py <ver> --out /workspace/tpf-backups --qa "<summary>"`, then `sha256sum -c site-v<ver>.tar.gz.sha256`. Stop if it does not say OK. Make sure the living docs inside the archive already describe the release.
3. Set up the ephemeral askpass (token from the vault secret `PROOF_FOUNDRY_GITHUB_TOKEN`; never echo it):
   ```bash
   umask 077
   printf '#!/bin/sh\ncase "$1" in Username*) echo x-access-token;; *) echo "$PROOF_FOUNDRY_GITHUB_TOKEN";; esac\n' > /tmp/pf-askpass.sh
   chmod 700 /tmp/pf-askpass.sh
   export GIT_ASKPASS=/tmp/pf-askpass.sh GIT_TERMINAL_PROMPT=0
   ```
4. Record the current `main` commit and push it as `backup/main-<sha>` **before** changing `main`.
5. Replace the contents of `main` with the archive, **keeping its structure** (files at the repo root, no wrapper folder; delete tracked files that are not in the archive; keep `.nojekyll`). Commit ("Release v<ver>") and push to `main`.
6. Follow-up commit updating `STATUS.md` (Published, version and date) and push.
7. `rm -f /tmp/pf-askpass.sh`; confirm `.git/config` holds no token.
8. Wait for Pages, then check that https://albucur.github.io/the-proof-foundry/index.html returns HTTP 200 and that `sw.js` contains the cache name `tpf-v<ver>`.
9. Keep only the latest 2 backups (remote `backup/main-*` branches and local archives); ask Alex before your first prune.
10. Report briefly: published version, live 200 yes/no, sw cache version, backup branch created, backups kept. **Do NOT include SHAs or hashes in a clean report**; include them only if something failed.

If any step fails, stop, report which step and why, and change nothing further.
