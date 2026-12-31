# Grouping Parenthesis with Assignment Expression (4.11.24 AM.png)

### 4. Grouping Parenthesis with Assignment Expression (`4.11.24 AM.png`)

```javascript
let a = 10;
let b = 20;

let c = 30 - (a = b + 10);

console.log(`c = ${c}`);

```

* **Step-by-step:**

1. Inside `(a = b + 10)`: `b + 10 = 30`.
2. `a` is assigned `30`, and the assignment expression evaluates to `30`.
3. `30 - 30 = 0`.

* **Output:** `c = 0`

---

