# lastIndex

### 10. `lastIndex`

*Specifies the index from which to start the next match in `/g` or `/y` searches.*

```javascript
// Example 1: Advance starting index manually
const re = /\d+/g;
re.lastIndex = 3;
console.log(re.exec("10 20 30")[0]); 
// Output: "20"

// Example 2: Check lastIndex progression after a test() call
const globalRe = /cat/g;
globalRe.test("cat cat");
console.log(globalRe.lastIndex); 
// Output: 3

// Example 3: Reset lastIndex back to zero
const re3 = /x/g;
re3.exec("x x");
re3.lastIndex = 0;
console.log(re3.lastIndex); 
// Output: 0

```

---

