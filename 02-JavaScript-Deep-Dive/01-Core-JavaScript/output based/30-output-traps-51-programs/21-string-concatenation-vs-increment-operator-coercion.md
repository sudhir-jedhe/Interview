# String Concatenation vs. Increment Operator Coercion (10.54.39 PM.png)

### 2. String Concatenation vs. Increment Operator Coercion (`10.54.39 PM.png`)

```javascript
let age = "51";
let validAge = "51";

age = age + 1;
validAge++;

console.log(age);
console.log(validAge);

```

* **`age = age + 1`:** The `+` operator with a string operand performs string concatenation $\rightarrow$ `"51" + 1` evaluates to `"511"`.
* **`validAge++`:** The increment operator (`++`) converts strings to numeric primitives before incrementing $\rightarrow$ `Number("51") + 1` evaluates to `52`.
* **Output:**

```text
511
52

```

---

