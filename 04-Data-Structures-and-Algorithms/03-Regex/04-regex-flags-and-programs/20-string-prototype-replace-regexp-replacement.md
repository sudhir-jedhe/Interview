# String.prototype.replace(regexp, replacement)

### 3. `String.prototype.replace(regexp, replacement)`

*Returns a new string where matched pattern(s) are replaced by a replacement string or function.*

```javascript
// Example 1: Replace first match or all matches (if /g is used)
console.log("cat bat rat".replace(/[cbr]at/g, "animal")); 
// Output: "animal animal animal"

// Example 2: Use replacement backreferences ($1, $2)
const formatted = "Doe, John".replace(/(\w+),\s*(\w+)/, "$2 $1");
console.log(formatted); 
// Output: "John Doe"

// Example 3: Use a replacer function
const uppercaseNum = "item1 item2".replace(/\d+/g, (n) => Number(n) * 10);
console.log(uppercaseNum); 
// Output: "item10 item20"

```

---

