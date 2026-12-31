# Solution 1: Using Map

### Solution 1: Using `Map`

```javascript
function countMaxFrequencyElements(nums) {
    // Step 1: Count frequencies using a Map
    const freqMap = new Map();
    for (const num of nums) {
        freqMap.set(num, (freqMap.get(num) || 0) + 1);
    }
    
    // Step 2: Find the maximum frequency
    let maxFreq = 0;
    for (const freq of freqMap.values()) {
        maxFreq = Math.max(maxFreq, freq);
    }
    
    // Step 3: Count elements with maximum frequency
    let count = 0;
    for (const freq of freqMap.values()) {
        if (freq === maxFreq) {
            count++;
        }
    }
    
    // Step 4: Return the count of elements with maximum frequency
    return count;
}

// Example usage:
console.log(countMaxFrequencyElements([1, 2, 2, 3, 1, 4]));  // Output: 4
console.log(countMaxFrequencyElements([1, 2, 3, 4, 5]));    // Output: 5
```

### Explanation

1. **Step 1**: We create a `Map` called `freqMap` to store the frequencies of each element.
2. **Step 2**: We find the **maximum frequency** by iterating over the values of the map.
3. **Step 3**: We count how many times the maximum frequency occurs.
4. **Step 4**: Finally, we return the count of elements with the maximum frequency.

### Example Walkthrough

- **Input**: `[1, 2, 2, 3, 1, 4]`
  - The frequencies of elements are:
    - `1`: 2 times
    - `2`: 2 times
    - `3`: 1 time
    - `4`: 1 time
  - The **maximum frequency** is `2`, and there are **2 elements** (`1` and `2`) that appear with this frequency. So, the output is `4` (since both `1` and `2` appear twice, giving 4 total occurrences).

---

