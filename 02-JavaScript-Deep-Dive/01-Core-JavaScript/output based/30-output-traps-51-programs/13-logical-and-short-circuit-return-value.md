# Logical AND && Short-Circuit Return Value (10.47.00 PM.png)

### 3. Logical AND `&&` Short-Circuit Return Value (`10.47.00 PM.png`)

```javascript
function isPass() {
  console.log('inside isPass');
  return 'Pass';
}

function isTopper() {
  console.log('inside isTopper');
  return 'Topper';
}

const msg = isPass() && isTopper();
console.log(`msg = ${msg}`);

```

* **Evaluation:**

1. `isPass()` runs $\rightarrow$ Logs: `'inside isPass'` $\rightarrow$ Returns truthy string `'Pass'`.
2. Because the left side is truthy, JavaScript evaluates `isTopper()` $\rightarrow$ Logs: `'inside isTopper'` $\rightarrow$ Returns `'Topper'`.
3. `msg` receives the last evaluated value: `'Topper'`.

* **Output:**

```text
inside isPass
inside isTopper
msg = Topper

```

---

