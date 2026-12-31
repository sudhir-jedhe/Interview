# Interview Summary

| Method                       | Stops Bubbling | Stops Same Element Handlers | Prevents Default Browser Action |
| ---------------------------- | -------------- | --------------------------- | ------------------------------- |
| `stopPropagation()`          | ✅              | ❌                           | ❌                               |
| `stopImmediatePropagation()` | ✅              | ✅                           | ❌                               |
| `preventDefault()`           | ❌              | ❌                           | ✅                               |

### Senior React Interview Answer

```text
stopPropagation()
→ Stops the event from bubbling to parent elements.

stopImmediatePropagation()
→ Stops bubbling and prevents any remaining handlers on the same element from executing.

preventDefault()
→ Prevents the browser's default action such as form submission, link navigation, or context menu display.
```

**Easy memory trick:**

```text
stopPropagation
= Stop Parent

stopImmediatePropagation
= Stop Parent + Stop Siblings

preventDefault
= Stop Browser
```

