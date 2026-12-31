# Array Mutability with .sort() (10.48.09 PM.png)

### 2. Array Mutability with `.sort()` (`10.48.09 PM.png`)

```javascript
const arr = ["🍊", "🍑", "🍎", "🍇", "🍒"];
const sortedArray = getSorted(arr);

function getSorted(data) {
  return data.sort();
}

console.log('sorted', sortedArray);
console.log('before', arr);

```

* **Explanation:** `Array.prototype.sort()` sorts the array **in place**, mutating the original array reference in memory. Both `sortedArray` and `arr` point to the same sorted array.
* **Output:** Both logs print the sorted list:

```text
sorted [ '🍒', '🍇', '🍎', '🍑', '🍊' ]
before [ '🍒', '🍇', '🍎', '🍑', '🍊' ]

```

---

