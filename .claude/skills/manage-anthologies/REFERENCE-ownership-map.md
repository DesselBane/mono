# The Explanation Ownership procedure

[Explanation Ownership](../../../.vitepress/doc/CONTEXT.md) is a hard rule: each concept is
explained in exactly one section; every other section that touches it gets a single sentence
with an in-page anchor link to the owner. This procedure makes the rule mechanical. Run it
BEFORE writing, revising, or removing any section prose.

## Build the map

1. Read every existing H2 section of the anthology.
2. For each section, list the concepts it _explains_ (defines, motivates, or walks through) —
   as opposed to concepts it merely anchor-links.
3. The result is a concept → owning-section map. Example from the pivot table:
   mandatory-sort-stanza → Sorting; Aggregation Section → Collapsing & Expanding.

A concept explained in two sections is an existing violation — fix it as part of the current
run by picking the better owner and shrinking the other to an anchor sentence.

## Consult the map (writing a section)

For each concept the new or revised section touches:

- **Owned elsewhere** → write one forward-referencing sentence with an in-page anchor link
  (`see [Sorting](#sorting)`). Nothing more.
- **Unowned** → the section may claim it: explain it fully here; future sections must link.

## Relocation (narrowly licensed)

When a new section is the natural owner of a concept currently explained elsewhere (e.g. "Basic"
had to explain the mandatory-sort stanza until a "Sorting" story arrived), relocate:

1. Move the explanation into the new owning section.
2. Shrink the old owner to a single anchor-linked sentence.

This is the ONLY license to edit sibling sections during an add/update run — ownership moves
and their anchor sentences. No other rewriting, no style drift.

## Reverse map (deleting a section)

Every concept the dead section _owned_ must be re-homed:

- A surviving section touches the concept → move the explanation there; update all anchor
  links to point at the new owner.
- The concept leaves with the feature → delete its anchor sentences from all surviving
  sections too.
