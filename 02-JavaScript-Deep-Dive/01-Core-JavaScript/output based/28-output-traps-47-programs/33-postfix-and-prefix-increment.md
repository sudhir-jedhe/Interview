# Postfix and Prefix Increment (Screenshot 2026-08-24 at 5.43.35 AM / 5.45.07 AM)

### 3. Postfix and Prefix Increment (`Screenshot 2026-08-24 at 5.43.35 AM` / `5.45.07 AM`)

**Snippet:**

```javascript
let x = 1;
let y = 2;
console.log(x++ + ++y);

```

* **Output:** `4`
* **Explanation:**
* `x++` (postfix): returns `1` for the addition expression, then increments `x` to `2`.
* `++y` (prefix): increments `y` from $2 \to 3$ immediately and returns `3`.
* The sum is $1 + 3 = 4$.

---

