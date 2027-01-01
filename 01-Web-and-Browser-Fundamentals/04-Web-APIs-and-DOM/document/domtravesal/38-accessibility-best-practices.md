# Accessibility Best Practices

### ✅ Use Tree Roles

```js
role = "tree";
role = "treeitem";
```

---

### ✅ Use aria-expanded

```js
aria-expanded={true}
```

Only for folders.

---

### ✅ Use aria-selected

```js
aria-selected={true}
```

For current item.

---

### ✅ Use Roving Tabindex

```js
tabIndex={0}
```

Only active element.

```js
tabIndex={-1}
```

All others.

---

### ✅ Visual Focus Indicator

```css
:focus {
  outline: 2px solid blue;
}
```

Required for WCAG.

---
