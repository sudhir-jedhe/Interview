# test()

### 14. `test()`

*Executes a search for a match in a string. Returns `true` or `false`.*

```javascript
// Example 1: Basic string validation
console.log(/\d+/.test("Order 123")); 
// Output: true

// Example 2: Validate email starting prefix
console.log(/^admin@/.test("user@site.com")); 
// Output: false

// Example 3: Ensure string contains no spaces
console.log(/^\S+$/.test("NoSpaces")); 
// Output: true

```

---

