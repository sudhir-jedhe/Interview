# 1. Event Delegation (Primary Strategy)

Instead of:

```text
100,000 Listeners
```

Use:

```text
1 Listener
```

on a container.

---

## Example

```html
<div id="grid">100000 rows</div>
```

```javascript
document.getElementById("grid").addEventListener("click", handleGridClick);
```

```javascript
function handleGridClick(event) {
  const row = event.target.closest(".row");

  if (!row) return;

  openDetails(row.dataset.id);
}
```

The parent handles clicks from all children using `event.target`. This pattern is specifically called out in internal JavaScript training materials. [1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)[2](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/ScenarioBased%20question-Updated.pdf?web=1)

---

# Memory Comparison

### Bad

```text
100,000 Listeners
≈ 100,000 Closures
≈ Large Memory Cost
```

### Good

```text
1 Container Listener
≈ Constant Memory
```

---

