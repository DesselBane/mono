# Add a Story to an existing Anthology

Precondition: `<bc-name>.anth.md` exists; the story does not.

## 1. Read the anthology as it stands

Read the anthology, every sibling story, and the Story Assets. The new story copies the
sibling-story structure — the established minimum is the template, deviations need a concrete
reason.

## 2. Confirm the story deserves to exist

Apply the roster defaults from [SKILL.md](SKILL.md): the concept must be something a consumer
configures or wires, working today. Emergent behavior folds into an existing story instead;
half-finished surfaces get nothing.

## 3. Glossary gate

Same as create: any needed term no glossary defines → STOP and strongly suggest a `/handoff`
to a grilling session first. Never coin a term.

## 4. Build the ownership map

Run [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md). Decide which concepts the new
section will merely anchor-link, which it may claim, and whether it should take ownership of a
concept currently explained elsewhere (relocation — the only licensed edit to sibling
sections).

## 5. Place and write

- Insert the H2 at its progressive-build-up position (basic → data/structure → interactions),
  not at the end; `## API` stays last.
- Story ID per the Story ID rule; extend the Running Example rather than inventing new data flavor.
- Extend the shared Story Asset with new named exports — existing exports are a contract,
  never change them.
- Keep mandatory-option boilerplate visible with its short pointer comment.
- Prose per [REFERENCE-prose.md](REFERENCE-prose.md).

## 6. Verify

Run the verification commands from [SKILL.md](SKILL.md).
