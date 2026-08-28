# Feature record format

One file per user-visible feature: `doc/features/NNNN-<slug>.md`, numbered sequentially (`0001-…`, `0002-…`).
Written in the user's language.
Strictly implementation-free — the prototype code is the implementation reference; the record carries only what the code cannot say.

## Structure

```md
# {Feature name}

## What it is

{One paragraph. User-visible behavior only.}

## Why

{The intent and any deliberate choices, in the user's reasoning.
Include rejected alternatives if the user mentioned them.}

## Must survive

{Behaviors and details the development team may not change during the rewrite.}

## Flexible

{Things the user does not care about — explicit license for the team to redesign.}

## Open questions

{Gaps not yet resolved with the user. Empty sections above are listed here.}
```

## Rules

- **Keep sections in the user's words.** Sharpen fuzzy terms via the glossary, but never translate or technify.
- **Update, don't append.** When the user changes their mind, rewrite the affected section; the latest statement wins.
- **An empty section is a queued question.** Note it under **Open questions** and ask at the next natural pause (or relentlessly during handover).
- **Link glossary terms** to `doc/CONTEXT.md` on first use in a record.
