# Find the Single Integer

### 162. Find the Single Integer

Finds the element that appears only once in an array where all other elements appear twice, using bitwise XOR in $O(N)$ time and $O(1)$ space.

```javascript
function findSingle(arr) {
  return arr.reduce((acc, num) => acc ^ num, 0);
}

```

---

