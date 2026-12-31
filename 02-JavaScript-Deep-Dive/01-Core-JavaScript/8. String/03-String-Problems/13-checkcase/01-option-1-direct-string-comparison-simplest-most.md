# Option 1: Direct String Comparison (Simplest & Most Reliable)

### Option 1: Direct String Comparison (Simplest & Most Reliable)

The easiest approach is to compare the string directly against `str.toUpperCase()` or `str.toLowerCase()`.

```javascript
function checkCase(str) {
  // Option A: Check if completely uppercase
  const isAllUpper = str === str.toUpperCase();

  // Option B: Check if completely lowercase
  const isAllLower = str === str.toLowerCase();

  return { isAllUpper, isAllLower };
}

// Examples:
console.log(checkCase("HELLO")); 
// Output: { isAllUpper: true, isAllLower: false }

console.log(checkCase("hello")); 
// Output: { isAllUpper: false, isAllLower: true }

console.log(checkCase("Hello")); 
// Output: { isAllUpper: false, isAllLower: false }

```

> **Note on Numbers/Symbols:** `"HELLO 123!" === "HELLO 123!".toUpperCase()` evaluates to `true` because numbers and punctuation don't have uppercase or lowercase variants.

---

