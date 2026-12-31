# Approach 3: Find Two Single Numbers (Different Scenario)

### **Approach 3: Find Two Single Numbers (Different Scenario)**

If you're given a problem where **two** numbers appear once, and all other numbers appear twice (e.g., `[1, 2, 1, 3, 2, 5]`), you can use a **XOR trick** to find those two numbers efficiently.

#### Explanation

1. XOR all the elements to get the XOR of the two unique numbers (`a ^ b`).
2. Find a bit that is different in `a` and `b` (this is the lowest set bit in the XOR result).
3. Use this bit to divide the numbers into two groups and XOR within each group to find the two unique numbers.

<details><summary>Show Solution</summary>


```javascript
var singleNumber = function (nums) {
  const xs = nums.reduce((a, b) => a ^ b); // XOR of all elements
  const lb = xs & -xs; // Get the rightmost set bit
  let a = 0;

  for (const x of nums) {
    if (x & lb) {
      a ^= x; // XOR of all numbers with the set bit
    }
  }

  const b = xs ^ a; // The other unique number
  return [a, b]; // Return both numbers
};

console.log(singleNumber([1, 2, 1, 3, 2, 5])); // Output: [3, 5] or [5, 3]
console.log(singleNumber([-1, 0])); // Output: [-1, 0]
console.log(singleNumber([0, 1])); // Output: [1, 0]
```


</details>

### **Explanation**

1. XOR all the numbers. This leaves you with `a ^ b` (XOR of the two unique numbers).
2. Find the lowest set bit (rightmost bit) in `a ^ b` using `xs & -xs`.
3. Partition the numbers into two groups based on whether they have this bit set or not, and XOR each group to find `a` and `b`.

### **Summary of Solutions**

1. **Single Number (appears once, others appear twice)**: Use XOR to cancel out the duplicate numbers.
2. **Single Number (appears once, others appear three times)**: Use bitwise operations to count the bits modulo 3 and determine the unique number.
3. **Two Single Numbers (appears once, others appear twice)**: Use XOR to find the combined XOR of the two unique numbers, then partition and find the two numbers.

Each approach has its own complexity:

- **XOR-based solutions**: \( O(n) \)
- **Bit manipulation (for the three-time problem)**: \( O(n) \) with constant space.
