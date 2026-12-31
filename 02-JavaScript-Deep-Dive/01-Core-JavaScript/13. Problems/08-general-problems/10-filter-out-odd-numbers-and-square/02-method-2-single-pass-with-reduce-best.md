# Method 2: Single Pass with reduce() (Best Performance)

### Method 2: Single Pass with `reduce()` (Best Performance)

Iterates over the array only once instead of creating an intermediate array:

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const result = numbers.reduce((acc, num) => {
  if (num % 2 !== 0) {
    acc.push(num ** 2);
  }
  return acc;
}, []);

console.log(result); 
// Output: [1, 9, 25, 49, 81]

```

---

