# constructor

### 2. `constructor`

*Returns the function that created the `RegExp` prototype (the `RegExp` constructor itself).*

```javascript
// Example 1: Verify prototype constructor
const regex = /abc/;
console.log(regex.constructor === RegExp); 
// Output: true

// Example 2: Instantiate a new RegExp via constructor reference
const pattern = /123/;
const newRegex = new pattern.constructor("456");
console.log(newRegex.test("456")); 
// Output: true

// Example 3: Check object type name
console.log(/test/.constructor.name); 
// Output: "RegExp"

```

---

