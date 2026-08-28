---
paths:
    - "**/*.ts"
---

# Composable conventions

Applies to functions named `useXxx` or `provideXxx` — only such functions are composables; a file is never a composable (see [ADR-073](./../../../doc/adr/ADR-073-drop-cpsl-file-postfix-for-composables.md)).
Replaces the class based ViewModel pattern.

## Naming

- File: plain `<name>.ts` — no `.cpsl` postfix; a module may bundle the composable with tightly coupled exports (injection key, factory, Vue Plugin)
- Function: starts with `use` — `useMyFeature()`
- Variable (when not destructured): `const myFeature = useMyFeature()`

## Boundary with Vue Plugins

Provide/inject composables are for state owned by a component subtree.
State that spans the app lifecycle — no component owns it — is installed via a Vue Plugin instead; never call `provideXxx()` in the app root view.
Never promote a composable to a plugin just because it is needed somewhere else — only truly app-wide concepts become plugins.
See [ADR-060](./../../../doc/adr/ADR-060-use-vue-plugins-for-app-lifecycle-state.md).

## Providing a public API — provide/inject pattern

Provide/inject is transport for a domain object's public API, not a way to share a state bag (see State ownership in [Architecture Overview](../../../doc/Frontend-Guidelines/Architecture/Overview.md#code-organization)).
If the composable owns state that descendants interact with (the pattern that replaces ViewModels), expose it as an API via a provide/inject composable pair.

- `provideXxx()` — called once in the component that owns the state
- `useXxx()` — called in any descendant that needs the state; no prop drilling
- Export the state type (`MyFeatureState`) — makes the contract explicit and testable
- Use `injectMaybe` from `@bissantz/helper/vue` when the state is genuinely optional
- Use `injectRequired` from `@bissantz/helper/vue` — it throws with a clear message if the key was never provided, removing the need for a manual undefined check.
- Use the `InjectionKey<T>` vue type for the injection key — string keys are banned, see [ADR-076](./../../../doc/adr/ADR-076-typed-injection-keys-for-all-provide-inject.md)
- Only export the key if necessary

<basic-example>

```ts
const myFeatureKey: InjectionKey<MyFeatureState> = Symbol("myFeature");
export function provideMyFeature() {
	const state = {
		data: ref(0),
	};
	provide(myFeatureKey, state);
}
export function useMyFeature() {
	return injectRequired(myFeatureKey);
}
```

</basic-example>

## Exposes:

- Shared reactive state to child components via `provideXxx()` / `useXxx()`
- An API to interact with the functionality of the composable.

Prefer a method over an exposed ref only when the method _does_ something: derives, coordinates several refs, or runs an operation. A method that just reads or writes one ref is not better than exposing that ref — it adds no behaviour and only hides that a plain `.value` assignment is happening. Expose the ref instead (per [ADR-036](./../../../doc/adr/ADR-036-use-maybereforgetter-roref-or-ref-for-reactive-data-types.md)):

- write-only or read/write state → a writable `Ref<T>`; the consumer assigns `.value`
- read-only derived state → `Readonly<Ref<T>>` (`RoRef<T>`)

A write that must uphold an invariant is not a reason to fall back to a setter method: use a writable `computed({ get, set })` that validates in its setter, still declared as `Ref<T>`. The consumer keeps writing `.value`; the guard stays invisible at the call site.

## Depends on:

- Facades + FacadeModels

## Responsibilities:

- Owns reactive state (`shallowRef`, `computed`) that is shared across a component subtree
- Provides `provideXxx()` called once in the root component that owns the state
- Provides `useXxx()` called in any descendant that needs to interact with the functionality
