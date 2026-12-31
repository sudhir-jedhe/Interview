# Method 2: Using Array Methods (map & join)

### Method 2: Using Array Methods (`map` & `join`)

```javascript
let str1 = 'xyz';
let str2 = 123;

const s2 = String(str2);

const result = Array.from(str1)
  .map((char, i) => char + (s2[i] ?? ''))
  .join('');

console.log(result); // "x1y2z3"

```

---

