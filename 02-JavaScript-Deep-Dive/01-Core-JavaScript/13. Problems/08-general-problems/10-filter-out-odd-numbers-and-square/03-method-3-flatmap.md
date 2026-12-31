# Method 3: flatMap()

### Method 3: `flatMap()`

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const result = numbers.flatMap((num) => (num % 2 !== 0 ? [num ** 2] : []));

console.log(result); 
// Output: [1, 9, 25, 49, 81]

```

*(Note: `num % 2 !== 0` correctly handles negative odd numbers like `-3`, whereas `num % 2 === 1` fails for negative values).*
