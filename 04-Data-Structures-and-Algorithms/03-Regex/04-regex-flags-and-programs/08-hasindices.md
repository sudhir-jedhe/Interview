# hasIndices

### 8. `hasIndices`

*Returns `true` if the `/d` flag is set (enables start/end match index arrays).*

```javascript
// Example 1: Verify presence of /d flag
const re = /foo/d;
console.log(re.hasIndices); 
// Output: true

// Example 2: Absence of /d flag
console.log(/foo/.hasIndices); 
// Output: false

// Example 3: Access match indices conditionally
const regex = /(bar)/d;
const res = regex.exec("foobar");
if (regex.hasIndices) {
  console.log(res.indices[0]); 
  // Output: [3, 6]
}

```

---

