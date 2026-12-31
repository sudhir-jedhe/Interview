# null Equality vs. Relational Comparison Quirks (10.50.03 PM.png)

### 8. `null` Equality vs. Relational Comparison Quirks (`10.50.03 PM.png`)

```javascript
console.log(null == 0);
console.log(null > 0);
console.log(null >= 0);

```

* **`null == 0`:** Loose equality rules dictate that `null` is only loosely equal to `undefined` and itself; it does **not** coerce to `0` here $\rightarrow$ **`false`**.
* **`null > 0`:** Relational comparison coerces `null` to a number (`Number(null) === 0`) $\rightarrow$ `0 > 0` $\rightarrow$ **`false`**.
* **`null >= 0`:** Relational comparison coerces `null` to `0` $\rightarrow$ `0 >= 0` $\rightarrow$ **`true`**.
* **Output:**

```text
false
false
true

```

---

