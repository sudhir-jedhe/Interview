# 2. Return Focus When Closing Components

Before opening:

```text
Focus = Edit Button
```

Modal opens:

```text
Focus = Modal
```

Modal closes:

```text
Focus → Edit Button
```

```jsx
triggerRef.current.focus();
```

This preserves user context.

---

