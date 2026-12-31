# 1.3 Provide Keyboard Support

All interactive components must be usable via keyboard.

### Standard Keys

- Tab → move focus
- Shift+Tab → previous focus
- Enter → activate
- Space → activate
- Escape → cancel/close
- Arrow keys → menus, tabs, lists

Example — Custom Dropdown:

```jsx
function onKeyDown(e) {
  if (e.key === "Escape") {
    close();
  }

  if (e.key === "ArrowDown") {
    focusNextItem();
  }

  if (e.key === "ArrowUp") {
    focusPrevItem();
  }
}
```

Enterprise UI libraries like Radix UI and Chakra UI handle this natively.

---

