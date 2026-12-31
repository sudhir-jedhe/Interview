# Function.length on Built-in Methods (4.12.35 AM.png)

### 6. `Function.length` on Built-in Methods (`4.12.35 AM.png`)

```javascript
99["toString"].length + 1;

```

* **Step-by-step:**

1. `99["toString"]` retrieves `Number.prototype.toString`.
2. `Number.prototype.toString([radix])` formally accepts **1 argument** (`radix`), so `.length` is `1`.
3. `1 + 1 = 2`.

* **Output:** `2`

---

