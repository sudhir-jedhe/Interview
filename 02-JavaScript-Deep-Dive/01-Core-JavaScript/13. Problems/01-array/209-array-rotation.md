# array-rotation

```js
// array left rotation by d positions.
/*
Input: 
arr[] = {1, 2, 3, 4, 5, 6, 7}, d = 2
Output: 3 4 5 6 7 1 2

Input: arr[] = {3, 4, 5, 6, 7, 1, 2}, d=2
Output: 5 6 7 1 2 3 4
*/
function rotateAndPrint(numbers, shiftCount, arrayLength) {
  // Initializing array rotatedNumbers with size arrayLength
  var rotatedNumbers = new Array(arrayLength);

  let writeIndex = 0;

  // Storing the arrayLength - shiftCount elements of
  // array numbers[] to the front of rotatedNumbers[]
  for (let index = shiftCount; index < arrayLength; index++) {
    rotatedNumbers[writeIndex] = numbers[index];
    writeIndex++;
  }

  // Storing the first shiftCount elements of array numbers[]
  // into rotatedNumbers
  for (let index = 0; index < shiftCount; index++) {
    rotatedNumbers[writeIndex] = numbers[index];
    writeIndex++;
  }
  // Printing the rotatedNumbers array which stores the result
  for (let index = 0; index < arrayLength; index++) {
    console.log(rotatedNumbers[index] + " ");
  }
}

let firstNumbers = [1, 2, 3, 4, 5, 6, 7];
let firstLength = firstNumbers.length;
let firstShiftCount = 2; // number of times rotating the array
rotateAndPrint(firstNumbers, firstShiftCount, firstLength);

//contributed by keerthikarathan123

/********************************************************* */

function rotateLeftByOneAndPrint(numbers, arrayLength, shiftCount) {
  let stepCount = 1;
  while (stepCount <= shiftCount) {
    let firstElement = numbers[0];
    for (let index = 0; index < arrayLength - 1; index++) {
      numbers[index] = numbers[index + 1];
    }
    numbers[arrayLength - 1] = firstElement;
    stepCount++;
  }

  for (let index = 0; index < arrayLength; index++) {
    console.log(numbers[index] + " ");
  }
}
let secondNumbers = [1, 2, 3, 4, 5, 6, 7];
let secondLength = secondNumbers.length;
let secondShiftCount = 2; // number of times rotating the array

// Function calling
rotateLeftByOneAndPrint(secondNumbers, secondLength, secondShiftCount);

//contributed by keerthikarathan123

/*
Instead of moving one by one, divide the array into different sets where the number of sets is equal to the GCD of arrayLength and shiftCount (say setCount. So the elements which are setCount distance apart are part of a set) and rotate the elements within sets by 1 position to the left. 

Calculate the GCD between the length and the distance to be moved.
The elements are only shifted within the sets.
We start with savedValue = numbers[0] and keep moving numbers[currentIndex + shiftCount] to numbers[currentIndex] and finally store savedValue at the right place.
*/

// Let numbers[] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14} and shiftCount = 10

// First step:
//        => First set is {0, 5, 10}.
//        => Rotate this set by shiftCount position in cyclic order
//        => numbers[0] = numbers[0+10]
//        => numbers[10] = numbers[(10+10)%15]
//        => numbers[5] = numbers[0]
//        => This set becomes {10,0,5}
//        => Array numbers[] = {10, 1, 2, 3, 4, 0, 6, 7, 8, 9, 5, 11, 12, 13, 14}

// Second step:
//        => Second set is {1, 6, 11}.
//        => Rotate this set by shiftCount position in cyclic order.
//        => This set becomes {11, 1, 6}
//        => Array numbers[] =  {10, 11, 2, 3, 4, 0, 1, 7, 8, 9, 5, 6, 12, 13, 14}

// Third step:
//        => Third set is {2, 7, 12}.
//        => Rotate this set by shiftCount position in cyclic order.
//        => This set becomes {12, 2, 7}
//        => Array numbers[] =  {10, 11, 12, 3, 4, 0, 1, 2, 8, 9, 5, 6, 7, 13, 14}

// Fourth step:
//        => Fourth set is {3, 8, 13}.
//        => Rotate this set by shiftCount position in cyclic order.
//        => This set becomes {13, 3, 8}
//        => Array numbers[] =  {10, 11, 12, 13, 4, 0, 1, 2, 3, 9, 5, 6, 7, 8, 14}

// Fifth step:
//        => Fifth set is {4, 9, 14}.
//        => Rotate this set by shiftCount position in cyclic order.
//        => This set becomes {14, 4, 9}
//        => Array numbers[] =  {10, 11, 12, 13, 14, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9}

// JavaScript program to rotate an array by
// shiftCount elements

/* Function to get gcd of firstNumber and secondNumber */
function calculateGcd(firstNumber, secondNumber) {
  if (secondNumber == 0) return firstNumber;
  else return calculateGcd(secondNumber, firstNumber % secondNumber);
}

/* Function to left rotate numbers[] of size arrayLength by shiftCount */
function leftRotate(numbers, shiftCount, arrayLength) {
  /* To handle if shiftCount >= arrayLength */
  shiftCount = shiftCount % arrayLength;
  let gcdValue = calculateGcd(shiftCount, arrayLength);
  for (let setIndex = 0; setIndex < gcdValue; setIndex++) {
    /* move setIndex-th values of blocks */
    let savedValue = numbers[setIndex];
    let currentIndex = setIndex;

    while (1) {
      let nextIndex = currentIndex + shiftCount;
      if (nextIndex >= arrayLength) nextIndex = nextIndex - arrayLength;

      if (nextIndex == setIndex) break;

      numbers[currentIndex] = numbers[nextIndex];
      currentIndex = nextIndex;
    }
    numbers[currentIndex] = savedValue;
  }
}

// Function to print an array
function printArray(numbers, arraySize) {
  for (let index = 0; index < arraySize; index++)
    document.write(numbers[index] + " ");
}

/* Driver program to test above functions */
let thirdNumbers = [1, 2, 3, 4, 5, 6, 7];
let thirdLength = thirdNumbers.length;
// Function calling
leftRotate(thirdNumbers, 2, thirdLength);
printArray(thirdNumbers, thirdLength);
```
