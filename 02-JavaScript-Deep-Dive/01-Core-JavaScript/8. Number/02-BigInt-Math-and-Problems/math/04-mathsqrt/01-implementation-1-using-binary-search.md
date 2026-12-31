# Implementation 1: Using Binary Search

### Implementation 1: Using Binary Search

```javascript
function mySqrt(x) {
    if (x < 0) return NaN; // Handle negative inputs
    if (x === 0 || x === 1) return x; // Base cases for 0 and 1

    let left = 1;
    let right = x;
    let result = 0;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (mid * mid === x) {
            return mid; // Return mid if it's a perfect square
        } else if (mid * mid < x) {
            left = mid + 1;
            result = mid; // Update result if mid is a potential square root
        } else {
            right = mid - 1;
        }
    }

    return result; // Return the closest integer square root
}
```

#### Key Points

- **Time Complexity**: \( O(\log x) \), because it reduces the search range by half in each iteration.
- **Space Complexity**: \( O(1) \), as it uses a constant amount of extra space.
- **Logic**: It uses binary search to find the largest integer \( \text{mid} \) such that \( \text{mid}^2 \leq x \).

---

