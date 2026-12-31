# Option 3: Supporting Non-English Unicode Letters (Accents, International Alphabets)

### Option 3: Supporting Non-English Unicode Letters (Accents, International Alphabets)

Standard `[A-Z]` and `[a-z]` regex only check ASCII English letters. If your string includes letters like `É`, `ñ`, `ü`, or `Ç`, use Unicode property escapes (`\p{Lu}` for uppercase and `\p{Ll}` for lowercase):

```javascript
function countUnicodeUpperLower(str) {
  // \p{Lu} matches uppercase Unicode letters
  // \p{Ll} matches lowercase Unicode letters
  const upper = str.match(/\p{Lu}/gu) || [];
  const lower = str.match(/\p{Ll}/gu) || [];

  return {
    uppercaseCount: upper.length,
    lowercaseCount: lower.length
  };
}

// Example usage:
const text = "Café & NOËL 123";
console.log(countUnicodeUpperLower(text));
// Output: { uppercaseCount: 5, lowercaseCount: 3 }

```

---

### Summary Comparison

| Method                             | ASCII Letters (`A-Z`, `a-z`) | Accented / International Letters (`É`, `ñ`) | Performance                        |
| ---------------------------------- | ---------------------------- | ------------------------------------------- | ---------------------------------- |
| **Option 1 (`match`)**             | Yes                          | No                                          | Fast & Readable                    |
| **Option 2 (`for...of`)**          | Yes                          | No                                          | Lowest Memory Allocation           |
| **Option 3 (`\p{Lu}` / `\p{Ll}`)** | Yes                          | Yes                                         | Best for Global/International Text |
