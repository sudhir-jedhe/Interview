# 1. Preserve Focus During DOM Updates

Bad:

```text
Modal Opens
↓
Focus Stays Behind Modal
```

User becomes trapped.

Good:

```text
Modal Opens
↓
Move Focus Into Modal
```

```jsx
useEffect(() => {
  firstInputRef.current.focus();
}, []);
```

---

