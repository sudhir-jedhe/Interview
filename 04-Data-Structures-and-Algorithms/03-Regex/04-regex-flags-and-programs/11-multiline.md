# multiline

### 11. `multiline`

*Returns `true` if the `/m` flag is set (enables `^` and `$` line-level anchors).*

```javascript
// Example 1: Check multiline modifier status
console.log(/^line/m.multiline); 
// Output: true

// Example 2: Check default behavior
console.log(/^line/.multiline); 
// Output: false

// Example 3: Programmatic check for multiline support
const re = new RegExp("^start", "m");
console.log(re.multiline); 
// Output: true

```

---

