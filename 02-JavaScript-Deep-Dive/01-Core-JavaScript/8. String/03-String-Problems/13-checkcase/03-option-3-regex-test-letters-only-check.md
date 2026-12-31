# Option 3: Regex Test (Letters-Only Check)

### Option 3: Regex Test (Letters-Only Check)

If you want to check that a string consists **only** of letters and is entirely in one case (no spaces or numbers allowed):

```javascript
// Check if string contains ONLY uppercase letters (A-Z)
const isOnlyUpper = (str) => /^[A-Z]+$/.test(str);

// Check if string contains ONLY lowercase letters (a-z)
const isOnlyLower = (str) => /^[a-z]+$/.test(str);

console.log(isOnlyUpper("HELLO"));    // true
console.log(isOnlyUpper("HELLO 123"));// false (contains space and numbers)

```

---

