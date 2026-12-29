# OWNER RULES LEDGER · The Proof Foundry

*Last updated 2026-12-29 · owner: Alex Bucur.* Every decision and standing rule, with its date. A build must satisfy all of them. Rules about how to work are in full in `docs/WORKFLOW-RULES.md`; this ledger is the decision record. New decisions go at the bottom of the matching section with the date and who decided (Alex unless stated).

## A. Standing rules and guardrails
| # | Date | Decision |
|---|---|---|
| A1 | 2026-12-13 | **Owner:** Alex Bucur appears as owner everywhere (README, docs, footer, credits). The M0 proposal's default of a pseudonym in public docs was **overridden**: use Alex Bucur. |
| A2 | 2026-12-13 | **Copy guardrail:** the two banned "source-of-material" disclaimer phrases (exact regex in `tools/test_v1.py`) never appear anywhere; extra-credit material is labelled `BONUS:` alone; no `VECTOR` badges. |
| A3 | 2026-12-13 | **Mathematical integrity:** `tests/verify_math.py` (sympy + networkx) passes with zero wrong keys; vendored KaTeX with zero `.katex-error`; zero runtime external requests, online or offline. Tested-but-unproved claims are never vaulted. |
| A4 | 2026-12-13 | **Security:** passcodes exist only as SHA-256 hashes (`tpf|<role>|<trimmed>`) in `assets/js/admin-hashes.js`; never plaintext anywhere. |
| A5 | 2026-12-13 | **Hosting:** GitHub Pages from `main` root with `.nojekyll` at https://albucur.github.io/the-proof-foundry/index.html (public repo `albucur/the-proof-foundry`). Not Vercel unless Alex says so. |
| A6 | 2026-12-13 | **Version stamp:** each release shows its version (build label `build vX.Y.Z`, `STATUS.md`, service worker cache `tpf-vX.Y.Z`). |
| A7 | 2026-12-13 | **Audience:** written for Avram, a teen: full teen level, no talking down; calculus vocabulary stays out of Chapter I. |
| A8 | 2026-12-13 | **Release hygiene:** QA gate 100% green before any package; living docs updated every milestone; backups per E11. |
| A9 | 2026-12-13 | **Approvals:** milestone gate (no build without Alex's approved plan, numbered, conservative); never publish a partial milestone; push to `main` and any other externally visible action only on his explicit OK. |
| A10 | 2026-12-13 | **Where work happens:** build, test, screenshot and visually review only on the bot’s own computer; publishing per E12. Clean reports omit SHAs and hashes. |
| A11 | 2026-12-13 | **Cost and stability:** look at screenshots once, long jobs in the background, save milestones, ping Alex only at real milestones (at most every 10–20 min unless important), check usage before big batches. |
| A12 | 2026-12-13 | **Privacy of the public repo:** no passcodes/tokens/emails/account IDs, no real photos of real people, no school name or country, no home city, no ages beyond "a teen". |

## B. Concept, cast and structure (M0, approved 2026-12-13 "all defaults" unless noted)
| # | Decision |
|---|---|
| B1 | **Examiner:** Iris, "Inspector of Reasoning, Invariants & Spoofs" (female, about 17, black hair in a bun, indigo hoodie, brass stylus). Examiner look (glasses low, hair pinned up, clipboard) appears ONLY on The Assay (renamed 2026-12-24, E7). |
| B2 | **Intern:** Kit Lemma (about 19; wrong in a new way each chapter, right when it counts). |
| B3 | **Guide and keeper:** **Archie** (Archimedes's hologram) enters in **Chapter III** and guides the rest of the game; **Uncle Paul** (Erdős) appears **only** around The Book tier and The Book vault. |
| B4 | **Tiers:** the original four-tier names (Sketch, Workbench, Theorem, The Book) survive as zone names; the tier meanings are superseded by E7. |
| B5 | **Structure:** **nine chapters + a Finale**; Finale = the Dependency Map, The Master Stamp, the Open Problems Shelf (revised 2026-12-24, E6/E7). Shelf titles: I The Liar's Workshop · II Algebra You Can See · III Line Meets Circle · IV One Clever Line · V The Spinning Circle · VI The Undo Machine · VII Clock Codes · VIII Networks & Chance · IX Taming Infinity. |
| B6 | **Calibration:** Algebra I / intro Geometry baseline; anything beyond is flagged `heavy:1` (data only, hidden from the student); advanced proof techniques `adv:1`. |
| B7 | **Anchor text:** Lockhart's *Measurement* is the spirit/spine; one Gamow (Geo) cameo only, at Hilbert's Hotel, cued as `BONUS:`. |
| B8 | **Repo slug:** `albucur/the-proof-foundry`, public. |
| B9 | **Chapter 0 · Bench Check:** first-launch offer (equal-weight CALIBRATE THE BENCH / SKIP TO SHELF I) plus a hub tile; nine brass instruments; never a gate. **Decided 2026-12-13: backfilled after Chapter I** (hub tile wired but disabled in v1). |
| B10 | **Complex numbers as rotation:** one short `BONUS:` lesson in **Chapter V** with the QUARTER-TURN DIAL. |
| B11 | **Forge Jobs** exist from **Chapter I** onward (free entry, no multiple choice). |
| B12 | **Optional booster shelf** if a STRETCH lesson proves too hard: **Extra Castings**. |
| B13 | **Avram refs:** reuse the two canonical cartoon refs (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`). |
| B14 | **Troublemakers:** The Pattern-Jumper (leaps from examples to a "law"), The Diagram-Faker (secretly special figures; Ch IV), The Zero-Divider (sneaks division by zero), Ouro (circular reasoning; the coiled serpent). |
| B15 | **Artifacts:** the **Proof Vault** (nine shelves, gold THEOREM VAULTED plates, UNBREAKABLE ✓ stamp per shelf) and the **Scrap Heap** (pinned broken conjectures with killer counterexamples). |
| B16 | **Sister app:** *Build the Suit* (physics), `albucur/physics-workshop`, whose workflow, UX and QA this project inherits. |
| B17 | **Personal tie-ins (Chapter I script, 2026-12-13):** ice hockey primary; volleyball and drums secondary; video games core. |

## C. Art decisions
| # | Date | Decision |
|---|---|---|
| C1 | 2026-12-13 | **Style swatch v1 rejected as too dark; swatch v2 approved** (bright, high-key Chalk & Brass Foundry). |
| C2 | 2026-12-13 | Lab sheets: Avram canonical refs + cast refs (composite) + swatch. Historical-only sheets: no Avram refs, "NO modern people, NO teenagers". Max 4 refs per generator call. Zero text/numbers/logos. Dual backup of all art. |
| C3 | 2026-12-13 | Chapter I art accepted with known minor flaws (listed in `PATCH-LIST.md` and `docs/ch1-ART-REVIEW.md`); four optional rerolls pending. |

## D. Build and UI decisions
| # | Date | Decision |
|---|---|---|
| D1 | 2026-12-13 | **v1.1 UI (Alex feedback):** every story panel plus its text fits one iPad screen, no scroll (fit gate at 1024×690 and 1180×740); text size is right, do not change it; navigation ← dots → with n/N like the Oil-and-Water sample but on dark; icons on all tabs, consistent across the app; navy dark theme. |
| D2 | 2026-12-13 | **v1.1.1:** the real **Demo** passcode hash is shipped (hash only; plaintext known only to Alex). **Professor mode deferred** until there are saved games and scores to watch; its hash stays a placeholder. |
| D3 | 2026-12-13 | **v1.1.2:** zero-start handover pack (this release): docs, toolchain, art pipeline and skills brought into the repo so a bot on another account can continue. |
| D4 | 2026-12-13 | Professor passcode later. Backup handling is now E11. |
| D5 | 2026-12-24 | **v2.0.0-alpha:** Chalk & Brass stage is `index.html`; `stage.html` and the old student pages redirect into it. |

## E. Decisions of 2026-12-24 (Alex)
| # | Decision |
|---|---|
| E1 | **Art is generated directly at its slot size** (crisp at 2×). No 2×2 sheets and no cropping, ever. |
| E2 | **Font floor:** nothing below 16 px on screen; zero-scroll, iPad-first stage. |
| E3 | **Every chapter has opening and closing art**, and every story or lesson on a chapter landing view has a proper thumbnail. |
| E4 | **Diagrams and math visuals are precise and never cartoonish.** If one cannot be made right, it is not used. |
| E5 | **Interactive math pop-ups and hands-on visuals** wherever they help (the Build the Suit standard: scrub a curve, move a point on a circle). |
| E6 | **Retired:** the rule-switch toy feature ("Break One Rule") and the "REMOVE ONE AXIOM" finale. Counterexamples, contradictions and Scrap Heap pins stay. |
| E7 | **The assessment is The Assay**, four tiers: Conceptual Check, Straightforward Application, Multi-Theorem / Recursive Synthesis, Creative Construct. Aims: about 80% (Tiers 1–2), 70% (Tier 3), 55–65% (Tier 4), then tune from play. The finale exam is **The Master Stamp**. |
| E8 | **The player’s name is chosen by the player; the default is "Avi".** No hardwired name in code or dialogue. |
| E9 | **Ice hockey** is the primary tie-in. |
| E10 | **Overnight batches** run independently with one all-in Morning Report listing every judgment call; check usage before each batch and stop around 80%. |
| E11 | **Two backup branches** are kept. |
| E12 | **Publishing is done directly from the bot’s own computer** with the vault GitHub token, on Alex’s "publish". For the 2026-12-24 overnight batch he also said to push verified backups and the latest verified build to `main`. |
| E13 | 2026-12-24 | **Full-course publish:** Alex said "publish" for the complete course (Shelves 0 to IX plus The Finale) and "Prune oldest third", so the release is v2.7.0-full-course and only the latest two backup branches and two release archives are kept. |

## F. Handover refresh of 2026-12-29
| # | Date | Decision |
|---|---|---|
| F1 | 2026-12-29 | **Zero-start handover for a bot on another account:** Alex asked for a handover a brand-new bot with no context and no files can start from. Docs and handover kit refreshed; E11 (latest two backups) and E12 (direct publish from the bot's own computer with the vault token, now named `PROOF_FOUNDRY_GITHUB_TOKEN`) restated everywhere, replacing leftover cloud-agent publish text. Live site runtime unchanged. |
