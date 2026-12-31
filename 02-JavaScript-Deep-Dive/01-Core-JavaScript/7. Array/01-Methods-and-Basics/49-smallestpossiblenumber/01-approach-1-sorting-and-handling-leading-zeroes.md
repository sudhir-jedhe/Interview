# Approach 1: Sorting and Handling Leading Zeroes

### Approach 1: Sorting and Handling Leading Zeroes

This approach works by:

1. Splitting the number into its individual digits.
2. Sorting the digits in ascending order.
3. Checking if the first digit after sorting is 0 and swapping the first non-zero digit with the first 0 to avoid leading zeroes.

Here is the code:

```javascript
function smallestPossibleNumber(num) {
    // Create a character array and sort it
    let sorted = num.split('').sort();
    
    // Check if the first character is not '0'
    if (sorted[0] !== '0') {
        return sorted.join('');  // Return the sorted number if no leading zero
    }

    // Find the index of the first non-zero character
    let index = 0;
    for (let i = 0; i < sorted.length; i++) {
        if (sorted[i] > '0') {
            index = i;
            break;
        }
    }

    // Swap the indexes (first 0 with first non-zero)
    let temp = sorted[0];
    sorted[0] = sorted[index];
    sorted[index] = temp;

    // Return the string after joining the characters of the array
    return sorted.join('');
}

// Example usage:
console.log(smallestPossibleNumber('55010'));  // Output: "10055"
console.log(smallestPossibleNumber('7652634')); // Output: "2345667"
console.log(smallestPossibleNumber('000001'));  // Output: "100000"
console.log(smallestPossibleNumber('000000'));  // Output: "000000"
```

### How it works

1. **Splitting and Sorting**: The number is split into its digits and sorted in ascending order. For example:
   - `55010` becomes `['0', '0', '1', '5', '5']` after sorting.
2. **Leading Zero Handling**: If the sorted number starts with 0, the first non-zero digit is swapped to the beginning. This ensures that the final number doesn't start with a leading zero unless the number is zero.
   - After sorting `55010`, the sorted array is `['0', '0', '1', '5', '5']`. The first non-zero element `1` is swapped with `0` to ensure the result starts with a non-zero number.
3. **Return the Result**: The sorted and possibly adjusted array is joined back into a string and returned.

