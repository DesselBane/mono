---
name: manage-anthologies
description: Create, extend, update, or delete a component's Anthology and its Stories in the Demo System (.anth.md / .story.vue / .story-asset.* files in the component's doc/ folder).
disable-model-invocation: true
---

# Manage Anthologies

Writes and maintains Demo System Anthologies. The canonical language and conventions are NOT
restated here — read them first:

- [Demo System glossary](../../../libraries/vitepress-theme/doc/CONTEXT.md) — canonical for all
  Demo System language: Demo System, Story, Story ID, Story Asset, Story Setup, Story Frame,
  Story Section, Appearance, Anthology, API Table, Maximize. Use these terms **exactly**;
  respect each term's avoid-list.
- [Documentation glossary](../../../.vitepress/doc/CONTEXT.md) — Explanation Ownership,
  Running Example.
- If the component has its own `doc/CONTEXT.md`, it wins for component terms.
- [ADR-054](../../../libraries/vitepress-theme/doc/adr/ADR-054-vitepress-custom-story-components-for-demo-docs.md) — the
  Demo System (`<Story>`, `<ApiTable>`, `findAnthologies`).
- [ADR-055](../../../libraries/vitepress-theme/doc/adr/ADR-055-story-assets-and-on-demand-source-tabs.md) — Story Assets
  and on-demand source tabs.
- [ADR-056](../../../libraries/vitepress-theme/doc/adr/ADR-056-story-frames-iframe-isolation-and-import-registered-story-setups.md) — Story
  Frames (iframe isolation) and Story Setups (`defineStorySetup`, registered via side-effect
  import).

Exemplars — point of reference for structure, never copy-paste content:

- Full-size: `libraries/design-system/src/kits/bc-pivot-table/doc/` (5 stories, shared
  asset, component glossary)
- Minimal: `libraries/design-system/src/kits/bc-example-button/doc/` (3 stories,
  per-story assets). Ignore its isolation-marker CSS files and test-only frontmatter — they
  exist for the Demo System's own e2e tests
  ([ADR-057](../../../libraries/vitepress-theme/doc/adr/ADR-057-test-demo-system-against-the-real-docs-site.md));
  never copy them into a real anthology.

## Mode detection

Route on what exists in the component's `doc/` folder:

| Situation                           | Path                                                   |
| ----------------------------------- | ------------------------------------------------------ |
| No `<bc-name>.anth.md`              | [REFERENCE-create.md](REFERENCE-create.md)             |
| Anthology exists, story is new      | [REFERENCE-add-story.md](REFERENCE-add-story.md)       |
| Story exists, needs revision        | [REFERENCE-update-story.md](REFERENCE-update-story.md) |
| Story (or feature) is being removed | [REFERENCE-delete.md](REFERENCE-delete.md)             |

Shared procedures used by the paths:

- [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md) — the Explanation Ownership procedure
- [REFERENCE-prose.md](REFERENCE-prose.md) — what good Anthology prose is

## Hard rules (never violate)

1. **Files**: `<bc-name>.anth.md`, `<bc-name>.<story-id>.story.vue`, `<name>.story-asset.<ext>`,
   `<name>.story-setup.ts` — all in the component's `doc/` folder (shared Story Setups may live
   up the path, e.g. `src/kits/doc/base.story-setup.ts`). One Anthology per component. Story ID = the code/feature
   name where one exists (`collapse`, `sort`), else the glossary term (`hierarchy-children`);
   prose headings stay human and need not match Story IDs word-for-word.
2. **Glossary gate**: never coin a term. If the prose needs a term no glossary defines, STOP
   writing and strongly suggest a `/handoff` to a grilling session (`/grill-with-docs`) to
   ratify the terms first, then resume here.
3. **`## API` with `<ApiTable>` is always the last section.**
4. **Never invent API**: a story demos what works today. Half-finished component surfaces get
   no story — defer rather than document aspiration.
5. **Story Asset exports and Story Setups are a contract**: never change or remove an export
   (or a setup) a surviving story imports. Extending is always fine; removing is only fine at
   zero remaining importers (see [REFERENCE-delete.md](REFERENCE-delete.md)).
6. **Explanation Ownership is enforced mechanically** — run
   [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md) before writing or removing prose.
7. **Data is plain**: hand-picked, internally consistent. No faker, no perf harnesses, no dead
   knobs.

## Defaults (follow unless you can state a concrete reason not to)

- **Progressive build-up**: one H2 per story — most-basic first, then data/structure concepts,
  then interactions.
- **Anthology opening**: frontmatter `title`, H1, then a short intro: what the component is and
  its core usage idea. The Anthology teaches usage, not internals — no architecture essay.
- **One story per concept a consumer configures or wires** (data relations, interactions).
  Emergent behavior with no authoring surface folds into the story where it becomes visible.
  Internal/technical features (layout math, aria) get no story — at most an intro sentence.
- **One story spans all axes/variants** a concept applies to, rather than multiplying stories.
- **One Running Example** across all stories; extend it before ever introducing a second domain.
- **One shared `<domain>.story-asset.ts`** with named exports per dataset (per-story assets are
  acceptable for tiny anthologies — see the minimal exemplar). The extension follows the
  content: pure fixture data may be `.story-asset.json`, a helper sub-component is
  `.story-asset.vue`.
- **Minimal-but-sufficient data**: small enough to read, big enough that the feature visibly
  does something (sorting needs rows that reorder; collapse needs nesting).
- **Story Setups only for environment wiring** a story cannot express itself (provides,
  registration). Setups stay coherent: kit-specific wiring gets its own setup in the kit's
  `doc/` folder — never widen a broader shared setup (like the design-system-wide base setup)
  for one kit's needs.
- **Headless/slot components**: the story hand-builds the missing UI in slots — minimal and
  readable; it teaches the API, not a design.
- **Mandatory-option boilerplate stays visible** in every story, with a short comment pointing
  at the section that explains it.

## Verification (every path ends here)

```bash
pnpm -w docs:build_        # NEVER `turbo docs:build` — broken repo-wide
pnpm -F <package> typecheck_
pnpm -F <package> lint_
```
