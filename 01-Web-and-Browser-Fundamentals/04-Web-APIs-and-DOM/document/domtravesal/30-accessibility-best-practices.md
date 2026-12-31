# Accessibility Best Practices

### Roving Tabindex

Only one item should be tabbable.

```jsx
tabIndex={
  selectedIndex === index
    ? 0
    : -1
}
```

***

### Keyboard Navigation

Support:

```text
Arrow Up
Arrow Down
Arrow Left
Arrow Right
Home
End
Enter
Space
```

***

### Announce Selection

```jsx
aria-selected="true"
```

Screen reader says:

```text
Documents Selected
```

***

### Expanded State

```jsx
aria-expanded="true"
```

Screen reader says:

```text
Documents Expanded
```

***

### Focus Visible

```css
.treeitem:focus {
  outline: 2px solid blue;
}
```

Keyboard users can see focus.

***

