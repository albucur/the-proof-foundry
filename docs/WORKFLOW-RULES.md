# WORKFLOW RULES · The Proof Foundry

*Updated 2026-12-29 (zero-start handover refresh) · owner: Alex Bucur · non-negotiable. Every rule below came from the owner or is a standing guardrail he approved. If a rule seems to conflict with a task, stop and ask Alex; never quietly bend a rule. The decision record with dates is `docs/OWNER-RULES-LEDGER.md`.*

## 1. Owner
**Alex Bucur is the owner everywhere**: README, STATUS, docs, footer, credits, commit messages. An earlier default pseudonym in the M0 proposal was overridden by Alex on 2026-12-13. The words that pseudonym used must never appear in the repo (`tools/test_v1.py` and `tools/test_stage_m1.py` grep for them).

## 2. Milestone gate
- **Nothing is built until Alex approves the plan.** Present a short numbered plan (scope, art budget, risks, open questions with recommended defaults) and wait for his reply by number.
- **Parcel work into reasonable numbered milestones:** not so big that work is lost in crashes, and not so small that tokens are wasted checking overlap. Overnight, testing/checking milestones may stretch, while coding and staging stay in reasonable milestones.
- **Never publish a partial milestone.** Work in progress is saved as a backup archive on your own computer, not on `main`.

## 3. Where work happens: your own computer, directly
- **Build, test, screenshot, visually review, package and publish ONLY on your own computer.** Do **not** call Grok Build or any cloud coding agent, for building or for publishing (it costs many tokens).
- **Publish directly** from your own computer with the GitHub token Alex stores in the vault as the environment secret `PROOF_FOUNDRY_GITHUB_TOKEN`, passed to git through an ephemeral `GIT_ASKPASS` script in `/tmp` that is deleted immediately after the push. Never store a token in `.git/config`, never echo it, never write it anywhere. See §9 of `docs/HANDOVER.md`, `handover/PUBLISH-PROMPT-TEMPLATE.md` and skill `proof-foundry-publish`.
- Publish sequence: full QA gate → package the verified release archive → push a `backup/main-<sha>` branch of the previous live `main` **before** changing `main` → replace `main` with the archive keeping its structure (files at repo root, no wrapper folder) → commit and push → `STATUS.md` follow-up marked Published → check the live site returns **HTTP 200** and `sw.js` shows the new cache name (`tpf-vX.Y.Z`).
- **Clean reports omit SHAs and hashes** unless something failed.

## 4. Publish on command only
Publishing is externally visible. Never push to `main` or publish a release without Alex's explicit "publish" (or equivalent) for that specific release, unless he explicitly authorizes an overnight push batch. Standing permission does not carry over to the next release. Also never send email or messages, post, purchase, or delete shared things without explicit approval.

## 5. Backups
- Keep only the **latest 2 backups**: the remote `backup/main-*` branches on GitHub and your local release archives (`site-vX.Y.Z.tar.gz` + `.sha256` + `.manifest.txt`, conventionally in `/workspace/tpf-backups/`).
- The **remote `backup/main-*` branches are the durable backups.** Local archives from a previous bot's computer do not exist on a new account's empty computer; start fresh local archives with your next release.
- **Ask Alex before the first prune** of remote backup branches. (Done on 2026-12-24: pruned to the latest two.)

