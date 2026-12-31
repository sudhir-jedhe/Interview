# Objects as Keys in Plain Objects (4.26.31 AM.jpg)

### 9. Objects as Keys in Plain Objects (`4.26.31 AM.jpg`)

```javascript
var a = {},
  b = { key: 'b' },
  c = { key: 'c' };

a[b] = 123;
a[c] = 456;

console.log(a[b]);

```

* **Step-by-step:**

1. Plain objects stringify keys via `.toString()` $\rightarrow$ `b.toString()` is `"[object Object]"` and `c.toString()` is `"[object Object]"`.
2. `a[b] = 123` sets `a["[object Object]"] = 123`.
3. `a[c] = 456` overwrites `a["[object Object]"] = 456`.
4. Reading `a[b]` retrieves `a["[object Object]"]`.

* **Output:** `456`

Here are the explanations and answers for this batch of JavaScript questions:

---

