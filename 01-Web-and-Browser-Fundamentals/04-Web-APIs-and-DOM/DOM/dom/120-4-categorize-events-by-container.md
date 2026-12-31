# 4. Categorize Events by Container

Large systems should not delegate everything globally.

Bad:

```text
document
```

handling every UI event.

---

## Better

```text
Grid Container
Sidebar Container
Modal Container
Tree Container
```

Example:

```javascript
grid.addEventListener(...)

sidebar.addEventListener(...)

modal.addEventListener(...)
```

This reduces selector matching overhead.

---

