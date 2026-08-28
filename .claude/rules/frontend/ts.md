---
paths:
    - "**/*.ts"
    - "**/*.vue"
---

# TypeScript & Vue conventions

## No `as` type assertions

Do not use `as` to make a type fit.

- If the intention is to ensure a declaration is of the correct type use `satisfies`.
- If there is an object where the type needs to be asserted to be a specific type use an assertion function as it throws if the condition is not met. Either use one from `@bissantz/helper/assert` or if none of these fit the use-case write a new one.

## Optional members: `?:` not `| undefined`

For omittable function parameters and object/type properties use `key?: T`, never `key: T | undefined` (the latter forces callers to pass/write `undefined` explicitly). The semantic difference is the same in both places — `key?: T` allows omission, `key: T | undefined` requires the key to be present — and since `exactOptionalPropertyTypes` is off, `?:` already admits `undefined` anyway.

## No commented-out code

Never leave commented-out code. After a month it rots, won't reflect refactorings, and leaves everyone puzzled about the intent.

## Early exits

Keep the happy path at the lowest indentation. Handle exit and guard cases first and leave early — `return` from a function, `continue`/`break` from a loop.
Flatten nesting **only when it improves readability** — this is an anti-nesting heuristic, not a style rule to apply mechanically.

## Avoid `watchEffect`

Explicitly declare dependencies with `watch()`. `watchEffect` tracks all reactive reads inside its body and fires unexpectedly.

## Cleanup side effects next to their registration

When registering event listeners, observers, subscriptions, or timers, use `onScopeDispose()` to place the cleanup code next to the registration code. This makes it easier to maintain and ensures that cleanup always runs, even if a test throws an error.

## CSS styles: use `CSSProperties`

```ts
import type { CSSProperties } from "vue";
const style = computed<CSSProperties>(() => ({ color: "red" }));
```

Prefer class/style bindings in templates over `v-bind(...)` in `<style>` blocks — the latter generates cryptic auto-generated CSS variables that are hard to debug in browser dev tools.

## Check `@bissantz/helper` before writing utility code

The `libraries/helper` package (`@bissantz/helper`) is the shared home for cross-package utilities. Before writing a new helper function, check whether it already exists there. If a utility is needed in more than one package and does not yet exist in `@bissantz/helper`, add it there instead of duplicating it.

`@bissantz/helper` is neutral — no DOM lib, no `@types/node`, ES built-ins only, plus optional peer dependencies (declared in `peerDependenciesMeta` with `optional: true`; consumers must provide the library at runtime). Browser-only utilities (anything touching `window`, `HTMLElement`, timers typed via DOM lib, `AbortSignal`, etc.) belong in `libraries/helper-dom` (`@bissantz/helper-dom`) instead.

## Use Doc comments

Use Doc comments /\*\* \*/ instead of regular // comments.
This helps developers to understand the purpose of the code through their IDE popups.
Only comment code that is not obvious from the code itself.
Avoid comments that just repeat what the code does.
When writing comments be extremly concise and to the point.

## Constants: `as const satisfies`, never a type annotation

Never declare a local constant's type via annotation (`const headers: Record<string, string> = …`) — write `as const satisfies Record<string, string>` instead.
The annotation widens every value to its general type and accepts any key, so the constant's actual shape is lost at the use sites; `as const satisfies` keeps each value's literal type while still checking the whole object against the intended type, so a typo'd key or a wrong-typed value is still caught.
This applies to any constant consumed locally, not just object maps — the annotation is only warranted when the wider type is the intent (e.g. a mutable or intentionally general export).

## Relevant ADRs

- [ADR-001 Prefer `undefined` over `null`](./../../../doc/adr/ADR-001-use-undefined-instead-of-null.md)
- [ADR-002 Prefer string unions over `enum`](./../../../doc/adr/ADR-002-use-string-unions-instead-of-ts-enums.md)
- [ADR-036 Use `MaybeRefOrGetter` and `Ref` for Reactive Data Types`](./../../../doc/adr/ADR-036-use-maybereforgetter-roref-or-ref-for-reactive-data-types.md)
