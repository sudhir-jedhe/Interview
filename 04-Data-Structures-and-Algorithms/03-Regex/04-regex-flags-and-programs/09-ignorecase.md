# ignoreCase

### 9. `ignoreCase`

*Returns `true` if the `/i` flag is set.*

```javascript
// Example 1: Check case-insensitivity flag
console.log(/hello/i.ignoreCase); 
// Output: true

// Example 2: Default case-sensitive expression
console.log(/hello/.ignoreCase); 
// Output: false

// Example 3: Validate regex flags programmatically
const re = new RegExp("test", "i");
console.log(re.ignoreCase); 
// Output: true

```

---

