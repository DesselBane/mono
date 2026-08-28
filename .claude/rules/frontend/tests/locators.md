---
paths:
    - "**/*.l2.spec.ts"
    - "**/*.l3.spec.ts"
    - "**/*.l4.spec.ts"
    - "**/*.fixture.ts"
---

# Locators

## Locators, never `HTMLElement`

Setups and tests use, and return, locators — never `HTMLElement`.
A locator resolves at the moment of use, so it always reflects the current DOM state; that is the default.

The only exception is when the element's identity at a specific point in time matters — you need to reference exactly that element instance later, e.g. to assert it was replaced by a new one.

For asserting on locators in L2 see [ADR-029](../../../../doc/adr/ADR-029-level-2-tests-always-use-expect-element.md).

```ts
// ✅ — setup returns locators
function setup() {
	const screen = render(HeaderTitle, { props: { title: "Title" } });
	return { title: screen.getByTestId("portal-tile-title") };
}
```

```ts
// ❌ — setup returns an HTMLElement, stale as soon as the DOM re-renders
function setup() {
	const screen = render(HeaderTitle, { props: { title: "Title" } });
	return { title: screen.container.firstElementChild as HTMLElement };
}
```

## Priority

Locate elements the way a user (or assistive technology) perceives them. Follow
[Playwright's locator priority](https://playwright.dev/docs/locators#quick-guide), in this order:

1. `getByRole` — with an accessible name where the role alone is ambiguous
2. `getByLabel` / `getByTitle` — form controls and iframes
3. `getByText` — non-interactive prose
4. `getByTestId` — see below
5. CSS/XPath selectors — see below

Never skip a tier because a lower one is more convenient. If the markup we own lacks the role or
accessible name a test needs, fix the component's semantics (element choice, `aria-label`,
`role`) instead of reaching for a CSS class — the missing semantics are a defect in their own
right, not just a testing obstacle.

## Disambiguate by scoping, not by index

Prefer scoping into a uniquely named container (`getByRole("region", { name: ... })` then query
within) over `.nth(index)` or `.first()`. Index-based locators couple tests to document order and
break silently when content is reordered.

## `data-testid`

Allowed only for elements that legitimately have no accessible role — purely presentational
elements such as scrims, decorative overlays, or layout probes. If the element has (or should
have) a role, use it instead.

## CSS/XPath — third-party markup only

CSS or XPath selectors are permitted only on markup we do not own and cannot add semantics to
(e.g. VitePress theme internals, Shiki-highlighted output). Every such locator must carry a
comment naming the third party it targets, so the exception is visibly deliberate:

```ts
// VitePress sidebar internals — third-party markup, no semantic hook available.
const group = sidebar.locator(".VPSidebarItem.level-0");
```

CSS selectors on our own markup are a rule violation, not a shortcut.
