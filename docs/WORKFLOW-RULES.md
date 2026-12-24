# WORKFLOW RULES · The Proof Foundry

*Dated 2026-12-13 · owner: Alex Bucur · non-negotiable. Every rule below came from the owner or is a standing guardrail he approved. If a rule seems to conflict with a task, stop and ask Alex; never quietly bend a rule.*

> **Update 2026-12-24** (ledger section E wins where the text below differs): publish directly from your own computer with the vault token, not through a cloud agent; keep two backup branches; the QA gate is the stage suites (HANDOVER §4), not `test_v1.py`; art is generated at slot size and never cropped.

## 1. Owner
**Alex Bucur is the owner everywhere**: README, STATUS, docs, footer, credits, commit messages. An earlier default pseudonym in the M0 proposal was overridden by Alex on 2026-12-13. The words that pseudonym used must never appear in the repo (`tools/test_v1.py` greps for them).

## 2. Milestone gate
- **Nothing is built until Alex approves the plan.** Present a short numbered plan (scope, art budget, risks, open questions with recommended defaults) and wait for his reply by number.
- Use **conservative numbered milestones** (M0 concept, M1 engine + Chapter I, M2–M9 one shelf each, Final). Each milestone is built, tested and packaged complete.
- **Never publish a partial milestone.** Work in progress is saved as a backup archive on your own computer, not on `main`.

## 3. Where work happens (and the only job of the cloud agent)
- **Build, test, screenshot and visually review ONLY on your own computer** (your box/computer). Do not use a cloud coding agent to build, test, look at screenshots or "fix" things.
- A **cloud coding agent is used ONLY to publish a finished, verified archive**, in a **fresh, focused run per publish**. The run must:
  1. verify the archive's SHA-256 against the `.sha256` file;
  2. create and push `backup/main-<sha>` (the current `main` commit) before changing anything;
  3. replace `main`'s contents with the archive, **keeping its structure** (files at repo root, no wrapper folder; remove files no longer in the archive);
  4. commit and push to `main`;
  5. make a **follow-up commit that updates `STATUS.md`** (published version, date);
  6. check the live site returns **HTTP 200** and that `sw.js` shows the new cache version (`tpf-vX.Y.Z`).
- **Clean reports omit SHAs and hashes** unless something failed. The ready-to-paste prompt is in `handover/PUBLISH-PROMPT-TEMPLATE.md`.

## 4. Never push to main without Alex's explicit OK
Publishing is externally visible. Wait for Alex to say "publish" (or equivalent) for that specific release. Standing permission does not carry over to the next release. Also never send email or messages, post, purchase, or delete shared things without explicit approval.

## 5. Backups
Keep the **previous 1–2 backups** at all times: release archives (`site-vX.Y.Z.tar.gz` + `.sha256` + `.manifest.txt`) and `backup/main-<sha>` branches. **Ask Alex before the first prune.** (As of v1.1.2 there are three backup branches awaiting his OK to prune; see STATUS.)

