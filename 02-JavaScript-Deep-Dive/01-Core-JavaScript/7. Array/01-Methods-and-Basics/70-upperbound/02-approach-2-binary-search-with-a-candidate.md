# Approach 2: Binary search with a candidate answer

### **Approach 2: Binary search with a candidate answer**

```javascript
function upperBoundCandidate(arr, x) {
    let left = 0;
    let right = arr.length - 1;
    let answer = arr.length;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] > x) {
            answer = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return answer;
}
```

- Time: \\(O(\log n)\\)
- Space: \\(O(1)\\)
- Advantage: Explicitly maintains the best candidate found so far.
- Difference: Uses a closed interval `[left, right]` instead of `[left, right)`.

