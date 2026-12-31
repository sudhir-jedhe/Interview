# Accessibility Best Practices

### ✅ Use Tree Roles

```jsx
role="tree"
role="treeitem"
```

***

### ✅ Use aria-expanded

```jsx
aria-expanded={true}
```

Only for folders.

***

### ✅ Use aria-selected

```jsx
aria-selected={true}
```

For current item.

***

### ✅ Use Roving Tabindex

```jsx
tabIndex={0}
```

Only active element.

```jsx
tabIndex={-1}
```

All others.

***

### ✅ Visual Focus Indicator

```css
:focus {
  outline: 2px solid blue;
}
```

Required for WCAG.

***

