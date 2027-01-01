# flags

### 6. `flags`

*Returns a string containing the active flag modifiers sorted alphabetically.*

```javascript
// Example 1: Retrieve flags string
const regex = /abc/gi;
console.log(regex.flags); 
// Output: "gi"

// Example 2: Pass active flags to construct a cloned regex
const original = /test/msu;
const copy = new RegExp(original.source, original.flags);
console.log(copy.flags); 
// Output: "msu"

// Example 3: Unset flags return empty string
console.log(/simple/.flags); 
// Output: ""

```

---

