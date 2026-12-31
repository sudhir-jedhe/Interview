# Architect Recommendation

### Use Direct DOM

If:

```text
UI is small
Few updates
No framework needed
```

---

### Use DocumentFragment

If:

```text
You are creating thousands of elements at once
Initial render is the bottleneck
Updates are infrequent
```

---

### Use Virtual DOM

If:

```text
State-driven UI
Complex interactions
Frequent updates
Large React/Vue applications
```

---

