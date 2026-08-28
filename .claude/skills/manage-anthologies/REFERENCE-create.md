# Create an Anthology

Precondition: the component has no `<bc-name>.anth.md`. Product of this path: the anthology,
its first stories, and their Story Assets — all in the component's `doc/` folder.

## 1. Survey the component surface

Read the component's public surface: props, events, slots, exported helpers/types. Only what
works **today** counts — half-finished surfaces get no story (hard rule 4).

## 2. Derive the story roster

One story per concept a _consumer_ configures or wires — data relations and interactions.
Apply the roster defaults from [SKILL.md](SKILL.md): fold emergent behavior into the story
where it becomes visible; internal/technical features get at most an intro sentence; one story
spans all axes/variants of a concept.

Order the roster as a progressive build-up: most-basic first, then data/structure concepts,
then interactions.

## 3. Glossary gate

List the terms the prose will need beyond backticked API identifiers. Any term no glossary
(component `doc/CONTEXT.md`, [Demo System glossary](../../../libraries/vitepress-theme/doc/CONTEXT.md),
[Documentation context](../../../.vitepress/doc/CONTEXT.md), or a parent context) defines → STOP. Strongly suggest a `/handoff` to a grilling session
(`/grill-with-docs`) to ratify the terms, then resume here. Never coin a term, never write
prose using an unratified term.

## 4. Pick the Running Example

One example domain that all roster stories can share (pivot table: teams × quarters revenue,
product slices). Prefer a domain every planned story can extend; a second domain is a last
resort for features the Running Example genuinely cannot express.

## 5. Scaffold and write

- `<bc-name>.anth.md`: frontmatter `title`, H1, short intro (what the component is + its core
  usage idea; no architecture essay), one H2 per story in roster order, `## API` with
  `<ApiTable>` last.
- Stories: `<bc-name>.<story-id>.story.vue` per the Story ID rule. Copy the structural skeleton
  of the minimal exemplar (`bc-example-button/doc/`), not its content.
- Data into a shared `<domain>.story-asset.ts` with named exports per dataset (default).
  Extension follows content: pure fixture data may be `.story-asset.json`, a helper
  sub-component is `.story-asset.vue`.
- Prose per [REFERENCE-prose.md](REFERENCE-prose.md); ownership per
  [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md) — with no existing sections the map
  starts empty, but concepts still get exactly one owner across the sections being written.

## 6. Verify

Run the verification commands from [SKILL.md](SKILL.md).
