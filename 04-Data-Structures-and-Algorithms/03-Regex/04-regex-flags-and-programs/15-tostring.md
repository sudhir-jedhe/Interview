# toString()

### 15. `toString()`

*Returns a string representing the complete regular expression literal format (including delimiters and flags).*

```javascript
// Example 1: Convert regular expression object to string
const re = /hello\d+/gi;
console.log(re.toString()); 
// Output: "/hello\\d+/gi"

// Example 2: Stringify RegExp built via constructor
const constructed = new RegExp("abc", "u");
console.log(constructed.toString()); 
// Output: "/abc/u"

// Example 3: Log regex representation inside templates
const pattern = /test/d;
console.log(`Using pattern: ${pattern.toString()}`); 
// Output: "Using pattern: /test/d"

```

---

