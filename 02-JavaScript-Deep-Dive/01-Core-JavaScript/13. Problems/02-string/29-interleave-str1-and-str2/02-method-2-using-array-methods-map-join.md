# Method 2: Using Array Methods (map & join)

### Method 2: Using Array Methods (`map` & `join`)

```javascript
let firstInput = 'xyz';
let secondInput = 123;

const secondString = String(secondInput);

const interleavedString = Array.from(firstInput)
  .map((currentChar, charIndex) => currentChar + (secondString[charIndex] ?? ''))
  .join('');

console.log(interleavedString); // "x1y2z3"

```

---

