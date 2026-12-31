# Filter Odd Numbers and Square Each (10.48.14 PM.png)

### 1. Filter Odd Numbers and Square Each (`10.48.14 PM.png`)

```javascript
const arr = [1, 2, 3, 4, 5];

// Solution 1: Chained filter and map
const solution1 = arr
  .filter(num => num % 2 !== 0)
  .map(num => num ** 2);

// Solution 2: Single-pass reduce (or flatMap)
const solution2 = arr.reduce((acc, num) => {
  if (num % 2 !== 0) acc.push(num ** 2);
  return acc;
}, []);

console.log(solution1); // [1, 9, 25]

```

---

