# Good Anthology prose

There are no length prescriptions — a section is as long as its concept requires. Quality is
defined by these six qualities, each checkable against the text:

1. **Define, don't narrate.** A section opens by defining its concept ("A Hierarchy Child is a
   section nested under a parent…"), never with meta-narration ("This story shows…", "In this
   example we…"). The `<Story>` tag below speaks for itself.
2. **Name the wiring.** The exact API surface the consumer touches appears as backticked
   identifiers (`sliceChildren`, `sort.getCellSortValue`, `toggleCollapse("slice")`) — the
   reader leaves knowing what to type, not just what exists.
3. **Illustrate from the Running Example.** Abstract statements get an immediate concrete
   anchor from the anthology's example domain ("e.g. a team's revenue split up by team member").
4. **Every claim is verifiable in the story below.** Prose only asserts what the rendered story
   visibly demonstrates ("visible below in the 'On leave' cell"). If the story doesn't show it,
   the prose doesn't say it. Self-check: for each claim, name the place in the story that shows
   it — a claim with no place gets cut or the story gets the missing data.
5. **State the negative space.** What the component deliberately does _not_ do — and the
   consumer therefore owns — is said outright ("ships no sort UI", "never draws content on its
   own").
6. **Every sentence is load-bearing.** No filler, no marketing adjectives, no restating the
   heading.

Tone: address "consumers" / "the reader", never "you". Use glossary terms exactly and respect
their avoid-lists. Concepts owned by another section get one linked sentence, not a
re-explanation — see [REFERENCE-ownership-map.md](REFERENCE-ownership-map.md).

Worked exemplar: `libraries/design-system/src/kits/bc-pivot-table/doc/bc-pivot-table.anth.md`.
