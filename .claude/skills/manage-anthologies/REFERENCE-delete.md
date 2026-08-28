# Delete a Story

Precondition: a story must go — usually because the component feature it demos was removed.

## 1. Delete the artifacts

Remove the `.story.vue` file and its H2 section from the anthology.

## 2. Re-home owned concepts

Run the reverse map of [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md): every concept
the dead section owned either moves to a surviving section that touches it (update all anchor
links), or — if the concept left with the feature — its anchor sentences in surviving sections
are deleted too.

## 3. Prune Story Assets and Story Setups by import count

Story Assets are consumed only by sibling stories, so the export contract is intra-anthology:

- An export with **zero remaining importers** inside the `doc/` folder is deleted.
- Anything still imported by a surviving story is untouched — never change or remove it.
- A `.story-asset.*` file with zero importers is deleted whole.

The same applies to kit-local `.story-setup.ts` files (registered via side-effect import):
zero remaining importing stories → delete the setup. Shared setups living up the path
(e.g. `src/kits/doc/base.story-setup.ts`) may have importers outside this anthology — check
repo-wide before touching them.

## 4. The anthology outlives its last story

Deleting the last story leaves the anthology standing with its intro and `## API` section. An
anthology is deleted only when its component is — one Anthology per component means the page's
existence tracks the component, not the story count.

## 5. Verify

Run the verification commands from [SKILL.md](SKILL.md).
