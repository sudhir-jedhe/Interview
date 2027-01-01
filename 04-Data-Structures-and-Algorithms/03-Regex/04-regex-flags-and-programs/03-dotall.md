# dotAll

### 3. `dotAll`

*Returns `true` if the `/s` flag is set (allows `.` to match newlines `\n`).*

```javascript
// Example 1: Test presence of /s flag
const regex = /hello.*world/s;
console.log(regex.dotAll); 
// Output: true

// Example 2: Absence of /s flag
const regex2 = /hello.*world/;
console.log(regex2.dotAll); 
// Output: false

// Example 3: Programmatic check before running multiline wildcard search
function canMatchNewline(re) {
  return re.dotAll;
}
console.log(canMatchNewline(/a.b/s)); 
// Output: true

```

---

