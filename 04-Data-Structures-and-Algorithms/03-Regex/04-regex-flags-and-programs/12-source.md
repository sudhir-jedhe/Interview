# source

### 12. `source`

*Returns a string representing the pattern text of the regular expression (excluding slashes and flags).*

```javascript
// Example 1: Read internal pattern string
const re = /[a-z]+\d+/gi;
console.log(re.source); 
// Output: "[a-z]+\\d+"

// Example 2: Combine pattern sources dynamically
const r1 = /hello/;
const r2 = /world/;
const combined = new RegExp(`${r1.source}\\s+${r2.source}`);
console.log(combined.test("hello world")); 
// Output: true

// Example 3: Preserve original text when creating modified versions
const pattern = /\w+/;
console.log(new RegExp(pattern.source, "g").flags); 
// Output: "g"

```

---

