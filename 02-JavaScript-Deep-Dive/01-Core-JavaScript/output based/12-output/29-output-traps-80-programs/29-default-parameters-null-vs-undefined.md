# Default Parameters: null vs. undefined (9.13.41 PM.png)

### 10. Default Parameters: `null` vs. `undefined` (`9.13.41 PM.png`)

```javascript
function sum(a = 5, b = 7) {
  console.log(a + b);
}

sum(null, 20);

```

* **Concept:** Default parameter values are triggered **only** when an argument is `undefined` or omitted. Passing `null` counts as an explicitly provided value.
* **Evaluation:**

1. `a` is `null`.
2. `b` is `20`.
3. In addition, `null` is coerced to `0` $\rightarrow$ `0 + 20 = 20`.

* **Output:** `20`

Here are the explanations and answers for this set of questions:

---

