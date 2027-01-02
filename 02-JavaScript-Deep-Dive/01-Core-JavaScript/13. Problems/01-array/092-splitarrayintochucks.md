# splitArrayIntoChucks

```js
// Size of chunk
let firstChunkSize = 4;

// Input array
let sourceNumbers = [1, 2, 3, 4, 5, 6, 7, 8];

// Spiltted arrays
let firstHalf = sourceNumbers.slice(0, firstChunkSize);
let secondHalf = sourceNumbers.slice(
  firstChunkSize,
  firstChunkSize + sourceNumbers.length
);

// Display Output
console.log("Array1: " + firstHalf + "\nArray2: " + secondHalf);

/************************** */

// Size of aaray chunks
let sliceSize = 2;

// Input array
let remainingNumbers = [1, 2, 3, 4, 5, 6, 7, 8];

// Splitted arrays
let firstChunk = remainingNumbers.splice(0, sliceSize);
let secondChunk = remainingNumbers.splice(0, sliceSize);
let thirdChunk = remainingNumbers.splice(0, sliceSize);
let fourthChunk = remainingNumbers.splice(0, sliceSize);

// Display output
console.log("Array1: " + firstChunk);
console.log("Array2: " + secondChunk);
console.log("Array3: " + thirdChunk);
console.log("Array4: " + fourthChunk);

/************************************* */
let inputNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let groupSize = 3;
let chunkedGroups = [];

for (let startIndex = 0; startIndex < inputNumbers.length; startIndex += groupSize) {
  chunkedGroups.push(inputNumbers.slice(startIndex, startIndex + groupSize));
}
console.log(chunkedGroups); // [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]]

/************************************ */
let sampleNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let partitionSize = 3;
let partitionedArrays = Array.from(
  { length: Math.ceil(sampleNumbers.length / partitionSize) },
  (_, chunkIndex) =>
    sampleNumbers.slice(
      chunkIndex * partitionSize,
      chunkIndex * partitionSize + partitionSize
    )
);
console.log(partitionedArrays); // [[1, 2, 3], [4, 5, 6], [7, 8, 9], [10]]
```
