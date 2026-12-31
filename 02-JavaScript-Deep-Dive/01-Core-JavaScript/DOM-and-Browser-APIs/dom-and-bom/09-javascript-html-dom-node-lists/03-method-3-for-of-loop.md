# Method 3: for...of Loop

### Method 3: `for...of` Loop

Works natively on all `NodeList` collections without requiring array conversion:

```javascript
const cards = document.querySelectorAll(".card");

for (const card of cards) {
  card.style.borderRadius = "8px";
}

```

---

## 4. `NodeList` vs. `HTMLCollection` Quick Reference

| Feature                 | `NodeList`                                                        | `HTMLCollection`                                        |
| ----------------------- | ----------------------------------------------------------------- | ------------------------------------------------------- |
| **Contains**            | Any Node type (Elements, Text, Comments).                         | Only **Element nodes** (`<div>`, `<p>`).                |
| **Liveness**            | **Static** from `querySelectorAll()`, **Live** from `childNodes`. | **Always Live** (`getElementsByClassName`, `children`). |
| **Native `.forEach()**` | ✅ Yes                                                             | ❌ No (requires `Array.from()`).                         |
| **Returned By**         | `document.querySelectorAll()`, `node.childNodes`                  | `document.getElementsByClassName()`, `element.children` |
