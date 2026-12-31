# 3. Virtual DOM

### Performance Characteristics

```text
Old Virtual DOM
        ↓
      Diff
        ↓
New Virtual DOM
        ↓
Minimal Real DOM Updates
```

The Virtual DOM keeps an in-memory representation of the UI and synchronizes only required changes with the real DOM through reconciliation. [5](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7BC38BA756-1760-4DB8-B6E4-DE2EB4FF858D%7D&file=1401873575744_Cloud%20and%20Monitoring%20Case%20Studies%20-%20Soumen%20v1.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

### Pros

✅ Minimizes unnecessary real DOM mutations

✅ Excellent for frequently-changing UIs

✅ Avoids many manual optimisation problems

✅ Works very well with component architectures

### Cons

❌ Requires memory for Virtual DOM tree

❌ Diffing itself has computational cost

❌ For tiny updates, direct DOM can actually be faster

### Performance Rating

| Scenario             | Rating     |
| -------------------- | ---------- |
| Single Update        | ⭐⭐⭐     |
| Large Batch Insert   | ⭐⭐⭐⭐   |
| Frequent UI Updates  | ⭐⭐⭐⭐⭐ |
| Large Enterprise App | ⭐⭐⭐⭐⭐ |

---

