# Renumber colliding ADRs (lint + fix)

ADR numbers collide when parallel branches each pick the next number and both merge.
This is expected — it is resolved after the fact, here.
There is no suppression mechanism: a known collision is reported on every run until it is fixed.

## Step 1 — Lint

Run the scan in [LINT.md](./LINT.md) and confirm the collision.
Gap-reuse/dangling-reference findings stay flag-only — do not auto-fix them; the fix is a judgement call for the user.
This branch resolves duplicate IDs.

## Step 2 — Pick winner and new number

- **Winner** (keeps its number): the collider merged to develop2 first. Compare `git log origin/develop2 --follow --diff-filter=A --format=%cI -- <file>` for each; earliest wins. If one collider exists only on the current branch, the develop2 one wins trivially. If neither is on develop2, fall back to local creation order, or ask the user.
- **Loser's new number**: max ID across develop2 **and** the working tree, plus one. Never cascade-renumber other ADRs, and never reuse gaps — uniqueness matters, ordering does not (the Date records when the decision was taken).

## Step 3 — Rename and update references

Search the whole repo for the old ID, excluding gitignored files (ripgrep's default behavior). Then:

- **Auto-fix**: the loser's filename, its `# ADR-NNN:` heading, and every reference whose link target is the loser's file path — including `CONTEXT.md`/`CONTEXT-MAP.md` and the hand-maintained VitePress sidebar in `.vitepress/config.ts`.
- **Bare-number mentions** ("see ADR-067" in prose or code comments): decide from surrounding context which collider is meant; if genuinely ambiguous, list them for the user instead of guessing.

## Step 4 — Isolate the change

Renumbering must ship as its own PR so it can be reviewed and green-lit at a glance — never mixed into in-flight feature work.

- **Loser is branch-only (unmerged)**: fix in place on the current branch; no separate PR needed.
- **GitButler in use** (the `/gitbutler` skill is available): create a new virtual branch (e.g. `renumber-adr-067`) via the [gitbutler skill](../gitbutler/SKILL.md), assign only the renumber changes to it, and commit there. Then **offer** — never do automatically — to push and open the PR.
- **No GitButler**: ask the user whether to do the renumbering now on this branch or defer. On defer, write a `/handoff` capturing the findings and the planned resolution, then stop.
