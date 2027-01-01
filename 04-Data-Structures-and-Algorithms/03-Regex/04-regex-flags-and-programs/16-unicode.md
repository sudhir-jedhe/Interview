# unicode

### 16. `unicode`

*Returns `true` if the `/u` flag is set (enables Unicode surrogate handling and `\p{...}`).*

```javascript
// Example 1: Check unicode status flag
console.log(/\p{L}/u.unicode); 
// Output: true

// Example 2: Check default non-unicode expression
console.log(/abc/.unicode); 
// Output: false

// Example 3: Verify regex flag instantiation
const re = new RegExp(".", "u");
console.log(re.unicode); 
// Output: true

```

---

