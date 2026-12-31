# 3. Avoid stopPropagation() as Architecture

Bad:

```javascript
event.stopPropagation();
```

used across multiple MFEs.

Why?

```text
Team A blocks event
Team B never receives event
```

and debugging becomes a nightmare.

Use it only for component-level behaviour:

```text
Dropdown
Modal
Tooltip
Context Menu
```

not as a communication mechanism.

---

