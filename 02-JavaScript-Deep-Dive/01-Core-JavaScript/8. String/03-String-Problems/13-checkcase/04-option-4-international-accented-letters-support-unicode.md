# Option 4: International / Accented Letters Support (Unicode)

### Option 4: International / Accented Letters Support (Unicode)

If your text includes accented characters (like `É`, `Ç`, or `ñ`), use Unicode property escapes in Regex:

```javascript
// Matches if there are letters and NONE are lowercase
const isUnicodeUpper = (str) => /\p{Lu}/u.test(str) && !/\p{Ll}/u.test(str);

// Matches if there are letters and NONE are uppercase
const isUnicodeLower = (str) => /\p{Ll}/u.test(str) && !/\p{Lu}/u.test(str);

console.log(isUnicodeUpper("NOËL")); // true
console.log(isUnicodeLower("café")); // true

```

---

### Summary Checklist

| Requirement                                | Best Approach                                         |
| ------------------------------------------ | ----------------------------------------------------- |
| Quick check (ignores numbers/symbols)      | `str === str.toUpperCase()`                           |
| Must have letters, ignores numbers/symbols | `/[a-zA-Z]/.test(str) && str === str.toUpperCase()`   |
| Strictly letters only (no spaces/numbers)  | `/^[A-Z]+$/.test(str)`                                |
| Accented/International text support        | `str === str.toUpperCase()` or `\p{Lu}` Unicode regex |
