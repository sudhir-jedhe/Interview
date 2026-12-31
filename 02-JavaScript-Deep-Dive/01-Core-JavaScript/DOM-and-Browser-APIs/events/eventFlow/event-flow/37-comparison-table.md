# Comparison Table

| Feature                             | stopPropagation() | stopImmediatePropagation() | preventDefault() |
| ----------------------------------- | ----------------- | -------------------------- | ---------------- |
| Stop Bubbling                       | ✅                 | ✅                          | ❌                |
| Stop Parent Handlers                | ✅                 | ✅                          | ❌                |
| Stop Other Handlers on Same Element | ❌                 | ✅                          | ❌                |
| Stop Browser Default Action         | ❌                 | ❌                          | ✅                |
| Common in React                     | ✅ Very Common     | ⚠️ Rare                    | ✅ Very Common    |

***