## 6. Living docs are always current
Update with every release: `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `READ-ME-FIRST.md`, `docs/HANDOVER.md`, `docs/OWNER-RULES-LEDGER.md`. **Zero secrets** in any of them or anywhere in the repo. Date new entries.

## 7. Cost and stability
- **Look at each screenshot once.** Make a montage rather than many single looks.
- **Run long jobs in the background** (Playwright suites, image batches) and poll; never block on them.
- **Save milestones** (a WIP archive of the working tree) after each meaningful step so a crash or restart resumes cleanly.
- **Ping Alex only at real milestones**, at most every 10–20 minutes unless something is important.
- **Check subscription usage before big batches** (art generation, full suites). Use small batches when usage is high; stop and report if exhausted.

## 8. Copy guardrails
- Never write the two banned "source-of-material" disclaimers (the exact regex is in `tools/test_v1.py` function `greps`; they claim something is "not in" or "outside" the anchor book). **Extra-credit material is labelled `BONUS:` alone.**
- **No `VECTOR` badges.** The badge set is `CONTRADICTION`, `INVARIANT`, `PIGEONHOLE` for Chapter I; later chapters add their own, never a vector one.
- Teen level, no talking down, no rote (no chants, jingles, FOIL, 40-problem drills). Calculus vocabulary stays out of Chapter I (the test greps for it).

## 9. Math integrity
- **Every vaulted theorem is true and every proof is valid.** Tested-but-unproved claims (Collatz, Goldbach) are never vaulted; they live on the OPEN PROBLEMS SHELF.
- `python3 tests/verify_math.py` must pass with **zero wrong keys** (sympy + networkx check of every answer key, 200 seeds per checkride item).
- **KaTeX is vendored offline** (`assets/vendor/katex`). Zero `.katex-error` on any page; `node tools/check_tex.js tools/out-tex.json` reports bad 0. **Zero runtime external requests**, online or offline.

## 10. Security
- **Passcodes are stored as hashes only**, SHA-256 of `tpf|<role>|<trimmed passcode>`, in `assets/js/admin-hashes.js`. **Never write a plaintext passcode or token anywhere** (files, docs, commits, logs, test fixtures, reports).
- The shipped file holds the **real Demo hash** and a **placeholder Professor hash** (Professor mode is configured later, once there are saved games and scores to watch).
- `tools/inject_hashes.py` rewrites **BOTH** hashes. Running it on the shipped file would replace the real Demo hash with a random one. Re-inject the Demo hash (env `TPF_DEMO_PASSCODE` plus `TPF_ADMIN_PASSWORD`) after using it, or restore the file from the release archive. The plaintext comes from **Alex**, never from the repo.
- `tools/test_v1.py` swaps in random dev hashes while it runs and restores the shipped file afterwards; the real Demo passcode only ever enters a test through the environment variable `TPF_DEMO_CHECK` at runtime.

## 11. Art rules
- **Lab sheets** (modern cast) get the **Avram canonical refs**, the **cast refs** (as the cast composite) and the **style swatch**.
- **Historical-only sheets** get **NO Avram refs** and the prompt includes **"NO modern people, NO teenagers"**.
- **Zero text, numbers or logos** in generated panels (every prompt carries the full NO-TEXT clause; exact geometry is coded SVG, never painted).
- **Only Avram has blue hair.** **Iris is female**, about 17, black hair in a bun, indigo hoodie. Kit Lemma looks nothing like Avram.
- **Keep a dual backup of all art** (the repo's `production/art/` plus a second copy on your computer/store).
- The image generator takes **at most 4 reference images per call**: use the **cast composite** (`production/art/tools/make_composite.py`).
- No real photographs of real people in this public repo, ever.

## 12. UI rules from Alex (v1.1)
- **Every story panel plus its text fits on one iPad screen with no scroll** (the fit gate in `tools/test_v1.py` at 1024×690 and 1180×740).
- **Do not change the text size.** Alex said the text size is right.
- **Navigation is ← dots → with an n/N counter** (Oil-and-Water style), panel ID chip over the art.
- **Icons are consistent on all tabs** (one icon per concept in `assets/js/icons.js`, via `TPF.icon(name)`).
- **Navy dark theme**; palette variables live in `assets/css/shared.css`. Use variables, not literal colours. WCAG AA contrast is audited.

## 13. Personal tie-ins
Ice hockey is the primary tie-in; volleyball and drums are secondary; video games stay core (levels, par, stars, unlocks).

## 14. Hosting
**GitHub Pages from `main` root** with `.nojekyll`, repo `albucur/the-proof-foundry`. Vercel is only a fallback if Alex says so.

## Privacy rules for this public repo
No passcodes or tokens, no email addresses, no account IDs, no real photos of real people, no school name or country, no home city, no ages beyond "a teen". Avram's first name and the cartoon character are fine (they are already on the site). Old storage paths may be mentioned only as history, never as access instructions.
