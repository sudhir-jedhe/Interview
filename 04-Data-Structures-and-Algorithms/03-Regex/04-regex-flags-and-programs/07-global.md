# global

### 7. `global`

*Returns `true` if the `/g` flag is set.*

```javascript
// Example 1: Check if global search is enabled
console.log(/abc/g.global); 
// Output: true

// Example 2: Check when /g is absent
console.log(/abc/i.global); 
// Output: false

// Example 3: Conditional execution based on global flag
function checkGlobal(re) {
  return re.global ? "Matches all" : "Matches first";
}
console.log(checkGlobal(/\d+/g)); 
// Output: "Matches all"

```

---

