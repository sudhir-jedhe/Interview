# 1.5 Use ARIA Wisely

**Rule #1**: Don't use ARIA if HTML is enough.

**Rule #2**: Never use conflicting roles.

**Rule #3**: Use ARIA only when semantics are missing.

### Common Roles

- `role="tab"`
- `role="tabpanel"`
- `role="menu"`
- `role="listbox"`
- `role="dialog"`
- `role="alert"`

### Common Attributes

- `aria-expanded`
- `aria-selected`
- `aria-controls`
- `aria-hidden`
- `aria-invalid`
- `aria-describedby`
- `aria-labelledby`

### Example — Tabs Component

```jsx
<button
  role="tab"
  aria-selected={
    isActive
  }
  aria-controls={
    "panel-" + id
  }
  id={"tab-" + id}
>
  Tab
</button>

<div
  role="tabpanel"
  id={"panel-" + id}
  aria-labelledby={
    "tab-" + id
  }
>
  Content
</div>
```

Everything is announced correctly by screen readers.

---

