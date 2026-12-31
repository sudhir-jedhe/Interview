# Option 1: Using forEach (Direct & Straightforward)

### Option 1: Using `forEach` (Direct & Straightforward)

`forEach` iterates over the array without returning anything, so you manually push elements greater than `2` into a new array.

```javascript
const arr = [1, 2, 3, 4, 5];
const result = [];

arr.forEach(num => {
  if (num > 2) {
    result.push(num);
  }
});

console.log(result); // [3, 4, 5]

```

---

