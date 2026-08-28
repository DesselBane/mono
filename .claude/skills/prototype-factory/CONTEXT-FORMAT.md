# CONTEXT.md Format

## Structure

```md
# {Context Name}

{One or two sentence description of what this context is and why it exists.}

## Language

**Order**:
{A one or two sentence description of the term}
_Avoid_: Purchase, transaction

**Invoice**:
A request for payment sent to a customer after delivery.
_Avoid_: Bill, payment request

**Customer**:
A person or organization that places orders.
_Avoid_: Client, buyer, account
```

## Rules

- **Be opinionated.** When multiple words exist for the same concept, pick the best one and list the others under `_Avoid_`.
- **Keep definitions tight.** One or two sentences max. Define what it IS, not what it does.
- **Only include terms specific to this prototype's domain.** General programming concepts don't belong even if the prototype uses them extensively.
- **Group terms under subheadings** when natural clusters emerge. If all terms belong to a single cohesive area, a flat list is fine.

## Single vs multi-prototype repos

`CONTEXT.md` always lives inside a `doc/` folder, next to the `features/` folder.

**Single prototype:** One `doc/CONTEXT.md` at the repo root.

**Multiple prototypes in one repo:** Each prototype gets its own `doc/` with `CONTEXT.md` and `features/`. A `doc/CONTEXT-MAP.md` at the repo root lists the prototypes, where they live, and how they relate:

```md
# Context Map

## Contexts

- [Ordering](../src/ordering/doc/CONTEXT.md) — receives and tracks customer orders
- [Billing](../src/billing/doc/CONTEXT.md) — generates invoices and processes payments

## Relationships

- **Ordering → Billing**: Billing invoices what Ordering records
```

The skill infers which structure applies:

- If `doc/CONTEXT-MAP.md` exists, read it to find contexts
- If only a root `doc/CONTEXT.md` exists, single prototype
- If neither exists, create a root `doc/CONTEXT.md` lazily when the first term is resolved
- When a second prototype appears in the same repo, create the `CONTEXT-MAP.md` and move each prototype's docs next to its code

When multiple contexts exist, infer which one the current topic relates to. If unclear, ask.
