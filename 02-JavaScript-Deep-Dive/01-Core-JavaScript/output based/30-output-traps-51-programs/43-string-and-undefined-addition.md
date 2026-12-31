# String and undefined Addition (10.52.19 PM.png)

### 5. String and `undefined` Addition (`10.52.19 PM.png`)

```javascript
const a = 1 + undefined;
const b = 1 + typeof c;

console.log(a);
console.log(b);

```

* **`1 + undefined`:** `Number(undefined)` is `NaN` $\rightarrow$ `1 + NaN` evaluates to `NaN`.
* **`1 + typeof c`:** `c` is undeclared, so `typeof c` returns `"undefined"`. `1 + "undefined"` concatenates to `"1undefined"`.
* **Output:**

```text
NaN
1undefined

```

---

