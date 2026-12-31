# Function.length with Default Parameters (4.12.58 AM.png)

### 8. `Function.length` with Default Parameters (`4.12.58 AM.png`)

```javascript
function init(x, y, z) {}
function end(a, b = 0, c) {}

console.log(init.length);
console.log(end.length);

```

* **`init.length`:** Has 3 formal parameters with no defaults $\rightarrow$ **`3`**.
* **`end.length`:** Stops counting formal parameters before the first default parameter (`b = 0`) $\rightarrow$ **`1`**.
* **Output:**

```text
3
1

```

---

