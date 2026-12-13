# Publish prompt template (cloud coding agent, fresh run per publish)

*Dated 2026-12-13.* Use ONLY after the release is built, fully tested and visually reviewed on your own computer, and after **Alex has explicitly said to publish that release** (rule 4 in `docs/WORKFLOW-RULES.md`). Start a **fresh, focused** cloud run, attach the archive and its `.sha256`, and paste the prompt below with the version filled in.

```text
You are publishing a finished, verified release of The Proof Foundry. Do exactly these steps, nothing else. Do not build, test, screenshot or edit content.

Inputs: the release archive <ARCHIVE> (site-vX.Y.Z.tar.gz) and its checksum file <ARCHIVE>.sha256, attached or at <PATH>. Repo: albucur/the-proof-foundry, branch main (GitHub Pages serves main root). Alex Bucur has explicitly approved publishing vX.Y.Z.

1. Verify the archive: run sha256sum -c on the .sha256 file. Stop and report if it does not say OK.
2. Record the current main commit as <sha>. Create and push the branch backup/main-<sha> pointing at it. Do this BEFORE changing main.
3. Replace the contents of main with the archive, KEEPING ITS STRUCTURE: extract so files sit at the repo root (the archive is flat, no wrapper folder), delete tracked files that are not in the archive, keep .nojekyll. Do not edit any file.
4. Commit ("Release vX.Y.Z") and push to main.
5. Make a follow-up commit that updates STATUS.md (published version and date only) and push it.
6. Wait for Pages, then check that https://albucur.github.io/the-proof-foundry/index.html returns HTTP 200 and that https://albucur.github.io/the-proof-foundry/sw.js contains the expected cache name tpf-vX.Y.Z.
7. Report briefly: published version, live 200 yes/no, sw cache version, backup branch created. Do NOT include SHAs or hashes in a clean report; include them only if something failed.
If any step fails, stop, report which step and why, and change nothing further.
```
