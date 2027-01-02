# program-to-count-inversions-of-size-three-in-a-given-array

```js
/*
Given an array arr[] of size n. Three elements arr[i], arr[j] and arr[k] form an inversion of size 3 if a[i] > a[j] >a[k] and i < j < k. Find total number of inversions of size 3.
Input:  {8, 4, 2, 1}
Output: 4
The four inversions are (8,4,2), (8,4,1), (4,2,1) and (8,2,1).

Input:  {9, 6, 4, 5, 8}
Output:  2
The two inversions are {9, 6, 4} and {9, 6, 5}
*/

// A simple Javascript implementation to count inversion of size 3

// returns count of inversion of size 3
function countThreeElementInversions(numbers, arrayLength) {
  let inversionCount = 0; // initialize result

  for (let firstIndex = 0; firstIndex < arrayLength - 2; firstIndex++) {
    for (let secondIndex = firstIndex + 1; secondIndex < arrayLength - 1; secondIndex++) {
      if (numbers[firstIndex] > numbers[secondIndex]) {
        for (let thirdIndex = secondIndex + 1; thirdIndex < arrayLength; thirdIndex++) {
          if (numbers[secondIndex] > numbers[thirdIndex]) inversionCount++;
        }
      }
    }
  }
  return inversionCount;
}

// driver program to test above function
let sampleNumbers = [8, 4, 2, 1];
let sampleLength = sampleNumbers.length;
document.write("Inversion count : " + countThreeElementInversions(sampleNumbers, sampleLength));

// This code is contributed by rag2127

/*********************************** */

// A O(n^2) Javascript program to count inversions of size 3

// returns count of inversion of size 3
function countThreeElementInversions(numbers, arrayLength) {
  let inversionCount = 0; // initialize result

  for (let middleIndex = 0; middleIndex < arrayLength - 1; middleIndex++) {
    // count all smaller elements on right of numbers[middleIndex]
    let smallerRightCount = 0;
    for (let rightIndex = middleIndex + 1; rightIndex < arrayLength; rightIndex++) {
      if (numbers[middleIndex] > numbers[rightIndex]) smallerRightCount++;
    }

    // count all greater elements on left of numbers[middleIndex]
    let greaterLeftCount = 0;
    for (let leftIndex = middleIndex - 1; leftIndex >= 0; leftIndex--) {
      if (numbers[middleIndex] < numbers[leftIndex]) greaterLeftCount++;
    }

    // update inversion count by adding all inversions
    // that have numbers[middleIndex] as middle of three elements
    inversionCount += greaterLeftCount * smallerRightCount;
  }
  return inversionCount;
}

// driver program to test above function
let sampleNumbers = [8, 4, 2, 1];
let sampleLength = sampleNumbers.length;
document.write("Inversion count : " + countThreeElementInversions(sampleNumbers, sampleLength));

// This code is contributed by avanitrachhadiya2155
```
