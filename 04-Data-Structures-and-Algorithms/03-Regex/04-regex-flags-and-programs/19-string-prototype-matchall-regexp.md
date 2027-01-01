# String.prototype.matchAll(regexp)

### 2. `String.prototype.matchAll(regexp)`

*Returns an Iterator yielding full match arrays (including capture groups) for every match in the string. Requires the `/g` flag.*

```javascript
// Example 1: Iterate over all matches with capture groups
const str = "test1 test2";
const matches = [...str.matchAll(/test(\d)/g)];
console.log(matches[0][1], matches[1][1]); 
// Output: "1" "2"

// Example 2: Destructure named groups in a loop
const log = "USER: alice, USER: bob";
for (const match of log.matchAll(/USER:\s*(?<name>\w+)/g)) {
  console.log(match.groups.name);
}
// Output: "alice", "bob"

// Example 3: Convert iterator to array of matched values
const res = Array.from("A1 B2 C3".matchAll(/([A-Z])(\d)/g), m => m[0]);
console.log(res); 
// Output: ["A1", "B2", "C3"]

```

---

