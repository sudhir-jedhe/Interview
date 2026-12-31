# 2. DocumentFragment

### Performance Characteristics

```javascript
const fragment = document.createDocumentFragment();
```

The fragment exists outside the active DOM tree, allowing changes to be made without affecting the rendered document until insertion.

### Pros

✅ Excellent for bulk DOM creation

✅ Dramatically reduces DOM insertions

✅ Reduces style/layout recalculations

✅ Tiny memory footprint

Example:

```javascript
fragment.appendChild(row1);
fragment.appendChild(row2);
fragment.appendChild(row3);

table.appendChild(fragment);
```

Instead of thousands of live DOM insertions, the browser performs a single insertion operation.

### Cons

❌ No diffing

❌ No reconciliation

❌ No help with future updates

❌ State management remains manual

### Performance Rating

| Scenario             | Rating     |
| -------------------- | ---------- |
| Single Update        | ⭐⭐⭐     |
| Large Batch Insert   | ⭐⭐⭐⭐⭐ |
| Frequent UI Updates  | ⭐⭐       |
| Large Enterprise App | ⭐⭐⭐     |

---

