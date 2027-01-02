# count-of-pairs-in-given-array-having-both-even-or-both-odd-or-sum-as-k

```js
// Input: N = 6, K = 7, arr[] = {1, 2, 3, 4, 5, 6}
// Output: 3
// Explanation: Possible pairs are: (5, 2), (1, 3), (4, 6)

// Input: N = 4, K = 22, arr[] = {1, 3, 12, 9}
// Output: 1
// Explanation: Only one pair is possible.
// The pair can be either (1, 3) or (1, 9) or (3, 9).

// JavaScript code for the above approach

// Function to find the total possible pairs
function countValidPairs(numbers, arrayLength, targetSum) {
  // Stores the count of odd & even
  // elements in the array
  let oddCount = 0,
    evenCount = 0;
  for (let index = 0; index < arrayLength; index++) {
    if (numbers[index] & 1) oddCount++;
    else evenCount++;
  }

  // Total pairs
  let pairCount = oddCount / 2 + evenCount / 2;

  // If number of both odds & even
  // elements are odd
  if (oddCount & 1 && evenCount & 1) {
    let valueCounts = new Map();
    for (let index = 0; index < arrayLength; index++) {
      if (valueCounts.has(numbers[index]))
        valueCounts.set(numbers[index], valueCounts.get(numbers[index]) + 1);
      else valueCounts.set(numbers[index], 1);
    }

    // Check if there exists a pair
    // with different parity &
    // sum equals to targetSum
    for (let index = 0; index < arrayLength; index++) {
      if (valueCounts.has(targetSum - numbers[index])) {
        if (
          (numbers[index] & 1 && !((targetSum - numbers[index]) & 1)) ||
          (!(numbers[index] & 1) && (targetSum - numbers[index]) & 1)
        ) {
          pairCount++;
          break;
        }
      }
    }
  }

  document.write(pairCount + "<br");
}

// Driver Code

let arrayLength = 6,
  targetSum = 7;
let inputNumbers = [1, 2, 3, 4, 5, 6];
countValidPairs(inputNumbers, arrayLength, targetSum);
```
