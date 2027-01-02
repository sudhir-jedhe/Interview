# k th Largest Sum Contiguous Subarray

```js
/*
Input: numbers[] = {20, -5, -1}, K = 3
Output: 14
Explanation: All sum of contiguous subarrays are (20, 15, 14, -5, -6, -1)  so the 3rd largest sum is 14.
Input: numbers[] = {10, -10, 20, -40}, k = 6
Output: -10
Explanation: The 6th largest sum among sum of all contiguous subarrays is -10.
*/

// Javascript program to find the K-th largest sum
// of subarray

// Function to calculate Kth largest element
// in contiguous subarray sum
function findKthLargestSubarraySumBruteForce(
  numbers,
  arrayLength,
  kthPosition
) {
  let subarraySums = [];

  // Generate all subarrays
  for (let startIndex = 0; startIndex < arrayLength; startIndex++) {
    let currentSubarraySum = 0;
    for (let endIndex = startIndex; endIndex < arrayLength; endIndex++) {
      currentSubarraySum += numbers[endIndex];
      subarraySums.push(currentSubarraySum);
    }
  }

  // Sort in decreasing order
  subarraySums.sort();
  subarraySums.reverse();

  // return the Kth largest sum
  return subarraySums[kthPosition - 1];
}

// Driver's code
let firstSampleNumbers = [20, -5, -1];
let firstSampleLength = firstSampleNumbers.length;
let firstKthPosition = 3;

// Function call
console.log(
  findKthLargestSubarraySumBruteForce(
    firstSampleNumbers,
    firstSampleLength,
    firstKthPosition
  )
);

/********************************** */
// Javascript program to find the k-th largest sum
// of subarray

// Function to calculate kth largest element
// in contiguous subarray sum
function findKthLargestSubarraySumWithHeap(
  numbers,
  arrayLength,
  kthPosition
) {
  // Array to store prefix sums
  let prefixSums = new Array(arrayLength + 1);
  prefixSums[0] = 0;
  prefixSums[1] = numbers[0];
  for (let index = 2; index <= arrayLength; index++)
    prefixSums[index] = prefixSums[index - 1] + numbers[index - 1];

  // Priority_queue of min heap
  let largestSumsHeap = [];

  // Loop to calculate the contiguous subarray
  // sum position-wise
  for (let startIndex = 1; startIndex <= arrayLength; startIndex++) {
    // Loop to traverse all positions that
    // form contiguous subarray
    for (let endIndex = startIndex; endIndex <= arrayLength; endIndex++) {
      // calculates the contiguous subarray
      // sum from endIndex to startIndex index
      let subarraySum = prefixSums[endIndex] - prefixSums[startIndex - 1];

      // If queue has less than kthPosition elements,
      // then simply push it
      if (largestSumsHeap.length < kthPosition)
        largestSumsHeap.push(subarraySum);
      else {
        // If the min heap has equal to
        // kthPosition elements then just check
        // if the largest kth element is
        // smaller than subarraySum then insert
        // else its of no use
        largestSumsHeap.sort();
        if (largestSumsHeap[0] < subarraySum) {
          largestSumsHeap.pop();
          largestSumsHeap.push(subarraySum);
        }
      }

      largestSumsHeap.sort();
    }
  }

  // The top element will be then kth
  // largest element
  return largestSumsHeap[0];
}

// Driver program to test above function
let secondSampleNumbers = [10, -10, 20, -40];
let secondSampleLength = secondSampleNumbers.length;
let secondKthPosition = 6;

// Calls the function to find out the
// k-th largest sum
console.log(
  findKthLargestSubarraySumWithHeap(
    secondSampleNumbers,
    secondSampleLength,
    secondKthPosition
  )
);

/************************************* */
function findKthLargestSubarraySumSorted(numbers, kthPosition) {
  let arrayLength = numbers.length;

  // Create a prefix sum array.
  let prefixSums = new Array(arrayLength + 1).fill(0);
  prefixSums[0] = 0;
  for (let index = 1; index <= arrayLength; index++) {
    prefixSums[index] = prefixSums[index - 1] + numbers[index - 1];
  }

  // Create an array to store all possible subarray sums.
  let allSubarraySums = [];
  for (let startIndex = 0; startIndex <= arrayLength; startIndex++) {
    for (let endIndex = startIndex + 1; endIndex <= arrayLength; endIndex++) {
      allSubarraySums.push(prefixSums[endIndex] - prefixSums[startIndex]);
    }
  }

  // Sort the subarray sums in decreasing order.
  allSubarraySums.sort((firstSum, secondSum) => secondSum - firstSum);

  // Return the K-th largest sum of contiguous subarray.
  return allSubarraySums[kthPosition - 1];
}

// Driver Code
let thirdSampleNumbers = [10, -10, 20, -40];
let thirdKthPosition = 6;
console.log(
  findKthLargestSubarraySumSorted(thirdSampleNumbers, thirdKthPosition)
);
.
```
