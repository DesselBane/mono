---
name: facade-models
version: 1.1.0
description: "Rules and patterns for writing Fm (facade model) and Fqm (facade query model) schemas. Use for: writing or reviewing facade models, Fm/Fqm naming, when getting data from the backend or sending requests."
---

# Facade Model Skill

Rules and patterns for writing Fm schemas.

---

## Imports

```ts
import { z } from "zod";                          // never "zod/v4"
import type { OverrideSafety } from "@bissantz/helper/zod";
import { fooBarDtoSchema } from "@bissantz-service/api-clients";
import type { FooBarDtoSchema } from "@bissantz-service/api-clients";
```

---

## Patterns

### Simple pick

Use when consuming a subset of DTO fields, no nested Fm substitution needed.

```ts
// ✅ DO
export type ApplicationFm = z.output<typeof applicationFm>;
export const applicationFm = applicationDtoSchema
    .pick({ id: true, name: true })
    .readonly();
```

Always pick **explicitly**, even if you consume every field — prevents future DTO additions from silently widening the Fm type.

```ts
// ❌ DON'T — no pick, schema could widen unexpectedly
export const applicationFm = applicationDtoSchema.readonly();
```

### Spread + override

Use when a nested Fm replaces a field, or when `__typename` / optional shape needs tightening.

```ts
// ✅ DO — pick non-overrides first, then overrides
export type KpiValueGroupFm = z.output<typeof kpiValueGroupFm>;
export const kpiValueGroupFm = z
    .object({
        ...kpiValueGroupDtoSchema.pick({
            dashboardId: true,
            kpiId: true,
            id: true,
        }).shape,
        ...({
            kpiValueGroupId: kpiValueGroupIdFm,           // nested Fm
            period: periodFm,                             // nested Fm
            values: kpiValueFm.array().default([]),       // array of nested Fm
        } satisfies OverrideSafety<KpiValueGroupDtoSchema>),
    })
    .readonly();
```

```ts
// ❌ DON'T — trailing .pick() after spread+override
export const kpiValueGroupFm = z
    .object({ ... })
    .pick({ id: true, ... })   // wrong — pick before spreading, not after
    .readonly();

// ❌ DON'T — .extend() instead of spread
export const kpiValueGroupFm = kpiValueGroupDtoSchema
    .pick({ ... })
    .extend({ kpiValueGroupId: kpiValueGroupIdFm });   // wrong
```

### Discriminated union

Member Fms must force `__typename` to a literal via override. Pass unwrapped members.

```ts
// ✅ DO
const dashboardPageFm = z
    .object({
        ...pageDtoSchema.pick({ id: true, name: true }).shape,
        ...({
            __typename: pageDtoSchema.shape.__typename.nonoptional(),
        } satisfies OverrideSafety<PageDtoDashboardSchema>),
    })
    .readonly();

// TODO(review): union refinement — <one-line reason>
export type PageFm = z.output<typeof pageFm>;
export const pageFm = z.discriminatedUnion("__typename", [
    dashboardPageFm,
    urlPageFm,
    dm7PageFm,
]);
```

### Enum / scalar carry-through

No `.pick()` needed — carry the DTO schema through as-is.

```ts
// ✅ DO
export type SortTypeFm = z.output<typeof sortTypeFm>;
export const sortTypeFm = sortTypeSchema;
```

---

## Fqm — outbound query models

Fqm is the outbound counterpart to Fm. It describes the DTO payload built from app-side values and sent to the backend.

**Lifecycle:** app holds `Fm` value → `xxxFqm.decode(fmValue)` → strict DTO → Kubb client `data:` field.

**Rules:**
- Type alias uses **`z.input<typeof xxxFqm>`** — opposite of Fm's `z.output`. The input side is the loose FM-shaped value the caller passes in; the output is the strict wire DTO.
- **No `.readonly()`** — Fqm values are constructed, decoded once, and sent; aliasing is not a concern.
- Same pick / spread+override structure as Fm. `OverrideSafety<DtoSchema>` used identically.
- Naming: `xxxCreateFqm`, `xxxUpdateFqm`. Suffix `Fqm` — never `FQM`.
- Lives in `request-models.ts` or `*-facade.models.ts`.

```ts
import type { PortalGroupDtoSchema } from "@bissantz-service/api-clients";
import type { OverrideSafety } from "@bissantz/helper/zod";

// ✅ DO — simple pick Fqm
export type PortalGroupCreateFqm = z.input<typeof portalGroupCreateFqm>;
export const portalGroupCreateFqm = portalGroupDtoSchema.pick({
    name: true,
    sortIndex: true,
    description: true,
    parentPortalGroupId: true,
});

// ✅ DO — spread+override Fqm (tighten optional id to required)
export type PortalGroupUpdateFqm = z.input<typeof portalGroupUpdateFqm>;
export const portalGroupUpdateFqm = z.object({
    ...portalGroupDtoSchema.pick({
        name: true,
        sortIndex: true,
        description: true,
        parentPortalGroupId: true,
    }).shape,
    ...({
        id: portalGroupDtoSchema.shape.id.nonoptional(),
    } satisfies OverrideSafety<PortalGroupDtoSchema>),
});
```

```ts
// ✅ DO — consume via .decode()
const portalGroupDto = portalGroupCreateFqm.decode(portalGroupFmValue);
await createPortalGroup({ data: portalGroupDto });

// ❌ DON'T — z.output<typeof fooFqm> (Fqm type alias must be z.input)
export type PortalGroupCreateFqm = z.output<typeof portalGroupCreateFqm>;

// ❌ DON'T — .readonly() on Fqm
export const portalGroupCreateFqm = portalGroupDtoSchema.pick({ ... }).readonly();
```

