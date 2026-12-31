# Why does optional chaining improve reliability?

#### 37. Why does optional chaining improve reliability?

Optional chaining (`?.`) short-circuits evaluation and returns `undefined` if the reference before `?.` is `null` or `undefined`, preventing catastrophic `TypeError: Cannot read properties of undefined` runtime crashes.

```javascript
const response = { user: null };

// Safe evaluation without throwing TypeError:
const zipCode = response?.user?.address?.zipCode;
console.log(zipCode); // Output: undefined

```

---

