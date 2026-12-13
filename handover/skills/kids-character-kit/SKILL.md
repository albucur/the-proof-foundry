---
name: kids-character-kit
description: >-
  Use whenever drawing, generating, or checking a picture of Avram (the cartoon
  teen hero with blue hair, drums) for Alex's projects, including The Proof
  Foundry: keep the same face across poses and scenes. Public-safe version for
  the Proof Foundry handover (Avram only).
---
# Character kit: Avram (public-safe copy for the Proof Foundry repo)

*Adapted 2026-12-13 from the owner's private kit. This copy covers only the **cartoon** Avram who already appears on the public site. It contains no photographs, no other family members and no personal details. If Alex has a private fuller kit, he will supply it separately (see `handover/OWNER-MUST-SUPPLY.md`).*

Lock Avram's face to Alex's approved pictures. **Never invent a likeness from a description.**

## Where the files are (in this repo)
- Canonical refs (illustrations, Alex: "I love these"): `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`.
- Approved model sheets: `refs/model-sheet-avram.jpg` (lab look), `refs/model-sheet-iris.jpg`, `refs/model-sheet-kit-lemma.jpg`; also under `production/art/ch1/model-sheets/` with the cast composite and the troublemakers and historical sheets.
- Style swatch: `refs/tpf-style-swatch-v2.jpg`.

## Every new image of Avram
1. Confirm the canonical files exist and open. If a needed ref is missing, stop and tell Alex; do not generate a stand-in.
2. Pass **both canonicals** as references (generators accept at most **4** reference images per call: swatch + 2 Avram canonicals + cast composite is the proven set).
3. In the prompt name the locked traits and the new pose/scene/clothes, and say to keep the same face, age, hair and skin as the references. Do not describe a new face.
4. Style: warm illustrated cartoon / painted anime, **not photoreal**, matching the canonicals (for The Proof Foundry, the Chalk & Brass Foundry swatch).
5. After generating, look once and compare to the canonicals: age, hair, skin, eyes, brows, face shape. If it drifted, regenerate once or twice, then keep the closest or report the miss.
6. Save keepers under `production/art/<chapter>/` with the prompt used.

## Locked look
**Avram:** a teen; lean face, tan-olive skin, swept dark hair with a **bright blue top**, dark brows, big grin. Default red long-sleeve in the canonicals. Foundry **lab look**: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a small roll of white hockey tape on the apron strap. **Avram is the only character with blue hair.**

## Hard rules
- No logos, no readable fake text, no numbers in generated images.
- Drum kit drawn correctly (sticks in hands, no fake badges on the toms).
- Do not publish, post or send pictures anywhere unless Alex explicitly asks. Never place a real photograph of a real person in the public repo.
