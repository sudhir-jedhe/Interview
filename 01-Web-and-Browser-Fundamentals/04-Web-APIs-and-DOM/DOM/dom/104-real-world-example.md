# Real-World Example

Imagine an AG Grid with 10,000 rows.

### Direct DOM

```text
Every row manually updated
```

Hard to maintain.

---

### DocumentFragment

```text
Fast initial rendering
```

But updates still manual.

---

### Virtual DOM

```text
State Changes
↓
React Diff
↓
Minimal Updates
```

Best developer productivity and maintainability.

---

