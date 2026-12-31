# Function.length with Rest & Default Parameters (10.37.13 PM.png)

### 7. `Function.length` with Rest & Default Parameters (`10.37.13 PM.png`)

```javascript
function getData1(a, ...rest) {}
function getData2(a, b = 0, c) {}

console.log(getData1.length);
console.log(getData2.length);

```

* **Concept:** `Function.length` counts the number of formal parameters **before the first parameter with a default value or rest parameter**:
* `getData1`: Has 1 standard parameter `a` before `...rest` $\rightarrow$ `.length = 1` (rest parameters are excluded).
* `getData2`: Stops counting at `b = 0` $\rightarrow$ `.length = 1` (parameters with defaults and subsequent parameters are excluded).

* **Output:**

```text
1
1

```

---

