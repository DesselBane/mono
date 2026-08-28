---
paths:
    - "**/*.vue"
---

# Vue component conventions

Use Vue 3 best practices. The focus should be the template and style sections. The script part is to be kept to the required minimum to reactively integrate the composables.

## Exposes:

- vue events
- vue properties
- 1x vue component

## Depends on:

- Composables (provide/inject state)
- Facades + FacadeModels

## Responsibilities:

- define style
- define HTML
- connect reactively to composable state
- initialize/forward dependencies

## CSS class names in kebab case

Plain (non-module) CSS classes should be written in kebab case, because HTML specification does not say browsers should handle lower/upper
case differently.

```html
<MyComponent class="my-component" /> ✓ good

<MyComponent class="myComponent" /> X bad
```

CSS-module classes (`<style module>` / `*.module.css`) are the exception: they are written camelCase in the CSS source and accessed via `$style` dot notation, e.g. `.triggerLabel` / `$style.triggerLabel`.
See [ADR-086](./../../../doc/adr/ADR-086-adopt-css-modules-with-camelcase-class-names.md).

## Keep styles local to a component

Do not override styles from other components. If the dependency is there, it's better (not easier) to share this via data/props. Otherwise (style) refactorings/changes can be extremely troublesome.

## Prefer class/style bindings over `v-bind` in `<style>` blocks

```vue
<template>
	<!-- ✅ good: use class/style bindings -->
	<div :style="{ margin: '10px' }" />
</template>
```

```vue
<style>
/* ❌ bad: dont use v-bind in style */
div {
	margin: v-bind("margin");
}
</style>
```
