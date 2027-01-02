# create-an-array-of-unique-values-from-multiple-arrays-using-set-object

```js
/*
Input: 
         inputarray1: [1,2,3,4,5]  
         inputarray2: [4,5,6,7,8] 
Output: 
         outputArray: [1,2,3,4,5,6,7,8]

         */

function mergeUsingSpread(...inputArrays) {
  let uniqueValues = new Set();

  // Using loop to go through each array
  inputArrays.forEach((currentArray) => {
    // Here, adding the element of current
    // array into the Set of uniqueValues
    currentArray.forEach((element) => {
      uniqueValues.add(element);
    });
  });

  // Converting the set to array
  return Array.from(uniqueValues);
}

// Multiple Input arrays
let spreadArray1 = [1, 2, 3, 4, 5];
let spreadArray2 = [4, 5, 6, 7, 8];
let spreadArray3 = [7, 8, 9, 10, 11];
let spreadMergedOutput = mergeUsingSpread(spreadArray1, spreadArray2, spreadArray3);
console.log(spreadMergedOutput);

/*********************** */
function mergeUsingConcat() {
  // We are merging all arrays
  // in one array
  let mergedArrays = Array.prototype.concat.apply([], arguments);

  // We are Removing the duplicate
  // using Set and converting it to array
  return Array.from(new Set(mergedArrays));
}

// Multiple input arrays. You can
// increase and pass to the function
let concatArray1 = [1, 2, 3, 4, 5];
let concatArray2 = [4, 5, 6, 7, 8];
let concatArray3 = [7, 8, 9, 10, 11];
let concatMergedOutput = mergeUsingConcat(concatArray1, concatArray2, concatArray3);

//Output is displayed
console.log(concatMergedOutput);

/*********************************************************** */

function mergeUsingReduce() {
  // Reduce method will merge the
  // multiple input arrays in single set here.
  return Array.prototype.reduce.call(
    arguments,
    function (uniqueSet, currentArray) {
      // Iterate over each element
      // in the currentArray.
      currentArray.forEach(function (element) {
        uniqueSet.add(element);
      });
      return uniqueSet;
    },
    new Set()
  );
}

// Multiple input arrays. You can
// increase and pass to the function
let reduceArray1 = [1, 2, 3, 4, 5];
let reduceArray2 = [4, 5, 6, 7, 8];
let reduceArray3 = [7, 8, 9, 10, 11];
let uniqueValuesSet = mergeUsingReduce(reduceArray1, reduceArray2, reduceArray3);

// We are converting Set to the array
// and printing it.
let reduceMergedOutput = Array.from(uniqueValuesSet);
console.log(reduceMergedOutput);
```
