# 6. Avoid Replacing Entire DOM Subtrees

Bad:

```jsx
container.innerHTML = hugeMarkup;
```

Effects:

```text
Focus Lost
Virtual Cursor Lost
Screen Reader Context Lost
```

---

Prefer:

```text
Incremental Updates
```

React's reconciliation model naturally supports this through controlled updates rather than complete DOM replacement.

---

