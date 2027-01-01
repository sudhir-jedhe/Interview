# String.prototype.replaceAll(regexp, replacement)

### 4. `String.prototype.replaceAll(regexp, replacement)`

*Returns a new string replacing ALL occurrences matching the regexp. **Note:** The regexp MUST have the `/g` flag set, or it throws a `TypeError`.*

```javascript
// Example 1: Replace all digits across string
console.log("1-800-555-0199".replaceAll(/\d/g, "#")); 
// Output: "#-###-###-####"

// Example 2: Replace all spaces with dashes
const slug = "hello world from js".replaceAll(/\s+/g, "-");
console.log(slug); 
// Output: "hello-world-from-js"

// Example 3: Use replacer function for all matches
const result = "a b c".replaceAll(/[a-z]/g, char => char.toUpperCase());
console.log(result); 
// Output: "A B C"

```

---

