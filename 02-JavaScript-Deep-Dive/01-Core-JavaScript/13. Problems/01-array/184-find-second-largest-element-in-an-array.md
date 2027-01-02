# find-second-largest-element-in-an-array

```js
/*
    Input: numbers[] = {12, 35, 1, 10, 34, 1}
    Output: The second largest element is 34.
    Explanation: The largest element of the array is 35 and the second largest element is 34
    Input: numbers[] = {10, 5, 10}
    Output: The second largest element is 5. Explanation: The largest element of the array is 10 
    and the second largest element is 5
    Input: numbers[] = {10, 10, 10}
    Output: The second largest does not exist.
    Explanation: Largest element of the array is 10 there is no second largest element
*/

function findSecondLargestBySorting(numbers) {
  let largestValue, secondLargestValue;

  // There should be at least two elements
  if (numbers.length < 2) {
    return "Invalid Input";
  }

  // Sort the array in ascending order
  numbers.sort();

  // Start from the second last element as
  // the largest element is at last
  for (let index = numbers.length - 2; index >= 0; index--) {
    // If the element is not equal to the
    // largest element
    if (numbers[index] !== numbers[numbers.length - 1]) {
      return "The second largest element is " + numbers[index];
    }
  }

  return "There is no second largest element";
}

// Driver program to test the function
const sortingSampleNumbers = [12, 35, 10, 35, 10, 34, 1];

// Output: The second largest element is 34
console.log(findSecondLargestBySorting(sortingSampleNumbers));

/************************************************************ */

function findSecondLargestUsingSet(numbers) {
  // Create a Set to store unique elements
  const uniqueNumbers = new Set(numbers);

  // Check if there are at least two unique elements
  if (uniqueNumbers.size < 2) {
    return "No second largest element exists";
  }

  // Convert the Set back to an array and sort it
  const sortedUniqueNumbers = Array.from(uniqueNumbers).sort(
    (firstNumber, secondNumber) => firstNumber - secondNumber
  );

  // Return the second-to-last element
  return (
    "The second largest element is " +
    sortedUniqueNumbers[sortedUniqueNumbers.length - 2]
  );
}

// Example usage:
const setSampleNumbers = [12, 35, 35, 2, 10, 10, 34, 12];
const setUniformNumbers = [10, 10, 10];

// Output: The second largest element is 34
console.log(findSecondLargestUsingSet(setSampleNumbers));
console.log(findSecondLargestUsingSet(setUniformNumbers));

/********************************************************* */

function findSecondLargestUsingIteration(numbers) {
  let largestNumber = -Infinity;
  let secondLargestNumber = -Infinity;

  for (let currentNumber of numbers) {
    if (currentNumber > largestNumber) {
      secondLargestNumber = largestNumber;
      largestNumber = currentNumber;
    } else if (
      currentNumber > secondLargestNumber &&
      currentNumber !== largestNumber
    ) {
      secondLargestNumber = currentNumber;
    }
  }

  if (secondLargestNumber === -Infinity) {
    return "No second largest element exists";
  }

  return "The second largest element is " + secondLargestNumber;
}

// Example usage:
const iterationSampleNumbers = [12, 35, 35, 2, 10, 10, 34, 12];
const iterationUniformNumbers = [10, 10, 10];

// Output: The second largest element is 34
console.log(findSecondLargestUsingIteration(iterationSampleNumbers));
console.log(findSecondLargestUsingIteration(iterationUniformNumbers));
```