## 6. Living docs are always current
Update with every release: `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `READ-ME-FIRST.md`, `docs/HANDOVER.md`, `docs/OWNER-RULES-LEDGER.md`. **Zero secrets** in any of them or anywhere in the repo. Date new entries.

## 7. Cost and stability
- **Look at each screenshot once.** Make a contact sheet or montage rather than many single looks.
- **Run long jobs in the background** (Playwright suites, image batches) and poll; never block on them.
- **Save milestones** (a WIP archive of the working tree) after each meaningful step so a crash or restart resumes cleanly.
- **Status updates:** send quick inline status updates while long tasks run in the background, unless Alex overrides for an overnight batch with one all-in morning report.
- **Check subscription usage before each major building block** (art generation, full suites). If usage is very high, push/save verified partial work and pause cleanly.

## 8. Copy guardrails
- Never write the two banned "source-of-material" disclaimers (the exact regex is in `tools/test_v1.py` function `greps` and in `tools/test_stage_m1.py`). **Extra-credit material is labelled `BONUS:` alone.**
- **No `VECTOR` badges.**
- Teen level, no talking down, no rote (no chants, jingles, FOIL, 40-problem drills). Calculus vocabulary stays out of Chapter I.

## 9. Math integrity
- **Every vaulted theorem is true and every proof is valid.** Tested-but-unproved claims (Collatz, Goldbach, twin primes, odd perfect numbers) are never vaulted; they live on the Finale's OPEN PROBLEMS SHELF.
- `python3 tests/verify_math.py` must pass with **zero wrong keys**.
- **KaTeX is vendored offline** (`assets/vendor/katex`). Zero `.katex-error` on any page; `node tools/check_tex.js tools/tex-assay.json` reports bad 0. **Zero runtime external requests**, online or offline.
- **Show, don't tell:** interactive, hands-on math visuals and explanation pop-ups wherever they help; diagrams are precise coded SVG, never cartoonish.

## 10. Security
- **Passcodes are stored as hashes only**, SHA-256 of `tpf|<role>|<trimmed passcode>`, in `assets/js/admin-hashes.js`. **Never write a plaintext passcode or token anywhere** (files, docs, commits, logs, test fixtures, reports).
- The shipped file holds the **real Demo hash** and a **placeholder Professor hash** (Professor mode is configured later).
- `tools/inject_hashes.py` rewrites **BOTH** hashes. Re-inject the Demo hash (env `TPF_DEMO_PASSCODE` plus `TPF_ADMIN_PASSWORD`) after using it, or restore the file from git. The plaintext comes from **Alex**, never from the repo.
- The real Demo passcode only ever enters a test through the environment variable `TPF_DEMO_CHECK` at runtime.

## 11. Art rules
- **Generate directly at the exact slot size**, crisp at 2× Retina. **Never crop**, and never generate 2×2 or multi-panel sheets to crop. The current plates are 960x720 (generated at 1152x864, Lanczos-downscaled).
- **Lab scenes** (modern cast) get the **Avram canonical refs**, the **cast refs** (as the cast composite) and the **style swatch v2**.
- **Historical-only scenes** get **NO Avram refs** and the prompt includes **"NO modern people, NO teenagers"**.
- **Zero text, numbers or logos** in generated art; exact geometry is coded SVG, never painted.
- **Only Avram has blue hair.** **Iris is female**, about 17, black hair in a bun, indigo hoodie. Kit Lemma looks nothing like Avram.
- **Every chapter has opening and closing art**, and every lesson on a chapter landing view has a proper thumbnail.
- **Keep a dual backup of all art** (the repo's `production/art/` plus a second copy on your computer/store).
- The image generator takes **at most 4 reference images per call**: use the **cast composite** (`production/art/tools/make_composite.py`).
- No real photographs of real people in this repo, ever. Canonical refs: `refs/` (see skill `kids-character-kit`).

## 12. UI rules
- **Font floor: nothing below 16 px on screen**; touch targets at least 44 px. Alex said the text size is right; do not change it.
- **Zero-scroll, iPad-first stage**: every screen fits one iPad viewport with no page scroll (checked at 1024×768, 1180×820, 1366×1024 and 1440×900).
- **Navigation is ← dots → with an n/N counter**, with a clear next action.
- **Icons are consistent on all tabs** (`assets/js/icons.js`, via `TPF.icon(name)`).
- **Navy dark Chalk & Brass theme**; use palette variables, not literal colours. WCAG AA contrast is audited.

## 13. Personal tie-ins
Ice hockey is the primary tie-in; volleyball and drums are secondary; video games stay core (levels, par, stars, unlocks).

## 14. Hosting
**GitHub Pages from `main` root** with `.nojekyll`, repo `albucur/the-proof-foundry`. Vercel is only a fallback if Alex says so.

## Privacy rules for this public repo
No passcodes or tokens, no email addresses, no account IDs, no real photos of real people, no school name or country, no home city, no ages beyond "a teen". Avram's first name and the cartoon character are fine (they are already on the site). Old storage paths may be mentioned only as history, never as access instructions.
