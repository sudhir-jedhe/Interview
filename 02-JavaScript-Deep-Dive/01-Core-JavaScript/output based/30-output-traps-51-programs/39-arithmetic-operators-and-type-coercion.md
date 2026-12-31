# Arithmetic Operators and Type Coercion (10.52.05 PM.png)

### 1. Arithmetic Operators and Type Coercion (`10.52.05 PM.png`)

```javascript
console.log(2 + "2");
console.log(2 * "2");
console.log(2 - "2");
console.log(2 / "2");

```

* **`2 + "2"`:** `+` with a string triggers concatenation $\rightarrow$ `"22"`.
* **`2 * "2"`, `2 - "2"`, `2 / "2"`:** Mathematical operators (`*`, `-`, `/`) coerce string `"2"` to number `2`.
* **Output:**

```text
22
4
0
1

```

---

