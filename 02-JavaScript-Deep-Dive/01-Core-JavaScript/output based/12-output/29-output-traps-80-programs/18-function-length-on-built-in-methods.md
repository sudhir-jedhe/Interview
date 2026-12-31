# Function.length on Built-in Methods (10.38.29 PM.png)

### 8. `Function.length` on Built-in Methods (`10.38.29 PM.png`)

```javascript
100['toString'].length + 1;

```

* **Step-by-step:**

1. `100['toString']` retrieves `Number.prototype.toString`.
2. The `.length` property of a function reflects the **number of formal parameters/arguments it expects** (its arity).
3. `Number.prototype.toString([radix])` formally accepts **1 parameter** (`radix`, with an expected range from 2 to 36).
4. `100['toString'].length` evaluates to `1`.
5. `1 + 1 = 2`.

* **Output:** `2`

---

