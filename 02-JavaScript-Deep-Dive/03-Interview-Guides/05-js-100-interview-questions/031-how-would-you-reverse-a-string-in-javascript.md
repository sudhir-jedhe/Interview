# Question 31: How would you reverse a string in JavaScript?

### Question 31: How would you reverse a string in JavaScript?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** Convert the string into an array of characters using spread syntax (`[...str]`), reverse the array with `.reverse()`, and join it back with `.join('')`.
- **Detailed Explanation:**
- Using `[...str]` is safer than `str.split('')` because spread iterates over Unicode code points rather than splitting surrogate pairs (such as emojis) in half.
- For loop-based interviews, iterate backward from `str.length - 1` down to `0` and accumulate characters.

- **Example:**

```javascript
const reverseString = (str) => [...str].reverse().join("");
console.log(reverseString("hello 🚀")); // "🚀 olleh"
```

- **Value-Add Nuance:** For complex grapheme clusters (like flags or skin-tone modifiers combining multiple code points), `Intl.Segmenter` is needed for full grapheme-level reversal.

---

