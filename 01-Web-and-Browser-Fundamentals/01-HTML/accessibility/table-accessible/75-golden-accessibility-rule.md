# Golden Accessibility Rule

✅ Prefer native HTML

```jsx
<button>
<select>
<input>
<table>
<nav>
```

❌ Don't build custom widgets unless necessary

ARIA should **enhance** accessibility, not replace proper semantic HTML.

### Senior React Interview Answer

> Native HTML provides accessibility for free. Use ARIA only when creating custom widgets such as tabs, accordions, tree views, modals, comboboxes, grids, and complex navigation. Every ARIA widget must provide proper keyboard support, focus management, state communication (`aria-expanded`, `aria-selected`, `aria-pressed`), and screen-reader labelling (`aria-label`, `aria-labelledby`, `aria-describedby`) to comply with WCAG 2.1 AA requirements.
