# Option 2: Correct Two-Pointer Scan (No RegEx)

#### Option 2: Correct Two-Pointer Scan (No RegEx)

If you must implement trimming manually without regular expressions, use a `Set` for $O(1)$ character lookups and handle the empty/all-whitespace boundary edge cases correctly:

```javascript
// Complete set of ECMAScript whitespace and line terminator code points
const WHITESPACE_SET = new Set([
  " ", "\t", "\n", "\r", "\v", "\f", "\u00A0", "\uFEFF", "\u3000"
]);

function trim(str) {
  if (typeof str !== "string") return "";

  let start = 0;
  let end = str.length - 1;

  // Move start pointer right until a non-whitespace character is found
  while (start <= end && WHITESPACE_SET.has(str[start])) {
    start++;
  }

  // Move end pointer left until a non-whitespace character is found
  while (end >= start && WHITESPACE_SET.has(str[end])) {
    end--;
  }

  // If start > end, the string was entirely whitespace
  return str.slice(start, end + 1);
}

// Verification
console.log(trim("   Geeksforgeeks   ")); // "Geeksforgeeks"
console.log(trim("     "));              // ""

```

---

