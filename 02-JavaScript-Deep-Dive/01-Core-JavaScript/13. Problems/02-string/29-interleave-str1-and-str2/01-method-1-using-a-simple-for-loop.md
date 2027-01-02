# Method 1: Using a simple for loop (Clean & Readable)

### Method 1: Using a simple `for` loop (Clean & Readable)

```javascript
let firstInput = 'xyz';
let secondInput = 123;

const firstString = String(firstInput);
const secondString = String(secondInput);

let interleavedString = '';
const maxLength = Math.max(firstString.length, secondString.length);

for (let charIndex = 0; charIndex < maxLength; charIndex++) {
  if (charIndex < firstString.length) interleavedString += firstString[charIndex];
  if (charIndex < secondString.length) interleavedString += secondString[charIndex];
}

console.log(interleavedString); // "x1y2z3"

```

---

