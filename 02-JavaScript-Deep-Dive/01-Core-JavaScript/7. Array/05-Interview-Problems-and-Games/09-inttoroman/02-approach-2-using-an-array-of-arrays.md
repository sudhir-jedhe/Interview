# Approach 2: Using an Array of Arrays (Simplified Mapping)

### Approach 2: Using an Array of Arrays (Simplified Mapping)

This version simplifies the mapping by using an array of arrays, where each sub-array contains the Roman numeral symbol and its corresponding value.

#### Code

```javascript
function intToRoman(num) {
    // Define Roman symbols and their corresponding values
    const symbols = [
      ['M', 1000],
      ['CM', 900],
      ['D', 500],
      ['CD', 400],
      ['C', 100],
      ['XC', 90],
      ['L', 50],
      ['XL', 40],
      ['X', 10],
      ['IX', 9],
      ['V', 5],
      ['I', 1],
    ];
  
    let roman = "";
  
    // Iterate through symbols in descending order of values
    for (const [symbol, value] of symbols) {
      // While the number is greater than or equal to the current symbol's value
      while (num >= value) {
        // Append the symbol to the Roman numeral string
        roman += symbol;
        // Subtract the symbol's value from the number
        num -= value;
      }
    }
  
    return roman;
}
  
// Example usage
const number = 3999;
const romanNumeral = intToRoman(number);
console.log(romanNumeral); // Output: MMMCMXCIX
```

#### Explanation

- The `symbols` array contains sub-arrays with the Roman numeral symbol and its corresponding value.
- The algorithm iterates through the `symbols` array, checking whether the current `num` is greater than or equal to the current value. If it is, it appends the symbol to the result string and reduces the `num`.
- This process continues until all parts of the Roman numeral are appended.

---

### Comparison

Both approaches are almost identical in terms of logic and performance, with the primary difference being the structure used to store the symbol-value pairs. Both solutions use a **greedy algorithm** that repeatedly subtracts the largest possible Roman numeral value until the number is reduced to zero.

- **Approach 1 (Array of Objects)**: Each symbol-value pair is represented as an object, which could be beneficial for more complex scenarios where additional properties might be associated with each symbol.
- **Approach 2 (Array of Arrays)**: The array of arrays is more compact and may be preferable if you want a cleaner structure with minimal syntax, especially when no additional properties are needed.

### Time Complexity

- Both approaches have a time complexity of **O(n)**, where `n` is the number of Roman numeral symbols, because each iteration processes a number value from the symbols array until the number is fully converted.

### Example Outputs

1. **For `3`**:
   - Output: `"III"`
2. **For `58`**:
   - Output: `"LVIII"`
3. **For `1994`**:
   - Output: `"MCMXCIV"`
4. **For `3999`**:
   - Output: `"MMMCMXCIX"`

---

### Additional Thoughts

If you were to implement this for very large numbers (beyond the typical limits for Roman numerals), you could extend the list of symbols. However, this solution works efficiently for the standard Roman numeral system used in modern contexts.
