# Important Interview Rule

### ❌ Don't Do This

```jsx
<div role="button">
  Save
</div>
```

Without:

```jsx
tabIndex={0}
onKeyDown={handleKeyDown}
```

Keyboard users cannot operate it.

***

### ✅ Better

```jsx
<button>
  Save
</button>
```

Native HTML is usually more accessible than custom ARIA widgets.

***

## Senior React Interview Answer

> ARIA roles should be used primarily for custom widgets such as tabs, dialogs, comboboxes, grids, and accordions when native HTML semantics are insufficient. Every custom ARIA widget must include appropriate keyboard interactions, focus management, and state attributes such as `aria-expanded`, `aria-selected`, or `aria-pressed`. The preferred approach is always to use semantic HTML first and apply ARIA only when necessary to enhance accessibility.
As a Senior React Developer, especially with your WCAG/accessibility experience, you should know the **most commonly used ARIA attributes, roles, focus management patterns, navigation widgets, tree views, dropdowns, modals, tabs, grids, accordions, and live regions**.

***

