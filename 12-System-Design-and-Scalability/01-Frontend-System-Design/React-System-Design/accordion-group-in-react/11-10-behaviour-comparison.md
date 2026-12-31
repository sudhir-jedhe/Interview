# 10. Behaviour Comparison

## Single Mode

```txt
Click 1 → open
Click 2 → open  (closes 1)
Click 2 → closed
```

---

## Multiple Mode

```txt
Click 1 → open
Click 2 → open  (1 stays open)
Click 3 → open  (2 stays open)
```

Controlled by:

```jsx
allowMultiple={true}
```

---

# 11. Accessibility Notes

✅ `aria-expanded`

✅ `aria-controls`

✅ `role="region"`

✅ Keyboard supported (Enter, Space)

✅ Focus visible

---

