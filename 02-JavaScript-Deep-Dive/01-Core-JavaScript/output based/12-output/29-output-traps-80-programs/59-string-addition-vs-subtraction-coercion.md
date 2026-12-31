# String Addition vs. Subtraction Coercion (9.00.52 PM.png)

### 3. String Addition vs. Subtraction Coercion (`9.00.52 PM.png`)

```javascript
const n2 = 10;
const n1 = "2";

console.log(n2 + n1);
console.log(n2 - n1);

```

* **`n2 + n1`:** The `+` operator with any string operand triggers **string concatenation** $\rightarrow$ `10 + "2"` becomes `"102"`.
* **`n2 - n1`:** The `-` operator only exists for numeric arithmetic, so JavaScript coerces `"2"` to number `2` $\rightarrow$ `10 - 2` becomes `8`.
* **Output:**

```text
102
8

```

---

