# Reference — resx anatomy, languages, templates

## Where resx live

Per-feature, under a `locales/` folder:

```text
products/bissantz-service/client-app/src/features/sharing/locales/
  sharingTexts.resx        ← base (English, WITH <comment>)
  sharingTexts.de.resx      ← sibling (value only)
  sharingTexts.es.resx
  sharingTexts.fr.resx
  sharingTexts.it.resx
  sharingTexts.zh.resx
```

The **base** file has no language suffix and is the only one carrying `<comment>`. Siblings carry `<value>` only.

## Languages per solution root — the single source of truth

This table is the **only** declaration of which languages each app ships. Adding/removing a language is a one-place edit here.

| Solution root (dir with `package.json`) | Languages          |
| --------------------------------------- | ------------------ |
| `products/bissantz-service/client-app`        | de, es, fr, it, zh |
| `products/bissantz-service/admin-ui`          | de                 |

To find a file's app, walk up to the nearest `package.json`.

## The generated artifacts — DO NOT TOUCH

The ResX Resource Manager compiles all resx into, per app, `src/locales/resources.json` + `resources.{de,es,fr,it,zh}.json` + `resources.ts`. Each is stamped `Auto-generated; do not modify!`. App code reads them via `appResources.<feature>.<key>` (the `<feature>` is the resx base filename, e.g. `sharingTexts`). This skill never edits these.

## Exact `<data>` templates

**Base file** (English + mandatory comment):

```xml
  <data name="KEY_NAME" xml:space="preserve">
    <value>English text</value>
    <comment>UI-element kind: meaning / disambiguation for translators.</comment>
  </data>
```

**Sibling file** (translated value only — NO comment):

```xml
  <data name="KEY_NAME" xml:space="preserve">
    <value>Translated text</value>
  </data>
```

Append immediately before the closing `</root>`. Use the **same key order** in every file. 2-space indentation, `xml:space="preserve"`, UTF-8, no BOM changes. The tool does not reformat, so match the surrounding bytes exactly.

## Placeholders

Two flavors appear in values and MUST be copied verbatim into every translation (never translated, never dropped, never renumbered):

- Positional: `{0}`, `{1}` — e.g. `IDS API version {0} is incompatible.`
- Named: `{name}` — consumed by `formatResourceString(template, args)`.

The self-check script enforces that the placeholder multiset is identical across base and all siblings.

## Key naming — mirror the target file

There is **no** repo-wide naming scheme. Read the keys already in the target base file and match its dominant style:

- **Underscore-section** style: `general_save`, `datasource_connectionString`, `modelSelection_cubes`.
- **Bare camelCase** style: `errorSharingNotPossibleTitle`, `dropdownPlaceholder`.

Even one concept (e.g. _error_) appears both ways across the repo (`error_` and `errorXxx`). Consistency is **per file**, so propose a sibling that matches the file you're editing.

## Translation rules

1. Placeholders verbatim (see above).
2. The base `<comment>` is the context — translate the _meaning_, not the literal words (e.g. "Close" the button vs. proximity).
3. Reuse the feature's existing translation of any recurring term (grep the sibling for the term before inventing a new word).
4. Leave product nouns as the existing files leave them: Bissantz Service, IDS, KPI, Cube, etc.
5. Low confidence (especially zh technical terms) → flag the entry for human review; do not silently guess.
