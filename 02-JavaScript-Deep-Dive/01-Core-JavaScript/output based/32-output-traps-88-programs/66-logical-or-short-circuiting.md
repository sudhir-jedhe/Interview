# Logical OR || Short-Circuiting (4.19.50 AM.png)

### 7. Logical OR `||` Short-Circuiting (`4.19.50 AM.png`)

```javascript
const one = false || {} || null;
const two = null || false || '';
const three = [] || 0 || true;

console.log(one, two, three);

```

* **`one`:** `false` is falsy $\rightarrow$ evaluates `{}` (truthy, stops) $\rightarrow$ `{}`.
* **`two`:** `null` and `false` are falsy $\rightarrow$ evaluates and returns final operand `''` $\rightarrow$ `""`.
* **`three`:** `[]` is an object (truthy, stops immediately) $\rightarrow$ `[]`.
* **Output:** `{}` `""` `[]`

---

