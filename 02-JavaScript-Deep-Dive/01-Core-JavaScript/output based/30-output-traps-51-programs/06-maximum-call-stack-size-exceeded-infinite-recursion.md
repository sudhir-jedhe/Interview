# Maximum Call Stack Size Exceeded / Infinite Recursion (10.47.50 PM.png)

### 6. Maximum Call Stack Size Exceeded / Infinite Recursion (`10.47.50 PM.png`)

```javascript
let i = 0;
function show() {
  console.log(i++);
  show();
}
show();

```

* **Explanation:** `show()` continuously calls itself synchronously without a base condition/exit check. Each call adds a frame to the execution stack until memory is exhausted.
* **Output:** Logs numbers sequentially (`0, 1, 2, ...`) until throwing:
**`RangeError: Maximum call stack size exceeded`**

---

