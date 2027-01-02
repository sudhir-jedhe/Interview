# maximum-sum-two-non-overlapping-subarrays-of-given-size

```js
// Input : arr[] = [2, 5, 1, 2, 7, 3, 0]
//         K = 2
// Output : 2 5
//          7 3
// We can choose two arrays of maximum sum
// as [2, 5] and [7, 3], the sum of these two
// subarrays is maximum among all possible
// choices of subarrays of length 2.

// Input : arr[] = {10, 1, 3, 15, 30, 40, 4, 50, 2, 1}
//         K = 3
// Output : 3 15 30
//          40 4 50

// JavaScript program to get maximum sum two non-overlapping
// subarrays of same specified length

// Utility method to get sum of subarray
// from index startIndex to endIndex
function getSubarraySum(prefixSums, startIndex, endIndex) {
  if (startIndex == 0) return prefixSums[endIndex];
  else return prefixSums[endIndex] - prefixSums[startIndex - 1];
}

// Method prints two non-overlapping subarrays of
// length subarrayLength whose sum is maximum
function printMaxSumTwoNonOverlappingSubarrays(
  numbers,
  arrayLength,
  subarrayLength
) {
  let prefixSums = new Array(arrayLength);

  // filling prefix sum array
  prefixSums[0] = numbers[0];
  for (let currentIndex = 1; currentIndex < arrayLength; currentIndex++)
    prefixSums[currentIndex] =
      prefixSums[currentIndex - 1] + numbers[currentIndex];

  // initializing subarrays from (arrayLength - 2 * subarrayLength) and (arrayLength - subarrayLength) indices
  let bestPairStartIndices = [
    arrayLength - 2 * subarrayLength,
    arrayLength - subarrayLength,
  ];

  // initializing result sum from above subarray sums
  let maximumCombinedSum =
    getSubarraySum(
      prefixSums,
      arrayLength - 2 * subarrayLength,
      arrayLength - subarrayLength - 1
    ) +
    getSubarraySum(prefixSums, arrayLength - subarrayLength, arrayLength - 1);

  // storing second subarray maximum and its starting index
  let bestRightSubarray = [
    arrayLength - subarrayLength,
    getSubarraySum(prefixSums, arrayLength - subarrayLength, arrayLength - 1),
  ];

  // looping from arrayLength - 2 * subarrayLength - 1 towards 0
  for (
    let currentIndex = arrayLength - 2 * subarrayLength - 1;
    currentIndex >= 0;
    currentIndex--
  ) {
    // get subarray sum from (currentIndex + subarrayLength)
    let candidateSum = getSubarraySum(
      prefixSums,
      currentIndex + subarrayLength,
      currentIndex + 2 * subarrayLength - 1
    );

    // if (currentIndex + subarrayLength) sum is more then update
    // bestRightSubarray
    if (candidateSum >= bestRightSubarray[1])
      bestRightSubarray = [currentIndex + subarrayLength, candidateSum];

    // now getting complete sum (sum of both subarrays)
    candidateSum =
      getSubarraySum(
        prefixSums,
        currentIndex,
        currentIndex + subarrayLength - 1
      ) + bestRightSubarray[1];

    // if it is more then update main result
    if (candidateSum >= maximumCombinedSum) {
      maximumCombinedSum = candidateSum;
      bestPairStartIndices = [currentIndex, bestRightSubarray[0]];
    }
  }

  // printing actual subarrays
  for (
    let elementIndex = bestPairStartIndices[0];
    elementIndex < bestPairStartIndices[0] + subarrayLength;
    elementIndex++
  )
    document.write(numbers[elementIndex] + " ");
  document.write("<br>");

  for (
    let elementIndex = bestPairStartIndices[1];
    elementIndex < bestPairStartIndices[1] + subarrayLength;
    elementIndex++
  )
    document.write(numbers[elementIndex] + " ");
  document.write("<br>");
}

// Driver code to test above methods

let inputNumbers = [2, 5, 1, 2, 7, 3, 0];
let arrayLength = inputNumbers.length;

// subarraySize will be given such that (arrayLength >= 2 * subarraySize)
let subarraySize = 2;

printMaxSumTwoNonOverlappingSubarrays(inputNumbers, arrayLength, subarraySize);
```
