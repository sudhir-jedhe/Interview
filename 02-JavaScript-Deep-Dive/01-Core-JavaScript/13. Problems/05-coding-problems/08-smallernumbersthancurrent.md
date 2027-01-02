# Smallernumbersthancurrent

```js
import { smallerNumbersThanCurrent } from "./smallerNumbersThanCurrent.js";

const numbers = [8, 1, 2, 2, 3];
console.log(smallerNumbersThanCurrent(numbers)); // Output: [4, 0, 1, 1, 3]

export function smallerNumbersThanCurrent(numbers) {
  const smallerCounts = [];

  for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
    let smallerCount = 0;
    for (let compareIndex = 0; compareIndex < numbers.length; compareIndex++) {
      if (numbers[compareIndex] < numbers[currentIndex]) {
        smallerCount++;
      }
    }
    smallerCounts.push(smallerCount);
  }

  return smallerCounts;
}
```

// creating a function that, given an array numbers, determines how many numbers in
// the array are smaller than each element. For each element numbers[currentIndex], the
// function must count the number of valid compareIndex's such that compareIndex != currentIndex and numbers[compareIndex] <
// numbers[currentIndex]. The final output should be an array of the same length, containing
// the counts of smaller numbers for each element.

Your solution works fine, but it has a time complexity of **O(n²)** because for each element `numbers[currentIndex]`, you're iterating through the entire array to count how many numbers are smaller. This results in nested loops. While this is acceptable for small arrays, it can be inefficient for large arrays.

We can improve the performance to **O(n log n)** using sorting and a hashmap.

### **Optimized Approach (O(n log n)):**

1. **Sort the array** to determine the order of the elements.
2. **Use a hashmap** to record how many numbers are smaller than each number. Since the sorted array will have the numbers in ascending order, we can assign the index of the first occurrence of each number as the number of elements smaller than it.
3. After sorting, we can efficiently create the result by using the hashmap to look up the number of smaller elements for each number in the original array.

### **Optimized Code:**

```javascript
// smallerNumbersThanCurrent.js
export function smallerNumbersThanCurrent(numbers) {
  // Create a sorted copy of the array and store the original indices
  const sortedNumbers = [...numbers];
  sortedNumbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);

  // Create a hashmap to store the number of smaller numbers for each number
  const smallerCountByNumber = {};

  // Loop through the sorted array and record the count of smaller numbers
  for (let sortedIndex = 0; sortedIndex < sortedNumbers.length; sortedIndex++) {
    // If the number hasn't been seen before, its "smaller count" is its index in the sorted array
    if (smallerCountByNumber[sortedNumbers[sortedIndex]] === undefined) {
      smallerCountByNumber[sortedNumbers[sortedIndex]] = sortedIndex;
    }
  }

  // For each number in the original array, look up the smaller count from the hashmap
  return numbers.map((currentNumber) => smallerCountByNumber[currentNumber]);
}

// main.js
import { smallerNumbersThanCurrent } from "./smallerNumbersThanCurrent.js";

const numbers = [8, 1, 2, 2, 3];
console.log(smallerNumbersThanCurrent(numbers)); // Output: [4, 0, 1, 1, 3]
```

### **Explanation:**

1. **Sorting the array**:
   - We start by creating a sorted copy of `numbers` called `sortedNumbers`. This helps us determine how many elements are smaller than each element in the array.

2. **Storing counts in a hashmap**:
   - As we loop through `sortedNumbers`, we keep track of the index of the first occurrence of each number. This index tells us how many numbers are smaller than that number (because in a sorted array, all smaller numbers will come before the current number).
   - We store this count in the `smallerCountByNumber` object, where the key is the number and the value is its count of smaller numbers.

3. **Generating the result**:
   - Finally, we use `numbers.map()` to generate the result array by looking up the smaller number count for each element in the original array using the `smallerCountByNumber` hashmap.

### **Time Complexity**

- Sorting the array takes **O(n log n)** time.
- Building the `smallerCountByNumber` hashmap and generating the result both take **O(n)** time.
  So, the overall time complexity is **O(n log n)**.

### **Test Case**

For the input:

```javascript
const numbers = [8, 1, 2, 2, 3];
```

**Expected Output**:

```javascript
[4, 0, 1, 1, 3];
```

This optimized solution should work efficiently even for larger arrays.
