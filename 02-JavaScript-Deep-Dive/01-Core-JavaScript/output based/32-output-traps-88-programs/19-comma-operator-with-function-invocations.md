# Comma Operator with Function Invocations (4.11.59 AM.png)

### 10. Comma Operator with Function Invocations (`4.11.59 AM.png`)

```javascript
function sum() {
  return 2 + 2;
}

function sq() {
  return 4 * 4;
}

let a = (sum(), sq());
console.log(a);

```

* **Step-by-step:**

1. `sum()` executes and evaluates to `4`.
2. The comma operator moves to the next operand: `sq()` executes and evaluates to `16`.
3. The final evaluated operand (`16`) is assigned to `a`.

* **Output:** `16`

Here are the explanations and answers for this set of questions:

---

