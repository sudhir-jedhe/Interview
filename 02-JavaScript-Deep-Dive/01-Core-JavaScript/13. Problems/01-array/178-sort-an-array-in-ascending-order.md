# Built-in Method (Array.prototype.sort)

### 1. Built-in Method (`Array.prototype.sort`)

JavaScript's native `.sort()` converts elements to strings by default, so you must provide a numerical comparator `(firstNumber, secondNumber) => firstNumber - secondNumber` for ascending order.

```javascript
const numbers = [42, 5, 12, 89, 1, 16];

// In-place sort (mutates original array):
numbers.sort((firstNumber, secondNumber) => firstNumber - secondNumber);
console.log(numbers); // [1, 5, 12, 16, 42, 89]

// Non-mutating sort (ES2023+ toSorted):
const sortedNumbers = numbers.toSorted((firstNumber, secondNumber) => firstNumber - secondNumber);

```

---

### 2. Quick Sort ($O(n \log n)$ Average Time, In-Place)

Standard divide-and-conquer algorithm suitable for technical interviews:

```javascript
function quickSort(numbers, startIndex = 0, endIndex = numbers.length - 1) {
  if (startIndex >= endIndex) return numbers;

  const pivotIndex = partitionArray(numbers, startIndex, endIndex);
  quickSort(numbers, startIndex, pivotIndex - 1);
  quickSort(numbers, pivotIndex + 1, endIndex);

  return numbers;
}

function partitionArray(numbers, startIndex, endIndex) {
  const pivotValue = numbers[endIndex];
  let partitionBoundaryIndex = startIndex;

  for (let scanIndex = startIndex; scanIndex < endIndex; scanIndex++) {
    if (numbers[scanIndex] <= pivotValue) {
      [numbers[partitionBoundaryIndex], numbers[scanIndex]] = [
        numbers[scanIndex],
        numbers[partitionBoundaryIndex],
      ];
      partitionBoundaryIndex++;
    }
  }

  [numbers[partitionBoundaryIndex], numbers[endIndex]] = [
    numbers[endIndex],
    numbers[partitionBoundaryIndex],
  ];
  return partitionBoundaryIndex;
}

// Example:
const sampleNumbers = [64, 25, 12, 22, 11];
console.log(quickSort(sampleNumbers)); // [11, 12, 22, 25, 64]

```

---

### 3. Merge Sort ($O(n \log n)$ Guaranteed Time, Stable)

Splits the array into halves, recursively sorts them, and merges the sorted halves:

```javascript
function mergeSort(numbers) {
  if (numbers.length <= 1) return numbers;

  const middleIndex = Math.floor(numbers.length / 2);
  const leftHalf = mergeSort(numbers.slice(0, middleIndex));
  const rightHalf = mergeSort(numbers.slice(middleIndex));

  return mergeSortedHalves(leftHalf, rightHalf);
}

function mergeSortedHalves(leftHalf, rightHalf) {
  const mergedNumbers = [];
  let leftIndex = 0,
    rightIndex = 0;

  while (leftIndex < leftHalf.length && rightIndex < rightHalf.length) {
    if (leftHalf[leftIndex] <= rightHalf[rightIndex]) {
      mergedNumbers.push(leftHalf[leftIndex++]);
    } else {
      mergedNumbers.push(rightHalf[rightIndex++]);
    }
  }

  return mergedNumbers
    .concat(leftHalf.slice(leftIndex))
    .concat(rightHalf.slice(rightIndex));
}

// Example:
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
// [3, 9, 10, 27, 38, 43, 82]

```

---

### Comparison

| Algorithm                      | Average Time  | Worst Time    | Space Complexity | Stability |
| ------------------------------ | ------------- | ------------- | ---------------- | --------- |
| **Native `.sort()` (Timsort)** | $O(n \log n)$ | $O(n \log n)$ | $O(n)$           | Stable    |
| **Quick Sort**                 | $O(n \log n)$ | $O(n^2)$      | $O(\log n)$      | Unstable  |
| **Merge Sort**                 | $O(n \log n)$ | $O(n \log n)$ | $O(n)$           | Stable    |
