# find-smallest-value-represented-sum-subset-given-array

```js
// Input:  arr[] = {1, 10, 3, 11, 6, 15};
// Output: 2
// Input:  arr[] = {1, 1, 1, 1};
// Output: 5
// Input:  arr[] = {1, 1, 3, 4};
// Output: 10
// Input:  arr[] = {1, 2, 5, 10, 20, 40};
// Output: 4
// Input:  arr[] = {1, 2, 3, 4, 5, 6};
// Output: 22

// javascript program to find the smallest positive value that cannot be
// represented as sum of subsets of a given sorted array

// Returns the smallest number that cannot be represented as sum
// of subset of elements from set represented by sorted array sortedNumbers[0..arrayLength-1]
function findSmallestUnrepresentableSum(sortedNumbers, arrayLength) {
  var smallestUnreachableSum = 1; // Initialize result

  // Traverse the array and increment 'smallestUnreachableSum' if sortedNumbers[index] is
  // smaller than or equal to 'smallestUnreachableSum'.
  for (
    let index = 0;
    index < arrayLength && sortedNumbers[index] <= smallestUnreachableSum;
    index++
  )
    smallestUnreachableSum = smallestUnreachableSum + sortedNumbers[index];

  return smallestUnreachableSum;
}

// Driver program to test above functions

var firstTestArray = [1, 3, 4, 5];
var firstArrayLength = firstTestArray.length;
document.write(
  findSmallestUnrepresentableSum(firstTestArray, firstArrayLength) + "<br/>"
);

var secondTestArray = [1, 2, 6, 10, 11, 15];
var secondArrayLength = secondTestArray.length;
document.write(
  findSmallestUnrepresentableSum(secondTestArray, secondArrayLength) + "<br/>"
);

var thirdTestArray = [1, 1, 1, 1];
var thirdArrayLength = thirdTestArray.length;
document.write(
  findSmallestUnrepresentableSum(thirdTestArray, thirdArrayLength) + "<br/>"
);

var fourthTestArray = [1, 1, 3, 4];
var fourthArrayLength = fourthTestArray.length;
document.write(
  findSmallestUnrepresentableSum(fourthTestArray, fourthArrayLength) + "<br/>"
);

// This code is contributed by aashish1995

/*************************************** */
function findSmallestUnrepresentablePositiveInteger(numbers) {
  const arrayLength = numbers.length;
  let totalSum = 0;
  for (let elementIndex = 0; elementIndex < arrayLength; elementIndex++) {
    totalSum += numbers[elementIndex]; // compute sum of all elements
  }
  const isSumReachable = new Array(totalSum + 1).fill(false); // initialize dp array with false values
  isSumReachable[0] = true; // a subset with sum 0 can always be formed
  for (let elementIndex = 0; elementIndex < arrayLength; elementIndex++) {
    for (
      let targetSum = totalSum;
      targetSum >= numbers[elementIndex];
      targetSum--
    ) {
      if (isSumReachable[targetSum - numbers[elementIndex]]) {
        // if it's possible to form a subset with sum targetSum - numbers[elementIndex]
        isSumReachable[targetSum] = true; // then it's also possible to form a subset with sum targetSum
      }
    }
  }
  for (let candidateSum = 1; candidateSum <= totalSum; candidateSum++) {
    if (!isSumReachable[candidateSum]) {
      // find the smallest positive integer that cannot be formed
      return candidateSum;
    }
  }
  return totalSum + 1; // if all integers can be formed, then the answer is totalSum + 1
}

// Driver code
const sampleArrayOne = [1, 3, 4, 5];
console.log(findSmallestUnrepresentablePositiveInteger(sampleArrayOne));

const sampleArrayTwo = [1, 2, 6, 10, 11, 15];
console.log(findSmallestUnrepresentablePositiveInteger(sampleArrayTwo));

const sampleArrayThree = [1, 1, 1, 1];
console.log(findSmallestUnrepresentablePositiveInteger(sampleArrayThree));

const sampleArrayFour = [1, 1, 3, 4];
console.log(findSmallestUnrepresentablePositiveInteger(sampleArrayFour));
```
