# Nested Object Assignment Expressions (4.13.23 AM.png)

### 9. Nested Object Assignment Expressions (`4.13.23 AM.png`)

```javascript
const obj = {};

obj[obj["A"] = "B"] = "C";

console.log(obj);

```

* **Step-by-step:**

1. The inner expression `obj["A"] = "B"` executes first $\rightarrow$ sets `{ A: "B" }` and evaluates to `"B"`.
2. The outer expression becomes `obj["B"] = "C"` $\rightarrow$ sets `{ A: "B", B: "C" }`.

* **Output:** `{ A: 'B', B: 'C' }`

---

