# Method 1: Chaining filter() and map() (Most Readable)

### Method 1: Chaining `filter()` and `map()` (Most Readable)

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const result = numbers
  .filter((num) => num % 2 !== 0) // Keep only odd numbers
  .map((num) => num ** 2);        // Square each remaining number

console.log(result); 
// Output: [1, 9, 25, 49, 81]

```

---

