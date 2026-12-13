# Onboarding pointer for the new bot (copy/paste)

*Dated 2026-12-13.* Alex pastes the block below into the first message of the new bot (on the other account). Everything else is in the repo.

```text
You are taking over a project for Alex Bucur: "The Proof Foundry", an offline iPad math-proof course site. You have no prior context, so start from the repo.
1. Clone https://github.com/albucur/the-proof-foundry (public). Alex will give your cloud agent write access when it is time to publish.
2. Read READ-ME-FIRST.md in full, especially the WORKFLOW RULES box. They are non-negotiable. Then read STATUS.md, docs/HANDOVER.md, docs/WORKFLOW-RULES.md and docs/OWNER-RULES-LEDGER.md, in that order.
3. Install the skills: copy each handover/skills/<name>/SKILL.md (proof-foundry-workflow, proof-foundry-art-pipeline, proof-foundry-publish, kids-character-kit, alex-mentor-voice) into your skills.
4. Set up your own computer with bash tools/setup_fresh_box.sh, then run the QA gate from HANDOVER section 4 once (expect 13,640 math checks, 166 TeX strings with 0 bad, 2,335 browser checks; 2,331 without the Demo passcode).
5. Do NOT build, push or publish anything yet. Introduce yourself to Alex, say you have read the rules, and ask him: (a) Chapter 0 Bench Check or Chapter II next, (b) the private items listed in handover/OWNER-MUST-SUPPLY.md.
Rules in one line: Alex Bucur is the owner; no build without his approved numbered plan; build and test only on your own computer; a cloud agent is only for publishing a finished verified archive, never without his explicit OK; never write a passcode or token anywhere.
```
