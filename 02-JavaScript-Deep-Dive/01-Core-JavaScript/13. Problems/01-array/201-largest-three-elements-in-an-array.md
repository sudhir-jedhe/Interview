# largest-three-elements-in-an-array

```js
// Sort the array and then pick the
// first three largest elements
function findLargestThreeElementsUsingSort(numbers) {
  const sortedNumbers = numbers.sort((firstNumber, secondNumber) => secondNumber - firstNumber);
  const [firstLargest, secondLargest, thirdLargest] =
    sortedNumbers.slice(0, 3);

  return {
    "First Largest Element in Array": firstLargest,
    "Second Largest Element in Array": secondLargest,
    "Third Largest Element in Array": thirdLargest,
  };
}

const inputArray = [12, 56, 7, 89, 43, 21];
const outputElements = findLargestThreeElementsUsingSort(inputArray);
console.log(outputElements);
// {
//     'First Largest Element in Array': 89,
//     'Second Largest Element in Array': 56,
//     'Third Largest Element in Array': 43
//   }
/********************************************************** */
//Using Loops
function findLargestThreeElements(numbers) {
  let firstLargest = numbers[0];
  let secondLargest = -Infinity;
  let thirdLargest = -Infinity;

  for (const currentNumber of numbers) {
    if (currentNumber > firstLargest) {
      thirdLargest = secondLargest;
      secondLargest = firstLargest;
      firstLargest = currentNumber;
    } else if (currentNumber > secondLargest) {
      thirdLargest = secondLargest;
      secondLargest = currentNumber;
    } else if (currentNumber > thirdLargest) {
      thirdLargest = currentNumber;
    }
  }

  return {
    "First Largest Element in Array": firstLargest,
    "Second Largest Element in Array": secondLargest,
    "Third Largest Element in Array": thirdLargest,
  };
}

const inputArray = [12, 56, 7, 89, 43, 21];
const outputElements = findLargestThreeElements(inputArray);
console.log(outputElements);

/******************************************************************** */
//Using Math.max() function
function findLargestThreeElements(numbers) {
  const firstLargest = Math.max(...numbers);

  numbers = numbers.filter((currentNumber) => currentNumber !== firstLargest);

  const secondLargest = Math.max(...numbers);

  numbers = numbers.filter((currentNumber) => currentNumber !== secondLargest);

  const thirdLargest = Math.max(...numbers);

  return {
    "First Largest Element in Array": firstLargest,
    "Second Largest Element in Array": secondLargest,
    "Third Largest Element in Array": thirdLargest,
  };
}

const inputArray = [12, 56, 7, 89, 43, 21];
const outputElements = findLargestThreeElements(inputArray);
console.log(outputElements);

/*************************************************** */

// JavaScript program to find third
// Largest element in an array
// of distinct elements

function findThirdLargestElement(numbers, arrayLength) {
  /* There should be 
 atleast three elements */
  if (arrayLength < 3) {
    document.write(" Invalid Input ");
    return;
  }

  // Find first
  // largest element
  let firstLargest = numbers[0];
  for (let index = 1; index < arrayLength; index++) if (numbers[index] > firstLargest) firstLargest = numbers[index];

  // Find second
  // largest element
  let secondLargest = Number.MIN_VALUE;
  for (let index = 0; index < arrayLength; index++)
    if (numbers[index] > secondLargest && numbers[index] < firstLargest) secondLargest = numbers[index];

  // Find third
  // largest element
  let thirdLargest = Number.MIN_VALUE;
  for (let index = 0; index < arrayLength; index++)
    if (numbers[index] > thirdLargest && numbers[index] < secondLargest) thirdLargest = numbers[index];

  document.write("The third Largest " + "element is ", thirdLargest);
}

// Driver Code

let numbers = [12, 13, 1, 10, 34, 16];
let arrayLength = numbers.length;
findThirdLargestElement(numbers, arrayLength);
/******************************************************************** */
```
