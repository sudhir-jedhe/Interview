# Approach 2 – Using pop(), shift(), unshift(), and push()

### **Approach 2 – Using pop(), shift(), unshift(), and push()**

Your original alternative works, but the explanation should say that it uses `shift()` and `pop()`, not `pop()` and `unshift()` for removal.

```javascript
function swapFirstAndLast(arr) {
  if (arr.length <= 1) return arr;

  const first = arr.shift();
  const last = arr.pop();

  arr.unshift(last);
  arr.push(first);

  return arr;
}

console.log(swapFirstAndLast([1, 2, 3, 4, 5]));
// [5, 2, 3, 4, 1]
```

**Complexity:**

- Time: O(n), because `shift()` and `unshift()` move array elements.
- Extra space: O(1) auxiliary.
- Mutates original array.

This is less efficient than direct index swapping.

