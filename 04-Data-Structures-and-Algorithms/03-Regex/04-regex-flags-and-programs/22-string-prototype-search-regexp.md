# String.prototype.search(regexp)

### 5. `String.prototype.search(regexp)`

*Executes a search for a match and returns the index position of the first match, or `-1` if not found.*

```javascript
// Example 1: Find index of first digit
console.log("User id: 1024".search(/\d+/)); 
// Output: 9

// Example 2: Case-insensitive search
console.log("Hello World".search(/world/i)); 
// Output: 6

// Example 3: Return -1 for missing pattern
console.log("JavaScript".search(/\d+/)); 
// Output: -1

```

---

