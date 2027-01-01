# compile() (Deprecated)

### 1. `compile()` *(Deprecated)*

*Recompiles a regular expression with a new pattern or flags. **Note:** Deprecated in JS standards; use `new RegExp()` instead.*

```javascript
// Example 1: Change pattern and re-test
let regex = /cat/;
regex.compile("dog");
console.log(regex.test("dog")); 
// Output: true

// Example 2: Change flags from non-global to global
let regex2 = /cat/;
regex2.compile("cat", "g");
console.log(regex2.global); 
// Output: true

// Example 3: Recompile to add case-insensitivity
let regex3 = /hello/;
regex3.compile("hello", "i");
console.log(regex3.test("HELLO")); 
// Output: true

```

---

