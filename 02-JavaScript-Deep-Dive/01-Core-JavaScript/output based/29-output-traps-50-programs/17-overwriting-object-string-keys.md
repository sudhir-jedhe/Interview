# Overwriting Object String Keys (4.24.28 AM.png)

### 8. Overwriting Object String Keys (`4.24.28 AM.png`)

```javascript
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 222;
a[c] = 999;

console.log(a[b]);

```

* **Explanation:** Object keys are stringified to `"[object Object]"`. Both `a[b]` and `a[c]` write to `a["[object Object]"]`. The second assignment overwrites the first.
* **Output:** `999`

---

