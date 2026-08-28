---
name: manage-adr
description: "Create, update, or renumber Architectural Decision Records (ADRs). Use when writing a new ADR, when a decision recorded in an ADR changed (e.g. flipped by a review finding), when two ADRs share the same number, or to lint ADR numbers for duplicates."
---

# Manage Architectural Decision Records

ADRs live in `doc/adr/` folders (root plus per-package — see `CONTEXT-MAP.md`).
Numbers (`ADR-NNN`) must be unique across the entire monorepo; order carries no meaning — the Date answers "when was this decided".

Classify the request into exactly one branch and follow that file:

| Branch   | Trigger                                           | File                         |
| -------- | ------------------------------------------------- | ---------------------------- |
| Write    | A new decision needs recording                    | [WRITE.md](./WRITE.md)       |
| Update   | An existing ADR's decision changed or was flipped | [UPDATE.md](./UPDATE.md)     |
| Lint     | An explicit check for ID problems, find-only      | [LINT.md](./LINT.md)         |
| Renumber | Duplicate ADR numbers noticed, to be resolved     | [RENUMBER.md](./RENUMBER.md) |
