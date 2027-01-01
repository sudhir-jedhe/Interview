# sticky

### 13. `sticky`

*Returns `true` if the `/y` flag is set (matches strictly at `lastIndex`).*

```javascript
// Example 1: Check sticky flag status
const re = /\d+/y;
console.log(re.sticky); 
// Output: true

// Example 2: Default non-sticky expression
console.log(/\d+/.sticky); 
// Output: false

// Example 3: Verify sticky flag configuration
const re3 = new RegExp("abc", "y");
console.log(re3.sticky); 
// Output: true

```

---

