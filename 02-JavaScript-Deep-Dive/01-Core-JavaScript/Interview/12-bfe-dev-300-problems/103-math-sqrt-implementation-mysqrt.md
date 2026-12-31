# Math.sqrt() Implementation (mySqrt)

### 103. Math.sqrt() Implementation (`mySqrt`)

Computes the integer square root $\lfloor\sqrt{x}\rfloor$ for non-negative integers using binary search.

```javascript
function mySqrt(x) {
  if (x < 0 || isNaN(x)) return NaN;
  if (x === 0 || x === 1) return x;

  let left = 1;
  let right = Math.floor(x / 2);
  let ans = 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    const square = mid * mid;

    if (square === x) {
      return mid;
    } else if (square < x) {
      ans = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return ans;
}

```

---

