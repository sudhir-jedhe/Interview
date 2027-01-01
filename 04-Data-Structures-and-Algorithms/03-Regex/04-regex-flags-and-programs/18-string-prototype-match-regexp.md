# String.prototype.match(regexp)

### 1. `String.prototype.match(regexp)`

*Retrieves matched elements as an Array. Without `/g`, returns detailed match data; with `/g`, returns an array of all matched strings.*

```javascript
// Example 1: Non-global match (returns array with capture groups & index)
const result = "cat 123".match(/(\w+)\s(\d+)/);
console.log(result[0], result[1], result[2]); 
// Output: "cat 123" "cat" "123"

// Example 2: Global match (returns simple array of all matches)
const allNumbers = "10 apples, 20 oranges".match(/\d+/g);
console.log(allNumbers); 
// Output: ["10", "20"]

// Example 3: Return null when no match is found
console.log("hello".match(/\d+/)); 
// Output: null

```

---

