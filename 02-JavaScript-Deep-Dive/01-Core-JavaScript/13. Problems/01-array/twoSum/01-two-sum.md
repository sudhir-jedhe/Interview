# 1.two sum

/**

* @param {number[]} numbers
* @param {number} targetSum
* @return {number[]}
 */
var twoSum = function (numbers, targetSum) {
  let firstNumber, secondNumber;
  // secondNumber = targetSum - firstNumber;
  // check whether secondNumber is present in array
  // if present, return indices

  for (let firstIndex = 0; firstIndex < numbers.length; firstIndex++) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < numbers.length;
      secondIndex++
    ) {
      if (numbers[firstIndex] + numbers[secondIndex] === targetSum) {
        return [firstIndex, secondIndex];
      }
    }
  }
};

/*********************************** */
export const twoSum = (numbers, targetSum) => {
  const numberToIndexMap = new Map();

  for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
    const complement = targetSum - numbers[currentIndex];

    if (numberToIndexMap.has(complement)) {
      return [numberToIndexMap.get(complement), currentIndex];
    }

    numberToIndexMap.set(numbers[currentIndex], currentIndex);
  }

  return [];
};

/************************************* */

function twoSumHashTable(numbers, targetSum) {
  const seenNumberIndices = {};
  for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
    const difference = targetSum - numbers[currentIndex];
    if (difference in seenNumberIndices) {
      return [seenNumberIndices[difference], currentIndex];
    }
    seenNumberIndices[numbers[currentIndex]] = currentIndex;
  }
  return []; // No solution found
}

const sampleNumbers = [2, 7, 11, 15];
const sampleTargetSum = 9;
const matchingIndices = twoSumHashTable(sampleNumbers, sampleTargetSum);
console.log(matchingIndices); // Output: [0, 1]

/************************************** */

function twoSum(numbers, targetSum) {
  const numberIndexLookup = {}; // Object to store numbers and their indices

  for (let currentIndex = 0; currentIndex < numbers.length; currentIndex++) {
    const complement = targetSum - numbers[currentIndex];

    if (complement in numberIndexLookup) {
      return [numberIndexLookup[complement], currentIndex];
    }

    numberIndexLookup[numbers[currentIndex]] = currentIndex;
  }

  return []; // In case no solution is found (though problem guarantees there will be exactly one solution)
}

/*************************************** */
export const twoSum = (numbers, targetSum) => {
  const sortedNumbers = numbers
    .slice()
    .sort((firstNumber, secondNumber) => firstNumber - secondNumber);
  let leftPointer = 0,
    rightPointer = sortedNumbers.length - 1;

  while (leftPointer < rightPointer) {
    const currentSum =
      sortedNumbers[leftPointer] + sortedNumbers[rightPointer];

    if (currentSum === targetSum) {
      const firstOriginalIndex = numbers.indexOf(sortedNumbers[leftPointer]);
      const secondOriginalIndex = numbers.indexOf(
        sortedNumbers[rightPointer],
        firstOriginalIndex + 1
      );
      return [firstOriginalIndex, secondOriginalIndex];
    } else if (currentSum < targetSum) {
      leftPointer++;
    } else {
      rightPointer--;
    }
  }

  return [];
};

/******************************* */

function twoSumSorting(numbers, targetSum) {
  // Sort the array in ascending order
  numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);

  let leftPointer = 0;
  let rightPointer = numbers.length - 1;

  while (leftPointer <= rightPointer) {
    const currentSum = numbers[leftPointer] + numbers[rightPointer];
    if (currentSum === targetSum) {
      return [leftPointer, rightPointer];
    } else if (currentSum < targetSum) {
      leftPointer++;
    } else {
      rightPointer--;
    }
  }
  return []; // No solution found
}

const exampleNumbers = [2, 7, 11, 15];
const exampleTargetSum = 9;
const sortedMatchingIndices = twoSumSorting(
  exampleNumbers.slice(),
  exampleTargetSum
); // Slice to avoid modifying the original array
console.log(sortedMatchingIndices); // Output: [0, 1]