---

## Override field rules

**Never recreate a DTO field schema from scratch.** Always reference `dtoSchema.shape.field` and chain modifiers.

```ts
// ✅ DO
totalRowCount: kpiDrillResultDtoSchema.shape.totalRowCount.default(0),
nameId:        structureDtoSchema.shape.nameId.nonoptional(),
unit:          kpiDrillRowDtoSchema.shape.unit.apply(undefinedOnNullishCodec),
```

```ts
// ❌ DON'T — hand-written schema that duplicates what the DTO already says
totalRowCount: z.number().nullish(),
```

Only exception: array fields where the element type changes to a nested Fm.

```ts
// ✅ justified exception — element type changes from DTO to Fm
values: kpiValueFm.array().default([]),
```

When a DTO field is itself a codec (e.g. a UUID branded codec), reach into its input side via `.in` before applying a codec:

```ts
// ✅ DO — .in reaches the input side of a DTO-level codec
id: publishedApplicationDtoSchema.shape.id.in.apply(assertNonNullish),
```

---

## No `.transform()` — use `.apply(codec)`

`.transform()` is **one-way** (decode-only). Calling `.encode()` on a transformed schema throws. Fm/Fqm schemas must be encode-safe because view-state Fms round-trip via `.encode()`, and other schemas may grow `.encode()` usages over time.

Use codec helpers from `@bissantz/helper/zod` instead, chained via `.apply(codec)`:

```ts
// ✅ DO
import { assertNonNullish, narrowingNullish, nullishWithFallback } from "@bissantz/helper/zod";

id:          publishedApplicationDtoSchema.shape.id.in.apply(assertNonNullish),
activeKpiId: kpiIdFm.apply(narrowingNullish),
historicData: historicKpiValueFm.array().apply((x) => nullishWithFallback(x, [])),
```

```ts
// ❌ DON'T — .transform() breaks .encode()
parentPortalGroupRole: portalReferenceDtoSchema.shape.parentPortalGroupRole
    .transform((v) => v ?? undefined)
    .optional(),

scheduledTaskGroup: z
    .union([entityRefFm, z.null().transform(() => undefined)])
    .optional(),
```

---

## Array chaining

```ts
// ✅ DO
kpiValueFm.array()
kpiValueFm.array().default([])

// ❌ DON'T
z.array(kpiValueFm)
```

---

## `.readonly()` rule

Add `.readonly()` to every Fm schema by default. Only omit it when consumer code **directly assigns to a field** (`vm.backingFm.value = x`).

```ts
// ✅ readonly by default
export const periodFm = periodDtoSchema.pick({ id: true, value: true }).readonly();

// ✅ mutable — dashboard-vm.ts writes directly: kpiValue.backingFm.value = x
export const kpiValueFm = z.object({ ... });   // no .readonly()
```

If a schema must be mutable, remove `.readonly()` from the schema definition. **Never paper over it in the consumer:**

```ts
// ❌ DON'T — spread workaround hiding a readonly violation
kpiValue.backingFm = { ...kpiValue.backingFm, value: newValue };

// ❌ DON'T — Object.assign workaround
Object.assign(kpiValue.backingFm, { value: newValue });

// ✅ DO — remove .readonly() from kpiValueFm, then write directly
kpiValue.backingFm.value = newValue;
```

---

## Declaration order

Type alias **before** the const schema. Both exported.

```ts
// ✅ DO
export type FooFm = z.output<typeof fooFm>;
export const fooFm = fooDtoSchema.pick({ ... }).readonly();

// ❌ DON'T — schema before type
export const fooFm = fooDtoSchema.pick({ ... }).readonly();
export type FooFm = z.output<typeof fooFm>;
```

Always use `z.output`, never `z.infer`.

```ts
// ✅ DO
export type FooFm = z.output<typeof fooFm>;

// ❌ DON'T
export type FooFm = z.infer<typeof fooFm>;
```

---

## Naming

- Suffix: `Fm` — never `FM`.
- Rename `ReportFM` → `ReportFm` etc. when a file is touched during migration.

---

## One Fm per consumed DTO

Only create an Fm for a DTO that is actually read by the app. No speculative schemas.

---

## Quick reference — do / don't

| Do | Don't |
|---|---|
| `import { z } from "zod"` | `import { z } from "zod/v4"` |
| `z.output<typeof fooFm>` | `z.infer<typeof fooFm>` |
| `type FooFm` then `const fooFm` | `const fooFm` then `type FooFm` |
| `dtoSchema.pick({ a: true }).readonly()` | `dtoSchema.readonly()` (no pick) |
| `dtoSchema.shape.field.default(0)` | `z.number().default(0)` (recreated) |
| `fooFm.array()` | `z.array(fooFm)` |
| Remove `.readonly()` from schema when field is written | Spread `{ ...fm, field: x }` to work around readonly |
| `__typename` in overrides with `.nonoptional()` | Leaving `__typename` optional on union members |
| `.apply(narrowingNullish)` | `.transform((v) => v ?? undefined)` |
| `z.input<typeof fooFqm>` (Fqm type alias) | `z.output<typeof fooFqm>` |
| `Fqm` (capitalization) | `FQM` |
| Fqm without `.readonly()` | Fqm with `.readonly()` |
