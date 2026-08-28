# Lint ADR numbers

Lint finds ID problems — it never fixes them.
Fixing is the [Renumber branch](./RENUMBER.md).
There is no suppression mechanism: a known finding is reported on every run until it is fixed.

## Scan

```bash
git fetch origin develop2
git ls-tree -r --name-only origin/develop2 HEAD | grep -oE "ADR-[0-9]{3}[^/]*\.md$" | sort
```

This covers develop2 **and** the working tree (`HEAD` plus fetched target), monorepo-wide.

## Findings

- **Duplicate IDs**: the same `ADR-NNN` on two or more files.
- **Gap reuse / dangling references**: prose or links referencing an `ADR-NNN` whose original file was deleted, where the number now points at an unrelated ADR (or nothing).

Old ADRs' internal format is not enforced — lint is ID-focused only.

Report findings to the user; for duplicate IDs, offer the [Renumber branch](./RENUMBER.md) to resolve them.
