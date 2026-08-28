---
paths:
    - "**/*-vm.ts"
---

# ViewModels — deprecated

**Do not write new ViewModels.** For new shared state use the [provide/inject composable pattern](./composables.md).

For existing VMs: migrate when the scope of a change allows it.

## Why migrate

`reactive(new MyClass())` has subtle edge cases with inheritance and `this`-binding. Class getters are not cached (unlike `computed`). Passing VMs through props couples the component tree to the VM's shape. The provide/inject composable pattern solves all of this and is idiomatic Vue 3.

## Migration steps

1. **State fields** → `shallowRef` or `shallowReactive` locals inside `provideXxx()`
2. **Getters** → `computed(() => ...)`
3. **Mutating methods** → plain functions that close over the local refs
4. **Define and export a type** for the returned state object
5. **`provideXxx()`** — calls `provide(key, state)` and returns `state`; called once in the parent component that owns the state
6. **`useXxx()`** — calls `injectRequired(key)` from `@bissantz/helper/vue`
7. **Parent component** — replace `reactive(new MyVm())` with `provideXxx()`
8. **Child components** — replace `props.vm` / `inject(vm)` with `useXxx()`

DTOs stay internal to `provideXxx()` — never part of the exported state type.

VMBuilders → helper functions called inside `provideXxx()`, or a separate composable if construction is async.

### Before — class-based ViewModel

```ts
// my-feature.vm.ts
class MyFeatureVm {
	items: Item[] = [];
	private _selectedIndex = 0;

	get selectedItem(): Item | undefined {
		return this.items[this._selectedIndex];
	}

	selectItem(index: number): void {
		this._selectedIndex = index;
	}
}

// parent component (setup)
const vm = reactive(new MyFeatureVm());
// vm forwarded to children via props
```

### After — composable with provide/inject

```ts
// my-feature-state.ts
import { shallowRef, computed, provide } from "vue";
import type { InjectionKey, ShallowRef, ComputedRef } from "vue";
import { injectRequired } from "@bissantz/helper/vue";

export type MyFeatureState = {
	items: ShallowRef<Item[]>;
	selectedItem: ComputedRef<Item | undefined>;
	selectItem: (index: number) => void;
};

const stateKey: InjectionKey<MyFeatureState> = Symbol("myFeatureState");

export function provideMyFeatureState(): MyFeatureState {
	const items = shallowRef<Item[]>([]);
	const selectedIndex = shallowRef(0);

	const state: MyFeatureState = {
		items,
		selectedItem: computed(() => items.value[selectedIndex.value]),
		selectItem: (index) => {
			selectedIndex.value = index;
		},
	};

	provide(stateKey, state);
	return state;
}

export function useMyFeatureState(): MyFeatureState {
	return injectRequired(stateKey);
}
```
