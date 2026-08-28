# Update an existing Story

Precondition: the story exists and needs revision — the component's API or behavior changed,
the story drifted from the quality bar, or the prose is wrong.

## 1. Diagnose the drift

Compare the story and its section prose against the component surface **as it works today**
and against the quality bar in [SKILL.md](SKILL.md). Typical drifts: renamed/removed props,
changed behavior the prose still claims, data too small to show the feature, dead knobs.

## 2. Scope the run

An update run touches the story, its Story Asset exports, its Story Setups, and its H2
section. Sibling sections
may only be edited under the relocation license of
[REFERENCE-ownership-map.md](REFERENCE-ownership-map.md) — no other rewriting, no style drift.

## 3. Revise

- Bring the story back to demoing what works today — never keep aspirational API (hard rule 4).
- Story Asset exports are a contract: extend for new needs; never change an export a sibling
  story imports. If the update makes an export unused by everyone, it may be removed (the
  zero-importers rule of [REFERENCE-delete.md](REFERENCE-delete.md)).
- Re-run the ownership map when the prose's concepts change; keep every claim verifiable in
  the rendered story per [REFERENCE-prose.md](REFERENCE-prose.md).
- Glossary gate applies to new prose: an undefined term → STOP and suggest a `/handoff` to a
  grilling session.

## 4. Verify

Run the verification commands from [SKILL.md](SKILL.md).
