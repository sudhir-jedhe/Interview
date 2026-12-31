# Operator Precedence: ! vs. typeof (4.19.40 AM.png)

### 10. Operator Precedence: `!` vs. `typeof` (`4.19.40 AM.png`)

```javascript
let randomValue = { name: "Lydia" };
randomValue = 23;

if (!typeof randomValue === "string") {
  console.log("It's not a string!");
} else {
  console.log("Yay it's a string!");
}

```

* **Step-by-step:**

1. `typeof randomValue` evaluates to `"number"`.
2. The logical NOT operator evaluates: `!"number"` $\rightarrow$ `false` (since `"number"` is a truthy string).
3. Comparison: `false === "string"` $\rightarrow$ `false`.
4. The `else` block executes.

* **Output:** `"Yay it's a string!"`
* *(To properly negate, wrap the type check in parentheses: `!(typeof randomValue === "string")` or `typeof randomValue !== "string"`)*.
Here are the explanations and outputs for this batch of JavaScript questions:

---

