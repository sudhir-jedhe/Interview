# String.prototype.split(regexp)

### 6. `String.prototype.split(regexp)`

*Splits a String into an Array of substrings using a regular expression as the delimiter.*

```javascript
// Example 1: Split string by multiple comma/space variations
const items = "apple,  banana ; orange".split(/\s*[,;]\s*/);
console.log(items); 
// Output: ["apple", "banana", "orange"]

// Example 2: Split by whitespace boundaries
const words = "One\ttwo\nthree".split(/\s+/);
console.log(words); 
// Output: ["One", "two", "three"]

// Example 3: Retain delimiters by including capture groups in regex
const parts = "A1B2C".split(/(\d)/);
console.log(parts); 
// Output: ["A", "1", "B", "2", "C"]

```
