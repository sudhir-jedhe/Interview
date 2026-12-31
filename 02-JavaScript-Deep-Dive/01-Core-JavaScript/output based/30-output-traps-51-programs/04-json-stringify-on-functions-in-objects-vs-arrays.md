# JSON.stringify on Functions in Objects vs. Arrays (10.53.07 PM.png)

### 4. `JSON.stringify` on Functions in Objects vs. Arrays (`10.53.07 PM.png`)

```javascript
const a = { fn: function() {} };
const b = [function() {}];

const strA = JSON.stringify(a);
const strB = JSON.stringify(b);

console.log(strA);
console.log(strB);

```

* **Inside Objects:** Function properties are **omitted/ignored** by `JSON.stringify`.
$\rightarrow$ Logs: `"{}"`
* **Inside Arrays:** Functions are converted to **`null`** to preserve array index positions.
$\rightarrow$ Logs: `"[null]"`
* **Output:**

```text
{}
[null]

```

---

