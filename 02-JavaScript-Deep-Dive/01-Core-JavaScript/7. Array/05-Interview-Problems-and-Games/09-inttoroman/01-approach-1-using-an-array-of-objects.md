# Approach 1: Using an Array of Objects (Detailed Mapping)

### Approach 1: Using an Array of Objects (Detailed Mapping)

This version uses an array of objects to map each Roman numeral symbol to its corresponding value. The algorithm works by iterating through this list of symbols, subtracting the value of each symbol from the number until the number becomes zero.

#### Code

```javascript
function intToRoman(num) {
    const romanSymbols = [
        { value: 1000, symbol: 'M' },
        { value: 900, symbol: 'CM' },
        { value: 500, symbol: 'D' },
        { value: 400, symbol: 'CD' },
        { value: 100, symbol: 'C' },
        { value: 90, symbol: 'XC' },
        { value: 50, symbol: 'L' },
        { value: 40, symbol: 'XL' },
        { value: 10, symbol: 'X' },
        { value: 9, symbol: 'IX' },
        { value: 5, symbol: 'V' },
        { value: 4, symbol: 'IV' },
        { value: 1, symbol: 'I' }
    ];

    let result = '';
    let remaining = num;

    for (let i = 0; i < romanSymbols.length; i++) {
        const { value, symbol } = romanSymbols[i];

        while (remaining >= value) {
            result += symbol;
            remaining -= value;
        }
        
        if (remaining === 0) {
            break;
        }
    }

    return result;
}

// Examples:
console.log(intToRoman(3));       // Output: "III"
console.log(intToRoman(58));      // Output: "LVIII"
console.log(intToRoman(1994));    // Output: "MCMXCIV"
```

#### Explanation

- The `romanSymbols` array contains objects with a `value` and `symbol`. It starts from the largest value (1000, 'M') and moves down to the smallest (1, 'I').
- The algorithm iterates through the array and checks if the current `remaining` number is greater than or equal to the value of the current symbol.
- If so, it appends the symbol to the result string and reduces the `remaining` number by that value.
- The process repeats until `remaining` becomes zero.

