---
name: manage-locales
description: "Add English UI strings to .resx resource files, auto-translate them into every sibling language, and write them back byte-faithfully, then hand off to the ResX Resource Manager tool for code generation. Use when adding, translating, or managing localized texts / resx resources, or when the user mentions resx, locales, translations, or appResources strings."
---

# Manage Locales

Add English UI string(s) to a `.resx` resource file, translate into every sibling language, write byte-faithfully, then hand off to the **ResX Resource Manager** GUI tool for generation.

**Hard boundary:** this skill only edits `.resx` files. It NEVER touches the generated `src/locales/resources*.json` / `resources.ts` (stamped `Auto-generated; do not modify!`) and NEVER wires `appResources.<feature>.<key>` into `.vue`/`.ts` — that won't typecheck until the tool regenerates. See [REFERENCE.md](REFERENCE.md) for resx anatomy, the language table, and exact templates.

## Workflow

For each invocation (a batch may add several keys across several files / both apps):

1. **Resolve target.** User names a target loosely (feature or partial path) + the English text(s). Glob `**/<hint>*/locales/*.resx` (base files = no `.<lang>` suffix). Confirm the resolved base `.resx` with the user before writing. If it resolves to nothing, treat as a **new resx set** — see below; never auto-create on a typo.

2. **Propose key name.** Read keys already in the target base file and mirror _that file's_ dominant local style (underscore-section like `general_`/`datasource_`, OR bare camelCase like `errorXxx`). Propose; user confirms/overrides. On a **duplicate key**, STOP — show the existing value + comment and ask: new key, or intentional update?

3. **Settle the comment (mandatory).** Every new base entry needs a `<comment>`. Infer it from the conversation (UI element kind + meaning) and confirm with the user. Comment lives in the base file ONLY, never in siblings. It is the grounding context for translation.

4. **Determine target languages** from the per-app table in [REFERENCE.md](REFERENCE.md) — the single source of truth mapping each solution root to its language set. If an expected sibling file is **missing**, flag it and ask whether to create it.

5. **Translate** (you do this; values are final). Per [REFERENCE.md](REFERENCE.md) translation rules: copy `{0}` / `{name}` placeholders verbatim, use the comment as context, reuse the feature's existing translation of any recurring term, leave product nouns (Bissantz Service, IDS, KPI, Cube) as existing files leave them. If you cannot translate a term confidently, flag it for human review — never silently guess.

6. **Write byte-faithfully.** Append each `<data>` just before `</root>`, same relative position in every file so files stay key-aligned. 2-space indent, `xml:space="preserve"`, UTF-8, exact attribute order. Base = `<value>` + `<comment>`; siblings = `<value>` only. The tool does NOT reformat, so a stray byte = a noisy diff.

7. **Self-check gate.** Before handing off, re-read each file you touched and confirm: it's still well-formed XML (every `<data>` opened is closed, `</root>` intact); the new key exists in the base **and** every expected sibling, in the same relative position; the key isn't duplicated within any file; and the `{0}`/`{name}` placeholders in each translation match the English value exactly (same set, none translated or dropped). **Do NOT issue the handoff if any check fails** — fix or surface the problem first.

8. **Hand off (terminal — stop, do not poll).** Summarize what was written: file, key, English value + comment, languages. Then instruct the user (grouped by affected solution root):

    > Open **ResX Resource Manager** from the Windows Start menu and open the solution folder `<…\ClientApp and/or …\AdminUi>` (the directory containing `package.json`). Regeneration runs automatically on open — there is no button.

    If the batch touched both apps, list both folders. You may mention the eventual access path (`appResources.<feature>.<key>`) for convenience.

## New resx set (confirmed path only)

If the target doesn't exist, confirm with the user, then scaffold: copy an existing base `.resx` from the **same app**, delete its `<data>` entries (keep the schema preamble + resheaders exactly), and create the base plus every sibling for that app's language set. No registration needed — the tool auto-discovers `*.resx`.
