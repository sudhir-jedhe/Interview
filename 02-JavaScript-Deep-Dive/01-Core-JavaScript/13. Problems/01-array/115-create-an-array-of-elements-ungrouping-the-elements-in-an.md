# create-an-array-of-elements-ungrouping-the-elements-in-an-array-produced-by-zip

```js
// Zip creates an array of elements, grouped based on their position in the original arrays

const zipArrays = (...inputArrays) => {
  const maxSubarrayLength = Math.max(
    ...inputArrays.map((subarray) => subarray.length)
  );

  return Array.from({ length: maxSubarrayLength }).map((_, elementIndex) => {
    return Array.from(
      { length: inputArrays.length },
      (_, arrayIndex) => inputArrays[arrayIndex][elementIndex]
    );
  });
};
console.log(
  zipArrays(
    [1, "GFG", 0.1],
    [2, "GeeksForGeeks", 0.2],
    [3, "Geeks", 0.3],
    [4, "For", 0.4],
    [5, "Geeks", 0.5]
  )
);
/*
[1,2,3,4,5]
['GFG', ...]
[0.1,0.2,0.3,0.4,0.5]


*/

// /******************************************************** */
// Now let us look at how we can implement unzipArrays:

// Math.max(): Get the longest subarray in the array.
// Array.prototype.map(): Make each array element into an array.
// Array.prototype.reduce() and Array.prototype.forEach(): Map the grouped values to individual arrays.
// Lastly, Array.prototype.map() and the spread operator (…) are used to apply the combinerFunction parameter
// in the unzipArrays function to each individual group of elements.

const unzipArrays = (groupedArrays, combinerFunction) =>
  groupedArrays
    .reduce(
      (ungroupedGroups, currentGroup) => (
        currentGroup.forEach((elementValue, elementIndex) =>
          ungroupedGroups[elementIndex].push(elementValue)
        ),
        ungroupedGroups
      ),
      Array.from({
        length: Math.max(...groupedArrays.map((subarray) => subarray.length)),
      }).map(() => [])
    )
    .map((groupedColumn) => combinerFunction(...groupedColumn));
console.log(
  unzipArrays(
    [
      [1, 3, 5],
      [2, 6, 10],
      [3, 9, 15],
    ],
    (...values) =>
      values.reduce((runningSum, currentValue) => runningSum + currentValue, 0)
  )
);

// [3,6,18]
```
