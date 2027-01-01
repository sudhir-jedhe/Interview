# exec()

### 5. `exec()`

*Executes a search in a string. Returns an Array with full match and capture groups, or `null` if no match.*

```javascript
// Example 1: Extract capture groups
const match = /(\w+)\s(\d+)/.exec("Item 42");
console.log(match[1], match[2]); 
// Output: "Item" "42"

// Example 2: Iterate matches using global /g flag
const re = /\d+/g;
const str = "10 20 30";
let item;
while ((item = re.exec(str)) !== null) {
  console.log(item[0], item.index);
}
// Output: "10" 0, "20" 3, "30" 6

// Example 3: Access named capture groups
const namedRe = /(?<year>\d{4})-(?<month>\d{2})/;
console.log(namedRe.exec("2026-08").groups.year); 
// Output: "2026"

```

---

