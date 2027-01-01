# unicodeSets

### 17. `unicodeSets`

*Returns `true` if the `/v` flag is set (enables advanced Unicode set operations like `--` and `&&`).*

```javascript
// Example 1: Check unicodeSets status flag
const re = /[\p{Script=Greek}&&[Ω]]/v;
console.log(re.unicodeSets); 
// Output: true

// Example 2: Contrast with standard /u flag
console.log(/\p{L}/u.unicodeSets); 
// Output: false

// Example 3: Verify instantiation with /v flag
const re3 = new RegExp("\\p{RGI_Emoji}", "v");
console.log(re3.unicodeSets); 
// Output: true

```

---

## Part 2: RegExp String Methods

