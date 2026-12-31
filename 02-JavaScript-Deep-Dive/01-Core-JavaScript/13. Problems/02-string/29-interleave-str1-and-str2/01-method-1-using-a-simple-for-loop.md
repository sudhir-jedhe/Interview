# Method 1: Using a simple for loop (Clean & Readable)

### Method 1: Using a simple `for` loop (Clean & Readable)

```javascript
let str1 = 'xyz';
let str2 = 123;

const s1 = String(str1);
const s2 = String(str2);

let result = '';
const maxLength = Math.max(s1.length, s2.length);

for (let i = 0; i < maxLength; i++) {
  if (i < s1.length) result += s1[i];
  if (i < s2.length) result += s2[i];
}

console.log(result); // "x1y2z3"

```

---

