# Engineering, Hosting, QA & Milestone Roadmap

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 8, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

### 8.1 Architecture & hosting

- **Repo:** albucur/the-proof-foundry (public). **Hosting:** GitHub Pages from main, root folder, with .nojekyll. Not Vercel.
- **URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Stack:** 100% static, offline-first HTML/CSS/JS, no build step, no CDNs; service worker sw.js with cache tpf-vN and TPF_BUILD; save key tpf.v1.
- **Math rendering:** vendored KaTeX in assets/vendor/katex/ + assets/js/math.js.
- **Touch & layout:** html{font-size:114%}, touch targets ≥ 44 px, iPad Safari landscape-first with portrait kept.
- **Save code:** TPF1.<base64url>.<6-hex CRC-32>.
- **Professor & Demo modes:** SHA-256 passcode hashes only (never plaintext), banner height via --banner-h, SHOW ANSWERS + PLUG THEM IN, magic link ?demo=<passcode>.

### 8.2 Quality gates


| **Gate** | **Requirement** |
|---|---|
| Symbolic math | tests/verify_math.py (sympy) checks every checkride item (200 seeds), Bench Check challenge, toy target, Forge Job, counterexample, mod table, mc trap and proof_strip chain |
| Playwright, 4 viewports | 1024×768, 1180×820, 768×1024, 1440×900; zero horizontal overflow |
| Rendering | Zero .katex-error on every page |
| Network | Zero external requests, online and offline |
| Art | Mandatory dual backup: persistent store + staging branch |
| Release | Clean-clone builds in a fresh build folder; overlay tarball + .sha256 + .manifest.txt in the store |
| Publish | Direct publish from the bot's own computer with the vault GitHub token, only after the owner says “publish” (superseded the earlier cloud-agent flow on 2026-12-24); clean publish report without SHAs or hashes |


### 8.3 Milestone roadmap


| **Milestone** | **Scope** |
|---|---|
| **M0** | This proposal: concept & architecture; approval by numbered reply |
| **M1** | Engine (hub, vault, CODEX, IRIS ASKS, GRAPH PRESS core, save, Professor/Demo, sw.js) + Chapter 0 · Bench Check + Shelf I, model sheets |
| **M2–M9** | One shelf per milestone: II, III, IV, V, VI, VII, VIII, IX (each with toys, Forge Jobs, CODEX, checkride pool, art, tests) |
| **Final** | Finale (REMOVE ONE AXIOM, ALL-UP TEST, OPEN PROBLEMS SHELF) + teaser + audit / review PDFs with the combined Quick Index |


