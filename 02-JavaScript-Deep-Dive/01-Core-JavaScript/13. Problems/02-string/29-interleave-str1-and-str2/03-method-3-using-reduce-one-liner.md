# Method 3: Using reduce (One-liner)

### Method 3: Using `reduce` (One-liner)

```javascript
let str1 = 'xyz';
let str2 = 123;

const result = [...str1].reduce((acc, char, i) => acc + char + (String(str2)[i] || ''), '');

console.log(result); // "x1y2z3"

```

---

### Why `String(str2)` is necessary

Because `str2` is a number (`123`), it doesn't have an index lookup (e.g., `str2[0]` evaluates to `undefined`). Converting it to a string via `String(str2)` or `str2.toString()` allows iterating over each digit character-by-character.
