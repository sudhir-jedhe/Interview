# Approach 2: For the Problem Where Every Element Appears Three Times Except One

### **Approach 2: For the Problem Where Every Element Appears Three Times Except One**

In this case, where every element appears exactly three times except for one, which appears once (e.g., `[2, 2, 3, 2]`), you can **bitwise manipulation** to find the single element.

#### Key Idea

1. Iterate over each bit (from 0 to 31 for a 32-bit number) and count how many times the bit is set across all numbers.
2. If a bit appears a number of times that is not divisible by 3, it must belong to the unique number that appears only once.

<details><summary>Show Solution</summary>


```javascript
function singleNumber(nums) {
  let ans = 0;
  for (let i = 0; i < 32; i++) {
    const count = nums.reduce((r, v) => r + ((v >> i) & 1), 0); // Count bits at each position
    ans |= (count % 3) << i; // If bit count is not divisible by 3, set that bit in ans
  }

  // Handle negative numbers (if the result is negative, adjust the 32-bit integer sign)
  if (ans >= Math.pow(2, 31)) {
    ans -= Math.pow(2, 32);
  }

  return ans;
}

const nums1 = [2, 2, 3, 2];
console.log(singleNumber(nums1)); // Output: 3

const nums2 = [0, 1, 0, 1, 0, 1, 99];
console.log(singleNumber(nums2)); // Output: 99
```


</details>

### **Explanation of the Above Code**

- **Bit manipulation**: For each bit (from 0 to 31), we count how many times the bit is set across all numbers in the array.
- **Mod 3 operation**: If the count is not divisible by 3, it means that the bit belongs to the unique number, and we include it in the result (`ans`).
- **Handling negative numbers**: After the loop, if the number is too large for a 32-bit signed integer (greater than \( 2^{31} \)), we adjust the result to handle negative numbers.

