# 0 Truthiness in forEach (4.19.20 AM.png)

### 5. `0` Truthiness in `forEach` (`4.19.20 AM.png`)

```javascript
let count = 0;
const nums = [0, 1, 2, 3];

nums.forEach(num => {
  if (num) {
    count += 1;
  }
});

console.log(count);

```

* **Evaluation:**
* For `num = 0`: `if (0)` is **falsy** $\rightarrow$ does not increment.
* For `num = 1, 2, 3`: truthy $\rightarrow$ increments `count` 3 times.

* **Output:** `3`

---

