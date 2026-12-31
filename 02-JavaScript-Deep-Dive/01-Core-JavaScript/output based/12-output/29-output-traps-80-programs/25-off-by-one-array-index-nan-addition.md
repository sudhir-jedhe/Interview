# Off-by-One Array Index & NaN Addition (10.36.10 PM.png)

### 6. Off-by-One Array Index & `NaN` Addition (`10.36.10 PM.png`)

```javascript
function sum(nums) {
  var result = 0;
  for (var i = 0; i <= nums.length; i++) {
    result += nums[i];
  }
  return result;
}

var numbers = [1, 2, 3, 4, 5];
console.log("Result " + sum(numbers));

```

* **The Bug:** The loop condition is `i <= nums.length` (should be `<`).
* **Step-by-step:**

1. For indices `0` through `4`, it correctly sums $1 + 2 + 3 + 4 + 5 = 15$.
2. On iteration `i = 5`, `nums[5]` is `undefined`.
3. `15 + undefined` evaluates to `NaN`.
4. `"Result " + NaN` concatenates to `"Result NaN"`.

* **Output:** `"Result NaN"`

---

