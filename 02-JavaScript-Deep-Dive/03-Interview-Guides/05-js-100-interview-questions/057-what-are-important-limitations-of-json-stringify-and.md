# Question 57: What are important limitations of JSON.stringify() and JSON.parse()?

### Question 57: What are important limitations of `JSON.stringify()` and `JSON.parse()`?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** JSON only represents JSON-compatible data types—dropping functions, `undefined`, and Symbols, converting `NaN`/`Infinity` to `null`, turning `Date` into strings, emptying `Map`/`Set`, and throwing on `BigInt` or circular references.
- **Detailed Explanation:**
- Object properties whose values are `undefined`, functions, or `Symbol` are omitted (in arrays, they become `null`).
- Prototype chains and class methods are lost upon `JSON.parse()`, producing plain objects.
- Circular object graphs throw a `TypeError: Converting circular structure to JSON`.

- **Example:**

```javascript
const data = {
  created: new Date("2026-01-01"),
  fn: () => {},
  undef: undefined,
  nan: NaN,
  map: new Map([["a", 1]]),
};
console.log(JSON.stringify(data));
// '{"created":"2026-01-01T00:00:00.000Z","nan":null,"map":{}}'
```

- **Interview Distinction:** Never treat `JSON.parse(JSON.stringify(x))` as a lossless general-purpose deep clone.

---

