# 1.4 Manage Focus Correctly

Focus management prevents "focus loss" issues.

### Modal Focus Trap Example

When a modal opens:

- Move focus into modal
- Lock focus inside modal
- Return focus when closed

```jsx
useEffect(() => {
  triggerRef.current?.focus();

  return () => lastActiveRef.current?.focus();
}, []);
```

Focus trap libraries:

- `focus-trap-react`
- `react-aria`
- `@floating-ui/react`

Used in modals, drawers, popovers.

---

